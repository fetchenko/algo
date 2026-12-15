import type { TreeNode } from "@shared/test-utils/tree";

export function levelOrder<T>(root: TreeNode<T> | null): T[] {
  if (root === null) return [];

  const result: T[] = [];
  const queue: TreeNode<T>[] = [root];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node.value);

    if (node.left !== null) {
      queue.push(node.left);
    }

    if (node.right !== null) {
      queue.push(node.right);
    }
  }

  return result;
}
