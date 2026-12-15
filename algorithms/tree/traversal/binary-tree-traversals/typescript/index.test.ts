import { describe, it } from "vitest";

describe("binary tree traversals", () => {
  describe("recursive depth-first traversals", () => {
    it.todo("returns an empty result for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns the exact preorder sequence for a representative tree");
    it.todo("returns the exact inorder sequence for a representative tree");
    it.todo("returns the exact postorder sequence for a representative tree");
    it.todo("handles a tree skewed entirely to the left");
    it.todo("handles a tree skewed entirely to the right");
    it.todo("handles nodes with only a left or only a right child");
    it.todo("visits distinct nodes with repeated values separately");
    it.todo("does not mutate node values or child references");
    it.todo("visits every node exactly once");
  });

  describe("iterative preorder traversal", () => {
    it.todo("returns an empty result for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns the exact preorder sequence for a representative tree");
    it.todo("handles left-skewed and right-skewed trees");
    it.todo("handles nodes with missing children");
    it.todo("visits distinct nodes with repeated values separately");
    it.todo("matches recursive preorder traversal");
    it.todo("does not mutate node values or child references");
    it.todo("visits every node exactly once");
  });

  describe("breadth-first level-order traversal", () => {
    it.todo("returns an empty result for a null root");
    it.todo("returns the root value once for a single-node tree");
    it.todo("returns nodes by increasing depth and left-to-right within each level");
    it.todo("handles left-skewed and right-skewed trees");
    it.todo("handles nodes with missing children");
    it.todo("visits distinct nodes with repeated values separately");
    it.todo("does not mutate node values or child references");
    it.todo("visits every node exactly once");
  });
});
