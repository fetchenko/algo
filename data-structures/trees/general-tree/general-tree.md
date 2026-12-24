# General Tree

## Overview

A **tree** is a hierarchical data structure for representing elements that have parent-child relationships. It is useful when information is naturally organized into levels rather than in one sequence.

A file system is a familiar example. A directory can contain files and other directories, and those nested directories can contain further entries. An organizational chart has the same shape: a person may manage several people, each of whom may manage others.

Trees appear in many areas of computing, including file systems, document object models, syntax trees, game states, and indexes. More specialized structures—such as binary search trees, heaps, and tries—build on the same basic idea while adding constraints that support particular operations.

This document describes a **general rooted tree**. It does not assume that a node has a fixed number of children, or that children are ordered by their values.

## How It Works

A tree is made of **nodes** connected by **edges**. One node is chosen as the **root**. The root gives the structure its direction: every other node is below the root and has one parent.

Starting at the root, each node may have zero or more children. A child can itself have children, so the same relationship repeats at every level. A node with no children is a leaf.

For example, consider this hierarchy:

```text
             A
          /  |  \
         B   C   D
        / \      |
       E   F      G
```

Here, `A` is the root. Its children are `B`, `C`, and `D`. The nodes `E`, `F`, and `G` are further down the hierarchy. The subtree rooted at `B` contains `B`, `E`, and `F`.

The important feature is not the drawing's shape or the labels. It is the relationship: each non-root node belongs to exactly one parent, and following child relationships from the root reaches every node.

Because a node can have any number of children, a general tree can branch irregularly. One node may have no children, another may have one, and another may have many. A binary tree is a more restricted structure in which each node has at most two children.

A tree is usually navigated from the root by following child links. If the implementation also stores parent links, it can navigate upward as well. The abstract structure itself does not require a particular memory representation.

## Example

The hierarchy above can be interpreted as a company structure:

- `A` is the head of the organization.
- `B`, `C`, and `D` report directly to `A`.
- `E` and `F` report to `B`.
- `G` reports to `D`.

To find everyone below `B`, we inspect the subtree rooted at `B`: `B`, `E`, and `F`. To find everyone in the organization, we traverse the tree starting at `A`.

The example also shows why trees are useful: the structure represents both the elements and their hierarchical relationships. A flat list of the same names would not, by itself, tell us who reports to whom.

## Properties and Terminology

The parent-child relationships give a rooted tree several defining properties.

**One root.** A non-empty rooted tree has exactly one root, and the root has no parent. Every other node has exactly one parent. This prevents a node from appearing under two different branches.

**A unique path from the root.** There is exactly one path from the root to each node. If there were two different paths to the same node, the structure would contain a cycle or a node with multiple parents, violating the tree model.

**No cycles.** Following child relationships must never lead back to a node already on the path. A cycle would make the hierarchy ambiguous and could cause traversal algorithms to revisit nodes indefinitely.

**Connectedness.** Every node belongs to the hierarchy and is reachable from the root. A disconnected group of nodes is not part of the same rooted tree.

These properties imply that a non-empty tree with `n` nodes has exactly `n - 1` edges: every node except the root has one edge connecting it to its parent.

The following terms describe positions and relationships within the tree:

- **Parent and child:** directly connected nodes, where the parent is closer to the root.
- **Siblings:** nodes that share the same parent.
- **Leaf:** a node with no children.
- **Internal node:** a node with at least one child. The root can also be an internal node.
- **Ancestor:** a node on the path from the root to another node, excluding that node itself.
- **Descendant:** a node below another node, excluding that node itself.
- **Subtree:** a node together with all of its descendants.
- **Depth:** the number of edges from the root to a node. The root has depth `0`.
- **Height of a node:** the number of edges on the longest downward path from that node to a leaf. A leaf has height `0`.
- **Height of a tree:** the height of its root.

Height and depth describe different directions. Depth measures how far a node is from the root; height measures how far its deepest descendant is from it.

