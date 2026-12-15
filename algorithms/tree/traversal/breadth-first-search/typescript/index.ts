import type { TreeNode } from "@shared/test-utils/tree";

export function levelOrder<T>(tree: TreeNode<T> | null) {
  const queue: TreeNode<T>[] = [];

  if (tree !== null) {
    queue.push(tree);
  }

  const result: T[] = [];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];
    result.push(node.value);

    if (node.left !== null) queue.push(node.left);
    if (node.right !== null) queue.push(node.right);
  }

  return result;
}
