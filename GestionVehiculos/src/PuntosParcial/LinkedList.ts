import { Node } from "./Node"

export class ListaEnlazada {

  head: Node | null
  tail: Node | null

  constructor() {
    this.head = null
    this.tail = null
  }

  append(value: any) {

    const newNode = new Node(value)

    if (this.head === null) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail!.next = newNode
      this.tail = newNode
    }
  }

  remove(vehiculo: any) {

    let current = this.head
    let previous: Node | null = null

    while (current !== null) {
      if (current.value.placa === vehiculo.placa) {
        if (previous === null) {
          this.head = current.next
        } else {
          previous.next = current.next
        }
        return current.value
      }

      previous = current
      current = current.next
    }

    return null
  }

  getAll() {
    const datos = []
    let current = this.head

    while (current !== null) {
      datos.push(current.value)
      current = current.next
    }
    return datos
  }

}