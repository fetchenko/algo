# Learning Track: Algorithms and Data Structures

## Learning objective

- **Subject:** Algorithms, data structures, and algorithmic problem solving.
- **Goal:** Independently recognize, select, explain, implement, test, and evaluate algorithms for unfamiliar problems.
- **Expected outcome:** Given a problem and constraints, derive a suitable approach, justify correctness, analyze time and space complexity, implement it in TypeScript, and explain alternatives and trade-offs.
- **Starting level:** Assumed familiarity with programming fundamentals and basic TypeScript; algorithmic fluency is not assumed.

## Starting point

- **Prerequisites:** Variables, functions, arrays, objects, loops, basic recursion, and the ability to write and run TypeScript.
- **Assumed knowledge:** The learner is a frontend software engineer with prior programming experience. Specific algorithm knowledge is not assumed.
- **Known gaps:** Not yet assessed. Complexity analysis, proof techniques, data-structure selection, and independent problem solving will be assessed during early sessions.
- **Constraints:** Default sessions are 15–20 minutes. Use TypeScript for implementation and tests. Sessions are flexible learning units, not deadlines.
- **Repository context:** `docs/recommended-learning-path.md` is the subject-specific scope reference. It lists existing repository implementations of Kahn's topological sort, Dijkstra, Bellman–Ford, Kruskal, and Prim. Those artifacts are evidence that implementations exist in the repository, not evidence that the learner has independently mastered the topics.

## Folder structure

```text
algo/
├── README.md
├── roadmap.md
├── daily-plan.md
├── lesson-prompt.md
└── progress.md
```

| File | Responsibility |
|---|---|
| README.md | Goal, starting point, and workflow. |
| roadmap.md | Canonical curriculum, dependencies, and completion criteria. |
| daily-plan.md | Practical sequence of learning sessions. |
| lesson-prompt.md | Instructions for conducting and evaluating lessons. |
| progress.md | Demonstrated knowledge, gaps, and session history. |

## How to use this track

1. Read this README and the curriculum in `roadmap.md`.
2. Check `progress.md` for demonstrated knowledge and review needs.
3. Choose the next dependency-ready session in `daily-plan.md`.
4. Start a focused lesson using `lesson-prompt.md`.
5. Attempt reasoning and implementation before requesting a complete solution.
6. After assessment, update progress with concrete evidence and the next action.

The roadmap defines what to learn and in what order. The daily plan organizes sessions. Progress records what has actually been demonstrated. Completion is based on capability, not session count.

## Learning approach

Use a repeatable problem-solving loop:

1. Restate the problem, constraints, input shape, and expected output.
2. Work through a small example and relevant edge cases.
3. Establish a simple baseline before optimizing.
4. Identify the bottleneck and choose a data structure or algorithm that addresses it.
5. State the invariant or reasoning that makes the approach correct.
6. Implement in TypeScript, then test normal, boundary, and adversarial cases.
7. Analyze time and auxiliary space, including hidden costs of operations.
8. Compare alternatives and explain when the chosen approach stops being appropriate.

Prefer active recall, manual tracing, independent implementation, and explanation over passive reading. Use frontend-relevant examples where they clarify practical value: caches, dependency graphs, scheduling, filtering, search, rendering data, and state updates. Do not force a frontend analogy when it obscures the algorithm.

## Completion

- **Knowledge:** Explain core data structures, algorithm families, preconditions, invariants, and complexity.
- **Application:** Independently solve and implement unfamiliar representative problems, including tests and edge cases.
- **Judgment:** Select among alternatives using input constraints, operation patterns, correctness requirements, and complexity trade-offs.
- **Independence:** Turn an unfamiliar problem into a tested solution without step-by-step hints, and recognize when a familiar pattern does not apply.

Advanced and specialized topics are optional branches unless a concrete goal requires them. Completing the core path does not require mastering every specialized algorithm.
