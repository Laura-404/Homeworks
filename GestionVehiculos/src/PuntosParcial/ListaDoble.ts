import { Node } from "./Node"

export class ListaDoble {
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
      newNode.prev = this.tail
      this.tail = newNode
    }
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