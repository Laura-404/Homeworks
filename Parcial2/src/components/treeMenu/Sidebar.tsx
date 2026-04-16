import { Nodo } from "../../models/NaryTree/Node";

type Props = {
  nodo: Nodo;
  seleccionarNodo: (id: string) => void;
  nodoSeleccionadoId: string;
};

export default function Sidebar({
  nodo,
  seleccionarNodo,
  nodoSeleccionadoId,
}: Props) {
  const seleccionado = nodo.id === nodoSeleccionadoId;

  return (
    <div className="tree-node">
      <div
        onClick={() => seleccionarNodo(nodo.id)}
        className={`tree-node-label ${seleccionado ? "selected" : ""}`}
      >
        {nodo.tipo === "carpeta" ? "📁" : "📄"} {nodo.nombre}
      </div>

      {nodo.hijos.length > 0 && (
        <div className="tree-children">
          {nodo.hijos.map((hijo) => (
            <Sidebar
              key={hijo.id}
              nodo={hijo}
              seleccionarNodo={seleccionarNodo}
              nodoSeleccionadoId={nodoSeleccionadoId}
            />
          ))}
        </div>
      )}
    </div>
  );
}