import { describe, expect, it } from "vitest";
import { depthFirstSearchPostorder } from "./index";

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

describe("recursive postorder DFS for a general tree", () => {
  it("returns an empty result for an empty tree", () => {
    expect(depthFirstSearchPostorder(null)).toEqual([]);
  });

  it("returns the root for a single-node tree", () => {
    const tree = createNode("A");

    expect(depthFirstSearchPostorder(tree)).toEqual(["A"]);
  });

  it("visits a chain from the deepest descendant to the root", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("C", [createNode("D")])]),
    ]);

    expect(depthFirstSearchPostorder(tree)).toEqual(["D", "C", "B", "A"]);
  });

  it("visits each node after all its children", () => {
    const tree = createNode("A", [
      createNode("B", [createNode("D")]),
      createNode("C"),
    ]);

    expect(depthFirstSearchPostorder(tree)).toEqual(["D", "B", "C", "A"]);
  });

  it("finishes each child subtree before visiting its parent", () => {
    const tree = createNode("A", [
      createNode("B", [
        createNode("D", [createNode("G")]),
        createNode("E"),
      ]),
      createNode("C", [createNode("F")]),
    ]);

    expect(depthFirstSearchPostorder(tree)).toEqual([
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

    expect(depthFirstSearchPostorder(tree)).toEqual([
      "first-child",
      "first",
      "second-child",
      "second",
      "root",
    ]);
  });

  it("preserves distinct nodes that have duplicate values", () => {
    const tree = createNode("root", [
      createNode("duplicate"),
      createNode("duplicate"),
    ]);

    expect(depthFirstSearchPostorder(tree)).toEqual([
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

    depthFirstSearchPostorder(tree);

    expect(tree).toEqual(originalTree);
  });
});
