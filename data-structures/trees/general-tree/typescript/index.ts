export interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

export function createNode<T>(
  value: T,
  children: TreeNode<T>[] = [],
): TreeNode<T> {
  return { value, children };
}
