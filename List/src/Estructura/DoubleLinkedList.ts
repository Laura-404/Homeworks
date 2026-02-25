class DoublyNode<T> {
  value: T
  next: DoublyNode<T> | null = null
  prev: DoublyNode<T> | null = null

  constructor(value: T) {
    this.value = value
  }
}

export class DoublyLinkedList<T> {
  head: DoublyNode<T> | null = null
  tail: DoublyNode<T> | null = null
  current: DoublyNode<T> | null = null

  append(value: T) {
    const newNode = new DoublyNode(value)

    if (!this.head) {
      this.head = newNode
      this.tail = newNode
      this.current = newNode
    } else {
      newNode.prev = this.tail
      this.tail!.next = newNode
      this.tail = newNode
      this.current = newNode
    }
  }

  goBack() {
    if (this.current?.prev) {
      this.current = this.current.prev
    }
  }

  goForward() {
    if (this.current?.next) {
      this.current = this.current.next
    }
  }

  getCurrent() {
    return this.current?.value
  }
}