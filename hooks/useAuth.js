import { useState, useEffect } from "react";
import { mockFirebaseAuth } from "../lib/auth";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = mockFirebaseAuth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAuth = async (formData, authMode) => {
    try {
      let result;
      if (authMode === "login") {
        result = await mockFirebaseAuth.signInWithEmailAndPassword(
          formData.email,
          formData.password
        );
      } else {
        result = await mockFirebaseAuth.createUserWithEmailAndPassword(
          formData.email,
          formData.password
        );
      }
      setUser(result.user);
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await mockFirebaseAuth.signInWithPopup();
      setUser(result.user);
      return { success: true, user: result.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const handleSignOut = async () => {
    await mockFirebaseAuth.signOut();
    setUser(null);
  };

  return {
    user,
    loading,
    handleAuth,
    handleGoogleSignIn,
    handleSignOut,
  };
};
