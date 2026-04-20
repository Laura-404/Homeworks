import BinaryTree from "./BinaryTree";
import Node from "./node";
import { parseNumbers } from "../utils/parsenumbers";

export const stringToTree = (texto: string): BinaryTree => {
  const arbol = new BinaryTree();
  const numeros = parseNumbers(texto);

  for (const numero of numeros) {
    arbol.insertar(numero);
  }

  return arbol;
};

export const checkValueInTree = (
  nodo: Node | null,
  valorBuscado: number
): boolean => {
  if (nodo === null) return false;

  if (valorBuscado === nodo.value) return true;

  if (valorBuscado < nodo.value) {
    return checkValueInTree(nodo.left, valorBuscado);
  }

  return checkValueInTree(nodo.right, valorBuscado);
};