import React, { createContext, useContext, useEffect, useState } from "react";
import { collection, deleteDoc, doc, getDocs, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";
import { useAuth } from "./AuthContext";
import { DEMO_BUSINESS_PROFILE, DEMO_PRODUCTS } from "../data/sampleData";

const BusinessContext = createContext(null);

export function BusinessProvider({ children }) {
  const { user } = useAuth();
  const storageKey = user ? `marketmate_data_${user.uid}` : "marketmate_data_guest";

  const [profile, setProfile] = useState(DEMO_BUSINESS_PROFILE);
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [savedContent, setSavedContent] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [segments, setSegments] = useState([]);
  const [offers, setOffers] = useState([]);
  const [doctorReport, setDoctorReport] = useState(null);
  const [syncing, setSyncing] = useState(false);

  // Load user's business data from Firestore (if configured & non-demo) or localStorage
  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      setSyncing(true);
      const localRaw = localStorage.getItem(storageKey);
      if (localRaw) {
        try {
          const parsed = JSON.parse(localRaw);
          if (parsed.profile) setProfile(parsed.profile);
          if (parsed.products) setProducts(parsed.products);
          if (parsed.savedContent) setSavedContent(parsed.savedContent);
          if (parsed.campaigns) setCampaigns(parsed.campaigns);
          if (parsed.segments) setSegments(parsed.segments);
          if (parsed.offers) setOffers(parsed.offers);
          if (parsed.doctorReport) setDoctorReport(parsed.doctorReport);
        } catch {
          // ignore corrupted local cache
        }
      } else if (user.isDemo) {
        setProfile(DEMO_BUSINESS_PROFILE);
        setProducts(DEMO_PRODUCTS);
        setSavedContent([]);
        setCampaigns([]);
        setSegments([]);
        setOffers([]);
        setDoctorReport(null);
      } else {
        // Fresh signed-up user starts clean with guided onboarding prompt
        setProfile({
          business_name: "",
          business_type: "Shop / Retail",
          location: "",
          products_summary: "",
          target_audience: "",
          monthly_budget: "₹2,000 - ₹5,000",
          brand_tone: "Friendly",
          completed: false,
        });
        setProducts([]);
        setSavedContent([]);
        setCampaigns([]);
        setSegments([]);
        setOffers([]);
        setDoctorReport(null);
      }

      if (isFirebaseConfigured && db && !user.isDemo && !user.isLocalAccount) {
        try {
          const profileSnap = await getDocs(collection(db, "users", user.uid, "profile"));
          profileSnap.forEach((d) => setProfile(d.data()));

          const prodSnap = await getDocs(collection(db, "users", user.uid, "products"));
          if (!prodSnap.empty) {
            setProducts(prodSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
          }

          const contentSnap = await getDocs(collection(db, "users", user.uid, "savedContent"));
          if (!contentSnap.empty) {
            setSavedContent(contentSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
          }
        } catch (err) {
          console.warn("Firestore sync fallback:", err);
        }
      }
      setSyncing(false);
    };

    loadData();
  }, [user, storageKey]);

  // Persist snapshot locally whenever state changes
  useEffect(() => {
    if (!user) return;
    const payload = {
      profile,
      products,
      savedContent,
      campaigns,
      segments,
      offers,
      doctorReport,
    };
    localStorage.setItem(storageKey, JSON.stringify(payload));
  }, [user, storageKey, profile, products, savedContent, campaigns, segments, offers, doctorReport]);

  const saveProfile = async (newProfile) => {
    const clean = { ...newProfile, completed: true };
    setProfile(clean);
    if (isFirebaseConfigured && db && user && !user.isDemo && !user.isLocalAccount) {
      try {
        await setDoc(doc(db, "users", user.uid, "profile", "main"), clean, { merge: true });
      } catch (err) {
        console.warn("Could not save profile to Firestore:", err);
      }
    }
  };

  const upsertProduct = async (product) => {
    const id = product.id || `prod-${Date.now()}`;
    const item = { ...product, id };
    setProducts((prev) => {
      const exists = prev.some((p) => p.id === id);
      return exists ? prev.map((p) => (p.id === id ? item : p)) : [item, ...prev];
    });
    if (isFirebaseConfigured && db && user && !user.isDemo && !user.isLocalAccount) {
      try {
        await setDoc(doc(db, "users", user.uid, "products", id), item, { merge: true });
      } catch (err) {
        console.warn("Could not save product to Firestore:", err);
      }
    }
    return item;
  };

  const deleteProduct = async (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (isFirebaseConfigured && db && user && !user.isDemo && !user.isLocalAccount) {
      try {
        await deleteDoc(doc(db, "users", user.uid, "products", id));
      } catch (err) {
        console.warn("Could not delete product from Firestore:", err);
      }
    }
  };

  const saveGeneratedPost = async (post) => {
    const id = `post-${Date.now()}`;
    const entry = { ...post, id, savedAt: new Date().toISOString() };
    setSavedContent((prev) => [entry, ...prev]);
    if (isFirebaseConfigured && db && user && !user.isDemo && !user.isLocalAccount) {
      try {
        await setDoc(doc(db, "users", user.uid, "savedContent", id), entry);
      } catch (err) {
        console.warn("Could not save content to Firestore:", err);
      }
    }
    return entry;
  };

  const removeSavedPost = async (id) => {
    setSavedContent((prev) => prev.filter((item) => item.id !== id));
    if (isFirebaseConfigured && db && user && !user.isDemo && !user.isLocalAccount) {
      try {
        await deleteDoc(doc(db, "users", user.uid, "savedContent", id));
      } catch (err) {
        console.warn("Could not delete saved post from Firestore:", err);
      }
    }
  };

  return (
    <BusinessContext.Provider
      value={{
        profile,
        products,
        savedContent,
        campaigns,
        segments,
        offers,
        doctorReport,
        syncing,
        saveProfile,
        upsertProduct,
        deleteProduct,
        saveGeneratedPost,
        removeSavedPost,
        setCampaigns,
        setSegments,
        setOffers,
        setDoctorReport,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
}

export function useBusiness() {
  const ctx = useContext(BusinessContext);
  if (!ctx) throw new Error("useBusiness must be used within BusinessProvider");
  return ctx;
}
