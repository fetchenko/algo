import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { breadthFirstSearch } from "./index";

describe("breadth-first search for a binary tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(breadthFirstSearch(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    expect(breadthFirstSearch(createNode("A"))).toEqual(["A"]);
  });

  it("visits existing nodes level by level from left to right", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );

    expect(breadthFirstSearch(tree)).toEqual(["A", "B", "C", "D", "E", "F"]);
  });

  it("does not shift a right child into a missing left position", () => {
    const tree = createNode("root", null, createNode("right"));

    expect(breadthFirstSearch(tree)).toEqual(["root", "right"]);
  });

  it("handles a chain alternating between left and right links", () => {
    const tree = createNode(1, createNode(2, null, createNode(4)), null);
    tree.left!.right!.left = createNode(5);

    expect(breadthFirstSearch(tree)).toEqual([1, 2, 4, 5]);
  });

  it("preserves distinct nodes with duplicate values", () => {
    const tree = createNode("root", createNode("same"), createNode("same"));

    expect(breadthFirstSearch(tree)).toEqual(["root", "same", "same"]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D")),
      createNode("C"),
    );
    const snapshot = structuredClone(tree);

    breadthFirstSearch(tree);

    expect(tree).toEqual(snapshot);
  });

  it("handles a deep tree without recursive calls", () => {
    let tree = createNode(10_000);
    for (let value = 9_999; value >= 0; value--) {
      tree = createNode(value, tree, null);
    }

    const result = breadthFirstSearch(tree);

    expect(result).toHaveLength(10_001);
    expect(result[0]).toBe(0);
    expect(result.at(-1)).toBe(10_000);
  });
});
