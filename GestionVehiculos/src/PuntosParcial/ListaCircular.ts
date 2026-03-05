import { Node } from "./Node"

export class ListaCircular {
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
    } else {
      this.tail!.next = newNode
      newNode.next = this.head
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