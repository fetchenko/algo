import { describe, expect, it } from "vitest";
import { depthFirstSearch } from "./index";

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

describe("recursive preorder DFS for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(depthFirstSearch(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(depthFirstSearch(tree)).toEqual(["A"]);
  });

  it("visits a chain from the root to the deepest descendant", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(depthFirstSearch(tree)).toEqual(["A", "B", "C", "D"]);
  });

  it("visits each node before its descendants", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);

    expect(depthFirstSearch(tree)).toEqual(["A", "B", "D", "C"]);
  });

  it("finishes each child subtree before moving to the next sibling", () => {
    const tree = createNode("A", [
      createNode("B", [
        createNode("D", [createNode("G")]),
        createNode("E"),
      ]),
      createNode("C", [createNode("F")]),
    ]);

    expect(depthFirstSearch(tree)).toEqual([
      "A",
      "B",
      "D",
      "G",
      "E",
      "C",
      "F",
    ]);
  });

  it("visits siblings in their stored child order", () => {
    const tree = createNode("root", [
      createNode("third"),
      createNode("first"),
      createNode("second"),
    ]);

    expect(depthFirstSearch(tree)).toEqual([
      "root",
      "third",
      "first",
      "second",
    ]);
  });

  it("preserves distinct nodes that have duplicate values", () => {
    const tree = createNode("root", [
      createNode("duplicate"),
      createNode("duplicate"),
    ]);

    expect(depthFirstSearch(tree)).toEqual([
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

    depthFirstSearch(tree);

    expect(tree).toEqual(originalTree);
  });
});
