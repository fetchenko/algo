import { TreeNode } from "@data-structures/trees/general-tree/typescript";

export function breadthFirstSearch<T>(tree: TreeNode<T> | null) {
  if (tree === null) return [];

  const queue = [tree];
  let head = 0;

  const result: T[] = [];

  while (queue.length > head) {
    const node = queue[head++];

    result.push(node.value);

    for (const child of node.children) {
      queue.push(child);
    }
  }

  return result;
}
