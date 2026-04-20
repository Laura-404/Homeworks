import { useState } from "react";
import BinaryTree from "../models/BinaryTree";
import TreeForm from "../components/TreeForm";
import TreeOutput from "../components/TreeOutput";

function TreePrinter() {
  const [tree, setTree] = useState(new BinaryTree());
  const [resultado, setResultado] = useState("");

  return (
    <div className="pagina">
      <h1>Tree Printer</h1>
      <p>Inserta números, recorre el árbol y visualízalo.</p>

      <TreeForm setTree={setTree} setResultado={setResultado} />
      <TreeOutput resultado={resultado} tree={tree} />
    </div>
  );
}

export default TreePrinter;