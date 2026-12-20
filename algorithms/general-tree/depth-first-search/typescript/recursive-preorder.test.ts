import { describe, expect, it } from "vitest";
import type { TreeNode } from "../../../../../data-structures/trees/tree/typescript";
import { dfsPreorder } from "./index";

function createNode<T>(
  value: T,
  children: TreeNode<T>[] = [],
): TreeNode<T> {
  return { value, children };
}

describe("recursive preorder DFS for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(dfsPreorder(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(dfsPreorder(tree)).toEqual(["A"]);
  });

  it("visits a chain from the root to the deepest descendant", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(dfsPreorder(tree)).toEqual(["A", "B", "C", "D"]);
  });

  it("visits each node before its descendants", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);

    expect(dfsPreorder(tree)).toEqual(["A", "B", "D", "C"]);
  });

  it("finishes each child subtree before moving to the next sibling", () => {
    const tree = createNode("A", [
      createNode("B", [
        createNode("D", [createNode("G")]),
        createNode("E"),
      ]),
      createNode("C", [createNode("F")]),
    ]);

    expect(dfsPreorder(tree)).toEqual([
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

    expect(dfsPreorder(tree)).toEqual([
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

    expect(dfsPreorder(tree)).toEqual([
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

    dfsPreorder(tree);

    expect(tree).toEqual(originalTree);
  });
});
