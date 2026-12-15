import { describe, describe as describeEach, expect, it } from "vitest";
import {
  inorder,
  postorder,
  preorder,
  preorderIterative,
} from "./index";

interface TreeNode<T> {
  value: T;
  left: TreeNode<T> | null;
  right: TreeNode<T> | null;
}

function node<T>(
  value: T,
  left: TreeNode<T> | null = null,
  right: TreeNode<T> | null = null,
): TreeNode<T> {
  return { value, left, right };
}

function createExampleTree(): TreeNode<number> {
  return node(
    1,
    node(2, node(4), node(5)),
    node(3, null, node(6)),
  );
}

function captureStructure<T>(root: TreeNode<T> | null): unknown {
  if (root === null) return null;

  return {
    node: root,
    value: root.value,
    left: root.left,
    right: root.right,
    leftStructure: captureStructure(root.left),
    rightStructure: captureStructure(root.right),
  };
}

function expectStructureUnchanged<T>(
  root: TreeNode<T> | null,
  snapshot: any,
): void {
  if (snapshot === null) {
    expect(root).toBeNull();
    return;
  }

  expect(root).toBe(snapshot.node);
  expect(root?.value).toBe(snapshot.value);
  expect(root?.left).toBe(snapshot.left);
  expect(root?.right).toBe(snapshot.right);

  expectStructureUnchanged(root?.left ?? null, snapshot.leftStructure);
  expectStructureUnchanged(root?.right ?? null, snapshot.rightStructure);
}

const recursiveTraversals = [
  {
    name: "preorder (root, left, right)",
    traverse: preorder,
    expected: [1, 2, 4, 5, 3, 6],
    leftSkewed: [1, 2, 3],
    rightSkewed: [1, 2, 3],
    onlyLeft: [1, 2],
    onlyRight: [1, 2],
  },
  {
    name: "inorder (left, root, right)",
    traverse: inorder,
    expected: [4, 2, 5, 1, 3, 6],
    leftSkewed: [3, 2, 1],
    rightSkewed: [1, 2, 3],
    onlyLeft: [2, 1],
    onlyRight: [1, 2],
  },
  {
    name: "postorder (left, right, root)",
    traverse: postorder,
    expected: [4, 5, 2, 6, 3, 1],
    leftSkewed: [3, 2, 1],
    rightSkewed: [3, 2, 1],
    onlyLeft: [2, 1],
    onlyRight: [2, 1],
  },
] as const;

describe("depth-first search: recursive traversals", () => {
  it.each(recursiveTraversals)(
    "$name",
    ({ traverse, expected, leftSkewed, rightSkewed, onlyLeft, onlyRight }) => {
      it("returns an empty array for a null root", () => {
        expect(traverse(null)).toEqual([]);
      });

      it("returns the root value once for a single-node tree", () => {
        expect(traverse(node(7))).toEqual([7]);
      });

      it("returns the exact sequence for the documented tree", () => {
        expect(traverse(createExampleTree())).toEqual(expected);
      });

      it("handles left-skewed and right-skewed trees", () => {
        expect(traverse(node(1, node(2, node(3))))).toEqual(leftSkewed);
        expect(traverse(node(1, null, node(2, null, node(3))))).toEqual(rightSkewed);
      });

      it("handles a node with only one child", () => {
        expect(traverse(node(1, node(2)))).toEqual(onlyLeft);
        expect(traverse(node(1, null, node(2)))).toEqual(onlyRight);
      });

      it("visits distinct nodes with duplicate values separately", () => {
        const tree = node(1, node(1), node(1));

        expect(traverse(tree)).toHaveLength(3);
        expect(traverse(tree)).toEqual([1, 1, 1]);
      });

      it("visits every node exactly once", () => {
        const tree = createExampleTree();
        const result = traverse(tree);

        expect(result).toHaveLength(6);
        expect([...result].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6]);
      });

      it("does not mutate node values or child references", () => {
        const tree = createExampleTree();
        const snapshot = captureStructure(tree);

        traverse(tree);

        expectStructureUnchanged(tree, snapshot);
      });
    },
  );
});

describe("depth-first search: iterative preorder", () => {
  it("returns an empty array for a null root", () => {
    expect(preorderIterative(null)).toEqual([]);
  });

  it("returns the root value once for a single-node tree", () => {
    expect(preorderIterative(node(7))).toEqual([7]);
  });

  it("returns the exact preorder sequence for the documented tree", () => {
    expect(preorderIterative(createExampleTree())).toEqual([1, 2, 4, 5, 3, 6]);
  });

  it("handles left-skewed and right-skewed trees", () => {
    expect(preorderIterative(node(1, node(2, node(3))))).toEqual([1, 2, 3]);
    expect(preorderIterative(node(1, null, node(2, null, node(3))))).toEqual([1, 2, 3]);
  });

  it("handles nodes with missing children", () => {
    expect(preorderIterative(node(1, node(2)))).toEqual([1, 2]);
    expect(preorderIterative(node(1, null, node(2)))).toEqual([1, 2]);
  });

  it("visits distinct nodes with duplicate values separately", () => {
    expect(preorderIterative(node(1, node(1), node(1)))).toEqual([1, 1, 1]);
  });

  it("matches recursive preorder for representative and skewed trees", () => {
    const trees = [
      createExampleTree(),
      node(1, node(2, node(3))),
      node(1, null, node(2, null, node(3))),
    ];

    for (const tree of trees) {
      expect(preorderIterative(tree)).toEqual(preorder(tree));
    }
  });

  it("visits the left child before the right child", () => {
    expect(preorderIterative(node(1, node(2), node(3)))).toEqual([1, 2, 3]);
  });

  it("visits every node exactly once", () => {
    const result = preorderIterative(createExampleTree());

    expect(result).toHaveLength(6);
    expect([...result].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("does not mutate node values or child references", () => {
    const tree = createExampleTree();
    const snapshot = captureStructure(tree);

    preorderIterative(tree);

    expectStructureUnchanged(tree, snapshot);
  });
});
