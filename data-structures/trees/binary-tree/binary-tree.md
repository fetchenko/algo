# Binary Tree

## Overview

A **binary tree** is a tree in which each node has at most two children. The two possible child positions are conventionally called the **left child** and the **right child**.

This restriction gives every node a small, fixed number of child positions while preserving the hierarchical organization of a general tree. Binary trees are useful when a problem can be represented as nested relationships, expressions, or recursively defined choices.

Expression trees, decision trees, binary search trees, and binary heaps all use a binary-tree shape. However, a binary tree by itself does not imply that values are sorted, that the tree is balanced, or that it is complete. Its defining rule concerns the number and identity of child positions—not the values stored in the nodes.

## How It Works

Each node contains a value and has two possible links: one to its left child and one to its right child. Either link may be empty. A node may therefore have no children, only a left child, only a right child, or both children.

For example:

~~~text
             A
           /   \\
          B     C
         / \\     \\
        D   E     F
~~~

A is the root. Its left child is B and its right child is C. The subtree rooted at B contains B, D, and E. The subtree rooted at C contains C and F. Each subtree is itself a binary tree (possibly empty).

This recursive property is central to binary trees: many operations can be expressed in terms of the same operation applied to the left and right subtrees.

A binary tree is not necessarily filled from left to right. In the example, C has a right child but no left child. This is valid. The only structural restriction is that a node cannot have more than two children.

The left and right positions are distinct. Swapping a node's left and right subtrees generally produces a different binary tree, even if the same values remain present.

## Example

Consider an arithmetic expression:

~~~text
          *
        /   \\
       +     5
      / \\
     2   3
~~~

The root represents multiplication. Its left subtree represents addition, and its right child is the number 5. Reading the tree recursively gives (2 + 3) * 5.

The shape captures the grouping of the expression. A flat collection of the same operators and numbers would not express that grouping without additional ordering or parentheses. The left and right positions also record which expression is the left operand and which is the right operand.

## Properties and Terminology

The general tree concepts—root, parent, child, leaf, subtree, depth, and height—apply to binary trees as well. Binary trees add a few important details.

**At most two children.** Every node has zero, one, or two children. This does not require both child positions to be occupied.

**Left and right are distinct positions.** A missing left child does not cause the right child to become the left child. This matters for traversal, shape comparisons, and algorithms that interpret the positions differently.

**Recursive subtree structure.** The left subtree and right subtree of any node are each binary trees (either empty or rooted at that child). This allows algorithms to solve a problem for a node by combining results from its subtrees.

**Depth and height.** The depth of a node is the number of edges from the root to that node. The root has depth 0. The height of a node is the number of edges on the longest downward path from that node to a leaf. A leaf has height 0, and the height of the tree is the height of its root. For an empty tree, implementations commonly define height as -1 when using edge counts; another convention is possible, but it must be stated consistently.

**Subtree size.** The size of a tree is its number of nodes. For a node, its subtree size is one (the node itself) plus the sizes of its left and right subtrees.

### Common shape classifications

These terms describe additional shape constraints. They are useful, but they are not part of the definition of every binary tree.

- **Full (or proper) binary tree:** every node has either zero or exactly two children. A node with only one child is not allowed.
- **Complete binary tree:** every level except possibly the last is completely filled, and nodes on the last level are as far left as possible.
- **Perfect binary tree:** every internal node has exactly two children and all leaves are at the same depth.
- **Balanced binary tree:** a term for a family of height constraints. Its exact definition depends on the balancing rule; it should not be used as if it described one universal property.

These classifications are not interchangeable. A perfect binary tree is both full and complete, but a full binary tree need not be complete. A complete binary tree may have nodes with only a left child on its last level, so it need not be full.

## Common Operations

A binary tree is a structural model rather than one mandatory API. The operations below are common ways to inspect it. Insertion and deletion depend on the particular binary-tree variant and need an explicit contract.

### Accessing children

Reading a node's left or right child takes O(1) time when references are stored directly. A missing child is represented by an empty reference or equivalent value.

Accessing the parent is not automatically supported. It takes O(1) if parent references are stored, but otherwise requires navigation from an ancestor or a search from the root.

### Traversal

Traversal visits nodes in a defined order. Binary trees have three common depth-first orders, determined by when the current node is visited relative to its subtrees:

- **Preorder:** visit the node, then traverse the left subtree, then the right subtree.
- **Inorder:** traverse the left subtree, visit the node, then traverse the right subtree.
- **Postorder:** traverse the left subtree, traverse the right subtree, then visit the node.

For the first example:

| Traversal | Result |
|---|---|
| Preorder | A, B, D, E, C, F |
| Inorder | D, B, E, A, C, F |
| Postorder | D, E, B, F, C, A |

Inorder traversal is especially associated with binary trees. In a binary search tree, it visits values in sorted order because of the additional search-tree ordering invariant. An arbitrary binary tree has no such guarantee.

**Level-order traversal** visits nodes one level at a time, from left to right within each level. It is a breadth-first search (BFS) and is usually implemented with a queue. For the same example, the result is A, B, C, D, E, F.

Traversal visits each node once, so its time complexity is O(n). Recursive depth-first traversals use call-stack space proportional to the tree height, O(h). An iterative DFS uses an explicit stack; BFS uses a queue whose maximum size depends on the maximum width of the tree.

### Searching

A plain binary tree has no value-ordering rule. Finding a value may require visiting every node, so worst-case search is O(n). The left and right labels alone do not tell us which side contains a particular value.

A binary search tree is different: it adds an ordering invariant that allows search to eliminate one subtree at each step. That is a separate structure and is documented independently.

### Insertion and removal

A general binary tree does not prescribe where a new node should be inserted or what it means to remove a node. Different applications choose different policies.

