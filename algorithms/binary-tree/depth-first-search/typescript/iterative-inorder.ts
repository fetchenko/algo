import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsInorderIterative<T>(tree: BinaryTreeNode<T> | null) {
  if (tree === null) return [];

  const stack = [];

  const result = [];

  let current: BinaryTreeNode<T> | null = tree;

  while (current !== null || stack.length > 0) {
    while (current !== null) {
      stack.push(current);
      current = current.left;
    }

    current = stack.pop()!;

    result.push(current.value);

    current = current.right;
  }

  return result;
}
