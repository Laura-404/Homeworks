import { useContext, useState } from "react";
import { AuthContext } from "../Context/AuthContext";
import { TasksContext } from "../Context/TasksContext";
import FormularioTarea from "../Components/Tasks/FormularioTarea";
import ListaTareas from "../Components/Tasks/ListaTareas";
import type { Tarea } from "../Models/Tarea";

export default function TasksPage() {
  const [tareaEnEdicion, setTareaEnEdicion] = useState(null as Tarea | null);

  const { usuario, cerrarSesion } = useContext(AuthContext);
  const { tareas, cargando, mensajeError } = useContext(TasksContext);

  function seleccionarEdicion(tarea: Tarea) {
    setTareaEnEdicion(tarea);
  }

  function limpiarEdicion() {
    setTareaEnEdicion(null);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task App</h1>

      <p><strong>Usuario actual:</strong> {usuario?.email}</p>

      <button onClick={cerrarSesion}>Logout</button>

      <hr />

      <FormularioTarea
        tareaEnEdicion={tareaEnEdicion}
        limpiarEdicion={limpiarEdicion}
      />

      <hr />

      <h2>Lista de tareas</h2>

      {cargando && <p>Cargando tareas...</p>}
      {mensajeError && <p>{mensajeError}</p>}

      {!cargando && (
        <ListaTareas
          tareas={tareas}
          seleccionarEdicion={seleccionarEdicion}
        />
      )}
    </div>
  );
}