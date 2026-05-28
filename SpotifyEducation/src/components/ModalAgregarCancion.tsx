import { useState } from "react";

interface Props {
  estaAbierto: boolean;
  cerrarModal: () => void;
  agregarCancion: (
    titulo: string,
    artista: string,
    genero: string,
    reproducciones: number
  ) => void;
}

export function ModalAgregarCancion(props: Props) {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");
  const [genero, setGenero] = useState("");
  const [reproducciones, setReproducciones] = useState("");
  const [mensaje, setMensaje] = useState("");

  function manejarAgregarCancion(): void {
    if (
      titulo.trim() === "" ||
      artista.trim() === "" ||
      genero.trim() === "" ||
      reproducciones.trim() === ""
    ) {
      setMensaje("Todos los campos son obligatorios.");
      return;
    }

    if (Number(reproducciones) < 0) {
      setMensaje("Las reproducciones no pueden ser negativas.");
      return;
    }

    props.agregarCancion(titulo, artista, genero, Number(reproducciones));

    setTitulo("");
    setArtista("");
    setGenero("");
    setReproducciones("");
    setMensaje("");

    props.cerrarModal();
  }

  if (!props.estaAbierto) {
    return null;
  }

  return (
    <div className="modal-fondo">
      <div className="modal">
        <div className="modal-header">
          <h2>Agregar canción</h2>

          <button className="boton-cerrar" onClick={props.cerrarModal}>
            ×
          </button>
        </div>

        <div className="formulario-cancion">
          <input
            type="text"
            placeholder="Título"
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
          />

          <input
            type="text"
            placeholder="Artista"
            value={artista}
            onChange={(event) => setArtista(event.target.value)}
          />

          <input
            type="text"
            placeholder="Género"
            value={genero}
            onChange={(event) => setGenero(event.target.value)}
          />

          <input
            type="number"
            placeholder="Reproducciones"
            value={reproducciones}
            onChange={(event) => setReproducciones(event.target.value)}
          />

          {mensaje && <p className="mensaje">{mensaje}</p>}

          <button onClick={manejarAgregarCancion}>Guardar canción</button>
        </div>
      </div>
    </div>
  );
}