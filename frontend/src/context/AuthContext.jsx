import React, { createContext, useContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "../firebase";

const AuthContext = createContext(null);

const DEMO_USER = {
  uid: "demo-user",
  email: "asha@chaicrumb.in",
  displayName: "Asha Sharma",
  photoURL: null,
  isDemo: true,
};

function friendlyAuthError(err) {
  const code = err?.code || "";
  if (code.includes("invalid-email")) return "Please enter a valid email address.";
  if (code.includes("user-not-found") || code.includes("invalid-credential"))
    return "No account matched that email or password. Double-check or try Demo Account!";
  if (code.includes("wrong-password")) return "That password didn't match. You can reset it below.";
  if (code.includes("email-already-in-use")) return "An account with this email already exists. Try signing in instead.";
  if (code.includes("weak-password")) return "Please pick a password with at least 6 characters.";
  if (code.includes("popup-closed-by-user")) return "Google sign-in popup was closed before finishing.";
  return err?.message || "Something went wrong while signing in. Please try again.";
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedLocal = localStorage.getItem("marketmate_user");
    if (savedLocal) {
      try {
        setUser(JSON.parse(savedLocal));
      } catch {
        localStorage.removeItem("marketmate_user");
      }
    }

    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const cleanUser = {
          uid: fbUser.uid,
          email: fbUser.email,
          displayName: fbUser.displayName || fbUser.email?.split("@")[0] || "Business Owner",
          photoURL: fbUser.photoURL,
          isDemo: false,
        };
        setUser(cleanUser);
        localStorage.setItem("marketmate_user", JSON.stringify(cleanUser));
      } else {
        const currentSaved = localStorage.getItem("marketmate_user");
        if (currentSaved) {
          const parsed = JSON.parse(currentSaved);
          if (!parsed.isDemo && !parsed.isLocalAccount) {
            setUser(null);
          }
        }
      }
      setLoading(false);
    });

    return () => unsub();
  }, []);

  const loginWithEmail = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      // Friendly local fallback auth when Firebase keys are not configured yet
      if (!email.includes("@") || password.length < 6) {
        throw new Error("Please enter a valid email and at least 6 characters.");
      }
      const localUser = {
        uid: `local-${btoa(email).replace(/[^a-zA-Z0-9]/g, "").slice(0, 10)}`,
        email,
        displayName: email.split("@")[0],
        isDemo: false,
        isLocalAccount: true,
      };
      setUser(localUser);
      localStorage.setItem("marketmate_user", JSON.stringify(localUser));
      return localUser;
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return cred.user;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  };

  const signupWithEmail = async (name, email, password) => {
    if (!isFirebaseConfigured || !auth) {
      if (!email.includes("@") || password.length < 6) {
        throw new Error("Please enter a valid email and at least 6 characters.");
      }
      const localUser = {
        uid: `local-${btoa(email).replace(/[^a-zA-Z0-9]/g, "").slice(0, 10)}`,
        email,
        displayName: name || email.split("@")[0],
        isDemo: false,
        isLocalAccount: true,
      };
      setUser(localUser);
      localStorage.setItem("marketmate_user", JSON.stringify(localUser));
      return localUser;
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name) {
        await updateProfile(cred.user, { displayName: name });
      }
      return cred.user;
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  };

  const loginWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      // Seamless demo/local fallback if Firebase isn't wired yet
      const googleFallback = {
        ...DEMO_USER,
        displayName: "Google Demo Owner",
        isDemo: true,
      };
      setUser(googleFallback);
      localStorage.setItem("marketmate_user", JSON.stringify(googleFallback));
      return { user: googleFallback, usedFallback: true };
    }
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return { user: cred.user, usedFallback: false };
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  };

  const resetPassword = async (email) => {
    if (!email || !email.includes("@")) {
      throw new Error("Please enter your email address first so we know where to send the reset link.");
    }
    if (!isFirebaseConfigured || !auth) {
      return { simulated: true };
    }
    try {
      await sendPasswordResetEmail(auth, email);
      return { simulated: false };
    } catch (err) {
      throw new Error(friendlyAuthError(err));
    }
  };

  const loginAsDemo = () => {
    setUser(DEMO_USER);
    localStorage.setItem("marketmate_user", JSON.stringify(DEMO_USER));
    return DEMO_USER;
  };

  const logout = async () => {
    localStorage.removeItem("marketmate_user");
    setUser(null);
    if (isFirebaseConfigured && auth) {
      try {
        await signOut(auth);
      } catch {
        // Ignore signOut errors on demo/local sessions
      }
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginWithEmail,
        signupWithEmail,
        loginWithGoogle,
        resetPassword,
        loginAsDemo,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
