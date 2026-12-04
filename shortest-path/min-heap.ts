export class MinHeap {
  heap: [string, number][] = [];

  push(value: [string, number]): void {
    this.heap.push(value);

    let index = this.heap.length - 1;

    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);

      if (this.heap[parent]![1] <= this.heap[index]![1]) {
        break;
      }

      [this.heap[parent]!, this.heap[index]!] = [
        this.heap[index]!,
        this.heap[parent]!,
      ];

      index = parent;
    }
  }

  pop(): [string, number] | undefined {
    if (this.heap.length === 0) {
      return undefined;
    }

    const top = this.heap[0];
    const last = this.heap.pop()!;

    if (this.heap.length === 0) {
      return top;
    }

    this.heap[0] = last;

    let index = 0;

    while (true) {
      const leftChild = 2 * index + 1;
      const rightChild = 2 * index + 2;

      if (leftChild >= this.heap.length) {
        break;
      }

      let smallerChild = leftChild;

      if (
        rightChild < this.heap.length &&
        this.heap[rightChild]![1] < this.heap[smallerChild]![1]
      ) {
        smallerChild = rightChild;
      }

      if (this.heap[index]![1] <= this.heap[smallerChild]![1]) {
        break;
      }

      [this.heap[index], this.heap[smallerChild]] = [
        this.heap[smallerChild]!,
        this.heap[index]!,
      ];

      index = smallerChild;
    }

    return top;
  }

  peek(): [string, number] | undefined {
    return this.heap[0];
  }

  size(): number {
    return this.heap.length;
  }
}
