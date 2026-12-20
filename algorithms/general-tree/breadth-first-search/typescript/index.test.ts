import { describe, expect, it } from "vitest";
import type { TreeNode } from "../../../../../data-structures/trees/tree/typescript";
import { breadthFirstSearch } from "./index";

function createNode<T>(
  value: T,
  children: TreeNode<T>[] = [],
): TreeNode<T> {
  return { value, children };
}

describe("breadth-first search for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(breadthFirstSearch(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(breadthFirstSearch(tree)).toEqual(["A"]);
  });

  it("visits a chain from the root to the deepest descendant", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(breadthFirstSearch(tree)).toEqual(["A", "B", "C", "D"]);
  });

  it("visits all nodes at one depth before nodes at the next depth", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("E")]),
      createNode("C", [createNode("F")]),
      createNode("D", [createNode("G")]),
    ]);

    expect(breadthFirstSearch(tree)).toEqual([
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
    ]);
  });

  it("visits siblings in their stored child order", () => {
    const tree = createNode("root", [
      createNode("third"),
      createNode("first"),
      createNode("second"),
    ]);

    expect(breadthFirstSearch(tree)).toEqual([
      "root",
      "third",
      "first",
      "second",
    ]);
  });

  it("handles a wide tree with many children", () => {
    const children = Array.from({ length: 100 }, (_, index) =>
      createNode(index),
    );
    const tree = createNode("root", children);

    expect(breadthFirstSearch(tree)).toEqual([
      "root",
      ...Array.from({ length: 100 }, (_, index) => index),
    ]);
  });

  it("preserves distinct nodes that have duplicate values", () => {
    const tree = createNode("root", [
      createNode("duplicate"),
      createNode("duplicate"),
    ]);

    expect(breadthFirstSearch(tree)).toEqual([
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

    breadthFirstSearch(tree);

    expect(tree).toEqual(originalTree);
  });
});
