import BinaryTree from "../models/BinaryTree";
import CheckForm from "./CheckForm";
import TreeView from "./TreeView";

interface TreeOutputProps {
  resultado: string;
  tree: BinaryTree;
}

function TreeOutput({ resultado, tree }: TreeOutputProps) {
  return (
    <div className="bloque">
      <h2>Salida</h2>

      {resultado ? (
        <p>
          <strong>Resultado:</strong> {resultado}
        </p>
      ) : (
        <p>No hay recorrido aún</p>
      )}

      <CheckForm tree={tree} />

      <TreeView root={tree.root} />
    </div>
  );
}

export default TreeOutput;