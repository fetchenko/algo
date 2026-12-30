import { BinaryTreeNode } from "@data-structures/trees/binary-tree/typescript";

type Frame<T> = {
  node: BinaryTreeNode<T>;
  nextChildIndex: number;
};

export function dfsPostorderIterative<T>(tree: BinaryTreeNode<T> | null) {
  if (tree === null) return [];

  const stack: Frame<T>[] = [{ node: tree, nextChildIndex: 0 }];

  const result: T[] = [];

  while (stack.length > 0) {
    const top = stack[stack.length - 1];

    if (top.nextChildIndex === 0) {
      top.nextChildIndex++;

      if (top.node.left) {
        stack.push({
          node: top.node.left,
          nextChildIndex: 0,
        });
      }
    } else if (top.nextChildIndex === 1) {
      top.nextChildIndex++;

      if (top.node.right) {
        stack.push({
          node: top.node.right,
          nextChildIndex: 0,
        });
      }
    } else {
      result.push(top.node.value);
      stack.pop();
    }
  }

  return result;
}
