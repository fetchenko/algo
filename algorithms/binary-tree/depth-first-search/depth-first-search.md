# Depth-First Search (DFS) for Binary Trees

## Overview

Depth-first search (DFS) explores a tree by following a branch as far as possible before returning to explore another branch. In a binary tree, each node has two distinct child positions: left and right.

The DFS strategy is combined with a **visit order**, which specifies when the current node is processed relative to its subtrees:

- **Preorder (node-left-right):** visit the node, then its left subtree, then its right subtree.
- **Inorder (left-node-right):** traverse the left subtree, visit the node, then traverse the right subtree.
- **Postorder (left-right-node):** traverse both subtrees, then visit the node.

The names describe the position of the node in the traversal sequence. Recursive and iterative implementations are strategies for managing pending work; they are not separate traversal orders.

## When to Use

- **Preorder:** parent-first processing, copying or serializing a tree, and prefix expression output.
- **Inorder:** retrieving the natural left-to-right node order. In a binary search tree specifically, inorder produces sorted values; an arbitrary binary tree has no such guarantee.
- **Postorder:** child-first processing, deleting a tree, calculating subtree results, and evaluating expression trees.
- **DFS generally:** when a complete branch or subtree should be processed before moving to another branch.

Use BFS when processing must proceed level by level or when the shallowest matching node is required.

## How It Works

Each node's left and right subtrees are themselves binary trees (possibly empty). This recursive property gives each traversal a simple definition.

| Order | Node position | Recursive rule |
|---|---|---|
| Preorder | Before both subtrees | Node → Left → Right |
| Inorder | Between the subtrees | Left → Node → Right |
| Postorder | After both subtrees | Left → Right → Node |

The order of the left and right subtrees is part of the contract. Swapping them changes the traversal result.

## Example

Consider:

~~~text
          A
         / \
        B   C
       / \   \
      D   E   F
~~~

| Traversal | Order | Result |
|---|---|---|
| Preorder | Node → Left → Right | A, B, D, E, C, F |
| Inorder | Left → Node → Right | D, B, E, A, C, F |
| Postorder | Left → Right → Node | D, E, B, F, C, A |

A missing child is simply skipped. For example, C has no left child, so its inorder sequence is C followed by F.

## Recursive and Iterative Implementations

Recursive DFS uses the runtime call stack to remember a parent while a child subtree is being processed. Iterative DFS stores equivalent pending work in an explicit stack. The visit position determines preorder, inorder, or postorder in either strategy.

### Recursive traversal

The recursive definitions directly express the three orders:

```text
preorder(node):
  if node is absent: return
  visit(node)
  preorder(node.left)
  preorder(node.right)

inorder(node):
  if node is absent: return
  inorder(node.left)
  visit(node)
  inorder(node.right)

postorder(node):
  if node is absent: return
  postorder(node.left)
  postorder(node.right)
  visit(node)
```

### Iterative preorder: one stack

A stack is last-in, first-out (LIFO). To process the left subtree before the right subtree, push the right child first and the left child second. The left child is then popped first.

### Iterative inorder: one stack

Inorder must delay visiting a node until its entire left subtree has been processed. The stack stores the path of ancestors to return to. Repeatedly push left descendants, then pop and visit a node, and continue with its right subtree.

### Iterative postorder: two stacks

The first stack processes nodes and pushes them onto a second stack. Push the left child before the right child onto the first stack; because it is LIFO, the right subtree is processed first. The second stack reverses that order, yielding left-right-node postorder when popped.

### Iterative postorder: one stack

A single stack can retain the current path. Track the last visited node to distinguish whether the right subtree still needs processing. Visit a node only when it has no unprocessed right subtree. This requires more careful state management than the two-stack method but uses O(h) auxiliary space.

## Complexity Analysis

Let n be the number of nodes and h be the tree height measured in edges.

All traversals take O(n) time: every node is visited once and each child reference is considered a constant number of times.

| Implementation | Auxiliary space | Reason |
|---|---:|---|
| Recursive preorder, inorder, postorder | O(h) | The call stack contains the active root-to-current path. |
| Iterative preorder | O(h) worst-case for a binary tree | Pending right subtrees and the active path are bounded by O(h). |
| Iterative inorder | O(h) | The stack contains ancestors along the current left descent. |
| Iterative postorder (two stacks) | O(n) | The processing and reverse-order stacks can collectively retain O(n) nodes. |
| Iterative postorder (one stack) | O(h) | The stack retains the active path and its traversal state. |

For a balanced tree, h is O(log n); for a skewed tree, h is O(n). These auxiliary-space bounds exclude the input tree and the O(n) result array. Recursive implementations can exceed the JavaScript runtime's call-stack limit on sufficiently deep trees; iterative versions avoid dependence on recursive call depth.

## Correctness Requirements

Every implementation must:
- Return an empty result for an absent root.
- Visit every reachable node exactly once.
- Preserve the distinction between left and right child positions.
- Visit the left subtree before the right subtree.
- Preserve the input tree and its links.
- Terminate for every finite, valid binary tree.

The visit-timing contract is specific to the requested order:
- **Preorder:** a node appears before every node in its left and right subtrees.
- **Inorder:** every node in the left subtree appears before the node, and every node in the right subtree appears after it.
- **Postorder:** every node in both subtrees appears before the node.

The tree contract guarantees no cycles and no shared child nodes. Graph DFS requires visited-node tracking and is outside this contract.

## Test Requirements

Tests should verify:
- Empty input and a single-node tree.
- Left-only and right-only nodes.
- A node with both children.
- Left-skewed and right-skewed trees.
- A sparse tree with missing children at different positions.
- Expected preorder, inorder, and postorder sequences.
- Correct left-before-right ordering.
- Duplicate values do not cause distinct nodes to be skipped.
- Input links remain unchanged.
- Deep trees for iterative implementations, and documented recursion limits for recursive implementations.
- Two-stack and one-stack iterative postorder agree with the recursive postorder result.

## Implementations

The traversal uses the shared node:

```typescript
interface BinaryTreeNode<T> {
  value: T;
  left: BinaryTreeNode<T> | null;
  right: BinaryTreeNode<T> | null;
}
```

See the TypeScript files in [the implementation directory](./typescript/).

## Related Algorithms

- [Breadth-First Search (BFS)](../breadth-first-search/breadth-first-search.md)
- [General-tree DFS](../../general-tree/depth-first-search/depth-first-search.md)
- [Graph DFS](../../graph/traversal/depth-first-search/depth-first-search.md)

## References

- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [Open Data Structures](https://opendatastructures.org/)
