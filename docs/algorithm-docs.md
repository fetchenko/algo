# Algorithm Documentation Guidelines

Each algorithm has one language-independent Markdown document named after the algorithm and stored at the root of its directory.

For example, the documentation for `merge-sort/` is `merge-sort.md`, not `README.md`.

The document explains the algorithm, defines its expected behavior, and specifies what every implementation must be tested against.

## Template

Use this structure as a starting point. Keep sections that are relevant; do not add empty or irrelevant sections just to match the template.

```markdown
# Algorithm Name

## Overview

## When to Use

## How It Works

## Example

## Complexity Analysis

## Correctness Requirements

## Test Requirements

## Implementations

## Visualization

## Related Algorithms

## References
```

## Content guidelines

### Overview
Explain the problem the algorithm solves and its main idea.

### When to Use
Describe suitable use cases, preconditions, input constraints, and when another approach may be preferable.

### How It Works
Explain the algorithm's steps independently of any programming language. Include pseudocode when it improves clarity.

### Example
Provide a representative input and expected output. Show intermediate steps when they help explain the algorithm.

### Complexity Analysis
Document time and auxiliary space complexity.

- Include best, average, and worst cases when they are meaningful.
- Define the variables used (for example, `n` for the number of elements).
- Explain the reasoning and relevant assumptions.
- Distinguish auxiliary space from total space when it matters.

### Correctness Requirements
Define the behavior that every implementation must provide.

Document relevant details such as:

- Input preconditions and supported constraints.
- Expected output and return-value semantics.
- Behavior for empty, minimal, duplicate, or boundary inputs.
- Whether the input may be modified.
- Tie-breaking or ordering behavior when more than one result is valid.

Be precise where multiple behaviors are possible. For example, a search algorithm may return any matching index or the first matching index; choose and document the intended contract.

### Test Requirements
Describe what each implementation's tests must verify. Specify scenarios and expected behavior, not a particular testing framework.

Include relevant categories:

- **Functional cases:** representative successful and unsuccessful inputs.
- **Edge cases:** empty and minimal inputs, boundaries, duplicates, and algorithm-specific corner cases.
- **Correctness properties:** invariants or properties that should hold across many inputs; consider property-based tests where useful.
- **Mutation:** verify whether the input is preserved or modified as specified.
- **Performance:** document expected complexity; add measurable performance constraints only when they are meaningful.

Test requirements describe what must be verified. The language-specific test files contain the executable tests.

### Implementations
Link to the language directories that contain implementations. List only languages that are actually present.

### Visualization
Link to the visualization if one exists and briefly state what it demonstrates.

### Related Algorithms
Link to relevant alternatives or algorithms that use related techniques. Do not duplicate implementations.

### References
Link to reliable sources for further reading or proofs.

## Algorithm-specific properties

Document properties only when they are relevant. Examples include:

- Stable or unstable.
- In-place or not in-place.
- Deterministic or randomized.
- Complete or incomplete.
- Optimal or approximate.

Explain a property when its meaning is not obvious in the algorithm's context. Do not force a properties section into algorithms where it adds no useful information.

## Consistency across implementations

The documentation is the shared specification for all language implementations.

- Implementations should satisfy the same correctness and test requirements.
- Keep language-specific details in the corresponding source files.
- Document a language-specific difference only when it is genuinely necessary.
- Keep tests next to the implementation they verify.

## Completion checklist

- [ ] The document is named after the algorithm and stored in its directory.
- [ ] The algorithm's purpose and steps are clear without reading the source code.
- [ ] Examples have correct expected results.
- [ ] Complexity is stated and explained.
- [ ] Preconditions and observable behavior are explicit.
- [ ] Test requirements cover functional cases and relevant edge cases.
- [ ] All implementations follow the same documented contract.
- [ ] Links to existing implementations and visualizations are valid.
