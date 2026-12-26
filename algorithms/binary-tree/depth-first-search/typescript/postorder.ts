import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPostorder<T>(tree: BinaryTreeNode<T> | null) {
  const result: T[] = [];

  function dfs(node: BinaryTreeNode<T> | null) {
    if (node === null) return null;

    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);

    result.push(node.value);
  }

  dfs(tree);

  return result;
}
