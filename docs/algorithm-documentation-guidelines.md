# Algorithm Documentation Guidelines

This document defines the content and quality requirements for documentation belonging to an individual algorithm.

Each algorithm must have one Markdown document named after the algorithm, using the same kebab-case name as its directory.

For example, the documentation file for `merge-sort/` is `merge-sort.md`.

The document is language-independent: it describes the algorithm's behavior and requirements, not a particular implementation or testing framework.

## 1. File location and naming

Keep the documentation at the root of the algorithm directory, alongside its language implementations and visualization.

```text
merge-sort/
├── merge-sort.md
├── typescript/
│   ├── index.ts
│   └── index.test.ts
├── javascript/
│   ├── index.js
│   └── index.test.js
├── python/
│   ├── index.py
│   └── test_index.py
└── visualization/
    └── index.html
```

Naming rules:

- Use the algorithm's kebab-case directory name for its Markdown file.
- Keep exactly one canonical documentation file per algorithm.
- Do not use a generic `README.md` for algorithm-level documentation.
- Keep repository-wide guidance in `docs/`, not in individual algorithm documents.

## 2. Standard document structure

Use the following sections as the default structure. Keep required sections for every algorithm; include conditional and optional sections only when they are relevant.

```markdown
# Algorithm Name

## Overview

## When to Use

## How It Works

## Example

## Complexity Analysis

## Algorithm Properties

## Correctness Requirements

## Test Requirements

## Implementations

## Visualization

## Advantages and Limitations

## Related Algorithms

## References
```

## 3. Section requirements

### Overview — required

Explain briefly:

- What problem the algorithm solves.
- Its central idea.
- The general technique or approach it uses, when relevant.

A reader should understand the algorithm's purpose without reading its source code.

### When to Use — required

Describe:

- Suitable use cases and problem characteristics.
- Preconditions and input constraints.
- Situations where another approach may be more appropriate.

Do not present an algorithm as universally suitable.

### How It Works — required

Explain the algorithm's logical steps independently of a programming language.

- Describe the important operations and decisions.
- Explain how the algorithm progresses toward a result.
- Include pseudocode when it makes the explanation clearer.
- Explain assumptions that affect correctness.

The explanation should be detailed enough for someone to implement the algorithm independently.

### Example — required

Provide a representative input and expected output.

- Walk through intermediate steps when they help explain the algorithm.
- Choose an example that demonstrates its essential behavior.
- Ensure the expected result is correct and consistent with the documented contract.

### Complexity Analysis — required

Document time and auxiliary space complexity.

- State best, average, and worst-case time complexity when those cases are meaningful and differ.
- State auxiliary space complexity.
- Define the variables used in the complexity expressions.
- Explain the reasoning behind the analysis.
- State assumptions that affect the result, such as input representation or implementation strategy.
- Distinguish auxiliary space from total space when that distinction matters.

Do not list Big-O expressions without explaining what they describe.

### Algorithm Properties — conditional

Document relevant properties where applicable, for example:

- Stable or unstable.
- In-place or not in-place.
- Deterministic or randomized.
- Complete or incomplete.
- Optimal or approximate.
- Recursive or iterative.

Do not force irrelevant properties onto an algorithm. Define the meaning of a property if it could be ambiguous.

### Correctness Requirements — required

Define the algorithm's language-independent behavioral contract. These requirements describe what every implementation must do.

Include relevant details such as:

- Expected result and return-value semantics.
- Preconditions and supported input constraints.
- Behavior for empty, minimal, duplicate, or otherwise special inputs.
- Whether the input may be mutated.
- Required ordering, tie-breaking, or duplicate-handling behavior.
- Correctness properties that must always hold.

Be explicit when multiple reasonable behaviors are possible. For example, a search algorithm may return any matching index or specifically the first matching index; these are different contracts.

### Test Requirements — required

Describe what an implementation's test suite must verify. Specify behavior and scenarios, not a particular test framework or source-code structure.

Organize requirements where useful:

**Functional scenarios**
- Representative successful and unsuccessful cases.
- Expected outputs and return-value behavior.

