import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPreorderIterative<T>(tree: BinaryTreeNode<T> | null): T[] {
  if (tree === null) return [];

  const stack: BinaryTreeNode<T>[] = [tree];
  const result: T[] = [];

  while (stack.length > 0) {
    const node = stack.pop()!;
    result.push(node.value);

    if (node.right !== null) stack.push(node.right);
    if (node.left !== null) stack.push(node.left);
  }

  return result;
}
