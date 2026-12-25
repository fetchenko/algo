import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

export function dfsPostorder<T>(tree: BinaryTreeNode<T> | null): T[] {
  const result: T[] = [];

  function visit(node: BinaryTreeNode<T> | null): void {
    if (node === null) return;

    visit(node.left);
    visit(node.right);
    result.push(node.value);
  }

  visit(tree);
  return result;
}
