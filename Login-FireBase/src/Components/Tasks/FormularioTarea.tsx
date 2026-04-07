import { useContext, useEffect, useState } from "react";
import { TasksContext } from "../../Context/TasksContext";
import type { Tarea } from "../../Models/Tarea";

type FormularioTareaProps = {
  tareaEnEdicion: Tarea | null;
  limpiarEdicion: () => void;
};

export default function FormularioTarea({
  tareaEnEdicion,
  limpiarEdicion,
}: FormularioTareaProps) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const { agregarTarea, editarTarea } = useContext(TasksContext);

  useEffect(() => {
    if (tareaEnEdicion) {
      setTitulo(tareaEnEdicion.titulo);
      setDescripcion(tareaEnEdicion.descripcion);
    } else {
      setTitulo("");
      setDescripcion("");
    }
  }, [tareaEnEdicion]);

  async function manejarSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!titulo.trim() || !descripcion.trim()) {
      return;
    }

    if (tareaEnEdicion && tareaEnEdicion.id) {
      await editarTarea(tareaEnEdicion.id, titulo, descripcion);
      limpiarEdicion();
      return;
    }

    await agregarTarea(titulo, descripcion);
    setTitulo("");
    setDescripcion("");
  }

  return (
    <form onSubmit={manejarSubmit}>
      <h2>{tareaEnEdicion ? "Editar tarea" : "Agregar tarea"}</h2>

      <div>
        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
        />
      </div>

      <div>
        <textarea
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
        />
      </div>

      <button type="submit">
        {tareaEnEdicion ? "Guardar cambios" : "Agregar tarea"}
      </button>

      {tareaEnEdicion && (
        <button type="button" onClick={limpiarEdicion}>
          Cancelar edición
        </button>
      )}
    </form>
  );
}