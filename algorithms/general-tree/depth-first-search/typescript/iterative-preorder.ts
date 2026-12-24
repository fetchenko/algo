import { TreeNode } from "@data-structures/trees/general-tree/typescript";

export function dfsPreorderIterative<T>(tree: TreeNode<T> | null) {
  if (tree === null) return [];

  const stack: TreeNode<T>[] = [tree];
  const result: T[] = [];

  while (stack.length > 0) {
    const node = stack.pop();

    if (node === undefined) continue;

    result.push(node.value);

    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return result;
}
