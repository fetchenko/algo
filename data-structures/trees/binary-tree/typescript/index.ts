export interface BinaryTreeNode<T> {
  value: T;
  left: BinaryTreeNode<T> | null;
  right: BinaryTreeNode<T> | null;
}

export function createNode<T>(
  value: T,
  left: BinaryTreeNode<T> | null = null,
  right: BinaryTreeNode<T> | null = null,
): BinaryTreeNode<T> {
  return { value, left, right };
}
