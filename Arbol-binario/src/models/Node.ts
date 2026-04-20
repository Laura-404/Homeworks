class Node {
  value: number;
  left: Node | null;
  right: Node | null;

  constructor(value: number) {
    this.value = value;
    this.left = null;
    this.right = null;
  }

  esHoja(): boolean {
    return this.left === null && this.right === null;
  }
}

export default Node;