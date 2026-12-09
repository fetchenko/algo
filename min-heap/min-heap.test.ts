import { describe, expect, it } from "vitest";
import { MinHeap } from "./min-heap";

describe("MinHeap", () => {
  it("returns values in ascending priority order", () => {
    const heap = new MinHeap<[string, number]>((a, b) => a[1] - b[1]);

    heap.push(["A", 10]);
    heap.push(["B", 5]);
    heap.push(["C", 15]);
    heap.push(["D", 2]);
    heap.push(["E", 8]);

    expect(heap.pop()).toEqual(["D", 2]);
    expect(heap.pop()).toEqual(["B", 5]);
    expect(heap.pop()).toEqual(["E", 8]);
    expect(heap.pop()).toEqual(["A", 10]);
    expect(heap.pop()).toEqual(["C", 15]);
    expect(heap.pop()).toBeUndefined();
  });

  it("returns undefined when popping an empty heap", () => {
    const heap = new MinHeap();

    expect(heap.pop()).toBeUndefined();
  });

  it("returns undefined when peeking an empty heap", () => {
    const heap = new MinHeap();

    expect(heap.peek()).toBeUndefined();
  });

  it("keeps the minimum value at the root after each insertion", () => {
    const heap = new MinHeap();

    heap.push(["A", 10]);
    expect(heap.peek()).toEqual(["A", 10]);

    heap.push(["B", 5]);
    expect(heap.peek()).toEqual(["B", 5]);

    heap.push(["C", 15]);
    expect(heap.peek()).toEqual(["B", 5]);

    heap.push(["D", 2]);
    expect(heap.peek()).toEqual(["D", 2]);
  });

  it("updates its size after push and pop operations", () => {
    const heap = new MinHeap();

    expect(heap.size()).toBe(0);

    heap.push(["A", 10]);
    heap.push(["B", 5]);
    expect(heap.size()).toBe(2);

    heap.pop();
    expect(heap.size()).toBe(1);

    heap.pop();
    expect(heap.size()).toBe(0);
  });

  it("handles a heap with a single value", () => {
    const heap = new MinHeap();

    heap.push(["A", 10]);

    expect(heap.peek()).toEqual(["A", 10]);
    expect(heap.pop()).toEqual(["A", 10]);
    expect(heap.size()).toBe(0);
    expect(heap.pop()).toBeUndefined();
  });

  it("handles values with equal priorities", () => {
    const heap = new MinHeap();

    heap.push(["A", 5]);
    heap.push(["B", 5]);
    heap.push(["C", 3]);

    expect(heap.pop()).toEqual(["C", 3]);

    const remaining = [heap.pop(), heap.pop()];
    expect(remaining).toEqual(
      expect.arrayContaining([
        ["A", 5],
        ["B", 5],
      ]),
    );
  });

  it("handles zero and negative priorities", () => {
    const heap = new MinHeap();

    heap.push(["A", 0]);
    heap.push(["B", -5]);
    heap.push(["C", 3]);

    expect(heap.pop()).toEqual(["B", -5]);
    expect(heap.pop()).toEqual(["A", 0]);
    expect(heap.pop()).toEqual(["C", 3]);
  });
});
