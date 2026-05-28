import { useState } from "react";

interface Props {
  obtenerSugerencias: (prefijo: string) => string[];
  buscarCancion: (titulo: string) => boolean;
}

export function BuscadorCanciones(props: Props) {
  const [textoBusqueda, setTextoBusqueda] = useState("");
  const [sugerencias, setSugerencias] = useState([""]);
  const [mensaje, setMensaje] = useState("");

  function manejarCambio(valor: string): void {
    setTextoBusqueda(valor);

    const nuevasSugerencias = props.obtenerSugerencias(valor);
    setSugerencias(nuevasSugerencias);

    setMensaje("");
  }

  function verificarCancion(): void {
    const existe = props.buscarCancion(textoBusqueda);

    if (existe) {
      setMensaje("La canción existe en la plataforma.");
    } else {
      setMensaje("La canción no existe en la plataforma.");
    }
  }

  return (
    <section className="card">
      <h2>Buscador predictivo</h2>

      <div className="buscador">
        <input
          type="text"
          placeholder="Escribe el nombre de una canción"
          value={textoBusqueda}
          onChange={(event) => manejarCambio(event.target.value)}
        />

        <button onClick={verificarCancion}>Buscar</button>
      </div>

      {mensaje && <p className="mensaje">{mensaje}</p>}

      {sugerencias.length > 0 && sugerencias[0] !== "" && (
        <div className="sugerencias">
          <h3>Sugerencias</h3>

          <ul>
            {sugerencias.map((sugerencia) => (
              <li key={sugerencia}>{sugerencia}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}