import json
import os
import uuid
from pathlib import Path
from typing import Any, Dict, List, Optional

_LOCAL_STORE_PATH = Path(__file__).resolve().parent.parent / "local_data.json"
_firestore_db = None


def _init_firestore():
    global _firestore_db
    if _firestore_db is not None:
        return _firestore_db

    cred_path = os.getenv("FIREBASE_SERVICE_ACCOUNT_PATH", "").strip()
    if not cred_path or not os.path.exists(cred_path):
        return None

    try:
        import firebase_admin
        from firebase_admin import credentials, firestore

        if not firebase_admin._apps:
            cred = credentials.Certificate(cred_path)
            firebase_admin.initialize_app(cred)
        _firestore_db = firestore.client()
        return _firestore_db
    except Exception as exc:
        print(f"[MarketMate Firestore] Falling back to local store: {exc}")
        return None


def _load_local() -> Dict[str, Any]:
    if not _LOCAL_STORE_PATH.exists():
        return {}
    try:
        return json.loads(_LOCAL_STORE_PATH.read_text(encoding="utf-8"))
    except Exception:
        return {}


def _save_local(data: Dict[str, Any]) -> None:
    try:
        _LOCAL_STORE_PATH.write_text(json.dumps(data, indent=2), encoding="utf-8")
    except Exception as exc:
        print(f"[MarketMate Local Store] Failed to save: {exc}")


def save_document(user_id: str, collection: str, data: Dict[str, Any], item_id: Optional[str] = None) -> Dict[str, Any]:
    doc_id = item_id or str(uuid.uuid4())[:8]
    payload = {**data, "id": doc_id, "user_id": user_id}

    db = _init_firestore()
    if db is not None:
        try:
            db.collection("users").document(user_id).collection(collection).document(doc_id).set(payload, merge=True)
            return {"storage": "firestore", "item": payload}
        except Exception as exc:
            print(f"[MarketMate Firestore] Write error, using local fallback: {exc}")

    store = _load_local()
    user_bucket = store.setdefault(user_id, {})
    col_bucket = user_bucket.setdefault(collection, {})
    col_bucket[doc_id] = payload
    _save_local(store)
    return {"storage": "local", "item": payload}


def list_documents(user_id: str, collection: str) -> List[Dict[str, Any]]:
    db = _init_firestore()
    if db is not None:
        try:
            docs = db.collection("users").document(user_id).collection(collection).stream()
            return [doc.to_dict() for doc in docs]
        except Exception as exc:
            print(f"[MarketMate Firestore] Read error, using local fallback: {exc}")

    store = _load_local()
    return list(store.get(user_id, {}).get(collection, {}).values())


def delete_document(user_id: str, collection: str, item_id: str) -> bool:
    db = _init_firestore()
    if db is not None:
        try:
            db.collection("users").document(user_id).collection(collection).document(item_id).delete()
            return True
        except Exception as exc:
            print(f"[MarketMate Firestore] Delete error, using local fallback: {exc}")

    store = _load_local()
    col_bucket = store.get(user_id, {}).get(collection, {})
    if item_id in col_bucket:
        del col_bucket[item_id]
        _save_local(store)
        return True
    return False
