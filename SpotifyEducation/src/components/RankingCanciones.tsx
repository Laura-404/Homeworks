import type { Cancion } from "../models/Cancion";

interface Props {
  cancionesTop: Cancion[];
}

export function RankingCanciones(props: Props) {
  return (
    <section className="card">
      <h2>TOP canciones populares</h2>

      <div className="ranking">
        {props.cancionesTop.map((cancion, indice) => (
          <div className="ranking-item" key={cancion.id}>
            <span className="posicion">#{indice + 1}</span>

            <div>
              <h3>{cancion.titulo}</h3>
              <p>{cancion.artista}</p>
              <span>{cancion.genero}</span>
              <span> - {cancion.reproducciones} reproducciones</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}