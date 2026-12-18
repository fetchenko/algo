# Data Structure Documentation Guidelines

Each data structure has one language-independent Markdown document named after the structure and stored at the root of its directory.

For example, the documentation for `binary-tree/` is `binary-tree.md`, not `README.md`.

The document should teach the reader how to understand the structure: what problem it addresses, how its organization works, what properties it relies on, and how those properties affect operations and implementation choices. It also defines the behavior and correctness requirements that every language implementation must satisfy.

Follow an explanatory progression rather than treating the document as an API reference. Introduce ideas before terminology, use examples to build a mental model, and explain the reasons behind important properties and complexity bounds.

## Template

Use this structure as a starting point. Keep sections that are relevant; do not add empty or irrelevant sections just to match the template.

```markdown
# Data Structure Name

## Overview

## How It Works

## Example

## Properties and Terminology

## Common Operations

## Complexity Analysis

## Correctness Requirements

## Test Requirements

## Implementation Considerations

## Advantages and Limitations

## Variants and Related Structures

## References
```

The template is a learning-oriented guide, not a rigid checklist. Combine or omit sections when doing so makes the explanation clearer.

## Content guidelines

### Overview

Introduce the structure in plain language.

Explain:

- What kind of data or relationships it organizes.
- What problem this organization helps solve.
- Its defining idea.
- Typical contexts in which it appears.

Where relevant, distinguish an abstract data type (the behavior exposed to users) from a data structure (the organization used to support that behavior).

Start with the mental model, not a list of formal properties.

### How It Works

Explain the structure's organization and the relationships between its elements.

Build the explanation from the central idea to the details. Describe how elements relate, how the structure is navigated, and what makes it different from alternative ways of organizing data.

Use diagrams when they clarify relationships. Explain what the diagram demonstrates instead of leaving it to speak for itself.

Keep the explanation independent of a particular programming language or implementation.

### Example

Use a small, representative example to make the abstract model concrete.

Explain the example in context:

- Identify the elements and their relationships.
- Walk through how a reader should interpret the structure.
- Show how relevant operations affect it when that helps explain its behavior.
- Include expected results for any operation being demonstrated.

Choose examples that expose the defining characteristics of the structure, not merely the simplest possible input.

### Properties and Terminology

Introduce terminology when it becomes useful to the explanation. Define terms clearly and connect them to the example where possible.

Explain the structural properties that distinguish the data structure. For each important property, describe why it matters and what would break if it were violated.

Examples include:

- A binary search tree's ordering relationship.
- A heap's parent-child priority relationship.
- A linked list's consistency between neighboring node references.
- A disjoint-set structure's partition into non-overlapping sets.

Do not list terminology or invariants without explaining their meaning and relevance. Include representation-specific properties only when documenting that representation.

### Common Operations

Explain the operations that are natural for the structure and how they work at a conceptual level.

For each relevant operation:

- Explain its purpose.
- Describe the main steps or relationships involved.
- Clarify what changes in the structure, if anything.
- Explain important edge cases or constraints.
- Connect its behavior to the structure's properties.

Use diagrams or step-by-step examples when they make a non-obvious operation easier to understand.

Do not assume every data structure supports the same operations. Define the intended interface and distinguish required operations from optional extensions. When multiple behaviors are reasonable, specify the shared contract that implementations must follow.

### Complexity Analysis

Explain not only the complexity of each operation, but why that complexity follows from the structure's organization.

- Define variables such as `n` (number of elements), `h` (tree height), or `k` (number of children).
- Connect the cost to the work performed, such as traversing nodes, following references, shifting elements, or maintaining an invariant.
- Distinguish worst-case, average/expected, and amortized bounds where relevant.
- Document auxiliary space as well as time complexity when it is meaningful.
- State assumptions that affect the result, including balancing guarantees, hashing assumptions, or the chosen representation.

A table is useful as a summary, but it should support the explanation rather than replace it.

Do not imply that a complexity bound is guaranteed by the abstract structure if it depends on a particular implementation or additional invariant.

### Correctness Requirements

Define the observable behavior and guarantees that every implementation must provide.

