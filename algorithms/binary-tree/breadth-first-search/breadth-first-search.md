# Breadth-First Search (BFS) for Binary Trees

## Overview

Breadth-first search (BFS), also called **level-order traversal**, visits a binary tree one depth level at a time. It visits the root first, then its existing children from left to right, then the next level, continuing until every reachable node has been visited.

BFS is useful when distance from the root matters, when nodes must be processed level by level, or when finding the nearest node satisfying a condition by edge distance. This document describes traversal of a binary tree, not graph BFS with cycles or cross-edges.

## When to Use

Use BFS when processing order must follow increasing depth, when grouping nodes by level, or when searching for a shallowest matching node. DFS is usually preferable when the task depends on complete subtrees or when retaining a whole level would use too much memory.

## How It Works

BFS uses a **first-in, first-out (FIFO) queue**.

1. If the root is absent, return an empty result.
2. Enqueue the root.
3. While the queue is not empty:
   - Dequeue the front node and visit it.
   - Enqueue its existing left child, then its existing right child.
4. Stop when the queue is empty.

Enqueuing left before right defines left-to-right order within each level. A missing child is skipped; the right child does not move into the left position.

## Example

Consider:

~~~text
          A
         / \
        B   C
       / \   \
      D   E   F
~~~

The queue evolves as follows:

| Visited | Queue after adding children |
|---|---|
| A | B, C |
| B | C, D, E |
| C | D, E, F |
| D | E, F |
| E | F |
| F | empty |

The level-order result is `A, B, C, D, E, F`.

## Complexity Analysis

Let n be the number of nodes and w be the maximum number of nodes at any one depth.

| Complexity | Bound | Reason |
|---|---:|---|
| Time | O(n) | Each node is enqueued and dequeued once; each of its two child references is checked once. |
| Auxiliary space | O(n) for this implementation; O(w) live pending nodes | The array-backed queue retains processed entries because it advances a head index without clearing or reusing slots. The number of nodes waiting to be processed at one time is bounded by the maximum width. |

The auxiliary-space bound excludes the input tree and the O(n) returned result. The implementation below uses an array and a monotonically increasing head index, so processed references remain in the array and allocated queue storage grows to O(n). The number of simultaneously pending nodes is O(w). A queue that releases or reuses consumed slots can reduce live queue storage to O(w).

## Correctness Requirements

A correct implementation must:
- Return an empty array for an absent root.
- Visit the root before every descendant.
- Visit nodes in nondecreasing depth order.
- Visit existing nodes at each level from left to right.
- Visit every reachable node exactly once.
- Preserve the input tree and its child relationships.
- Terminate for every finite, valid binary tree.

The tree contract guarantees there are no cycles and no node is shared by multiple parents. Arbitrary graph BFS requires visited-node tracking and is outside this tree-specific contract.

## Test Requirements

The BFS tests should verify the following cases:

| Test case | Expected behavior |
|---|---|
| Empty tree | Returns an empty array. |
| Single-node tree | Returns only the root value. |
| Multi-level tree | Visits each level from left to right. |
| Missing left child with an existing right child | Visits the right child in its actual position; it is not shifted or lost. |
| Alternating left/right chain | Follows the existing child links across levels. |
| Duplicate values in distinct nodes | Includes both nodes; values are not used as node identity. |
| Input immutability | Leaves the original child links unchanged. |
| Deep tree | Traverses without recursive call-stack dependence. |

The deep-tree case checks that traversal is iterative. The immutability case checks that queue processing does not alter the input structure.

## Implementations

The traversal uses the shared binary-tree node:

```typescript
interface BinaryTreeNode<T> {
  value: T;
  left: BinaryTreeNode<T> | null;
  right: BinaryTreeNode<T> | null;
}
```

See [the TypeScript implementation](./typescript/index.ts).

## Related Algorithms

- [Depth-First Search (DFS)](../depth-first-search/depth-first-search.md)
- [General-tree BFS](../../general-tree/breadth-first-search/breadth-first-search.md)
- [Graph BFS](../../graph/traversal/breadth-first-search/breadth-first-search.md)

## References

- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [Open Data Structures](https://opendatastructures.org/)
