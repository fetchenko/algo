import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function breadthFirstSearch<T>(tree: BinaryTreeNode<T> | null): T[] {
  if (tree === null) return [];

  const queue: BinaryTreeNode<T>[] = [tree];
  let head = 0;
  const result: T[] = [];

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node.value);

    if (node.left !== null) queue.push(node.left);
    if (node.right !== null) queue.push(node.right);
  }

  return result;
}
