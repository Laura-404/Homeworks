import { Node } from "./Node"

export class LinkedList<T> {
  head: Node<T> | null = null
  tail: Node<T> | null = null
  length = 0

  append(value: T) {
    const newNode = new Node(value)

    if (!this.head) {
      this.head = newNode
      this.tail = newNode
    } else {
      this.tail!.next = newNode
      this.tail = newNode
    }

    this.length++
  }

  size() {
    return this.length
  }

  print() {
    let current = this.head
    const values = []

    while (current) {
      values.push(current.value)
      current = current.next
    }

    return values
  }
}