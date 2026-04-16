import Sidebar from "../components/treeMenu/Sidebar";
import TreeMenuEndpoint from "./TreeMenuEndpoint";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import "../styles/tree.css";

export default function TreeMenu() {
  const {
    arbol,
    nombre,
    setNombre,
    nodoSeleccionadoId,
    setNodoSeleccionadoId,
    crearRaiz,
    crearElemento,
  } = TreeMenuEndpoint();

  const nodoSeleccionado = arbol.buscarNodo(nodoSeleccionadoId, arbol.raiz);

  const cerrarSesion = async () => {await signOut(auth);};

return (
  <div className="tree-container">

    <div className="tree-main">
      <div className="tree-panel">
        <h2>Árbol</h2>

        <div className="tree-controls">
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre"
          />

          {!arbol.raiz ? (
            <button onClick={crearRaiz}>
              Crear Carpeta Raíz
            </button>
          ) : (
            <>
              <div className="tree-botones">
                <button onClick={() => crearElemento("carpeta")}>
                  Crear Carpeta
                </button>

                <button onClick={() => crearElemento("archivo")}>
                  Crear Archivo
                </button>
              </div>

              <p className="tree-seleccionado">
                Nodo seleccionado:{" "}
                {nodoSeleccionado
                  ? `${nodoSeleccionado.nombre} (${nodoSeleccionado.tipo})`
                  : "Ninguno"}
              </p>
            </>
          )}

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>

    <div className="tree-sidebar">
      <h3>Explorador</h3>

      {arbol.raiz && (
        <Sidebar
          nodo={arbol.raiz}
          seleccionarNodo={setNodoSeleccionadoId}
          nodoSeleccionadoId={nodoSeleccionadoId}
        />
      )}
    </div>
  </div>
);
}