# Depth-First Search (DFS) for Binary Trees

## Overview

Depth-first search (DFS) explores a tree by following a branch as far as possible before returning to explore another branch. In a binary tree, each node has two distinct child positions: left and right.

DFS is combined with a **traversal order**, which specifies when the current node is visited relative to its subtrees:

- **Preorder (node-left-right):** visit the node, then its left subtree, then its right subtree.
- **Inorder (left-node-right):** traverse the left subtree, visit the node, then traverse the right subtree.
- **Postorder (left-right-node):** traverse the left subtree, then the right subtree, then visit the node.

The notation describes the position of the current node relative to its child subtrees. It is not a description of whether the implementation is recursive or iterative. Recursive and iterative implementations can produce the same traversal order.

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

Recursive DFS uses the runtime call stack to remember a parent while a child subtree is being processed. Iterative DFS stores equivalent pending work in an explicit stack. The traversal order is determined by **when a node is visited** and, for iterative algorithms, by **which child is scheduled next**.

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

These definitions are useful as a correctness reference for the iterative versions.

### Iterative preorder: one stack

Preorder visits a node as soon as it is removed from the stack. The remaining work is to schedule its children in the required order.

A stack is last-in, first-out (LIFO). Because the left subtree must be processed before the right subtree, push the **right child first**, then the **left child**. The left child is then on top and is popped next.

```text
preorderIterative(root):
  if root is absent: return []

  stack = [root]
  result = []

  while stack is not empty:
    node = stack.pop()
    visit(node)

    if node.right exists: stack.push(node.right)
    if node.left exists: stack.push(node.left)

  return result
```

The stack contains nodes that have been discovered but not visited yet. Pushing right before left is not an arbitrary implementation detail: it compensates for the stack's LIFO behavior so the output still follows Node → Left → Right.

### Iterative inorder: one stack

Inorder cannot visit a node immediately when it is first reached. It must first finish the node's left subtree.

The stack stores the path of ancestors whose left side is being explored:

1. Starting from the current node, push it and continue to its left child until there is no left child.
2. Pop the top node and visit it. Its left subtree is now complete.
3. Continue from that node's right child.
4. Repeat until there is no current node and the stack is empty.

The stack represents the return path that recursive calls would otherwise preserve. After a node is popped and visited, its right subtree becomes the next subtree to explore.

### Iterative postorder: two stacks

Postorder requires **Left → Right → Node**: both child subtrees must be completed before the parent is visited. A simple pop-and-visit loop cannot do this directly, because the parent is encountered before its descendants.

The two-stack method separates discovery from final visitation:

- The **processing stack** determines which node is handled next.
- The **reversed-order stack** stores each removed node's value.
- Popping the reversed-order stack produces the final postorder sequence.

For each node removed from the processing stack, push its value onto the reversed-order stack. Then push its left child followed by its right child onto the processing stack. Since the processing stack is LIFO, the right child is processed first.

```text
postorderTwoStacks(root):
  if root is absent: return []

  processing = [root]
  reversed = []

  while processing is not empty:
    node = processing.pop()
    reversed.push(node.value)

    if node.left exists: processing.push(node.left)
    if node.right exists: processing.push(node.right)

  result = []
  while reversed is not empty:
    result.push(reversed.pop())

  return result
```

For the example tree, the processing stack removes nodes in this order:

`A, C, F, B, E, D`

The temporary stack receives that same sequence. Popping it reverses the sequence and produces:

`D, E, B, F, C, A`

This is left-right-node postorder. The first pass is not the final traversal: it deliberately visits right subtrees before left subtrees and records parents before descendants. The second stack reverses both relationships, putting descendants before parents and restoring left-before-right order.

The approach is straightforward because the second stack performs the reversal explicitly. Its trade-off is O(n) auxiliary space.

### Iterative postorder: one stack with child-state tracking

A one-stack implementation needs to remember **which child of the current node should be processed next**. Unlike preorder, it cannot simply pop a node and immediately visit it. Unlike inorder, it must wait for both child subtrees.

The implementation uses a stack of frames. Each frame contains:

- `node`: the node currently being processed.
- `nextChildIndex`: which child position should be considered next.

For a binary tree, the child positions are handled in a fixed sequence:

- `0`: left child has not yet been scheduled.
- `1`: left position has been handled; right child has not yet been scheduled.
- `2`: both child positions have been handled; the node can now be visited.

