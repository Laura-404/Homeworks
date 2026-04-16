import { useEffect, useState } from "react";
import { useCollection } from "../hooks/useCollection";
import { useAuth } from "../hooks/useAuth";
import { Nodo } from "../models/NaryTree/Node";
import { ArbolNario } from "../models/NaryTree/NaryTree";

export default function TreeMenuEndpoint() {
  const { obtenerTodos, agregar } = useCollection("nodos");
  const { usuario } = useAuth();

  const [arbol, setArbol] = useState(new ArbolNario());
  const [nombre, setNombre] = useState("");
  const [nodoSeleccionadoId, setNodoSeleccionadoId] = useState("");

  const cargarDatos = async () => {
    const datos = await obtenerTodos();

    const nuevoArbol = new ArbolNario();
    const nodos: any = {};

    datos.forEach((d: any) => {
      nodos[d.id] = new Nodo(d.id, d.nombre, d.tipo, d.correo);
    });

    datos.forEach((d: any) => {
      if (!d.parentId) {
        nuevoArbol.setRaiz(nodos[d.id]);
      } else if (nodos[d.parentId]) {
        nodos[d.parentId].agregarHijo(nodos[d.id]);
      }
    });

    setArbol(nuevoArbol);

    if (nuevoArbol.raiz && !nodoSeleccionadoId) {
      setNodoSeleccionadoId(nuevoArbol.raiz.id);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  const crearRaiz = async () => {
    if (!usuario) return alert("Debe iniciar sesión");
    if (nombre.trim() === "") return alert("Escriba un nombre");

    await agregar({
      nombre,
      tipo: "carpeta",
      correo: usuario.email,
      parentId: null,
    });

    setNombre("");
    cargarDatos();
  };

  const crearElemento = async (tipo: string) => {
    if (!usuario) return alert("Debe iniciar sesión");
    if (nombre.trim() === "") return alert("Escriba un nombre");
    if (!nodoSeleccionadoId) return alert("Seleccione un nodo");

    const nodoPadre = arbol.buscarNodo(nodoSeleccionadoId, arbol.raiz);

    if (!nodoPadre) return alert("No existe el nodo");
    if (!nodoPadre.esCarpeta()) return alert("No se puede agregar hijos a un archivo");

    await agregar({
      nombre,
      tipo,
      correo: usuario.email,
      parentId: nodoPadre.id,
    });

    setNombre("");
    cargarDatos();
  };

  return {
    arbol,
    nombre,
    setNombre,
    nodoSeleccionadoId,
    setNodoSeleccionadoId,
    crearRaiz,
    crearElemento,
  };
}