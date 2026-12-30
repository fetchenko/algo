import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPreorder<T>(tree: BinaryTreeNode<T> | null) {
  const result: T[] = [];

  function dfs(node: BinaryTreeNode<T> | null) {
    if (node === null) return null;

    result.push(node.value);

    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);
  }

  dfs(tree);

  return result;
}
