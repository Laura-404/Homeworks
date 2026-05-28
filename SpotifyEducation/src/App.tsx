import { useState } from "react";
import { ModalAgregarCancion } from "./components/ModalAgregarCancion";
import { BuscadorCanciones } from "./components/BuscadorCanciones";
import { RankingCanciones } from "./components/RankingCanciones";
import { Recomendaciones } from "./components/Recomendaciones";
import { usePlataformaMusica } from "./hooks/useSpotify";
import "./styles/spotify.scss";

function App() {
  const [modalAbierto, setModalAbierto] = useState(false);

  const {
    canciones,
    agregarCancion,
    buscarCancion,
    obtenerSugerencias,
    obtenerTopCanciones,
    obtenerRecomendaciones,
  } = usePlataformaMusica();

  const cancionesTop = obtenerTopCanciones(5);

  function abrirModal(): void {
    setModalAbierto(true);
  }

  function cerrarModal(): void {
    setModalAbierto(false);
  }

  return (
    <main className="app">
      <header className="header">
        <h1>Mini Spotify Educativo</h1>
        <p>Buscador, ranking y recomendaciones usando estructuras de datos.</p>

        <button className="boton-agregar" onClick={abrirModal}>
          + Agregar canción
        </button>
      </header>

      <div className="dashboard">
        <BuscadorCanciones
          buscarCancion={buscarCancion}
          obtenerSugerencias={obtenerSugerencias}
        />

        <RankingCanciones cancionesTop={cancionesTop} />

        <Recomendaciones
          canciones={canciones}
          obtenerRecomendaciones={obtenerRecomendaciones}
        />
      </div>

      <ModalAgregarCancion
        estaAbierto={modalAbierto}
        cerrarModal={cerrarModal}
        agregarCancion={agregarCancion}
      />
    </main>
  );
}

export default App;