**Edge cases**
- Empty and minimal inputs.
- Boundary values.
- Duplicates, repeated values, or special input arrangements.
- Other algorithm-specific corner cases.

**Correctness properties**
- Invariants or properties that should hold across many inputs.
- Relationships between input and output.
- Useful candidates for property-based testing.

**Input validation**
- Invalid or unsupported input behavior, if the algorithm defines it.
- Preconditions that implementations may assume rather than validate.

**Mutation and side effects**
- Whether the input must remain unchanged or may be modified.
- Any other observable side effects that need verification.

**Performance**
- Relevant input sizes and expected complexity.
- Performance constraints only when they can be measured meaningfully and consistently.

Not every subsection applies to every algorithm. Include the relevant ones and state clearly when a behavior is intentionally unspecified.

### Implementations — required

Link to the language directories that contain actual implementations.

List only languages that are implemented. Keep implementation details and language-specific API documentation in the relevant source files rather than duplicating them here.

### Visualization — optional

Link to the visualization when one exists. Explain briefly what it demonstrates and which aspects of the algorithm it helps the reader understand.

### Advantages and Limitations — required

Describe meaningful trade-offs, such as:

- Performance characteristics.
- Memory usage.
- Input restrictions.
- Practical implementation considerations.
- Situations where an alternative is preferable.

Avoid repeating the overview or complexity table without adding context.

### Related Algorithms — optional

Link to algorithms that solve similar problems, use related techniques, or provide useful comparisons. Link to their canonical locations; do not duplicate implementations.

### References — recommended

Provide reliable sources for further reading, proofs, or details. Link directly to relevant material and distinguish external references from the project's own explanations.

## 4. Required and optional sections

| Section | Requirement |
| --- | --- |
| Overview | Required |
| When to Use | Required |
| How It Works | Required |
| Example | Required |
| Complexity Analysis | Required |
| Algorithm Properties | Conditional |
| Correctness Requirements | Required |
| Test Requirements | Required |
| Implementations | Required |
| Visualization | Optional |
| Advantages and Limitations | Required |
| Related Algorithms | Optional |
| References | Recommended |

A required section must contain relevant information. It does not mean every possible property or test category must apply to every algorithm.

## 5. Relationship between documentation and tests

Keep these responsibilities separate:

| Artifact | Responsibility |
| --- | --- |
| Algorithm documentation | Explains the algorithm and defines its language-independent contract and test requirements. |
| Implementation | Provides the algorithm in a particular programming language. |
| Test files | Verify that a particular implementation satisfies the documented requirements. |
| Test data | Supplies concrete inputs and expected outputs where reusable data is useful. |
| Visualization | Helps explain the algorithm's execution. |

The documentation is the shared specification. Each language implementation has its own tests, but those tests should verify the same documented behavior.

Do not create different algorithm contracts for different languages unless a genuine language-specific constraint requires it. If behavior differs by implementation, explain why and keep the core algorithm semantics consistent.

Test requirements are not a replacement for executable tests. They describe what must be verified; test files perform that verification.

## 6. Quality checklist

Before considering an algorithm's documentation complete, check that:

- [ ] The document is named after the algorithm and is in the algorithm directory root.
- [ ] The problem and the algorithm's main idea are clear.
- [ ] The use cases, preconditions, and input constraints are documented.
- [ ] The steps can be understood without reading source code.
- [ ] The example and expected output are correct.
- [ ] Time and auxiliary space complexity are stated and explained.
- [ ] Relevant algorithm properties are documented.
- [ ] The behavioral contract is explicit, including ambiguous cases.
- [ ] Test requirements cover functional behavior and important edge cases.
- [ ] Correctness properties and mutation behavior are covered where relevant.
- [ ] Links point to existing implementations and visualizations.
- [ ] Advantages, limitations, and relevant alternatives are described.

## 7. General principles

- Keep the document focused on the algorithm, not on a specific language.
- Prefer precise, testable statements over vague descriptions.
- Do not document properties that do not apply.
- Do not claim a complexity or correctness guarantee without supporting reasoning.
- Keep examples consistent with the documented behavior.
- Update the documentation when the algorithm contract or requirements change.
- Avoid duplicating project-wide conventions in every algorithm document.
