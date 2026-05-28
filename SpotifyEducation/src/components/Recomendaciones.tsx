import { useState } from "react";
import type { Cancion } from "../models/Cancion";

interface Props {
  canciones: Cancion[];
  obtenerRecomendaciones: (titulo: string) => string[];
}

export function Recomendaciones(props: Props) {
  const [cancionSeleccionada, setCancionSeleccionada] = useState(
    props.canciones[0]?.titulo || ""
  );

  const recomendaciones = props.obtenerRecomendaciones(cancionSeleccionada);

  return (
    <section className="card">
      <h2>Recomendaciones por género</h2>

      <select
        value={cancionSeleccionada}
        onChange={(event) => setCancionSeleccionada(event.target.value)}
      >
        {props.canciones.map((cancion) => (
          <option key={cancion.id} value={cancion.titulo}>
            {cancion.titulo} - {cancion.genero}
          </option>
        ))}
      </select>

      <div className="recomendaciones">
        <h3>Canciones relacionadas con:</h3>
        <p className="cancion-seleccionada">{cancionSeleccionada}</p>

        {recomendaciones.length > 0 ? (
          <ul>
            {recomendaciones.map((cancion) => (
              <li key={cancion}>{cancion}</li>
            ))}
          </ul>
        ) : (
          <p>No hay canciones del mismo género para recomendar.</p>
        )}
      </div>
    </section>
  );
}