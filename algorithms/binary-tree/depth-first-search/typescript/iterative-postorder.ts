import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPostorderIterative<T>(tree: BinaryTreeNode<T> | null): T[] {
  const result: T[] = [];
  const stack: BinaryTreeNode<T>[] = [];
  let current = tree;
  let lastVisited: BinaryTreeNode<T> | null = null;

  while (current !== null || stack.length > 0) {
    if (current !== null) {
      stack.push(current);
      current = current.left;
      continue;
    }

    const peek = stack[stack.length - 1];

    if (peek.right !== null && lastVisited !== peek.right) {
      current = peek.right;
    } else {
      result.push(peek.value);
      lastVisited = stack.pop()!;
    }
  }

  return result;
}
