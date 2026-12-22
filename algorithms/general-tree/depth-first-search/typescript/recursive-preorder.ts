import { TreeNode } from "@data-structures/trees/general-tree/typescript";

export function dfsPreorder<T>(tree: TreeNode<T> | null) {
  if (tree === null) return [];

  const result: T[] = [];

  function dfs(node: TreeNode<T>) {
    result.push(node.value);

    if (node.children && node.children.length > 0) {
      for (const child of node.children) dfs(child);
    }
  }

  dfs(tree);

  return result;
}
