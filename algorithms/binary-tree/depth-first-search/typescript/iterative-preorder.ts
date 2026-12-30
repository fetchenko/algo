import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPreorderIterative<T>(tree: BinaryTreeNode<T> | null) {
  if (tree === null) return [];

  const stack = [tree];

  const result = [];

  while (stack.length > 0) {
    const node = stack.pop()!;

    result.push(node.value);

    if (node.right) stack.push(node.right);
    if (node.left) stack.push(node.left);
  }

  return result;
}
