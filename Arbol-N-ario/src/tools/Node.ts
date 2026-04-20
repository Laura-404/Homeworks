import type { MenuType } from "../models/MenuType";

class Node {
  value: MenuType;
  children: Node[];

  constructor(value: MenuType) {
    this.value = value;
    this.children = [];
  }

  agregarHijo(hijo: Node) {
    this.children.push(hijo);
  }

  esHoja() {
    return this.children.length === 0;
  }
}

export default Node;