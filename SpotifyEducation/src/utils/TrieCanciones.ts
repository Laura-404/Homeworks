class NodoTrie {
  value: string;
  children: { [letra: string]: NodoTrie };
  isEndOfWord: boolean;
  tituloCompleto: string;

  constructor(value: string) {
    this.value = value;
    this.children = {};
    this.isEndOfWord = false;
    this.tituloCompleto = "";
  }
}

export class TrieCanciones {
  root: NodoTrie;

  constructor() {
    this.root = new NodoTrie("");
  }

  insertar(titulo: string): void {
    let nodoActual = this.root;
    const tituloNormalizado = titulo.toLowerCase();

    for (let i = 0; i < tituloNormalizado.length; i++) {
      const letra = tituloNormalizado[i];

      if (!nodoActual.children[letra]) {
        nodoActual.children[letra] = new NodoTrie(letra);
      }

      nodoActual = nodoActual.children[letra];
    }

    nodoActual.isEndOfWord = true;
    nodoActual.tituloCompleto = titulo;
  }

  buscar(titulo: string): boolean {
    let nodoActual = this.root;
    const tituloNormalizado = titulo.toLowerCase();

    for (let i = 0; i < tituloNormalizado.length; i++) {
      const letra = tituloNormalizado[i];

      if (!nodoActual.children[letra]) {
        return false;
      }

      nodoActual = nodoActual.children[letra];
    }

    return nodoActual.isEndOfWord;
  }

  obtenerSugerencias(prefijo: string): string[] {
    let nodoActual = this.root;
    const prefijoNormalizado = prefijo.toLowerCase();

    if (prefijoNormalizado.trim() === "") {
      return [];
    }

    for (let i = 0; i < prefijoNormalizado.length; i++) {
      const letra = prefijoNormalizado[i];

      if (!nodoActual.children[letra]) {
        return [];
      }

      nodoActual = nodoActual.children[letra];
    }

    const sugerencias: string[] = [];
    this.recorrerDesdeNodo(nodoActual, sugerencias);

    return sugerencias;
  }

  private recorrerDesdeNodo(nodo: NodoTrie, sugerencias: string[]): void {
    if (nodo.isEndOfWord) {
      sugerencias.push(nodo.tituloCompleto);
    }

    for (const letra in nodo.children) {
      this.recorrerDesdeNodo(nodo.children[letra], sugerencias);
    }
  }
}