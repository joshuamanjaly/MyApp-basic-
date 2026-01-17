import { createContext, useState, useEffect } from "react";
import { auth } from "../services/firebase";
import { onAuthStateChanged, signOut, signInWithEmailAndPassword } from "firebase/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // null if not logged in
  const [loading, setLoading] = useState(true); // true while checking auth state

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); // will be null if signed out
      setLoading(false);    // done loading
    });

    // Clean up the listener on unmount
    return unsubscribe;
  }, []);

  // Login function (returns a promise)
  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
    // ❌ No navigation here
  };

  // Logout function (returns a promise)
  const logout = () => {
    return signOut(auth);
    // ❌ No navigation here
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
