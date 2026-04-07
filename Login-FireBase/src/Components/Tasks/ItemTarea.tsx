import { useContext } from "react";
import { TasksContext } from "../../Context/TasksContext";
import type { Tarea } from "../../Models/Tarea";

type ItemTareaProps = {
  tarea: Tarea;
  seleccionarEdicion: (tarea: Tarea) => void;
};

export default function ItemTarea({
  tarea,
  seleccionarEdicion,
}: ItemTareaProps) {
  const { eliminarTarea, cambiarEstadoTarea } = useContext(TasksContext);

  return (
    <div className="task-item">
      <h3>{tarea.titulo}</h3>

      <p>{tarea.descripcion}</p>

      <span className="task-status">
        {tarea.completada ? "Hecha" : "Pendiente"}
      </span>

      <div className="task-actions">
        <button
          className={tarea.completada ? "pending" : "done"}
          onClick={() => cambiarEstadoTarea(tarea.id || "", tarea.completada)}
        >
          {tarea.completada ? "Marcar pendiente" : "Marcar hecha"}
        </button>

        <button
          className="edit"
          onClick={() => seleccionarEdicion(tarea)}
        >
          Editar
        </button>

        <button
          className="delete"
          onClick={() => eliminarTarea(tarea.id || "")}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}