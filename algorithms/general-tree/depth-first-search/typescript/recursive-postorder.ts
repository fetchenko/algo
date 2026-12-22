import { TreeNode } from "@data-structures/trees/general-tree/typescript";

export function dfsPostorder<T>(tree: TreeNode<T> | null) {
  if (tree === null) return [];

  const result: T[] = [];

  function dfs(node: TreeNode<T>) {
    if (node.children && node.children.length > 0) {
      for (const child of node.children) {
        dfs(child);
      }
    }

    result.push(node.value);
  }

  dfs(tree);

  return result;
}
