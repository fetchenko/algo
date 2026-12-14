# Binary Tree Traversals

## Overview

Binary tree traversal is the process of visiting every node in a binary tree in a defined order.

Depth-first search (DFS) explores a subtree before moving to another subtree. Its three standard depth-first orders are preorder, inorder, and postorder. Breadth-first search (BFS), also called level-order traversal, visits nodes level by level from left to right.

Each traversal visits every reachable node exactly once.

## When to Use

Choose a traversal based on when a node must be processed and what information is needed:

- **Preorder (root, left, right):** process a node before its children. Useful for copying or serializing a tree and for tasks that pass information from a parent to its descendants.
- **Inorder (left, root, right):** process the left subtree before the node and the right subtree after it. For a binary search tree, this visits values in non-decreasing order when the tree's ordering invariant allows duplicate values.
- **Postorder (left, right, root):** process children before their parent. Useful when a result for a node depends on results computed for its subtrees, such as calculating subtree sizes or freeing a tree.
- **Level order (BFS):** process nodes by depth. Useful for level-based processing and finding the minimum number of edges from the root to a node in an unweighted tree.

The tree may be empty. A traversal should also support a single-node tree and trees that are skewed entirely to one side.

## How It Works

Let each node contain a value and references to its left and right children. A missing child is represented by `null`.

### Recursive depth-first traversals

All three recursive DFS traversals use the same structure. The position of the visit operation determines the traversal order.

**Preorder — root, left, right**

1. Stop if the current node is `null`.
2. Visit the current node.
3. Traverse the left subtree.
4. Traverse the right subtree.

**Inorder — left, root, right**

1. Stop if the current node is `null`.
2. Traverse the left subtree.
3. Visit the current node.
4. Traverse the right subtree.

**Postorder — left, right, root**

1. Stop if the current node is `null`.
2. Traverse the left subtree.
3. Traverse the right subtree.
4. Visit the current node.

### Iterative depth-first traversal

Recursive DFS relies on the language runtime's call stack. Iterative DFS manages its own explicit stack.

For iterative preorder:

1. If the root is `null`, finish with an empty result.
2. Push the root onto a stack.
3. While the stack is not empty:
   - Pop the top node and visit it.
   - Push its right child if it exists.
   - Push its left child if it exists.

Push the right child before the left child because a stack is last-in, first-out (LIFO). This makes the left child the next node popped and preserves root-left-right order.

Iterative inorder and postorder require different stack handling; they should not be assumed to follow from the preorder procedure by simply changing child push order.

### Breadth-first (level-order) traversal

BFS uses a first-in, first-out (FIFO) queue:

1. If the root is `null`, finish with an empty result.
2. Enqueue the root.
3. While the queue is not empty:
   - Dequeue the front node and visit it.
   - Enqueue its left child if it exists.
   - Enqueue its right child if it exists.

A queue implemented with an array should use a moving head index rather than repeatedly removing index zero, which can require shifting the remaining elements.

## Example

Consider this binary tree:

```text
        1
       / \
      2   3
     / \   \
    4   5   6
```

The traversal results are:

| Traversal | Visit order |
| --- | --- |
| Preorder | `1, 2, 4, 5, 3, 6` |
| Inorder | `4, 2, 5, 1, 3, 6` |
| Postorder | `4, 5, 2, 6, 3, 1` |
| Level order | `1, 2, 3, 4, 5, 6` |

For preorder, node `1` is visited before either subtree. For postorder, both subtrees are completed before node `1` is visited.

## Complexity Analysis

Let:

- `n` be the number of nodes.
- `h` be the height of the tree (the number of nodes on its longest root-to-leaf path).
- `w` be the maximum number of nodes at any one level.

Every traversal visits each node once, so its time complexity is **O(n)**.

Auxiliary space, excluding the returned result:

| Approach | Auxiliary space | Reason |
| --- | --- | --- |
| Recursive DFS | O(h) | The maximum number of active recursive calls follows the tree height. |
| Iterative DFS | O(h) for preorder | The explicit stack is bounded by the tree's height up to a constant factor. |
| BFS | O(w) | The queue can contain nodes from the widest level. |

For a balanced tree, height is O(log n). For a completely skewed tree, height is O(n). The maximum width can be O(n).

If the implementation stores all visited values in a result array, that output requires an additional O(n) space. Do not count the output array as auxiliary space.

## Correctness Requirements

Every implementation must satisfy the following contract:

1. Visit every non-null node in the tree exactly once.
2. Respect the specified traversal order:
   - Preorder: root, left, right.
   - Inorder: left, root, right.
   - Postorder: left, right, root.
   - Level order: increasing depth, from left to right within each level.
3. Return an empty result for a `null` root.
4. Return the root value exactly once for a single-node tree.
5. Handle trees with missing left or right children.
6. Do not modify node values or left/right child references.
7. Preserve repeated values as separate visits; node identity, not value uniqueness, determines whether a node has been visited.
8. Recursive and iterative implementations of the same DFS order must produce identical results.

The tree is assumed to be a valid finite binary tree: child references do not form cycles and a node is not shared by multiple parent nodes.

## Test Requirements

Each implementation's tests must verify:

- **Empty tree:** a `null` root produces an empty result.
- **Single node:** the only value is returned once.
- **Balanced tree:** verify all four expected orders using a representative tree.
- **Skewed trees:** verify left-only and right-only trees.
- **Missing children:** cover nodes with only a left child or only a right child.
- **Repeated values:** ensure distinct nodes with equal values are each visited.
- **Input preservation:** node values and child references remain unchanged.
- **DFS equivalence:** recursive and iterative versions of a traversal return the same order.
- **Visit count:** the result contains exactly one entry per node.
- **BFS ordering:** nodes are returned by increasing depth and left-to-right within each level.

Tests should assert exact sequences for deterministic traversal orders, not merely that the output contains the expected values.

## Implementations

No language implementations are linked yet.

## Visualization

No visualization is linked yet.

## Related Algorithms

- [Tree properties and subtree information](../tree-properties/tree-properties.md) — commonly uses postorder traversal to combine child results.
- [Binary search tree validation](../binary-search-tree-validation/binary-search-tree-validation.md) — relates to inorder traversal and BST ordering constraints.

## References

- [Open Data Structures: Binary Trees](https://opendatastructures.org/ods-python/6_Binary_Trees.html)
- [Introduction to Algorithms, 4th edition](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
