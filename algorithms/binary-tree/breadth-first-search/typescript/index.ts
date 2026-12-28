import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function breadthFirstSearch<T>(tree: BinaryTreeNode<T> | null) {
  if (tree === null) return [];

  const result = [];
  const queue = [tree];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node.value);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }

  return result;
}
