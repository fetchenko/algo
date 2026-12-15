import { describe, expect, it } from "vitest";
import {
  captureTreeStructure,
  createTree,
  createTreeNode as node,
  expectTreeStructureUnchanged,
} from "../../../../../shared/test-utils/tree";
import { levelOrder } from "./index";

function createDocumentedTree() {
  return createTree({
    value: 1,
    left: {
      value: 2,
      left: { value: 4 },
      right: { value: 5 },
    },
    right: {
      value: 3,
      right: { value: 6 },
    },
  });
}

describe("breadth-first search: level-order traversal", () => {
  it("returns an empty array for a null root", () => {
    expect(levelOrder(null)).toEqual([]);
  });

  it("returns the root value once for a single-node tree", () => {
    expect(levelOrder(node(7))).toEqual([7]);
  });

  it("returns the exact level-order sequence for the documented tree", () => {
    expect(levelOrder(createDocumentedTree())).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("handles a left-skewed tree", () => {
    expect(levelOrder(node(1, node(2, node(3))))).toEqual([1, 2, 3]);
  });

  it("handles a right-skewed tree", () => {
    expect(levelOrder(node(1, null, node(2, null, node(3))))).toEqual([1, 2, 3]);
  });

  it("handles nodes with only a left child or only a right child", () => {
    expect(levelOrder(node(1, node(2)))).toEqual([1, 2]);
    expect(levelOrder(node(1, null, node(2)))).toEqual([1, 2]);
  });

  it("preserves increasing depth order for uneven branches", () => {
    const tree = node(
      1,
      node(2, node(4, node(7))),
      node(3, null, node(6)),
    );

    expect(levelOrder(tree)).toEqual([1, 2, 3, 4, 6, 7]);
  });

  it("visits nodes from left to right within each level", () => {
    const tree = node(
      1,
      node(2, node(4), node(5)),
      node(3, node(6), node(7)),
    );

    expect(levelOrder(tree)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it("visits distinct nodes with duplicate values separately", () => {
    expect(levelOrder(node(1, node(1), node(1)))).toEqual([1, 1, 1]);
  });

  it("visits every node exactly once", () => {
    const result = levelOrder(createDocumentedTree());

    expect(result).toHaveLength(6);
    expect([...result].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("does not mutate node values or child references", () => {
    const tree = createDocumentedTree();
    const snapshot = captureTreeStructure(tree);

    levelOrder(tree);

    expectTreeStructureUnchanged(tree, snapshot);
  });
});
