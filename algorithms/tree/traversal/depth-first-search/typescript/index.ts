import { TreeNode } from "@shared/test-utils/tree";

export function preorder<T>(tree: TreeNode<T> | null): T[] {
  const result: T[] = [];

  function dfs(node: TreeNode<T> | null) {
    if (node === null) return;

    result.push(node.value);
    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);
  }

  dfs(tree);

  return result;
}

export function inorder<T>(tree: TreeNode<T> | null): T[] {
  const result: T[] = [];

  function dfs(node: TreeNode<T> | null) {
    if (node === null) return null;

    dfs(node.left);
    result.push(node.value);
    dfs(node.right);
  }

  dfs(tree);

  return result;
}

export function postorder<T>(tree: TreeNode<T> | null): T[] {
  const result: T[] = [];

  function dfs(node: TreeNode<T> | null) {
    if (node === null) return null;

    dfs(node.left);
    dfs(node.right);
    result.push(node.value);
  }

  dfs(tree);

  return result;
}

export function preorderIterative<T>(tree: TreeNode<T> | null): T[] {
  const result: T[] = [];

  function dfs(node: TreeNode<T> | null) {
    if (node === null) return;

    result.push(node.value);
    if (node.left) dfs(node.left);
    if (node.right) dfs(node.right);
  }

  dfs(tree);

  return result;
}
