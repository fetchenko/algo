import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsInorderIterative<T>(tree: BinaryTreeNode<T> | null) {
  if (tree === null) return [];

  const stack = [tree];

  const result = [];

  while (stack.length > 0) {
    const node = stack.pop()!;

    while (node.left !== null) {
      stack.push(node.left);
    }

    result.push(node.value);

    if (node.right) stack.push(node.right);
  }

  return result.reverse();
}
