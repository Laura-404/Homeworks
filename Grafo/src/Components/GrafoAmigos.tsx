import { useState } from "react";
import { Graph } from "react-d3-graph";
import { ciudades, personas } from "../Data/datosGrafo";
import {
  buscarPersonasPorCiudad,
  crearDatosDelGrafo,
  obtenerNombreCiudad,
} from "../Utils/grafoUtils";

function GrafoAmigos() {
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState("cali");

  const datosGrafo = crearDatosDelGrafo(personas, ciudades);

  const personasDeLaCiudad = buscarPersonasPorCiudad(
    personas,
    ciudades,
    ciudadSeleccionada
  );

  const nombreCiudad = obtenerNombreCiudad(ciudades, ciudadSeleccionada);

  const configuracionGrafo = {
    nodeHighlightBehavior: true,
    directed: false,
    height: 500,
    width: 800,
    node: {
      labelProperty: "nombre",
      highlightStrokeColor: "blue",
      fontSize: 14,
    },
    link: {
      highlightColor: "lightblue",
    },
  };

  return (
    <div className="contenedor-grafo">
      <h1>Grafo de amigos y ciudades</h1>

      <p>
        Cada persona es un nodo, cada ciudad también es un nodo, y cada enlace
        representa dónde vive una persona.
      </p>

      <section className="seccion-consulta">
        <h2>Consultar personas por ciudad</h2>

        <select
          value={ciudadSeleccionada}
          onChange={(event) => setCiudadSeleccionada(event.target.value)}
        >
          {ciudades.map((ciudad) => (
            <option key={ciudad.id} value={ciudad.id}>
              {ciudad.nombre}
            </option>
          ))}
        </select>

        <h3>Personas que viven en {nombreCiudad}</h3>

        {personasDeLaCiudad.length > 0 ? (
          <ul>
            {personasDeLaCiudad.map((persona) => (
              <li key={persona.id}>
                {persona.nombre}, {persona.edad} años
              </li>
            ))}
          </ul>
        ) : (
          <p>No hay personas registradas en esta ciudad.</p>
        )}
      </section>

      <section className="seccion-grafo">
        <h2>Visualización del grafo</h2>

        <Graph
          id="grafo-amigos-ciudades"
          data={datosGrafo}
          config={configuracionGrafo}
        />
      </section>
    </div>
  );
}

export default GrafoAmigos;