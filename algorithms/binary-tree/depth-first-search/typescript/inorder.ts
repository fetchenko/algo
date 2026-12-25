import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsInorder<T>(tree: BinaryTreeNode<T> | null): T[] {
  const result: T[] = [];

  function visit(node: BinaryTreeNode<T> | null): void {
    if (node === null) return;

    visit(node.left);
    result.push(node.value);
    visit(node.right);
  }

  visit(tree);
  return result;
}
