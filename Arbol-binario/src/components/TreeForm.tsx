import { useState } from "react";
import BinaryTree from "../models/BinaryTree";
import { stringToTree } from "../models/TreeUtils";

interface TreeFormProps {
  setTree: (tree: BinaryTree) => void;
  setResultado: (resultado: string) => void;
}

function TreeForm({ setTree, setResultado }: TreeFormProps) {
  const [numeros, setNumeros] = useState("");

  const handleClick = (tipo: "preorder" | "inorder" | "postorder") => {
    const nuevoArbol = stringToTree(numeros);
    setTree(nuevoArbol);

    let salida = "";

    switch (tipo) {
      case "preorder":
        salida = nuevoArbol.preOrder().join(" ");
        console.log("PreOrder:", salida);
        break;
      case "inorder":
        salida = nuevoArbol.inOrder().join(" ");
        console.log("InOrder:", salida);
        break;
      case "postorder":
        salida = nuevoArbol.postOrder().join(" ");
        console.log("PostOrder:", salida);
        break;
    }

    setResultado(salida);
  };

  return (
    <div className="bloque">
      <h2>Crear árbol</h2>

      <div className="campo">
        <label>Números</label>
        <input
          type="text"
          placeholder="10 12 3 5 17"
          value={numeros}
          onChange={(e) => setNumeros(e.target.value)}
        />
      </div>

      <div className="botones">
        <button type="button" onClick={() => handleClick("preorder")}>
          PreOrder
        </button>

        <button type="button" onClick={() => handleClick("inorder")}>
          InOrder
        </button>

        <button type="button" onClick={() => handleClick("postorder")}>
          PostOrder
        </button>
      </div>
    </div>
  );
}

export default TreeForm;