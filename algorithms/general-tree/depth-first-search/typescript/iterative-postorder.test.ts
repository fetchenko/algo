import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/general-tree/typescript";
import { dfsPostorderIterative } from "./iterative-postorder";
describe("iterative postorder DFS for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(dfsPostorderIterative(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(dfsPostorderIterative(tree)).toEqual(["A"]);
  });

  it("visits a chain from the deepest descendant to the root", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(dfsPostorderIterative(tree)).toEqual(["D", "C", "B", "A"]);
  });

  it("visits each node after all its children", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);

    expect(dfsPostorderIterative(tree)).toEqual(["D", "B", "C", "A"]);
  });

  it("finishes each child subtree before visiting its parent", () => {
    const tree = createNode("A", [
      createNode("B", [
        createNode("D", [createNode("G")]),
        createNode("E"),
      ]),
      createNode("C", [createNode("F")]),
    ]);

    expect(dfsPostorderIterative(tree)).toEqual([
      "G",
      "D",
      "E",
      "B",
      "F",
      "C",
      "A",
    ]);
  });

  it("visits sibling subtrees in their stored child order", () => {
    const tree = createNode("root", [
      createNode("first", [createNode("first-child")]),
      createNode("second", [createNode("second-child")]),
    ]);

    expect(dfsPostorderIterative(tree)).toEqual([
      "first-child",
      "first",
      "second-child",
      "second",
      "root",
    ]);
  });

  it("handles a wide tree with many children", () => {
    const children = Array.from({ length: 100 }, (_, index) =>
      createNode(index),
    );
    const tree = createNode("root", children);

    expect(dfsPostorderIterative(tree)).toEqual([
      ...Array.from({ length: 100 }, (_, index) => index),
      "root",
    ]);
  });

  it("preserves distinct nodes that have duplicate values", () => {
    const tree = createNode("root", [
      createNode("duplicate"),
      createNode("duplicate"),
    ]);

    expect(dfsPostorderIterative(tree)).toEqual([
      "duplicate",
      "duplicate",
      "root",
    ]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);
    const originalTree = structuredClone(tree);

    dfsPostorderIterative(tree);

    expect(tree).toEqual(originalTree);
  });

  it("handles a deep tree without recursive calls", () => {
    const depth = 10_000;
    let tree = createNode(depth);

    for (let value = depth - 1; value >= 0; value--) {
      tree = createNode(value, [tree]);
    }

    expect(dfsPostorderIterative(tree)).toEqual(
      Array.from({ length: depth + 1 }, (_, index) => depth - index),
    );
  });
});
