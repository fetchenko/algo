# Project Structure Guide

This document defines how to organize files in the `algo` repository and where to add new algorithms, data structures, patterns, concepts, and problem solutions.

The goal is to keep the repository easy to navigate as it grows and to keep implementations in different programming languages close to one another.

This is a project organization guide only. It does not define a registry, package distribution system, CLI, metadata format, or installation workflow.

## 1. Top-level project structure

```text
algo/
├── algorithms/          # Algorithms grouped by their primary purpose
├── data-structures/     # Data structures and their implementations
├── patterns/            # Reusable problem-solving techniques
├── concepts/            # Computer science and mathematical concepts
├── problem-solutions/   # Solutions to specific problems and challenges
├── shared/              # Utilities genuinely shared by multiple topics
├── docs/                # Project-level documentation and conventions
└── README.md
```

Keep these areas distinct:

- **Algorithms** are procedures that solve computational problems, such as merge sort or Dijkstra's algorithm.
- **Data structures** organize and store data, such as heaps, trees, and hash tables.
- **Patterns** are reusable approaches to families of problems, such as sliding window.
- **Concepts** explain underlying ideas, such as recursion, complexity, and invariants.
- **Problem solutions** solve a particular exercise or challenge from a platform or source.

A problem solution can use an algorithm or data structure, but it should remain in `problem-solutions/` when its purpose is to solve a specific prompt.

## 2. Algorithms

Choose the subcategory that best describes the algorithm's primary purpose. Keep tree-specific algorithms under `tree/`; keep algorithms that operate on general graphs under `graph/`.

```text
algorithms/
├── sorting/
│   ├── bubble-sort/
│   ├── selection-sort/
│   ├── insertion-sort/
│   ├── merge-sort/
│   ├── quick-sort/
│   ├── heap-sort/
│   ├── counting-sort/
│   ├── radix-sort/
│   └── bucket-sort/
│
├── searching/
│   ├── linear-search/
│   ├── binary-search/
│   ├── ternary-search/
│   ├── jump-search/
│   ├── interpolation-search/
│   └── exponential-search/
│
├── graph/
│   ├── traversal/
│   │   ├── breadth-first-search/
│   │   └── depth-first-search/
│   ├── shortest-path/
│   │   ├── dijkstra/
│   │   ├── bellman-ford/
│   │   ├── floyd-warshall/
│   │   └── a-star/
│   ├── minimum-spanning-tree/
│   │   ├── kruskal/
│   │   └── prim/
│   ├── connectivity/
│   │   ├── connected-components/
│   │   ├── strongly-connected-components/
│   │   └── articulation-points/
│   ├── topological-sorting/
│   │   ├── kahn/
│   │   └── dfs-based/
│   └── cycle-detection/
│
├── tree/
│   └── traversal/
│       ├── depth-first-search/
│       └── breadth-first-search/
│
├── dynamic-programming/
│   ├── fibonacci/
│   ├── climbing-stairs/
│   ├── house-robber/
│   ├── coin-change/
│   ├── knapsack/
│   ├── longest-common-subsequence/
│   ├── longest-increasing-subsequence/
│   └── edit-distance/
│
├── greedy/
│   ├── activity-selection/
│   ├── interval-scheduling/
│   ├── fractional-knapsack/
│   ├── huffman-coding/
│   └── job-sequencing/
│
├── backtracking/
│   ├── permutations/
│   ├── combinations/
│   ├── subsets/
│   ├── n-queens/
│   ├── sudoku-solver/
│   └── word-search/
│
├── string/
│   ├── pattern-matching/
│   │   ├── naive-search/
│   │   ├── knuth-morris-pratt/
│   │   ├── rabin-karp/
│   │   └── boyer-moore/
│   ├── z-algorithm/
│   ├── manacher/
│   └── string-hashing/
│
├── math/
│   ├── gcd/
│   ├── extended-euclidean/
│   ├── sieve-of-eratosthenes/
│   ├── modular-exponentiation/
│   ├── prime-factorization/
│   ├── fast-fourier-transform/
│   └── matrix-exponentiation/
│
├── bit-manipulation/
│   ├── bit-counting/
│   ├── power-of-two/
│   └── subset-enumeration/
│
├── range-query/
│   ├── prefix-sum/
│   ├── difference-array/
│   └── sparse-table-query/
│
├── computational-geometry/
│   ├── convex-hull/
│   ├── line-intersection/
│   ├── closest-pair-of-points/
│   └── point-in-polygon/
│
├── randomized/
│   ├── reservoir-sampling/
│   ├── randomized-quick-sort/
│   └── monte-carlo/
│
├── compression/
│   ├── run-length-encoding/
│   └── lzw/
│
├── scheduling/
│   ├── interval-scheduling/
│   ├── job-scheduling/
│   └── priority-scheduling/
│
└── caching/
    ├── lru/
    └── lfu/
```

