import { Nodo } from "./Node";

export class ArbolNario {
  raiz: Nodo | null;

  constructor() {
    this.raiz = null;
  }

  setRaiz(nodo: Nodo) {
    this.raiz = nodo;
  }

  buscarNodo(id: string, actual: Nodo | null): Nodo | null {
    if (!actual) return null;

    if (actual.id === id) return actual;

    for (let hijo of actual.hijos) {
      const encontrado = this.buscarNodo(id, hijo);
      if (encontrado) return encontrado;
    }

    return null;
  }

  agregarNodo(idPadre: string, nuevo: Nodo) {
    if (!this.raiz) return;

    const padre = this.buscarNodo(idPadre, this.raiz);

    if (padre) {
      padre.agregarHijo(nuevo);
    }
  }
}