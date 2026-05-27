import type { Producto } from "./Producto";

export class TrieNode {
  value: string | null;
  children: { [key: string]: TrieNode };
  isEndOfWord: boolean;
  product: Producto | null;

  constructor(value: string | null) {
    this.value = value;
    this.children = {};
    this.isEndOfWord = false;
    this.product = null;
  }
}