## 3. Data structures

Organize data structures by their underlying organization or family.

```text
data-structures/
├── linear/
│   ├── array/
│   ├── dynamic-array/
│   ├── linked-list/
│   ├── doubly-linked-list/
│   ├── stack/
│   ├── queue/
│   └── deque/
│
├── hash-based/
│   ├── hash-table/
│   └── hash-set/
│
├── trees/
│   ├── binary-tree/
│   ├── binary-search-tree/
│   ├── avl-tree/
│   ├── red-black-tree/
│   ├── b-tree/
│   ├── trie/
│   ├── segment-tree/
│   ├── interval-tree/
│   └── fenwick-tree/
│
├── heaps/
│   ├── binary-heap/
│   ├── fibonacci-heap/
│   └── binomial-heap/
│
├── graphs/
│   ├── adjacency-list/
│   ├── adjacency-matrix/
│   └── edge-list/
│
└── disjoint-set/
│
├── probabilistic/
│   ├── bloom-filter/
│   ├── count-min-sketch/
│   └── hyperloglog/
│
└── specialized/
    ├── monotonic-stack/
    ├── monotonic-queue/
    └── ordered-set/
```

A min-heap and max-heap are usually configurations of a binary heap. Keep them together unless they need genuinely different implementations or explanations.

## 4. Problem-solving patterns

Patterns describe reusable approaches. They may use one or more algorithms and data structures.

```text
patterns/
├── two-pointers/
├── sliding-window/
├── fast-and-slow-pointers/
├── prefix-sum/
├── difference-array/
├── monotonic-stack/
├── monotonic-queue/
├── binary-search-on-answer/
├── merge-intervals/
├── cyclic-sort/
├── top-k-elements/
├── k-way-merge/
├── subsets/
├── backtracking/
└── matrix-traversal/
```

For each pattern, explain when it is useful, how to recognize it, its common variations, and examples of problems that use it.

## 5. Concepts

Use this area for foundational ideas that are useful across multiple algorithms and data structures.

```text
concepts/
├── complexity-analysis/
│   ├── time-complexity/
│   ├── space-complexity/
│   └── amortized-analysis/
├── recursion/
├── iteration/
├── invariants/
├── memoization/
├── tabulation/
├── mathematical-induction/
└── bitwise-operations/
```

## 6. Problem solutions

Keep solutions to specific exercises separate from reusable algorithm implementations.

```text
problem-solutions/
├── leetcode/
├── neetcode/
├── codeforces/
└── interview-preparation/
```

Within each source, group solutions by topic or problem identifier when that makes them easier to find. A solution may reference or demonstrate an algorithm from `algorithms/`, but do not duplicate a canonical implementation just because a challenge uses it.

## 7. Structure of an individual item

Group implementations by item first and programming language second. This makes it possible to find all language versions, tests, explanations, and visualizations in one place.

Example:

