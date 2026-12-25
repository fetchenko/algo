import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPostorderIterativeTwoStacks<T>(
  tree: BinaryTreeNode<T> | null,
): T[] {
  if (tree === null) return [];

  const processing: BinaryTreeNode<T>[] = [tree];
  const reversed: BinaryTreeNode<T>[] = [];

  while (processing.length > 0) {
    const node = processing.pop()!;
    reversed.push(node);

    // LIFO: push left before right so the right subtree is processed first.
    if (node.left !== null) processing.push(node.left);
    if (node.right !== null) processing.push(node.right);
  }

  const result: T[] = [];
  while (reversed.length > 0) result.push(reversed.pop()!.value);

  return result;
}
