import { TreeNode } from "@data-structures/trees/general-tree/typescript";

export function dfsPostorderIterative<T>(tree: TreeNode<T> | null) {
  if (tree === null) return [];

  const stack: TreeNode<T>[] = [tree];
  const reversed: TreeNode<T>[] = [];

  while (stack.length > 0) {
    const node = stack.pop()!;

    reversed.push(node);

    for (const child of node.children) {
      stack.push(child);
    }
  }

  const result: T[] = [];

  while (reversed.length > 0) {
    result.push(reversed.pop()!.value);
  }

  return result;
}