Cover relevant requirements such as:

- Supported values, keys, and duplicate policy.
- Empty and singleton behavior.
- Boundary and invalid operation behavior.
- Preservation of structural invariants after mutations.
- Iteration or traversal order, if specified.
- Whether operations return copies, references, iterators, or views.
- Mutation and aliasing expectations where observable.

Be precise where multiple valid contracts are possible. Choose a shared contract or explicitly identify behavior that is intentionally implementation-defined.

### Test Requirements

Describe what each implementation's tests must verify. Specify scenarios and properties, not a particular testing framework.

Include relevant categories:

- **Functional cases:** each supported operation and representative sequences of operations.
- **Edge cases:** empty and singleton structures, boundaries, missing values, duplicates, and structure-specific corner cases.
- **Invariant checks:** verify structural properties before and after mutations.
- **Correctness properties:** compare behavior against a simple reference model where practical; consider property-based or randomized operation sequences.
- **Mutation and aliasing:** verify the documented observable effects.
- **Complexity:** document expected bounds; add performance tests only when they provide meaningful evidence.

Test requirements describe what must be verified. Language-specific test files contain the executable tests.

### Implementation Considerations

Explain common ways to represent the structure and the trade-offs they introduce.

For example, a tree may store child references only, or also maintain parent references. The latter makes upward navigation easier but requires additional references to be kept consistent during mutations.

Discuss representation choices only when they materially affect memory use, supported operations, complexity, or correctness. Keep language-specific details in the corresponding implementation files.

### Advantages and Limitations

Explain what the structure makes easier and what it makes harder.

Relate advantages and limitations to its organization and invariants. Avoid generic claims that could apply to almost any data structure.

This section should help the reader understand when the structure is a good fit and when another structure may be more appropriate.

### Variants and Related Structures

Introduce meaningful variants and explain which additional constraints or guarantees they provide.

For example, a binary search tree adds an ordering property to a binary tree. A balanced search tree adds constraints that control height and improve worst-case operation costs.

Link to canonical documentation rather than duplicating full explanations or implementations.

### References

Link to reliable sources for further reading, formal definitions, analysis, or proofs.

## Abstract models and concrete representations

Some names refer primarily to an abstract data type (ADT), while others describe a particular structural organization. Make this distinction explicit when it affects the explanation or contract.

For example, a queue ADT defines FIFO behavior and can be implemented with a linked list or a circular buffer. The shared behavioral contract belongs in the queue documentation; representation-specific capacity and complexity details belong in the relevant implementation or variant.

Do not force all data structures into one representation model. Explain the abstraction and the chosen representation at the appropriate level.

## Consistency across implementations

The documentation is the shared specification for all language implementations.

- Implementations should satisfy the same observable contract.
- Keep language-specific details in the corresponding source files.
- Document representation-specific guarantees when they affect observable behavior or complexity.
- Keep tests next to the implementation they verify.
- Do not require identical internal representations across languages.

## Writing principles

- Explain concepts in a progression from intuition to formal detail.
- Prefer connected explanations over lists of disconnected facts.
- Use examples and diagrams to support the explanation, and interpret them in prose.
- Explain why a property or invariant matters, not only what it states.
- Explain the reasoning behind complexity bounds rather than presenting Big-O values alone.
- Avoid turning the document into a programming-language tutorial or API reference.
- Avoid repeating the same explanation across sections; link to related documentation where appropriate.
- Use precise language when defining behavior that implementations must share.

## Completion checklist

- [ ] The document is named after the data structure and stored in its directory.
- [ ] The purpose and central idea are understandable without reading source code.
- [ ] The structure's organization is explained with a useful example or diagram where appropriate.
- [ ] Important properties and terminology are explained in context.
- [ ] Common operations and their conceptual behavior are clear.
- [ ] Complexity bounds are explained with variables and assumptions defined.
- [ ] Correctness and test requirements are explicit.
- [ ] Representation choices and their trade-offs are explained where relevant.
- [ ] All implementations follow the shared contract or document their intentional variant.
- [ ] Links to existing implementations and visualizations are valid.
