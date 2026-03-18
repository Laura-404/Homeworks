import type { Libro } from "../Models/Libro";

export class Stack {
  items: Libro[];

  constructor() {
    this.items = [];
  }

  push(libro: Libro) {
    this.items.push(libro);
  }
  
  peek(): Libro | null {
    return this.items.length > 0
      ? this.items[this.items.length - 1]
      : null;
  }

  size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  obtenerElementos(): Libro[] {
    return [...this.items].reverse();
  }
}