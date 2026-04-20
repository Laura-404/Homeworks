import Node from "../models/node";

export const TransformToD3 = (nodo: Node | null): any => {
  if (nodo === null) return null;

  const hijos = [];

  if (nodo.left) {
    hijos.push(TransformToD3(nodo.left));
  }

  if (nodo.right) {
    hijos.push(TransformToD3(nodo.right));
  }

  return {
    name: String(nodo.value),
    children: hijos,
  };
};