The ordering of children is a separate design choice. In an **ordered tree**, children have a meaningful sequence (for example, first child, second child). In an **unordered tree**, only the parent-child relationships matter. An implementation and its documentation should state which interpretation it provides, because traversal order and equality can depend on that choice.

## Common Operations

The general tree model describes relationships, not one mandatory API. The operations below are common ways to inspect and navigate a tree. Mutation behavior must be defined by the particular tree contract.

### Accessing relationships

Given a node, an implementation may expose its parent and its children. Getting the children means inspecting the collection of direct descendants, not all descendants in the subtree.

If a node has `k` children, returning or iterating over that collection takes `O(k)` time in a representation that stores the children as a collection. Access to a parent can be `O(1)` when parent references are stored.

### Traversal

Traversal means visiting the nodes of the tree in a defined order. Unlike an array, a general tree has no single inherent sequence of elements. The traversal strategy determines the order.

Two broad strategies are commonly used:

- **Depth-first traversal (DFS):** explore a child subtree before moving to the next sibling. Preorder visits a node before its children; postorder visits it after its children.
- **Breadth-first traversal (BFS):** visit nodes level by level, usually using a queue.

For the example tree, preorder DFS (visiting children from left to right) produces `A, B, E, F, C, D, G`. Level-order BFS produces `A, B, C, D, E, F, G`.

Traversal order among siblings is meaningful only if the tree defines an order for its children. For an unordered tree, an implementation may still choose an iteration order, but that order should not be mistaken for a property guaranteed by the abstract model.

### Searching

Searching looks for a node whose value or other property matches a condition. A general tree does not impose a value-ordering rule, so there is no branch to eliminate based on a comparison. In the worst case, the search must inspect every node.

A search can use DFS or BFS depending on what the caller needs. BFS is useful when the goal is to find a matching node with the smallest depth; DFS may use less auxiliary memory on wide trees, depending on the tree shape and implementation.

### Adding a child

A common mutation is to attach a new node as a child of an existing node. This adds an edge and places the new node within the parent's subtree.

The operation must preserve the tree properties. In particular, the new child must not already be attached elsewhere in the tree, and attaching it must not create a cycle. If entire subtrees can be attached, the contract must also define whether the subtree must be detached first and whether sharing nodes between trees is allowed.

### Removing a node or subtree

Removing a node is not fully defined by the general tree model. One common policy is to remove the node and its entire subtree. Another possible policy is to remove only the node and reattach its children to its parent.

These policies produce different results, so an implementation must document which behavior it supports. Whichever policy is chosen, the remaining structure must still satisfy the tree properties.

## Complexity Analysis

Let:

- `n` be the number of nodes in the tree.
- `h` be the height of the tree.
- `w` be the maximum number of nodes at any one depth.
- `k` be the number of children of a particular node.

The shape of a general tree is not constrained. It may be shallow and wide or deep and narrow. Therefore, the tree abstraction alone does not guarantee a small height.

| Operation | Typical time complexity | Why |
|---|---:|---|
| Get root | `O(1)` | The root is normally stored directly. |
| Get parent | `O(1)` | If parent references are maintained. |
| Iterate over children | `O(k)` | Each direct child is visited. |
| Search | `O(n)` | In the worst case, every node must be inspected. |
| Full traversal | `O(n)` | Every node is visited once. |
| Calculate height | `O(n)` | In general, the subtree must be inspected. |
| Calculate node count | `O(n)` | Unless a count is maintained and kept up to date. |
| Calculate depth | `O(h)` | When following parent references toward the root. |

A DFS traversal typically uses `O(h)` auxiliary space for its recursion stack or explicit stack. BFS uses `O(w)` auxiliary space for the queue holding a level's nodes. These bounds describe traversal workspace and do not include the memory occupied by the tree itself.

