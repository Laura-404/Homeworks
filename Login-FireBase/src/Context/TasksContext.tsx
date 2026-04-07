import { createContext, useContext } from "react";
import useCollection from "../Hooks/useCollection";
import { AuthContext } from "./AuthContext";
import type { Tarea } from "../Models/Tarea";

type TasksContextType = {
  tareas: Tarea[];
  cargando: boolean;
  mensajeError: string;
  agregarTarea: (titulo: string, descripcion: string) => Promise<void>;
  editarTarea: (id: string, titulo: string, descripcion: string) => Promise<void>;
  eliminarTarea: (id: string) => Promise<void>;
  cambiarEstadoTarea: (id: string, completada: boolean) => Promise<void>;
};

type TasksProviderProps = {
  children: React.ReactNode;
};

const valorInicial: TasksContextType = {
  tareas: [],
  cargando: true,
  mensajeError: "",
  agregarTarea: async () => {},
  editarTarea: async () => {},
  eliminarTarea: async () => {},
  cambiarEstadoTarea: async () => {},
};

export const TasksContext = createContext(valorInicial);

export function TasksProvider({ children }: TasksProviderProps) {
  const { usuario } = useContext(AuthContext);

  const filtros = usuario ? [["uid", "==", usuario.uid] as ["uid", "==", string]] : [];
  const {
    documentos,
    cargando,
    mensajeError,
    agregar,
    actualizar,
    eliminar,
  } = useCollection("tareas", filtros);

  async function agregarTarea(titulo: string, descripcion: string) {
    if (!usuario) return;

    await agregar({
      titulo,
      descripcion,
      completada: false,
      uid: usuario.uid,
    });
  }

  async function editarTarea(id: string, titulo: string, descripcion: string) {
    await actualizar(id, {
      titulo,
      descripcion,
    });
  }

  async function eliminarTarea(id: string) {
    await eliminar(id);
  }

  async function cambiarEstadoTarea(id: string, completada: boolean) {
    await actualizar(id, {
      completada: !completada,
    });
  }

  return (
    <TasksContext.Provider
      value={{
        tareas: documentos as Tarea[],
        cargando,
        mensajeError,
        agregarTarea,
        editarTarea,
        eliminarTarea,
        cambiarEstadoTarea,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
}