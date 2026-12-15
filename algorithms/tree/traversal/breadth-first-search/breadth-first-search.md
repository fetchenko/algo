# Breadth-First Search (Binary Tree)

## Overview

Breadth-first search (BFS), also called level-order traversal, visits a binary tree one level at a time. Within each level, nodes are visited from left to right.

Unlike depth-first search, which explores a subtree before moving to another, BFS finishes the current level before visiting nodes at the next depth.

## When to Use

Use level-order traversal when processing depends on node depth or when nodes should be visited in breadth-first order. Examples include level-by-level reporting and finding the minimum number of edges from the root to a target in an unweighted tree.

The input is a finite binary tree. A missing child is `null`; the root itself may also be `null`.

## How It Works

Let each node contain a value and references to its left and right children.

1. If the root is `null`, return an empty result.
2. Create a FIFO queue and enqueue the root.
3. While the queue is not empty:
   - Dequeue the front node and visit it.
   - Enqueue its left child if it exists.
   - Enqueue its right child if it exists.

A queue backed by an array should use a moving head index rather than repeatedly removing index zero. Removing the first element can shift the remaining elements and add avoidable work.

## Example

For this tree:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

The level-order sequence is:

```text
1, 2, 3, 4, 5, 6
```

The root is visited first, then its children from left to right, followed by the next level in the same order.

## Complexity Analysis

Let `n` be the number of nodes and `w` the maximum number of nodes at any one level.

- **Time:** O(n). Every node is enqueued and dequeued once.
- **Auxiliary space:** O(w) for the queue.
- **Output space:** O(n) when all visited values are collected; this is separate from auxiliary space.

The maximum width can be O(n).

## Correctness Requirements

The BFS implementation must:

1. Return an empty result for a `null` root.
2. Return the root value once for a single-node tree.
3. Visit every node exactly once.
4. Visit nodes by increasing depth.
5. Visit nodes from left to right within each level.
6. Handle missing children and fully left- or right-skewed trees.
7. Treat distinct nodes with equal values as distinct visits.
8. Preserve node values and left/right child references.

The input is assumed to be a valid finite tree: it contains no cycles and no node is shared by multiple parents.

## Test Requirements

Tests must assert exact output sequences, not only membership or result length.

Verify:

- `null` root returns an empty array.
- A single-node tree returns its value once.
- The representative tree in the Example section returns `[1, 2, 3, 4, 5, 6]`.
- A left-skewed tree is returned from root to deepest left descendant.
- A right-skewed tree is returned from root to deepest right descendant.
- Nodes with only a left child or only a right child are handled correctly.
- A tree with uneven branches still respects increasing depth and left-to-right order within each level.
- Distinct nodes with duplicate values are both visited.
- The result contains exactly one entry per node.
- The input node values and child references are unchanged.

## Implementations

- [TypeScript](./typescript/) — implementation placeholder and executable Vitest tests. The tests expect a named export `levelOrder` that accepts a nullable node with `value`, `left`, and `right` fields and returns the visited values.

## Visualization

No visualization is linked yet.

## Related Algorithms

- [Depth-First Search (Binary Tree)](../depth-first-search/depth-first-search.md)

## References

- [Open Data Structures: Binary Trees](https://opendatastructures.org/ods-python/6_Binary_Trees.html)
- [Introduction to Algorithms, 4th edition](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
