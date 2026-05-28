import type { Cancion } from "../models/Cancion";

export class MaxHeapCanciones {
  canciones: Cancion[];

  constructor() {
    this.canciones = [];
  }

  insertar(cancion: Cancion): void {
    this.canciones.push(cancion);
    this.percolateUp(this.canciones.length - 1);
  }

  obtenerTop(cantidad: number): Cancion[] {
    const copiaHeap = new MaxHeapCanciones();

    for (let i = 0; i < this.canciones.length; i++) {
      copiaHeap.insertar(this.canciones[i]);
    }

    const topCanciones: Cancion[] = [];

    for (let i = 0; i < cantidad; i++) {
      const cancion = copiaHeap.extraerMaximo();

      if (cancion) {
        topCanciones.push(cancion);
      }
    }

    return topCanciones;
  }

  private extraerMaximo(): Cancion | null {
    if (this.canciones.length === 0) {
      return null;
    }

    if (this.canciones.length === 1) {
      return this.canciones.pop() || null;
    }

    const cancionMayor = this.canciones[0];
    const ultimaCancion = this.canciones.pop();

    if (ultimaCancion) {
      this.canciones[0] = ultimaCancion;
      this.percolateDown(0);
    }

    return cancionMayor;
  }

  private percolateUp(indice: number): void {
    let indiceActual = indice;

    while (indiceActual > 0) {
      const indicePadre = Math.floor((indiceActual - 1) / 2);

      if (
        this.canciones[indiceActual].reproducciones <=
        this.canciones[indicePadre].reproducciones
      ) {
        break;
      }

      this.swap(indiceActual, indicePadre);
      indiceActual = indicePadre;
    }
  }

  private percolateDown(indice: number): void {
    let indiceActual = indice;

    while (true) {
      const indiceIzquierdo = indiceActual * 2 + 1;
      const indiceDerecho = indiceActual * 2 + 2;
      let indiceMayor = indiceActual;

      if (
        indiceIzquierdo < this.canciones.length &&
        this.canciones[indiceIzquierdo].reproducciones >
          this.canciones[indiceMayor].reproducciones
      ) {
        indiceMayor = indiceIzquierdo;
      }

      if (
        indiceDerecho < this.canciones.length &&
        this.canciones[indiceDerecho].reproducciones >
          this.canciones[indiceMayor].reproducciones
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

  private swap(indiceA: number, indiceB: number): void {
    const temporal = this.canciones[indiceA];
    this.canciones[indiceA] = this.canciones[indiceB];
    this.canciones[indiceB] = temporal;
  }
}