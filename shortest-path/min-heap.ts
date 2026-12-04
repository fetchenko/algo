type HeapEntry = [node: string, priority: number];

export class MinHeap {
  readonly heap: HeapEntry[] = [];

  size(): number {
    return this.heap.length;
  }

  peek(): HeapEntry | undefined {
    return this.heap[0];
  }

  push(entry: HeapEntry): void {
    this.heap.push(entry);
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): HeapEntry | undefined {
    if (this.heap.length === 0) {
      return undefined;
    }

    const minimum = this.heap[0]!;
    const last = this.heap.pop()!;

    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.sinkDown(0);
    }

    return minimum;
  }

  private bubbleUp(index: number): void {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);

      if (this.heap[parentIndex]![1] <= this.heap[index]![1]) {
        break;
      }

      [this.heap[parentIndex], this.heap[index]] = [
        this.heap[index]!,
        this.heap[parentIndex]!,
      ];

      index = parentIndex;
    }
  }

  private sinkDown(index: number): void {
    const length = this.heap.length;

    while (true) {
      const leftIndex = index * 2 + 1;
      const rightIndex = index * 2 + 2;
      let smallestIndex = index;

      if (
        leftIndex < length &&
        this.heap[leftIndex]![1] < this.heap[smallestIndex]![1]
      ) {
        smallestIndex = leftIndex;
      }

      if (
        rightIndex < length &&
        this.heap[rightIndex]![1] < this.heap[smallestIndex]![1]
      ) {
        smallestIndex = rightIndex;
      }

      if (smallestIndex === index) {
        return;
      }

      [this.heap[index], this.heap[smallestIndex]] = [
        this.heap[smallestIndex]!,
        this.heap[index]!,
      ];

      index = smallestIndex;
    }
  }
}
