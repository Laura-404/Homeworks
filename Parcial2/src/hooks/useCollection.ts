import { db } from "../firebase/config";
import { collection, getDocs, addDoc } from "firebase/firestore";

export const useCollection = (nombreColeccion: string) => {
  const ref = collection(db, nombreColeccion);

  const obtenerTodos = async () => {
    const datos = await getDocs(ref);
    return datos.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  };

  const agregar = async (data: any) => {
    await addDoc(ref, data);
  };

  return { obtenerTodos, agregar };
};