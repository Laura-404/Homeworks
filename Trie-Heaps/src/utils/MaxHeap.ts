import type { Producto } from "../models/Producto";

export class MaxHeap {
  productos: Producto[];

  constructor() {
    this.productos = [];
  }

  size(): number {
    return this.productos.length;
  }

  toArray(): Producto[] {
    return this.productos;
  }

  peek(): Producto | null {
    if (this.productos.length === 0) {
      return null;
    }

    return this.productos[0];
  }

  push(producto: Producto): void {
    this.productos.push(producto);
    this.percolateUp(this.productos.length - 1);
  }

  pop(): Producto | null {
    if (this.productos.length === 0) {
      return null;
    }

    if (this.productos.length === 1) {
      return this.productos.pop() || null;
    }

    const productoMayor = this.productos[0];

    this.productos[0] = this.productos[this.productos.length - 1];
    this.productos.pop();

    this.percolateDown(0);

    return productoMayor;
  }

  percolateUp(indice: number): void {
    let indiceActual = indice;

    while (indiceActual > 0) {
      const indicePadre = Math.floor((indiceActual - 1) / 2);

      if (
        this.productos[indiceActual].popularity <=
        this.productos[indicePadre].popularity
      ) {
        break;
      }

      this.swap(indiceActual, indicePadre);
      indiceActual = indicePadre;
    }
  }

  percolateDown(indice: number): void {
    let indiceActual = indice;

    while (true) {
      const indiceIzquierdo = 2 * indiceActual + 1;
      const indiceDerecho = 2 * indiceActual + 2;
      let indiceMayor = indiceActual;

      if (
        indiceIzquierdo < this.productos.length &&
        this.productos[indiceIzquierdo].popularity >
          this.productos[indiceMayor].popularity
      ) {
        indiceMayor = indiceIzquierdo;
      }

      if (
        indiceDerecho < this.productos.length &&
        this.productos[indiceDerecho].popularity >
          this.productos[indiceMayor].popularity
      ) {
        indiceMayor = indiceDerecho;
      }

      if (indiceMayor === indiceActual) {
        break;
      }

      this.swap(indiceActual, indiceMayor);
      indiceActual = indiceMayor;
    }
  }

  swap(indiceA: number, indiceB: number): void {
    const temporal = this.productos[indiceA];
    this.productos[indiceA] = this.productos[indiceB];
    this.productos[indiceB] = temporal;
  }
}