Mutation costs depend on the representation and contract. Appending a child to a dynamic array may be amortized `O(1)), while removing a subtree may require visiting its nodes if they must be individually detached or reclaimed. Do not assign one universal complexity to insertion or removal without specifying those details.

## Correctness Requirements

An implementation of a general rooted tree should preserve the properties that define the structure:

- A non-empty tree has one root with no parent.
- Every other node has exactly one parent.
- Every node is reachable from the root.
- There are no cycles or shared child nodes within the same tree.
- Mutations leave all parent and child relationships consistent.
- Traversal visits every reachable node exactly once.
- Any promised child ordering is preserved by operations that modify children.

The contract should also define whether an empty tree is supported, whether child order is significant, what happens when an invalid mutation is attempted, and whether a removed subtree remains usable as a separate tree.

## Test Requirements

Tests should verify both observable behavior and the structural properties of the tree.

Useful cases include:

- An empty tree, if supported, and a tree containing only a root.
- A chain-shaped tree, where each node has at most one child.
- A wide tree, where one node has many children.
- A tree with several levels and branches of different depths.
- Correct parent, child, sibling, ancestor, and descendant relationships.
- Correct depth and height for the root, internal nodes, and leaves.
- DFS and BFS traversal orders, including the specified sibling order.
- Searching for a value at the root, in a deep subtree, and a value that is absent.
- Mutations that would create a cycle or give a node multiple parents.
- Removal behavior for leaves, internal nodes, and the root, according to the documented policy.

After each mutation, tests should check the tree invariants. Property-based tests can generate trees and sequences of valid and invalid mutations, then verify that the invariants continue to hold.

## Implementation Considerations

A common node-based representation stores a value and a collection of child references:

```typescript
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}
```

This supports an arbitrary number of children and makes downward navigation straightforward. It does not make upward navigation direct: finding a node's parent may require searching from the root.

An implementation can also store a parent reference on each node. This makes upward navigation efficient, but every mutation must update both directions consistently. Maintaining redundant references introduces a correctness obligation: a child listed by a parent must point back to that same parent.

The collection used for children is another trade-off. A dynamic array provides compact storage and efficient iteration, while a linked representation may make some insertions and removals easier when the relevant position is already known. The best choice depends on expected operations; the abstract tree model does not mandate one representation.

Recursive traversal often maps naturally to the recursive definition of a tree, but a very deep tree can exceed the language runtime's call-stack limit. An explicit stack or queue avoids relying on call-stack depth and can be preferable when input depth is not controlled.

## Advantages and Limitations

Trees represent hierarchical relationships directly. Subtrees make it possible to reason about and operate on an entire branch as a unit, and traversal strategies provide systematic ways to visit all nodes or search by level.

A general tree is flexible because each node can have any number of children. That flexibility also means it provides few performance guarantees on its own. There is no inherent ordering for efficient lookup, and the height can grow linearly with the number of nodes.

Specialized tree structures address particular limitations by adding rules. For example, search trees add ordering, while balanced search trees constrain height. Those additional guarantees come with more complex mutation logic and invariants.

## Variants and Related Structures

- **Ordered tree:** defines a meaningful order among the children of each node.
- **N-ary tree:** often describes a tree with a bound on the number of children per node; the precise bound should be stated.
- **Binary tree:** restricts each node to at most two children, commonly distinguished as left and right.
- **Binary search tree:** adds an ordering invariant to a binary tree to support search and ordered operations.
- **Balanced search tree:** maintains additional constraints to keep height logarithmic, supporting predictable operation costs.
- **Heap:** uses a tree-shaped organization and a parent-child priority invariant.
- **Trie:** organizes sequences, commonly strings, by shared prefixes.

These structures should have their own documentation when their additional constraints change how they work, what operations they support, or their complexity guarantees.

## Related Traversal Algorithms

- [Breadth-First Search (BFS)](../../../algorithms/general-tree/breadth-first-search/breadth-first-search.md)
- [Depth-First Search (DFS)](../../../algorithms/general-tree/depth-first-search/depth-first-search.md)

## References

- [Open Data Structures](https://opendatastructures.org/)
- [Introduction to Algorithms](https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/)
