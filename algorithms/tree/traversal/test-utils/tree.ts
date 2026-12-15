import { expect } from "vitest";

export interface TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
}

export function createTreeNode<T>(
  value: T,
  left: TreeNode<T> | null = null,
  right: TreeNode<T> | null = null,
): TreeNode<T> {
  return { value, left, right };
}

export function createExampleTree(): TreeNode<number> {
  return createTreeNode(
    1,
    createTreeNode(2, createTreeNode(4), createTreeNode(5)),
    createTreeNode(3, null, createTreeNode(6)),
  );
}

export interface TreeSnapshot<T> {
  node: TreeNode<T>;
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
  leftSnapshot: TreeSnapshot<T> | null;
  rightSnapshot: TreeSnapshot<T> | null;
}

export function captureTreeStructure<T>(
  root: TreeNode<T> | null,
): TreeSnapshot<T> | null {
  if (root === null) return null;

  return {
    node: root,
    value: root.value,
    left: root.left,
    right: root.right,
    leftSnapshot: captureTreeStructure(root.left),
    rightSnapshot: captureTreeStructure(root.right),
  };
}

export function expectTreeStructureUnchanged<T>(
  root: TreeNode<T> | null,
  snapshot: TreeSnapshot<T> | null,
): void {
  if (snapshot === null) {
    expect(root).toBeNull();
    return;
  }

  expect(root).toBe(snapshot.node);
  expect(root?.value).toBe(snapshot.value);
  expect(root?.left).toBe(snapshot.left);
  expect(root?.right).toBe(snapshot.right);

  expectTreeStructureUnchanged(root?.left ?? null, snapshot.leftSnapshot);
  expectTreeStructureUnchanged(root?.right ?? null, snapshot.rightSnapshot);
}
