import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPostorderIterativeTwoStacks<T>(
  tree: BinaryTreeNode<T> | null,
) {
  if (tree === null) return [];

  const stack = [tree];
  const reversed = [];

  while (stack.length > 0) {
    const node = stack.pop()!;

    reversed.push(node.value);

    if (node.left) stack.push(node.left);
    if (node.right) stack.push(node.right);
  }

  return reversed.reverse();
}
