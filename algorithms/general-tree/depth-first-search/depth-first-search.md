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

## Recursive and Iterative Implementations

Recursive and iterative DFS follow the same depth-first exploration order. The difference is **who manages the nodes that still need to be explored**:

- Recursive DFS relies on the language runtime's call stack.
- Iterative DFS manages that work explicitly with a stack data structure.

Both approaches can implement preorder and postorder. The examples below use the same general-tree node shape:

```typescript
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}
```

### Recursive DFS: the call stack

A recursive function calls itself for each child. Each call creates a new stack frame that remembers its current node and where execution should continue after the child call returns.

```typescript
function depthFirstSearch<T>(root: TreeNode<T> | null): T[] {
  const result: T[] = [];

  function visit(node: TreeNode<T>): void {
    // Preorder: visit the node before exploring its children.
    result.push(node.value);

    for (const child of node.children) {
      visit(child);
    }

    // Postorder: visit the node after all its children have been explored.
    // To use postorder instead, move result.push(node.value) here.

    // Execution resumes here after all child calls return.
  }

  if (root !== null) {
    visit(root);
  }

  return result;
}
```

Consider the branch A → B → E. When `visit(A)` calls `visit(B)`, the call for A is paused. When B calls E, the call for B is paused too. After E finishes, execution returns to B. After B has finished all its children, execution returns to A, which can continue with its next child.

The call stack therefore represents the current path through the tree. A parent call is not lost when a child is visited; it remains suspended until that child returns.

The position of the visit operation determines the traversal order:

- **Preorder:** add the node to the result before the loop over its children.
- **Postorder:** add the node to the result after the loop over its children.

For example, moving `result.push(node.value)` below the loop changes the recursive traversal from preorder to postorder. The exploration strategy remains depth-first; only the visit timing changes.

### Iterative preorder DFS: an explicit stack

An iterative implementation replaces recursive calls with an array used as a last-in, first-out (LIFO) stack. The top of the stack is the next node to process.

```typescript
function dfsPreorderIterative<T>(root: TreeNode<T> | null): T[] {
  if (root === null) {
    return [];
  }

  const result: T[] = [];
  const stack: TreeNode<T>[] = [root];

  while (stack.length > 0) {
    const node = stack.pop()!;
    result.push(node.value);

    // Push children in reverse so the first child is processed first.
    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }

  return result;
}
```

A stack is LIFO: the last item pushed is the first item popped. If a node has children B, C, and D, pushing them in that order would cause D to be processed first. Pushing D, C, and then B makes B the next node popped, preserving the tree's first-to-last child order.

The iterative loop performs the same preorder actions as the recursive version: remove the next node from the pending work, visit it, and schedule its children. The explicit stack holds the nodes that recursive calls would otherwise leave pending in their suspended stack frames.

### Iterative postorder: visit after all children

Postorder has a different requirement from preorder: a node must be added to the result **after all of its child subtrees** have been traversed. Popping a node and immediately visiting it would produce preorder, so an iterative postorder implementation must retain enough state to know when a node's children are finished.

There are two useful approaches for a general tree:

- **Two stacks:** collect nodes in reverse postorder, then reverse that order to produce postorder.
- **One stack with child-index state:** keep a frame for each active node and record which child should be processed next. Visit a node when its frame has no unprocessed children.

#### Two-stack approach

The two-stack approach separates node processing from the final visit order:

- The **processing stack** decides which node to handle next.
- The **reversed-order stack** stores nodes temporarily. Popping this second stack produces the required postorder.

```typescript
function dfsPostorderIterative<T>(root: TreeNode<T> | null): T[] {
  if (root === null) {
    return [];
  }

  const result: T[] = [];
  const stack: TreeNode<T>[] = [root];
  const reversed: TreeNode<T>[] = [];

  // First pass: collect nodes in reverse postorder.
  // Do not add their values to the final result yet.
  while (stack.length > 0) {
    const node = stack.pop()!;
    reversed.push(node);

    // Push children in their normal order.
    // LIFO processing handles the last child first.
    for (const child of node.children) {
      stack.push(child);
    }
  }

  // Second pass: pop the temporary stack to visit nodes in postorder.
  while (reversed.length > 0) {
    result.push(reversed.pop()!.value);
  }

  return result;
}
```

For the example tree, the processing stack produces this temporary order:

`A, D, G, C, B, F, E`

This is not the traversal result. It is deliberately collected in reverse postorder: parents are recorded before their descendants, and sibling subtrees are processed from last to first. Popping the temporary stack reverses that sequence:

`E, F, B, C, G, D, A`

Now every child appears before its parent, and sibling subtrees return to their original first-to-last order. That is postorder.

The first pass is bookkeeping; a node is not appended to the final result until the second pass. This approach takes O(n) time and O(n) auxiliary space because both stacks can collectively retain a linear number of nodes.

#### One-stack approach: store the next child index

A general tree can have any number of children. Unlike a binary-tree-specific solution that only needs to track left and right children, a general-tree implementation must know which child comes next.

