import { createContext } from "react";
import useAuth from "../Hooks/useAuth";

type UsuarioActual = {
  uid: string;
  email: string;
};

type AuthContextType = {
  usuario: UsuarioActual | null;
  cargando: boolean;
  mensajeError: string;
  iniciarSesion: (correo: string, contrasena: string) => Promise<boolean>;
  registrarUsuario: (correo: string, contrasena: string) => Promise<boolean>;
  cerrarSesion: () => Promise<void>;
};

type AuthProviderProps = {
  children: React.ReactNode;
};

const valorInicial: AuthContextType = {
  usuario: null,
  cargando: true,
  mensajeError: "",
  iniciarSesion: async () => false,
  registrarUsuario: async () => false,
  cerrarSesion: async () => {},
};

export const AuthContext = createContext(valorInicial);

export function AuthProvider({ children }: AuthProviderProps) {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
}