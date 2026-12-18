# Data Structure Documentation Guidelines

Each data structure has one language-independent Markdown document named after the structure and stored at the root of its directory.

For example, the documentation for `binary-tree/` is `binary-tree.md`, not `README.md`.

The document defines the abstract structure, its observable behavior, supported operations, invariants, and requirements that every language implementation and its tests must satisfy. Keep implementation-specific details in the corresponding language directory.

## Template

Use this structure as a starting point. Keep sections that are relevant; do not add empty or irrelevant sections just to match the template.

```markdown
# Data Structure Name

## Overview

## Abstract Model

## Invariants

## Operations

## Complexity Analysis

## Correctness Requirements

## Test Requirements

## Implementations

## Visualization

## Variants and Related Structures

## References
```

## Content guidelines

### Overview

Explain what the structure stores or organizes, the problem it helps solve, and its defining idea. Distinguish the abstract data type (what behavior it provides) from a particular representation (how it is implemented) when both concepts apply.

### Abstract Model

Describe the logical contents and relationships between elements independently of a programming language or concrete implementation.

Include a diagram or small example when it clarifies the model. State relevant terminology and assumptions, such as whether values may repeat or whether keys are unique.

### Invariants

List the properties that must remain true after every valid operation. Examples include:

- A binary search tree's ordering relationship between each node and its descendants.
- A heap's parent-child priority relationship.
- A linked list's consistency between neighboring node references.
- A disjoint-set structure's partition of elements into non-overlapping sets.

Explain why each invariant matters to the correctness of supported operations. Include representation-specific invariants only when the document is explicitly specifying that representation.

### Operations

Specify the public operations and their behavior. For each operation, document:

- Name and purpose.
- Inputs and preconditions.
- Return value and observable effects.
- Behavior for empty, missing, duplicate, or boundary cases, as applicable.
- Whether the operation mutates the structure.
- Any ordering, tie-breaking, or error behavior that implementations must share.

A table is often useful:

| Operation | Behavior | Time complexity |
| --- | --- | --- |
| `operationName` | Describe the observable behavior | `O(...)` |

Do not list operations that are not part of the intended interface. Separate required operations from optional extensions.

### Complexity Analysis

Document time and auxiliary space complexity for each supported operation.

- Define variables such as `n` (number of elements) and `h` (tree height).
- State assumptions that affect complexity, including balancing guarantees, hashing assumptions, or amortized behavior.
- Distinguish worst-case, average/expected, and amortized bounds where relevant.
- Account for the chosen representation when multiple implementations have different complexity guarantees.

Do not imply that a complexity bound is guaranteed by the abstract data type if it depends on a particular implementation.

### Correctness Requirements

Define the behavior every implementation must provide, independent of language and internal representation.

Cover relevant requirements such as:

- Supported values, keys, and duplicate policy.
- Empty and singleton behavior.
- Boundary and invalid operation behavior.
- Preservation of invariants after mutations.
- Iteration or traversal order, if specified.
- Whether operations return copies, references, iterators, or views.
- Mutation and aliasing expectations where observable.

Be precise where multiple valid contracts are possible. Choose a shared contract or explicitly identify behavior that is intentionally implementation-defined.

### Test Requirements

Describe what each implementation's tests must verify. Specify scenarios and properties, not a particular testing framework.

Include relevant categories:

- **Functional cases:** each supported operation and representative sequences of operations.
- **Edge cases:** empty and singleton structures, boundaries, missing values, duplicates, and structure-specific corner cases.
- **Invariant checks:** verify invariants before and after mutations.
- **Correctness properties:** compare behavior against a simple reference model where practical; consider property-based or randomized operation sequences.
- **Mutation and aliasing:** verify the documented observable effects.
- **Complexity:** document expected bounds; add performance tests only when they provide meaningful evidence.

Test requirements describe what must be verified. Language-specific test files contain the executable tests.

### Implementations

Link to language directories that contain implementations. List only languages that are actually present.

Implementations may use different internal representations, but they must satisfy the shared contract unless a documented representation-specific variant is intended.

### Visualization

Link to a visualization if one exists and briefly state what it demonstrates, such as the abstract relationships, invariant preservation, or operation behavior.

### Variants and Related Structures

Describe meaningful variants and alternatives, and explain when their trade-offs matter. Link to canonical documentation rather than duplicating explanations or implementations.

### References

Link to reliable sources for further reading, formal definitions, or proofs.

## Abstract data types and concrete representations

Some names refer primarily to an abstract data type (ADT), while others usually refer to a concrete structure or representation. Make this distinction explicit when it affects the contract.

For example, a queue ADT can be implemented with a linked list or a circular buffer. The queue's FIFO behavior is part of the shared contract; representation-specific capacity and complexity details belong to the relevant implementation or variant.

Do not force all data structures into one representation model. Document the abstraction and the chosen representation at the appropriate level.

## Consistency across implementations

The documentation is the shared specification for all language implementations.

- Implementations should satisfy the same observable contract.
- Keep language-specific details in the corresponding source files.
- Document representation-specific guarantees when they affect observable behavior or complexity.
- Keep tests next to the implementation they verify.
- Do not require identical internal representations across languages.

## Completion checklist

- [ ] The document is named after the data structure and stored in its directory.
- [ ] The abstract model and purpose are clear.
- [ ] Relevant invariants are explicit.
- [ ] Supported operations, preconditions, and observable behavior are specified.
- [ ] Complexity bounds are stated with assumptions and variables defined.
- [ ] Test requirements cover operations, edge cases, and invariant preservation.
- [ ] All implementations follow the shared contract or document their intentional variant.
- [ ] Links to existing implementations and visualizations are valid.
