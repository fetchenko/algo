import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPreorder<T>(tree: BinaryTreeNode<T> | null): T[] {
  const result: T[] = [];

  function visit(node: BinaryTreeNode<T> | null): void {
    if (node === null) return;

    result.push(node.value);
    visit(node.left);
    visit(node.right);
  }

  visit(tree);
  return result;
}
