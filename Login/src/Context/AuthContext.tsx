import { createContext, useEffect, useState } from "react";

type UsuarioActual = {
  correo: string;
};

type AuthContextType = {
  usuario: UsuarioActual | null;
  iniciarSesion: (correo: string, contrasena: string) => boolean;
  cerrarSesion: () => void;
};

type AuthProviderProps = {
  children: React.ReactNode;
};

const valorInicial: AuthContextType = {
  usuario: null,
  iniciarSesion: () => false,
  cerrarSesion: () => {},
};

export const AuthContext = createContext(valorInicial);

export function AuthProvider({ children }: AuthProviderProps) {
  const [usuario, setUsuario] = useState(null as UsuarioActual | null);

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem("usuario");

    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  function iniciarSesion(correo: string, contrasena: string) {
    if (correo === "user@gmail.com" && contrasena === "123") {
      const usuarioValido = { correo };

      setUsuario(usuarioValido);
      localStorage.setItem("usuario", JSON.stringify(usuarioValido));
      return true;
    }

    return false;
  }

  function cerrarSesion() {
    setUsuario(null);
    localStorage.removeItem("usuario");
  }

  return (
    <AuthContext.Provider value={{ usuario, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}