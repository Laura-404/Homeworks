import ItemTarea from "./ItemTarea";
import type { Tarea } from "../../Models/Tarea";

type ListaTareasProps = {
  tareas: Tarea[];
  seleccionarEdicion: (tarea: Tarea) => void;
};

export default function ListaTareas({
  tareas,
  seleccionarEdicion,
}: ListaTareasProps) {
  if (tareas.length === 0) {
    return <p>No hay tareas registradas.</p>;
  }

  return (
  <div className="task-list">
    {tareas.map((tarea) => (
      <ItemTarea
        key={tarea.id}
        tarea={tarea}
        seleccionarEdicion={seleccionarEdicion}
      />
    ))}
  </div>
);
}