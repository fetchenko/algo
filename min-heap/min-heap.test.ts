import { describe, expect, it } from "vitest";
import { MinHeap } from "./min-heap";

describe("MinHeap", () => {
  describe("push and pop", () => {
    it("returns primitive values in ascending order", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      [10, 5, 15, 2, 8].forEach((value) => heap.push(value));

      expect([
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
      ]).toEqual([2, 5, 8, 10, 15]);
      expect(heap.pop()).toBeUndefined();
    });

    it("uses the comparator to order objects", () => {
      type Task = { name: string; priority: number };
      const heap = new MinHeap<Task>((a, b) => a.priority - b.priority);

      heap.push({ name: "A", priority: 10 });
      heap.push({ name: "B", priority: 5 });
      heap.push({ name: "C", priority: 15 });
      heap.push({ name: "D", priority: 2 });

      expect([heap.pop(), heap.pop(), heap.pop(), heap.pop()]).toEqual([
        { name: "D", priority: 2 },
        { name: "B", priority: 5 },
        { name: "A", priority: 10 },
        { name: "C", priority: 15 },
      ]);
    });

    it("uses multiple comparison criteria when provided", () => {
      type Task = { name: string; priority: number; createdAt: number };
      const heap = new MinHeap<Task>((a, b) => {
        const priorityDifference = a.priority - b.priority;

        return priorityDifference || a.createdAt - b.createdAt;
      });

      heap.push({ name: "newer", priority: 1, createdAt: 20 });
      heap.push({ name: "higher-priority", priority: 2, createdAt: 1 });
      heap.push({ name: "older", priority: 1, createdAt: 10 });

      expect(
        [heap.pop(), heap.pop(), heap.pop()].map((task) => task?.name),
      ).toEqual(["older", "newer", "higher-priority"]);
    });

    it("keeps the minimum value at the root after each insertion", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      heap.push(10);
      expect(heap.peek()).toBe(10);

      heap.push(5);
      expect(heap.peek()).toBe(5);

      heap.push(15);
      expect(heap.peek()).toBe(5);

      heap.push(2);
      expect(heap.peek()).toBe(2);
    });

    it("restores heap order after removing the root", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      [1, 4, 2, 7, 5, 3, 6].forEach((value) => heap.push(value));

      expect(heap.pop()).toBe(1);
      expect(heap.peek()).toBe(2);
      expect(heap.pop()).toBe(2);
      expect(heap.pop()).toBe(3);
      expect(heap.pop()).toBe(4);
      expect(heap.pop()).toBe(5);
      expect(heap.pop()).toBe(6);
      expect(heap.pop()).toBe(7);
    });

    it("handles values with equal priorities without losing elements", () => {
      type Item = { id: string; priority: number };
      const heap = new MinHeap<Item>((a, b) => a.priority - b.priority);

      heap.push({ id: "A", priority: 5 });
      heap.push({ id: "B", priority: 5 });
      heap.push({ id: "C", priority: 3 });
      heap.push({ id: "D", priority: 5 });

      expect(heap.pop()).toEqual({ id: "C", priority: 3 });

      const remaining = [heap.pop(), heap.pop(), heap.pop()];
      expect(remaining).toEqual(
        expect.arrayContaining([
          { id: "A", priority: 5 },
          { id: "B", priority: 5 },
          { id: "D", priority: 5 },
        ]),
      );
    });

    it("handles zero and negative values", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      [0, -5, 3, -10, 2].forEach((value) => heap.push(value));

      expect([
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
      ]).toEqual([-10, -5, 0, 2, 3]);
    });

    it("handles duplicate primitive values", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      [4, 1, 4, 1, 2].forEach((value) => heap.push(value));

      expect([
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
        heap.pop(),
      ]).toEqual([1, 1, 2, 4, 4]);
    });
  });

  describe("peek", () => {
    it("returns undefined for an empty heap", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      expect(heap.peek()).toBeUndefined();
    });

    it("returns the minimum value without removing it", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      heap.push(3);
      heap.push(1);
      heap.push(2);

      expect(heap.peek()).toBe(1);
      expect(heap.peek()).toBe(1);
      expect(heap.size()).toBe(3);
      expect(heap.pop()).toBe(1);
    });
  });

  describe("size", () => {
    it("returns zero for an empty heap and tracks pushes and pops", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      expect(heap.size()).toBe(0);

      heap.push(10);
      heap.push(5);
      expect(heap.size()).toBe(2);

      heap.pop();
      expect(heap.size()).toBe(1);

      heap.pop();
      expect(heap.size()).toBe(0);
    });

    it("does not change when popping an empty heap", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      expect(heap.pop()).toBeUndefined();
      expect(heap.size()).toBe(0);
    });
  });

  describe("edge cases", () => {
    it("handles a heap with a single value", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      heap.push(10);

      expect(heap.peek()).toBe(10);
      expect(heap.pop()).toBe(10);
      expect(heap.size()).toBe(0);
      expect(heap.peek()).toBeUndefined();
      expect(heap.pop()).toBeUndefined();
    });

    it("can be reused after all values have been removed", () => {
      const heap = new MinHeap<number>((a, b) => a - b);

      heap.push(2);
      heap.push(1);

      expect(heap.pop()).toBe(1);
      expect(heap.pop()).toBe(2);
      expect(heap.pop()).toBeUndefined();

      heap.push(4);
      heap.push(3);

      expect(heap.pop()).toBe(3);
      expect(heap.pop()).toBe(4);
      expect(heap.pop()).toBeUndefined();
    });

    it("orders [string, string, number] tuples by their numeric value", () => {
      type Entry = [string, string, number];

      const heap = new MinHeap<Entry>((a, b) => a[2] - b[2]);

      heap.push(["task-a", "description A", 10]);
      heap.push(["task-b", "description B", 3]);
      heap.push(["task-c", "description C", 7]);
      heap.push(["task-d", "description D", 1]);

      expect([heap.pop(), heap.pop(), heap.pop(), heap.pop()]).toEqual([
        ["task-d", "description D", 1],
        ["task-b", "description B", 3],
        ["task-c", "description C", 7],
        ["task-a", "description A", 10],
      ]);
    });
  });
});
