import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase/config";

type UsuarioActual = {
  uid: string;
  email: string;
};

export default function useAuth() {
  const [usuario, setUsuario] = useState(null as UsuarioActual | null);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState("");

  useEffect(() => {
    const cancelarSuscripcion = onAuthStateChanged(auth, (usuarioFirebase) => {
      if (usuarioFirebase && usuarioFirebase.email) {
        setUsuario({
          uid: usuarioFirebase.uid,
          email: usuarioFirebase.email,
        });
      } else {
        setUsuario(null);
      }

      setCargando(false);
    });

    return () => cancelarSuscripcion();
  }, []);

  async function iniciarSesion(correo: string, contrasena: string) {
    try {
      setMensajeError("");
      await signInWithEmailAndPassword(auth, correo, contrasena);
      return true;
    } catch (error: any) {
      setMensajeError(error.message);
      return false;
    }
  }

  async function registrarUsuario(correo: string, contrasena: string) {
    try {
      setMensajeError("");
      await createUserWithEmailAndPassword(auth, correo, contrasena);
      return true;
    } catch (error: any) {
      setMensajeError(error.message);
      return false;
    }
  }

  async function cerrarSesion() {
    try {
      setMensajeError("");
      await signOut(auth);
    } catch (error: any) {
      setMensajeError(error.message);
    }
  }

  return {
    usuario,
    cargando,
    mensajeError,
    iniciarSesion,
    registrarUsuario,
    cerrarSesion,
  };
}