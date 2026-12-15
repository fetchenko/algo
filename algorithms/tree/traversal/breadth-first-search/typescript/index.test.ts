import { describe, expect, it } from "vitest";
import { levelOrder } from "./index";

interface TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
}

function node<T>(
  value: T,
  left: TreeNode<T> | null = null,
  right: TreeNode<T> | null = null,
): TreeNode<T> {
  return { value, left, right };
}

function createExampleTree(): TreeNode<number> {
  return node(
    1,
    node(2, node(4), node(5)),
    node(3, null, node(6)),
  );
}

function captureStructure<T>(root: TreeNode<T> | null): unknown {
  if (root === null) return null;

  return {
    node: root,
    value: root.value,
    left: root.left,
    right: root.right,
    leftStructure: captureStructure(root.left),
    rightStructure: captureStructure(root.right),
  };
}

function expectStructureUnchanged<T>(
  root: TreeNode<T> | null,
  snapshot: any,
): void {
  if (snapshot === null) {
    expect(root).toBeNull();
    return;
  }

  expect(root).toBe(snapshot.node);
  expect(root?.value).toBe(snapshot.value);
  expect(root?.left).toBe(snapshot.left);
  expect(root?.right).toBe(snapshot.right);

  expectStructureUnchanged(root?.left ?? null, snapshot.leftStructure);
  expectStructureUnchanged(root?.right ?? null, snapshot.rightStructure);
}

describe("breadth-first search: level-order traversal", () => {
  it("returns an empty array for a null root", () => {
    expect(levelOrder(null)).toEqual([]);
  });

  it("returns the root value once for a single-node tree", () => {
    expect(levelOrder(node(7))).toEqual([7]);
  });

  it("returns the exact level-order sequence for the documented tree", () => {
    expect(levelOrder(createExampleTree())).toEqual([1, 2, 3, 4, 5, 6]);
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
    const result = levelOrder(createExampleTree());

    expect(result).toHaveLength(6);
    expect([...result].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("does not mutate node values or child references", () => {
    const tree = createExampleTree();
    const snapshot = captureStructure(tree);

    levelOrder(tree);

    expectStructureUnchanged(tree, snapshot);
  });
});
