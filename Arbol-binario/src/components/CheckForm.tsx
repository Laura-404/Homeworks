import { useState } from "react";
import BinaryTree from "../models/BinaryTree";
import { checkValueInTree } from "../models/TreeUtils";

interface CheckFormProps {
  tree: BinaryTree;
}

function CheckForm({ tree }: CheckFormProps) {
  const [numero, setNumero] = useState<number>(0);
  const [resultado, setResultado] = useState<boolean | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const existe = checkValueInTree(tree.root, numero);
    setResultado(existe);

    console.log(`Buscar ${numero}:`, existe);
  };

  return (
    <form onSubmit={handleSubmit} className="bloque">
      <h2>Buscar valor</h2>

      <div className="campo">
        <label>Número a validar</label>
        <input
          type="number"
          placeholder="10"
          value={numero}
          onChange={(e) => setNumero(Number(e.target.value))}
        />
      </div>

      <div className="botones">
        <button type="submit">Validar</button>
      </div>

      {resultado !== null && (
        <p className={resultado ? "texto-verde" : "texto-rojo"}>
          {resultado
            ? `El valor ${numero} está en el árbol`
            : `El valor ${numero} NO está en el árbol`}
        </p>
      )}
    </form>
  );
}

export default CheckForm;