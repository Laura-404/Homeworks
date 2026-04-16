export class Nodo {
  id: string;
  nombre: string;
  tipo: string;
  correoCreador: string;
  hijos: Nodo[];

  constructor(id: string, nombre: string, tipo: string, correo: string) {
    this.id = id;
    this.nombre = nombre;
    this.tipo = tipo;
    this.correoCreador = correo;
    this.hijos = [];
  }

  esCarpeta() {
    return this.tipo === "carpeta";
  }

  agregarHijo(nuevo: Nodo) {
    if (!this.esCarpeta()) {
      console.log("No se pueden agregar hijos a un archivo");
      return;
    }
    this.hijos.push(nuevo);
  }
}