The frame remains on the stack while a child subtree is processed. When that child finishes, its frame is popped and execution resumes at the parent frame, whose index was already advanced. This is the explicit equivalent of a recursive call returning to its parent.

```text
postorderOneStack(root):
  if root is absent: return []

  stack = [{ node: root, nextChildIndex: 0 }]
  result = []

  while stack is not empty:
    frame = stack.top()

    if frame.nextChildIndex is 0:
      frame.nextChildIndex = 1
      if frame.node.left exists:
        stack.push({ node: frame.node.left, nextChildIndex: 0 })

    else if frame.nextChildIndex is 1:
      frame.nextChildIndex = 2
      if frame.node.right exists:
        stack.push({ node: frame.node.right, nextChildIndex: 0 })

    else:
      visit(frame.node)
      stack.pop()

  return result
```

The order of operations is important:

1. Advance the parent's child index **before** pushing the child frame.
2. Process the child's entire subtree because its frame is now on top.
3. Return to the parent with its index already pointing to the next child position.
4. Visit and pop the parent only after both child positions have been handled.

For a leaf, both child positions are absent, so the frame advances through both states and is then visited. For a node with only a right child, the left position is still marked as handled before the right child is pushed; the missing left child does not change the meaning of the right position.

This is the same control-flow information that recursive calls keep implicitly. The stack stores the active path, while each frame stores where execution must resume after a child returns. It uses O(h) auxiliary space, where h is the tree height.

### Comparing iterative postorder approaches

| Consideration | Two stacks | One stack with child state |
|---|---|---|
| Main idea | Collect a reversed traversal, then reverse it | Keep each parent frame until both child positions are complete |
| State tracking | The second stack represents the reversal | Each frame stores the next child position |
| Auxiliary space | O(n) | O(h) |
| Control flow | Simpler, two distinct passes | More detailed state transitions |
| Main trade-off | Uses more memory | Uses less memory but is easier to implement incorrectly |

Both approaches produce the same left-right-node order. The two-stack approach is useful when simplicity and an obvious reversal are priorities. The one-stack approach is useful when reducing auxiliary memory matters, especially for a sparse or skewed tree where h can be much smaller than n.

## Complexity Analysis

Let n be the number of nodes and h be the tree height measured in edges.

All traversals take O(n) time: every node is visited once and each child reference is considered a constant number of times.

| Implementation | Auxiliary space | Reason |
|---|---:|---|
| Recursive preorder, inorder, postorder | O(h) | The call stack contains the active root-to-current path. |
| Iterative preorder | O(h) worst-case for a binary tree | The pending right subtrees and current path are bounded by the tree height. |
| Iterative inorder | O(h) | The stack contains ancestors along the current left descent. |
| Iterative postorder (two stacks) | O(n) | The processing and reversed-order stacks can collectively retain a linear number of nodes or values. |
| Iterative postorder (one stack) | O(h) | The stack contains frames along the active root-to-current path. |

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

For iterative preorder, the right child is pushed before the left child so that the left child is popped first. For one-stack iterative postorder, each frame advances through the left and right child positions and is visited only after both have been handled. For two-stack iterative postorder, the first pass records a root-right-left sequence and the second stack reverses it to left-right-root.

The tree contract guarantees no cycles and no shared child nodes. Graph DFS requires visited-node tracking and is outside this contract.

## Test Requirements

The tests should verify both the traversal contract and the implementation-specific state handling.

| Test case | Preorder (iterative) | Inorder (iterative) | Postorder (one stack) | Postorder (two stacks) |
|---|---:|---:|---:|---:|
| Empty tree and single node | ✓ | ✓ | ✓ | ✓ |
| Asymmetric tree with missing child positions | ✓ | ✓ | ✓ | ✓ |
| Node with only a left child | — | — | ✓ | ✓ |
| Node with only a right child | — | — | ✓ | ✓ |
| Deep skewed tree | ✓ | ✓ | ✓ | ✓ |
| Input tree remains unchanged | ✓ | ✓ | ✓ | ✓ |

The recursive traversal tests provide the reference behavior for the traversal orders. The iterative postorder implementations should also be checked against the same expected postorder sequence.

The one-stack postorder tests are especially important for the child-state transitions:
- A left-only node must move from the left-child state to the right-child state and then visit the parent.
- A right-only node must skip the absent left child, process the right subtree, and only then visit the parent.
- A deep tree verifies that the explicit frame stack avoids recursive call-stack dependence.

Input-immutability tests compare the tree structure before and after traversal. Traversal should read child links, not rewrite or detach them.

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
