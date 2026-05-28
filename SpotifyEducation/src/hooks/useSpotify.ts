import { useMemo, useState } from "react";
import { cancionesBase } from "../data/canciones";
import type { Cancion } from "../models/Cancion";
import { TrieCanciones } from "../utils/TrieCanciones";
import { MaxHeapCanciones } from "../utils/MaxHeapCanciones";
import { GrafoCanciones } from "../utils/GrafoCanciones";

export function usePlataformaMusica() {
  const cancionesIniciales: Cancion[] = [...cancionesBase];
  const [listaCanciones, setListaCanciones] = useState(cancionesIniciales);

  const estructuras = useMemo(() => {
    const trie = new TrieCanciones();
    const heap = new MaxHeapCanciones();
    const grafo = new GrafoCanciones();

    for (let i = 0; i < listaCanciones.length; i++) {
      trie.insertar(listaCanciones[i].titulo);
      heap.insertar(listaCanciones[i]);
      grafo.agregarCancion(listaCanciones[i].titulo);
    }

    grafo.conectarPorGenero(listaCanciones);

    return {
      trie,
      heap,
      grafo,
    };
  }, [listaCanciones]);

  function agregarCancion(
    titulo: string,
    artista: string,
    genero: string,
    reproducciones: number
  ): void {
    const nuevaCancion: Cancion = {
      id: listaCanciones.length + 1,
      titulo,
      artista,
      genero,
      reproducciones,
    };

    setListaCanciones([...listaCanciones, nuevaCancion]);
  }

  function buscarCancion(titulo: string): boolean {
    return estructuras.trie.buscar(titulo);
  }

  function obtenerSugerencias(prefijo: string): string[] {
    return estructuras.trie.obtenerSugerencias(prefijo);
  }

  function obtenerTopCanciones(cantidad: number): Cancion[] {
    return estructuras.heap.obtenerTop(cantidad);
  }

  function obtenerRecomendaciones(titulo: string): string[] {
    return estructuras.grafo.obtenerRecomendaciones(titulo);
  }

  return {
    canciones: listaCanciones,
    agregarCancion,
    buscarCancion,
    obtenerSugerencias,
    obtenerTopCanciones,
    obtenerRecomendaciones,
  };
}