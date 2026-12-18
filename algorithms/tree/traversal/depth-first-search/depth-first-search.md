# Depth-First Search (Binary Tree)

## Overview

Depth-first search (DFS) traverses a binary tree by exploring a subtree before moving to another subtree. This document covers the three recursive depth-first traversal orders—preorder, inorder, and postorder—and iterative preorder traversal.

DFS is a traversal strategy. Preorder, inorder, and postorder define when the current node is visited relative to its children.

## When to Use

- **Preorder (root, left, right):** process a node before its descendants. Useful for copying or serializing a tree and passing information from parents to children.
- **Inorder (left, root, right):** process the left subtree, then the node, then the right subtree. For a binary search tree, this produces values in non-decreasing order when its ordering invariant permits duplicates.
- **Postorder (left, right, root):** process both subtrees before the node. Useful when computing a result from child results, such as subtree sizes.
- **Iterative preorder:** use when explicit control over traversal state is preferred, including avoiding recursive call-stack growth.

The input is a finite binary tree. A missing child is `null`; the root itself may also be `null`.

## How It Works

Let each node contain a value and references to its left and right children.

### Recursive preorder

1. Stop when the current node is `null`.
2. Visit the current node.
3. Recursively traverse the left child.
4. Recursively traverse the right child.

### Recursive inorder

1. Stop when the current node is `null`.
2. Recursively traverse the left child.
3. Visit the current node.
4. Recursively traverse the right child.

### Recursive postorder

1. Stop when the current node is `null`.
2. Recursively traverse the left child.
3. Recursively traverse the right child.
4. Visit the current node.

### Iterative preorder

1. Return an empty result if the root is `null`.
2. Push the root onto a LIFO stack.
3. While the stack is not empty:
   - Pop and visit the top node.
   - Push its right child if present.
   - Push its left child if present.

Push right before left so the left child is popped and visited first. This preserves root-left-right order.

This iterative procedure specifies preorder only. Inorder and postorder need different stack-state management and are not implied by this algorithm.

## Example

For this tree:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

| Algorithm | Visit order |
| --- | --- |
| Recursive preorder | `1, 2, 4, 5, 3, 6` |
| Iterative preorder | `1, 2, 4, 5, 3, 6` |
| Recursive inorder | `4, 2, 5, 1, 3, 6` |
| Recursive postorder | `4, 5, 2, 6, 3, 1` |

## Complexity Analysis

Let `n` be the number of nodes and `h` the tree height, measured as the number of nodes on the longest root-to-leaf path.

- **Time:** O(n) for each traversal. Every node is visited once.
- **Recursive auxiliary space:** O(h) for the call stack.
- **Iterative preorder auxiliary space:** O(h) for the explicit stack, up to a constant factor.
- **Output space:** O(n) when all visited values are collected; this is separate from auxiliary space.

For a balanced tree, h is O(log n). For a completely skewed tree, h is O(n).

## Correctness Requirements

Each DFS implementation must:

1. Return an empty result for a `null` root.
2. Return the root value once for a single-node tree.
3. Visit every node exactly once.
4. Follow its specified order exactly:
   - Preorder: root, left, right.
   - Inorder: left, root, right.
   - Postorder: left, right, root.
5. Handle missing children and fully left- or right-skewed trees.
6. Treat distinct nodes with equal values as distinct visits.
7. Preserve node values and left/right child references.
8. Produce the same sequence for recursive and iterative preorder.

The input is assumed to be a valid finite tree: it contains no cycles and no node is shared by multiple parents.

## Test Requirements

Tests must assert exact output sequences, not only membership or result length.

### Recursive preorder, inorder, and postorder

For each order, verify:

- `null` root returns an empty array.
- A single-node tree returns its value once.
- The representative tree in the Example section returns the documented sequence.
- Left-skewed and right-skewed trees return the correct sequence.
- Nodes with only a left child or only a right child are handled correctly.
- Distinct nodes with duplicate values are both visited.
- The result contains exactly one entry per node.
- The input node values and child references are unchanged.

### Iterative preorder

Verify all applicable recursive preorder cases, plus:

- The iterative result matches recursive preorder for representative and skewed trees.
- The left child is visited before the right child when both exist, confirming correct stack push order.

## Implementations

- [TypeScript](./typescript/) — implementation placeholder and executable Vitest tests. The tests expect named exports `preorder`, `inorder`, `postorder`, and `preorderIterative`, each accepting a nullable node with `value`, `left`, and `right` fields and returning the visited values.

## Visualization

No visualization is linked yet.

## Related Algorithms

- [Breadth-First Search (Binary Tree)](../breadth-first-search/breadth-first-search.md)

## References

- [Open Data Structures: Binary Trees](https://opendatastructures.org/ods-python/6_Binary_Trees.html)
- [Introduction to Algorithms, 4th edition](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
