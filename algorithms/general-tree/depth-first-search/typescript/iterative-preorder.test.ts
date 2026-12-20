import { describe, expect, it } from "vitest";
import { depthFirstSearchIterative } from "./index";

interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

function createNode<T>(
  value: T,
  children: TreeNode<T>[] = [],
): TreeNode<T> {
  return { value, children };
}

describe("iterative preorder DFS for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(depthFirstSearchIterative(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(depthFirstSearchIterative(tree)).toEqual(["A"]);
  });

  it("visits a chain from the root to the deepest descendant", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(depthFirstSearchIterative(tree)).toEqual(["A", "B", "C", "D"]);
  });

  it("visits nodes in depth-first preorder", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);

    expect(depthFirstSearchIterative(tree)).toEqual(["A", "B", "D", "C"]);
  });

  it("preserves child order when using a LIFO stack", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("E"), createNode("F")]),
      createNode("C"),
      createNode("D", [createNode("G")]),
    ]);

    expect(depthFirstSearchIterative(tree)).toEqual([
      "A",
      "B",
      "E",
      "F",
      "C",
      "D",
      "G",
    ]);
  });

  it("handles a wide tree with many children", () => {
    const children = Array.from({ length: 100 }, (_, index) =>
      createNode(index),
    );
    const tree = createNode("root", children);

    expect(depthFirstSearchIterative(tree)).toEqual([
      "root",
      ...Array.from({ length: 100 }, (_, index) => index),
    ]);
  });

  it("preserves distinct nodes that have duplicate values", () => {
    const tree = createNode("root", [
      createNode("duplicate"),
      createNode("duplicate"),
    ]);

    expect(depthFirstSearchIterative(tree)).toEqual([
      "root",
      "duplicate",
      "duplicate",
    ]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);
    const originalTree = structuredClone(tree);

    depthFirstSearchIterative(tree);

    expect(tree).toEqual(originalTree);
  });
});
