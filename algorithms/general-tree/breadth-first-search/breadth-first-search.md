# Breadth-First Search (BFS) for General Trees

## Overview

Breadth-first search (BFS), also called **level-order traversal**, visits the nodes of a rooted tree one depth level at a time. It visits the root first, then its direct children, then the children of those nodes, continuing until every reachable node has been visited.

BFS is useful when distance from the root matters. It can find the nearest node satisfying a condition when distance is measured by the number of edges, and it provides a natural way to process hierarchical data by levels.

This document describes traversal of a general rooted tree, where a node may have any number of children. It does not describe graph BFS with arbitrary cycles and cross-edges.

## When to Use

Use BFS when nodes should be processed in nondecreasing depth order, when you need the nearest matching node by depth, or when you need to group and process nodes level by level. DFS may be preferable when the task requires exploring a complete branch before moving to another.

## How It Works

BFS uses a **first-in, first-out (FIFO) queue** to remember discovered nodes whose children have not yet been processed.

1. If the root is absent, produce no values.
2. Add the root to the queue.
3. While the queue is not empty:
   - Remove the node at the front.
   - Visit that node.
   - Add its children to the back of the queue in their defined child order.
4. Stop when the queue is empty.

Since all nodes at depth d are enqueued before nodes at depth d + 1 are processed, the traversal visits levels in increasing depth order.

The traversal assumes the tree's child collection has a defined iteration order. For an ordered tree, children are enqueued in that order. For an unordered tree, sibling order is not guaranteed by the abstract structure.

## Example

Consider this general tree:

~~~text
             A
          /  |  \
         B   C   D
        / \      |
       E   F      G
~~~

Starting with A, the queue evolves as follows:

| Step | Node visited | Queue after adding its children |
|---|---|---|
| 1 | A | B, C, D |
| 2 | B | C, D, E, F |
| 3 | C | D, E, F |
| 4 | D | E, F, G |
| 5 | E | F, G |
| 6 | F | G |
| 7 | G | empty |

The resulting level-order traversal is A, B, C, D, E, F, G.

BFS finishes the current level before visiting nodes on the next level. It does not finish the subtree rooted at B before visiting C and D; that behavior is characteristic of DFS.

## Complexity Analysis

Let n be the number of reachable nodes and w be the maximum number of nodes at any one depth.

| Complexity | Bound | Reason |
|---|---:|---|
| Time | O(n) | Every node is enqueued and removed once; each child link is inspected once. |
| Auxiliary space | O(n) | The array-backed queue retains every enqueued node reference, including entries that have already been processed. |

The auxiliary-space bound excludes the input tree and returned traversal result. Collecting all visited values requires O(n) result space. Although the number of nodes waiting to be processed at one time is bounded by O(w), this implementation uses an array with a monotonically increasing head index and does not remove or clear processed entries. Consequently, the queue array retains O(n) references over the traversal. The implementation's actual auxiliary-space complexity is therefore O(n), not O(w).

## Correctness Requirements

A correct BFS implementation must:
- Return an empty traversal when the root is absent.
- Visit the root before any descendant.
- Visit nodes in nondecreasing depth order.
- Visit every reachable node exactly once.
- Enqueue each node's children in the tree's defined child order.
- Preserve the input tree and its parent-child relationships.
- Terminate for every finite, valid tree.

The tree contract guarantees there are no cycles and no node is shared by multiple parents. Arbitrary graph BFS requires visited-node tracking and is outside this tree-specific contract.

## Test Requirements

Tests should verify:
- Empty input produces an empty result.
- A single-node tree returns only the root.
- A chain visits nodes from root to deepest descendant.
- A wide tree visits all children of a level before any grandchildren.
- A multi-level tree returns the expected level-order sequence.
- Siblings are visited in their stored child order.
- Leaves do not add further nodes to the queue.
- Duplicate values do not cause distinct nodes to be skipped.
- The input tree's relationships remain unchanged.
- A deep tree can be traversed without recursive call-stack dependence.

## Implementations

The traversal operates on a general tree node with a value and an ordered collection of child nodes:

```typescript
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}
```

The `children` array defines the sibling order used by the traversal. An empty array represents a leaf node. The root is represented by `TreeNode<T> | null`, where `null` represents an empty tree.

This section defines the input structure only; it does not include a BFS algorithm implementation.

## Related Algorithms

- [Depth-First Search (DFS)](../depth-first-search/depth-first-search.md)
- [Graph Breadth-First Search](../../graph/traversal/breadth-first-search/breadth-first-search.md)

## References

- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [Open Data Structures](https://opendatastructures.org/)
