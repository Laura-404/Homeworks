import Node from "./node";

class BinaryTree {
  root: Node | null;

  constructor() {
    this.root = null;
  }

  insertar(valor: number): void {
    const nuevoNodo = new Node(valor);

    if (this.root === null) {
      this.root = nuevoNodo;
      return;
    }

    let actual = this.root;

    while (actual !== null) {
      if (valor === actual.value) {
        return;
      }

      if (valor < actual.value) {
        if (actual.left === null) {
          actual.left = nuevoNodo;
          return;
        }
        actual = actual.left;
      } else {
        if (actual.right === null) {
          actual.right = nuevoNodo;
          return;
        }
        actual = actual.right;
      }
    }
  }

  inOrder(nodo: Node | null = this.root): number[] {
    if (nodo === null) return [];
    return [...this.inOrder(nodo.left), nodo.value, ...this.inOrder(nodo.right)];
  }

  preOrder(nodo: Node | null = this.root): number[] {
    if (nodo === null) return [];
    return [nodo.value, ...this.preOrder(nodo.left), ...this.preOrder(nodo.right)];
  }

  postOrder(nodo: Node | null = this.root): number[] {
    if (nodo === null) return [];
    return [...this.postOrder(nodo.left), ...this.postOrder(nodo.right), nodo.value];
  }
}

export default BinaryTree;