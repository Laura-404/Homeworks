import { Node } from "./Node"

export class ListaCircularDoble {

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

      newNode.next = newNode
      newNode.prev = newNode
    } else {
      newNode.prev = this.tail
      newNode.next = this.head

      this.tail!.next = newNode
      this.head.prev = newNode

      this.tail = newNode
    }
  }

  getAll(): any[] {
    const datos: any[] = []
    if (this.head === null) return datos
    let current: Node | null = this.head
    do {
      datos.push(current!.value)
      current = current!.next
    } while (current !== this.head)

    return datos
  }

}