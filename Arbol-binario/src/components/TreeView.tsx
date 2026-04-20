import Tree from "react-d3-tree";
import Node from "../models/node";
import { TransformToD3 } from "../utils/TransformToD3";

interface TreeViewProps {
  root: Node | null;
}

function TreeView({ root }: TreeViewProps) {
  const data = TransformToD3(root);

  if (!data) {
    return <p>No hay árbol aún</p>;
  }

  return (
    <div className="contenedor-arbol">
      <Tree data={data} orientation="vertical" pathFunc="diagonal" />
    </div>
  );
}

export default TreeView;