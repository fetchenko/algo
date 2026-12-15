import { describe, it } from "vitest";

describe("depth-first search: recursive traversals", () => {
  describe("preorder (root, left, right)", () => {
    it.todo("returns an empty array for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns the exact preorder sequence for the documented tree");
    it.todo("handles left-skewed and right-skewed trees");
    it.todo("handles nodes with only a left child or only a right child");
    it.todo("visits distinct nodes with duplicate values separately");
    it.todo("visits every node exactly once");
    it.todo("does not mutate node values or child references");
  });

  describe("inorder (left, root, right)", () => {
    it.todo("returns an empty array for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns the exact inorder sequence for the documented tree");
    it.todo("handles left-skewed and right-skewed trees");
    it.todo("handles nodes with only a left child or only a right child");
    it.todo("visits distinct nodes with duplicate values separately");
    it.todo("visits every node exactly once");
    it.todo("does not mutate node values or child references");
  });

  describe("postorder (left, right, root)", () => {
    it.todo("returns an empty array for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns the exact postorder sequence for the documented tree");
    it.todo("handles left-skewed and right-skewed trees");
    it.todo("handles nodes with only a left child or only a right child");
    it.todo("visits distinct nodes with duplicate values separately");
    it.todo("visits every node exactly once");
    it.todo("does not mutate node values or child references");
  });
});

describe("depth-first search: iterative preorder", () => {
  it.todo("returns an empty array for a null root");
  it.todo("returns the root value once for a single-node tree");
  it.todo("returns the exact preorder sequence for the documented tree");
  it.todo("handles left-skewed and right-skewed trees");
  it.todo("handles nodes with missing children");
  it.todo("visits distinct nodes with duplicate values separately");
  it.todo("matches recursive preorder for the same input trees");
  it.todo("pushes the right child before the left child to preserve visit order");
  it.todo("visits every node exactly once");
  it.todo("does not mutate node values or child references");
});
