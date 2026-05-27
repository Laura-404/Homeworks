import type { Producto } from "../models/Producto";
import { TrieNode } from "../models/TrieNode";
import { MaxHeap } from "./MaxHeap";

export class Trie {
  root: TrieNode;

  constructor() {
    this.root = new TrieNode(null);
  }

  insert(nombre: string, popularidad: number): void {
    let nodoActual = this.root;

    for (let i = 0; i < nombre.length; i++) {
      const letra = nombre[i].toLowerCase();

      if (!nodoActual.children[letra]) {
        nodoActual.children[letra] = new TrieNode(letra);
      }

      nodoActual = nodoActual.children[letra];
    }

    nodoActual.isEndOfWord = true;
    nodoActual.product = {
      name: nombre,
      popularity: popularidad,
    };
  }

  buscarNodoPorPrefijo(prefijo: string): TrieNode | null {
    let nodoActual = this.root;

    for (let i = 0; i < prefijo.length; i++) {
      const letra = prefijo[i].toLowerCase();

      if (!nodoActual.children[letra]) {
        return null;
      }

      nodoActual = nodoActual.children[letra];
    }

    return nodoActual;
  }

  recolectarProductos(nodo: TrieNode, productos: Producto[]): void {
    if (nodo.isEndOfWord && nodo.product !== null) {
      productos.push(nodo.product);
    }

    for (const letra in nodo.children) {
      this.recolectarProductos(nodo.children[letra], productos);
    }
  }

  searchTopK(prefijo: string, k: number): Producto[] {
    const nodoPrefijo = this.buscarNodoPorPrefijo(prefijo);

    if (nodoPrefijo === null) {
      return [];
    }

    const productosEncontrados: Producto[] = [];

    this.recolectarProductos(nodoPrefijo, productosEncontrados);

    const heap = new MaxHeap();

    for (let i = 0; i < productosEncontrados.length; i++) {
      heap.push(productosEncontrados[i]);
    }

    const resultado: Producto[] = [];

    for (let i = 0; i < k; i++) {
      const producto = heap.pop();

      if (producto !== null) {
        resultado.push(producto);
      }
    }

    return resultado;
  }
}