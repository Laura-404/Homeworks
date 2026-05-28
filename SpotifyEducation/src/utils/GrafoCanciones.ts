import type { Cancion } from "../models/Cancion";

export class GrafoCanciones {
  listaAdyacencia: { [cancion: string]: string[] };

  constructor() {
    this.listaAdyacencia = {};
  }

  agregarCancion(titulo: string): void {
    if (!this.listaAdyacencia[titulo]) {
      this.listaAdyacencia[titulo] = [];
    }
  }

  conectarCanciones(cancionA: string, cancionB: string): void {
    this.agregarCancion(cancionA);
    this.agregarCancion(cancionB);

    if (!this.listaAdyacencia[cancionA].includes(cancionB)) {
      this.listaAdyacencia[cancionA].push(cancionB);
    }

    if (!this.listaAdyacencia[cancionB].includes(cancionA)) {
      this.listaAdyacencia[cancionB].push(cancionA);
    }
  }

  conectarPorGenero(canciones: Cancion[]): void {
    for (let i = 0; i < canciones.length; i++) {
      for (let j = i + 1; j < canciones.length; j++) {
        if (canciones[i].genero === canciones[j].genero) {
          this.conectarCanciones(canciones[i].titulo, canciones[j].titulo);
        }
      }
    }
  }

  obtenerRecomendaciones(titulo: string): string[] {
    if (!this.listaAdyacencia[titulo]) {
      return [];
    }

    return this.listaAdyacencia[titulo];
  }
}