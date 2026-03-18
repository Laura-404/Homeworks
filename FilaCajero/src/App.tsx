import { useState } from 'react'
import type { Persona } from "./Models/Persona";
import { Fila } from "./Componentes/Fila";
import FormularioPersona from "./Componentes/FormularioPersona";
import './App.css'

function App() {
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

  const [personas, setPersonas] = useState<Persona[]>(fila.obtenerPersonas());

  const agregarPersona = (persona: Persona) => {
    fila.enqueue(persona);
    setPersonas(fila.obtenerPersonas());
  };

  const personasOrdenadas = [...personas].sort((a, b) => {
    return new Date(a.fechaLlegada).getTime() - new Date(b.fechaLlegada).getTime();
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Fila de Personas en ATM</h1>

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

export default App;