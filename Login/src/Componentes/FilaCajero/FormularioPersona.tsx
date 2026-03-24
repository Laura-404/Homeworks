import { useState } from "react";
import type { Persona } from "../../Models/Persona";

interface Props {
  agregarPersona: (persona: Persona) => void;
}

export default function FormularioPersona({ agregarPersona }: Props) {
  const [nombre, setNombre] = useState("");
  const [montoRetiro, setMontoRetiro] = useState("");

  const generarFechaAleatoria = () => {
    const ahora = new Date();
    const minutosAleatorios = Math.floor(Math.random() * 500);
    const fecha = new Date(ahora.getTime() - minutosAleatorios * 60000);

    return fecha.toISOString();
  };

  const manejarSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nuevaPersona: Persona = {
      nombre: nombre,
      montoRetiro: Number(montoRetiro),
      fechaLlegada: generarFechaAleatoria(),
    };

    agregarPersona(nuevaPersona);

    setNombre("");
    setMontoRetiro("");
  };

  return (
    <form onSubmit={manejarSubmit}>
      <h2>Agregar Persona</h2>

      <div>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <div>
        <input
          type="number"
          placeholder="Monto de retiro"
          value={montoRetiro}
          onChange={(e) => setMontoRetiro(e.target.value)}
        />
      </div>

      <button type="submit">Agregar a la fila</button>
    </form>
  );
}