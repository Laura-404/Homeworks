// src/context/AuthContext.tsx
import { createContext, useEffect, useState } from "react";
import { auth } from "../firebase/config";
import { onAuthStateChanged, type User } from "firebase/auth";

export const AuthContext = createContext(null as any);

export const AuthProvider = ({ children }: any) => {
  const [usuario, setUsuario] = useState<User | null>(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      return setUsuario(user);
    });
  }, []);

  return (
    <AuthContext.Provider value={{ usuario }}>
      {children}
    </AuthContext.Provider>
  );
};