```text
algorithms/
└── sorting/
    └── merge-sort/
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

Not every item needs every language or a visualization. Add only the files that exist and are useful.

Conventions:

- Use kebab-case for directory names.
- Use conventional file names for each language.
- Keep tests close to the implementation they test.
- Keep test helpers local when they serve only one item or closely related algorithms.
- Put test helpers reused across independent topics in `shared/test-utils/`; organize them by the domain they support (for example, `shared/test-utils/tree.ts`).
- Keep algorithm-specific fixtures and assertions in the corresponding test file.
- For algorithms, use a language-independent `<algorithm-name>.md` document (for example, `merge-sort.md`) for the explanation, correctness contract, and test requirements. See [Algorithm Documentation Guidelines](./algorithm-docs.md).
- Keep visualization files separate from the algorithm implementation.
- Do not make an implementation depend on its visualization.
- Avoid adding shared abstractions until multiple items have a real need for them.

## 8. Where should a new item go?

Use this decision guide when adding something:

| Question | Location |
| --- | --- |
| Is it a reusable procedure that solves a computational problem? | `algorithms/` |
| Is it a way to store or organize data? | `data-structures/` |
| Is it a reusable technique for approaching a family of problems? | `patterns/` |
| Is it a foundational theoretical or mathematical idea? | `concepts/` |
| Is it a solution to a specific challenge? | `problem-solutions/` |

Examples:

| Item | Location |
| --- | --- |
| Merge sort | `algorithms/sorting/merge-sort/` |
| Binary search | `algorithms/searching/binary-search/` |
| Breadth-first search | `algorithms/graph/traversal/breadth-first-search/` |
| Dijkstra | `algorithms/graph/shortest-path/dijkstra/` |
| Knuth-Morris-Pratt | `algorithms/string/pattern-matching/knuth-morris-pratt/` |
| Union-Find | `data-structures/disjoint-set/` |
| Binary heap | `data-structures/heaps/binary-heap/` |
| Segment tree | `data-structures/trees/segment-tree/` |
| Sliding window | `patterns/sliding-window/` |
| Amortized analysis | `concepts/complexity-analysis/amortized-analysis/` |
| A specific Two Sum solution | `problem-solutions/leetcode/` |

If no existing subcategory fits, add a meaningful category when there is a real item that needs it. Prefer a specific name over a catch-all directory such as `misc/`.

## 9. Avoid duplicate locations

Some topics overlap. Choose one canonical location based on the item's primary purpose, and do not create duplicate copies in other categories.

Examples:

| Item | Canonical location | Related topics |
| --- | --- | --- |
| Merge sort | `algorithms/sorting/` | Divide and conquer |
| Quick sort | `algorithms/sorting/` | Divide and conquer |
| BFS | `algorithms/graph/traversal/` | Graph traversal |
| Prefix sum | `algorithms/range-query/` | Arrays, cumulative sums |
| Union-Find | `data-structures/disjoint-set/` | Graph connectivity |
| Segment tree | `data-structures/trees/` | Range queries |

When an item is relevant to another topic, mention that relationship in its documentation or link to its canonical directory. Do not copy the same implementation into multiple folders.

## 10. Checklist for adding a new item

- [ ] Search the existing project for the item and common alternative names.
- [ ] Decide whether it is an algorithm, data structure, pattern, concept, or problem-specific solution.
- [ ] Choose the most specific existing category that fits its primary purpose.
- [ ] Use a clear kebab-case directory name.
- [ ] Add the implementation in the appropriate language directory.
- [ ] Add tests next to the implementation.
- [ ] Add the appropriate documentation file. For algorithms, follow [Algorithm Documentation Guidelines](./algorithm-docs.md).
- [ ] Add a visualization only when it helps explain the item.
- [ ] Keep one canonical implementation location; document related topics instead of duplicating files.
- [ ] Add new categories only when needed by actual content.

## 11. Keep the structure maintainable

- Organize by topic first and programming language second.
- Keep language-specific conventions and tests within each language directory.
- Do not create empty directories for languages or categories that have no content.
- Keep challenge-specific solutions separate from reusable implementations.
- Put code in `shared/` only when it is genuinely reused by multiple independent items.
- Prefer straightforward folders over abstractions that the current project does not need.

This structure is a practical starting point, not a requirement to implement every listed topic. Add content incrementally and adjust categories when real usage shows that the organization is confusing.
