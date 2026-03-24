import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import type { Persona } from "../Models/Persona";
import { Fila } from "../Estructuras/Fila";
import FormularioPersona from "../Componentes/FilaCajero/FormularioPersona";

export default function FilaCajeroPage() {
  const { usuario, cerrarSesion } = useContext(AuthContext);
  const navegar = useNavigate();

  const [fila] = useState(() => {
    const nuevaFila = new Fila();

    nuevaFila.enqueue({
      nombre: "Laura",
      montoRetiro: 100000,
      fechaLlegada: "2026-03-18T08:20:00.000Z",
    });

    nuevaFila.enqueue({
      nombre: "Lucas",
      montoRetiro: 50000,
      fechaLlegada: "2026-03-18T08:05:00.000Z",
    });

    nuevaFila.enqueue({
      nombre: "Alex",
      montoRetiro: 200000,
      fechaLlegada: "2026-03-18T08:40:00.000Z",
    });

    return nuevaFila;
  });

  const [personas, setPersonas] = useState(fila.obtenerPersonas());

  const agregarPersona = (persona: Persona) => {
    fila.enqueue(persona);
    setPersonas(fila.obtenerPersonas());
  };

  const personasOrdenadas = [...personas].sort((a, b) => {
    return new Date(a.fechaLlegada).getTime() - new Date(b.fechaLlegada).getTime();
  });

  function manejarLogout() {
    cerrarSesion();
    navegar("/", { replace: true });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Challenge 5 - Fila de Personas en ATM</h1>

      <p><strong>Usuario actual:</strong> {usuario?.correo}</p>

      <button onClick={manejarLogout}>Logout</button>

      <div style={{ marginTop: "15px", marginBottom: "20px" }}>
        <Link to="/stack-libros">Ir a StackLibros</Link>
      </div>

      <FormularioPersona agregarPersona={agregarPersona} />

      <h2 style={{ marginTop: "40px" }}>Personas en la fila</h2>

      {personasOrdenadas.map((persona, index) => (
        <div
          key={index}
          style={{
            border: "1px solid black",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <p><strong>Nombre:</strong> {persona.nombre}</p>
          <p><strong>Monto de retiro:</strong> {persona.montoRetiro}</p>
          <p><strong>Fecha de llegada:</strong> {new Date(persona.fechaLlegada).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}