A stack frame stores the current node and the index of its next child to process:

```typescript
type Frame<T> = {
  node: TreeNode<T>;
  nextChildIndex: number;
};

function dfsPostorderIterativeOneStack<T>(
  root: TreeNode<T> | null,
): T[] {
  if (root === null) {
    return [];
  }

  const result: T[] = [];
  const stack: Frame<T>[] = [
    { node: root, nextChildIndex: 0 },
  ];

  while (stack.length > 0) {
    const frame = stack[stack.length - 1];

    if (frame.nextChildIndex < frame.node.children.length) {
      const child = frame.node.children[frame.nextChildIndex];
      frame.nextChildIndex++;

      stack.push({ node: child, nextChildIndex: 0 });
    } else {
      // All children have been processed, so visit the node.
      result.push(frame.node.value);
      stack.pop();
    }
  }

  return result;
}
```

The algorithm always examines the frame at the top of the stack:

1. If the node has an unprocessed child, advance `nextChildIndex` and push a frame for that child.
2. The child subtree is then processed before the algorithm returns to its parent frame.
3. If the node has no remaining children, append its value to the result and pop its frame.

The frame remains on the stack while a child subtree is being processed. Its `nextChildIndex` preserves the point at which traversal should resume. This is the same information the recursive call stack preserves when a recursive function pauses while visiting a child.

A node is appended only after all its children have been processed, so the resulting order is postorder. Because the next child is selected by increasing index, sibling subtrees are traversed from first to last.

This approach takes O(n) time and O(h) auxiliary space, where h is the tree height. The stack contains only the frames along the current root-to-node path. The returned result still requires O(n) space, which is separate from auxiliary space.

#### Comparing the two approaches

| Consideration | Two stacks | One stack with child index |
|---|---|---|
| Time | O(n) | O(n) |
| Auxiliary space | O(n) | O(h) |
| State tracking | Uses a second stack to reverse the order | Stores the next child index in each frame |
| Main idea | Collect reverse postorder, then reverse it | Resume each parent after its child subtree finishes |
| Trade-off | More memory, simpler control flow | Less auxiliary memory, more explicit state |

The two-stack approach is straightforward and makes the reversal relationship visible. The one-stack approach uses less auxiliary memory on tall, narrow trees, but requires careful state management. Both are valid for general trees; the one-stack version is not simply the binary-tree algorithm copied over, because it must handle an arbitrary number of children.

### Choosing between the approaches

| Consideration | Recursive DFS | Iterative DFS |
|---|---|---|
| Work management | Runtime call stack | Explicit array stack |
| Readability | Often simpler and closely matches the tree definition | More bookkeeping, but control is explicit |
| Deep trees | Can exceed the runtime's call-stack limit | Avoids recursion-depth limits |
| Auxiliary space | O(h), where h is tree height | O(n) worst case, where n is node count |

Both approaches take O(n) time because each node is visited once and each child link is inspected once. These auxiliary-space bounds exclude the O(n) result array. Recursive DFS is often the clearest starting point; iterative DFS is useful when tree depth may exceed the safe call-stack depth or when explicit control over pending work is needed.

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

All four implementations take O(n) time: each node is processed once, and each child link is inspected once.

| Implementation | Auxiliary space | Reason |
|---|---:|---|
| Recursive preorder | O(h) | The runtime call stack holds the active path from the root to the current node. |
| Recursive postorder | O(h) | The runtime call stack holds the active path while child subtrees are processed. |
| Iterative preorder | O(n) worst case | The explicit stack holds nodes waiting to be processed; a wide node can contribute many pending siblings. |
| Iterative postorder (two stacks) | O(n) | The processing stack and reversed-order stack together can retain a linear number of nodes. |
| Iterative postorder (one stack) | O(h) | The explicit stack stores one frame for each node on the active root-to-current-node path. |

These bounds exclude the input tree and the returned result array, which requires O(n) space when all node values are collected. For recursive traversals, h can be O(n) in a completely unbalanced tree. The iterative implementations avoid dependence on the language's call-stack limit, but they still require explicit auxiliary storage.

## Correctness Requirements

A correct DFS traversal must:
- Return an empty traversal when the root is absent.
- Visit every reachable node exactly once.
- Explore each node's children in the defined child order.
- Finish a child's entire subtree before moving to the next sibling.
- Preserve the input tree and its child relationships.
- Terminate for every finite, valid tree.

The visit-timing requirement depends on the requested traversal order:

- **Preorder:** visit each node before traversing any of its children. Therefore, a parent always appears before its descendants.
- **Postorder:** visit each node only after all of its children have been traversed. Therefore, every child appears before its parent.

For iterative preorder, pushing children onto a LIFO stack in reverse child order ensures they are processed from first to last. For two-stack iterative postorder, the first pass records nodes in reverse postorder; popping that temporary collection reverses the order so children precede their parent and sibling subtrees return to their original order. For one-stack iterative postorder, each frame records the next child index to process; the node is visited and its frame removed only after all of its children have been processed.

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