For example, a complete binary tree may insert at the next available position in level order to preserve completeness. A binary search tree inserts according to its ordering rule. A decision tree may build branches according to the decisions being modeled.

Likewise, removing a node may mean removing its whole subtree, replacing it with a child, or applying a variant-specific reorganization. These choices affect shape and correctness, so they belong to the contract of the concrete variant rather than to binary trees in general.

## Complexity Analysis

Let:

- n be the number of nodes.
- h be the height of the tree, measured in edges.
- w be the maximum number of nodes at any one depth.

A binary tree's height depends on its shape. A tree can be a chain, where each node has at most one child, giving h = n - 1. It can also be balanced, with height proportional to log n. The binary-tree definition alone does not guarantee balance.

| Operation | Time complexity | Why |
|---|---:|---|
| Read left or right child | O(1) | One stored reference is accessed. |
| Read root | O(1) | The root is stored directly. |
| Search by value | O(n) | No ordering rule allows a subtree to be skipped. |
| Preorder, inorder, or postorder traversal | O(n) | Every node is visited once. |
| Level-order traversal | O(n) | Every node is enqueued and dequeued once. |
| Calculate height or size | O(n) | Every node may need to be inspected. |
| Follow parent references to the root | O(h) | At most one parent link is followed per level. |

Recursive DFS uses O(h) auxiliary space for the call stack. This is O(log n) for a height-balanced tree and O(n) for a chain-shaped tree. BFS uses O(w) auxiliary space for its queue, which can be O(n) in a wide tree.

These bounds describe operations on a general binary tree. A specialized variant may provide better bounds for particular operations by maintaining additional invariants. For example, a balanced binary search tree keeps height logarithmic to support logarithmic search and update operations.

## Correctness Requirements

A binary-tree implementation should preserve the defining structural properties:

- A non-empty tree has one root with no parent.
- Every node has at most one parent within the tree.
- Every node has at most one left child and at most one right child.
- Left and right child positions remain distinct; an absent child does not shift the other child into its position.
- Every node is reachable from the root, and there are no cycles or shared child nodes within the tree.
- If parent references are stored, they agree with the corresponding parent-to-child references.
- Traversals visit each reachable node exactly once and follow their specified order.

The contract should define whether an empty tree is supported, how missing children are represented, whether nodes may be shared between trees, and what insertion or removal means. Additional shape or ordering requirements must be documented by the relevant variant rather than assumed for every binary tree.

## Test Requirements

Tests should verify both traversal behavior and structural invariants.

Useful cases include:

- An empty tree, if supported, and a tree containing only a root.
- A root with only a left child and a root with only a right child.
- A node with two children.
- A left-skewed and a right-skewed tree.
- A tree with several levels and branches of different heights.
- Correct distinction between left and right children.
- Expected preorder, inorder, postorder, and level-order results.
- Searching for a value at the root, in each subtree, and a value that is absent.
- Correct height, depth, and subtree size for representative nodes.
- Mutations that would create a cycle or give a node multiple parents, if mutation is supported.
- Very deep trees to reveal recursion-depth limitations in recursive implementations.

For shape-specific variants, test the defining constraint after construction and after every mutation. For example, completeness tests should verify that no node appears to the right of a missing position on the last level.

## Implementation Considerations

A common node-based representation stores a value and two optional child references:

~~~typescript
interface BinaryTreeNode<T> {
  value: T;
  left: BinaryTreeNode<T> | null;
  right: BinaryTreeNode<T> | null;
}
~~~

This representation makes the two child positions explicit. Using null for a missing child makes absence unambiguous and avoids treating a valid value as a sentinel. Other representations are possible; for example, an array can represent a complete binary tree efficiently because parent and child positions can be derived from indices. That array layout is not generally convenient for arbitrarily shaped trees with many missing positions.

Parent references may be stored when upward navigation is important. They make moving to a parent efficient, but every mutation must maintain consistency in both directions.

Recursive implementations often mirror the tree's recursive structure and are easy to reason about. However, a highly skewed tree can produce recursion depth proportional to n. In JavaScript and TypeScript, do not assume tail-call optimization will protect a recursive traversal from stack limits. An explicit stack or queue is a practical alternative when tree depth may be large or untrusted.

Keep the plain binary-tree representation separate from the invariants of specialized structures. A binary search tree adds value ordering; a heap adds a priority relationship; a balanced search tree adds height constraints.

## Advantages and Limitations

The two child positions make binary trees simpler to represent and reason about than trees with an arbitrary number of children. Their recursive structure supports clear DFS algorithms, and the left/right distinction is useful for ordered expressions and decision processes.

However, a binary tree alone does not provide efficient lookup or update guarantees. Its height may be linear, and searching by value may require examining every node. The shape can also be unsuitable for array-based storage when many child positions are missing.

When a task requires a particular guarantee, use a specialized variant whose invariant provides it. Do not infer search efficiency from the word binary or balance from the fact that a tree has two child positions.

## Variants and Related Structures

- **General tree:** allows a node to have any number of children; a binary tree restricts this to two named positions.
- **Binary search tree:** adds an ordering rule between each node and the values in its left and right subtrees.
- **Balanced binary search tree:** maintains a height constraint, such as AVL or red-black balancing, to keep operations efficient.
- **Binary heap:** maintains a parent-child priority relationship and is commonly represented as a complete binary tree.
- **Expression tree:** represents operators and operands as a binary hierarchy when each operator has two operands.
- **Decision tree:** represents a sequence of decisions; two-child nodes commonly model two possible outcomes.

## References

- [Open Data Structures](https://opendatastructures.org/)
- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
- [NIST Dictionary of Algorithms and Data Structures: binary tree](https://www.nist.gov/dads/HTML/binarytree.html)
