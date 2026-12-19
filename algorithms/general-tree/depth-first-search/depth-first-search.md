# Depth-First Search (DFS) for General Trees

## Overview

Depth-first search (DFS) explores a tree by following one child branch as far as possible before returning to explore the next sibling branch.

For a general rooted tree, a common DFS order is **preorder**: visit a node when it is first reached, then explore each of its children in order.

DFS is useful when a problem is naturally expressed in terms of subtrees, when a complete branch should be processed before another branch, or when you need to inspect every node without maintaining a queue of an entire level.

This document defines preorder DFS for a general rooted tree. Other DFS orders, such as postorder, differ in when a node is visited and need their own explicit contracts.

## When to Use

Use preorder DFS when a parent should be processed before descendants, when you need to inspect or transform each subtree as a unit, or when the task naturally follows one branch to completion before moving to another. BFS is preferable when nodes must be processed level by level or the nearest matching node by depth is required.

## How It Works

Preorder DFS follows three actions:

1. Visit the current node.
2. Take its children in their defined order.
3. Explore each child's subtree completely before moving to the next child.

This behavior can be implemented recursively, because each child's subtree is itself a tree. It can also be implemented iteratively with an explicit stack. With a stack, children are pushed in reverse iteration order so that the first child is removed from the stack first.

This document assumes children are ordered and are traversed from first to last.

## Types of DFS Traversal

DFS describes the strategy of exploring a branch before moving to the next sibling. The traversal type specifies **when a node is visited** relative to its children.

For a general tree, the two standard traversal orders are preorder and postorder.

### Preorder

In preorder, visit a node **before** exploring its children.

For each node:

1. Visit the node.
2. Traverse each child's subtree from first to last.

Using the example tree below, preorder produces:

`A, B, E, F, C, D, G`

Preorder is useful when a parent should be processed before its descendants. Examples include copying a tree, serializing a hierarchy in parent-first order, and listing a directory before its contents.

### Postorder

In postorder, visit a node **after** exploring all of its children.

For each node:

1. Traverse each child's subtree from first to last.
2. Visit the node.

For the same tree, postorder produces:

`E, F, B, C, G, D, A`

Postorder is useful when a parent depends on results computed from its children. Examples include deleting a tree from the leaves upward, calculating subtree sizes, and evaluating expression trees.

### Inorder

Inorder is commonly defined for **binary trees**: traverse the left subtree, visit the node, then traverse the right subtree.

A general tree can have any number of children, so there is no single standard inorder definition for it. A particular application can define a generalized inorder convention, but that convention must specify where the node is visited among its children. Do not assume binary-tree inorder semantics apply to every general tree.

### The key distinction

Preorder and postorder use the same depth-first exploration strategy and the same child order. They differ only in the point at which the current node is added to the result:

| Traversal | Visit the node | Typical use |
|---|---|---|
| Preorder | Before its children | Parent-first processing |
| Postorder | After all its children | Child-first processing |
| Inorder | Between left and right subtrees in a binary tree | Binary-tree-specific ordering |

Recursive and iterative DFS are **implementation strategies**, not different traversal orders. Either strategy can produce preorder or postorder when implemented with the correct processing sequence.

## Example

Consider this general tree:

~~~text
             A
          /  |  \
         B   C   D
        / \      |
       E   F      G
~~~

Preorder DFS visits A, then explores the entire subtree rooted at B before moving to C:
1. Visit A.
2. Visit B.
3. Visit E.
4. Visit F.
5. Return to A and visit C.
6. Visit D.
7. Visit G.

The resulting preorder traversal is A, B, E, F, C, D, G.

The important distinction from BFS is that DFS finishes a branch before visiting the next sibling of an ancestor.

## Complexity Analysis

Let n be the number of reachable nodes and h be the height of the tree, measured in edges.

| Complexity | Bound | Reason |
|---|---:|---|
| Time | O(n) | Every node is visited once and every child link is inspected once. |
| Recursive auxiliary space | O(h) | The call stack contains the active path from the root. |
| Iterative auxiliary space | O(n) worst case | An explicit stack can hold many pending siblings in a wide tree. |

The traversal result itself requires O(n) space if all visited values are collected. This is separate from auxiliary traversal space.

## Correctness Requirements

A correct preorder DFS implementation must:
- Return an empty traversal when the root is absent.
- Visit each node before visiting any of its descendants.
- Explore each node's children in the defined child order.
- Finish a child's entire subtree before moving to the next sibling.
- Visit every reachable node exactly once.
- Preserve the input tree and its child relationships.
- Terminate for every finite, valid tree.

The tree contract guarantees there are no cycles and no node is shared by multiple parents. Arbitrary graph DFS requires visited-node tracking and is outside this tree-specific contract.

## Test Requirements

Tests should verify:
- Empty input produces an empty result.
- A single-node tree returns only the root.
- A chain visits nodes from root to deepest descendant.
- A node is visited before its descendants.
- Each child subtree is finished before moving to the next sibling.
- Siblings are traversed in their stored child order.
- A wide tree with many children is handled correctly.
- Duplicate values do not cause distinct nodes to be skipped.
- The input tree's relationships remain unchanged.
- Deep trees are handled according to the chosen recursion or explicit-stack strategy.

## Implementations

The traversal operates on a general tree node with a value and an ordered collection of child nodes:

```typescript
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}
```

The `children` array defines the sibling order used by the traversal. An empty array represents a leaf node. The root is represented by `TreeNode<T> | null`, where `null` represents an empty tree.

This section defines the input structure only; it does not include a DFS algorithm implementation.

## Related Algorithms

- [Breadth-First Search (BFS)](../breadth-first-search/breadth-first-search.md)
- [Graph Depth-First Search](../../graph/traversal/depth-first-search/depth-first-search.md)

## References

- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [Open Data Structures](https://opendatastructures.org/)
