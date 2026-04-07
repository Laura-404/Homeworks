import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import type { WhereFilterOp } from "firebase/firestore";

type FiltroConsulta = [string, WhereFilterOp, any];

export default function useCollection(nombreColeccion: string, filtros: FiltroConsulta[] = []) {
  const [documentos, setDocumentos] = useState([] as any[]);
  const [cargando, setCargando] = useState(true);
  const [mensajeError, setMensajeError] = useState("");

  useEffect(() => {
    setCargando(true);

    const referenciaColeccion = collection(db, nombreColeccion);

    const condiciones = filtros.map((filtro) => {
      return where(filtro[0], filtro[1], filtro[2]);
    });

    const consulta = query(referenciaColeccion, ...condiciones);

    const cancelarSuscripcion = onSnapshot(
      consulta,
      (snapshot) => {
        const datos = snapshot.docs.map((documento) => {
          return {
            id: documento.id,
            ...documento.data(),
          };
        });

        setDocumentos(datos);
        setCargando(false);
      },
      (error) => {
        setMensajeError(error.message);
        setCargando(false);
      }
    );

    return () => cancelarSuscripcion();
  }, [nombreColeccion, JSON.stringify(filtros)]);

  async function agregar(datos: any) {
    try {
      setMensajeError("");
      await addDoc(collection(db, nombreColeccion), datos);
    } catch (error: any) {
      setMensajeError(error.message);
    }
  }

  async function actualizar(id: string, datos: any) {
    try {
      setMensajeError("");
      const referenciaDocumento = doc(db, nombreColeccion, id);
      await updateDoc(referenciaDocumento, datos);
    } catch (error: any) {
      setMensajeError(error.message);
    }
  }

  async function eliminar(id: string) {
    try {
      setMensajeError("");
      const referenciaDocumento = doc(db, nombreColeccion, id);
      await deleteDoc(referenciaDocumento);
    } catch (error: any) {
      setMensajeError(error.message);
    }
  }

  return {
    documentos,
    cargando,
    mensajeError,
    agregar,
    actualizar,
    eliminar,
  };
}