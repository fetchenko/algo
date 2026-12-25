import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsInorderIterative<T>(tree: BinaryTreeNode<T> | null): T[] {
  const result: T[] = [];
  const stack: BinaryTreeNode<T>[] = [];
  let current = tree;

  while (current !== null || stack.length > 0) {
    while (current !== null) {
      stack.push(current);
      current = current.left;
    }

    const node = stack.pop()!;
    result.push(node.value);
    current = node.right;
  }

  return result;
}
