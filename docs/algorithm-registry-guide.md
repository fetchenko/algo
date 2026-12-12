# Algorithm Registry Guide

This document defines the recommended taxonomy for the `algo` repository and explains where to add a new algorithm, data structure, pattern, concept, or problem solution.

The registry is the source of truth. Implementations should be independently understandable and distributable, while the directory structure provides one canonical location for each item.

## 1. Top-level organization

```text
registry/
├── algorithms/          # Reusable procedures that solve computational problems
├── data-structures/      # Ways to organize and store data
├── patterns/             # Reusable problem-solving techniques
├── concepts/             # Foundational theoretical and mathematical concepts
└── problem-collections/  # Solutions to specific problems from external platforms
```

Keep these categories separate:

- **Algorithm:** a procedure, such as merge sort or Dijkstra's algorithm.
- **Data structure:** an organization of data, such as a heap or hash table.
- **Pattern:** a reusable way to approach a class of problems, such as sliding window.
- **Concept:** an underlying idea, such as amortized analysis or recursion.
- **Problem solution:** a solution to a particular prompt, such as LeetCode Two Sum.

A problem solution may use algorithms and data structures from the registry, but it is not automatically a new canonical algorithm.

## 2. Recommended taxonomy

Use this as the initial classification guide. Create directories when there is content to put in them; do not create large numbers of empty directories just to match this outline.

### Algorithms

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
│   ├── huffman-coding/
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

### Data structures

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
├── disjoint-set/
│   └── union-find/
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

A min-heap and max-heap are usually variants/configurations of a binary heap, not necessarily separate implementations. Keep them as separate entries only when they have meaningfully different interfaces or learning material.

### Problem-solving patterns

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

Patterns describe approaches rather than necessarily introducing a new data structure or standalone algorithm. A pattern entry should explain when to recognize and apply the technique, common variations, and representative problems.

### Concepts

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

### Problem collections

```text
problem-collections/
├── leetcode/
├── neetcode/
├── codeforces/
└── interview-preparation/
```

Organize problem solutions by source and, where useful, by the source's topic or problem identifier. Keep these separate from canonical registry implementations.

## 3. Where should a new item go?

Use this decision process:

1. Is it a solution to one specific challenge or prompt? Put it in `problem-collections/<source>/`.
2. Is it a reusable way to organize or store data? Put it in `data-structures/`.
3. Is it a reusable technique for recognizing or approaching a family of problems? Put it in `patterns/`.
4. Is it a foundational theoretical or mathematical idea? Put it in `concepts/`.
5. Otherwise, if it is a procedure that solves a computational problem, put it in `algorithms/`.

Then choose the most specific existing subcategory that describes its primary purpose.

Examples:

| New item | Canonical location |
| --- | --- |
| Merge sort | `algorithms/sorting/merge-sort/` |
| Binary search | `algorithms/searching/binary-search/` |
| Breadth-first search | `algorithms/graph/traversal/breadth-first-search/` |
| Dijkstra | `algorithms/graph/shortest-path/dijkstra/` |
| Knuth-Morris-Pratt | `algorithms/string/pattern-matching/knuth-morris-pratt/` |
| Union-Find | `data-structures/disjoint-set/union-find/` |
| Binary heap | `data-structures/heaps/binary-heap/` |
| Segment tree | `data-structures/trees/segment-tree/` |
| Sliding window | `patterns/sliding-window/` |
| Amortized analysis | `concepts/complexity-analysis/amortized-analysis/` |
| A specific Two Sum challenge solution | `problem-collections/leetcode/` |

If no existing subcategory fits, add a new one only when it represents a meaningful family. Prefer a clear, specific name over a broad catch-all directory such as `misc/`.

## 4. One canonical location; use metadata for cross-classification

Some items naturally fit several topics. Do not duplicate their source directories.

For example:

| Item | Canonical location | Additional classifications |
| --- | --- | --- |
| Merge sort | `algorithms/sorting/` | divide-and-conquer, recursive |
| Quick sort | `algorithms/sorting/` | divide-and-conquer, randomized variant |
| BFS | `algorithms/graph/traversal/` | graph, traversal |
| Prefix sum | `algorithms/range-query/` | arrays, cumulative sum |
| Union-Find | `data-structures/disjoint-set/` | graph connectivity |
| Segment tree | `data-structures/trees/` | range queries |

Use tags and metadata for secondary classifications. The directory answers **where the canonical item lives**; metadata answers **how users can discover it**.

Do not create a second merge-sort implementation under divide-and-conquer, for example. Link to or reference its canonical entry instead.

When two entries have the same name but genuinely different contracts or purposes, make the distinction explicit in their names or metadata.

## 5. Standard structure of a registry item

Use a consistent layout for algorithms and data structures. Optional parts may be omitted when they do not apply.

```text
<item-name>/
├── metadata.json
├── README.md
├── implementations/
│   ├── typescript/
│   │   ├── index.ts
│   │   └── tests/
│   │       └── index.test.ts
│   ├── javascript/
│   │   ├── index.js
│   │   └── tests/
│   │       └── index.test.js
│   └── python/
│       ├── solution.py
│       └── tests/
│           └── test_solution.py
├── visualizations/
│   └── index.html
└── examples/
    └── basic-usage.md
```

Conventions:

- Use kebab-case for directory and item names.
- Keep language implementations together under the same item.
- Keep tests with the implementation and use language-appropriate test tools.
- Keep the conceptual explanation in the item's `README.md`.
- Visualizations are optional and must not be required to use the implementation.
- Examples should demonstrate usage; they should not become a second implementation.
- Do not add placeholder language directories. Add a language when an implementation is available.

A possible `metadata.json`:

```json
{
  "name": "merge-sort",
  "type": "algorithm",
  "category": "sorting",
  "description": "A stable comparison sort based on divide and conquer.",
  "tags": [
    "sorting",
    "divide-and-conquer",
    "stable"
  ],
  "complexity": {
    "time": {
      "best": "O(n log n)",
      "average": "O(n log n)",
      "worst": "O(n log n)"
    },
    "space": "O(n)"
  },
  "implementations": [
    "typescript",
    "python"
  ],
  "visualizations": [
    "default"
  ]
}
```

Treat this as an illustrative schema until a formal metadata schema is introduced. Keep metadata factual and consistent with the actual implementation.

## 6. Checklist for adding a new item

Before opening a change, check the following:

- [ ] I searched the registry for the item and its common aliases.
- [ ] I chose the correct top-level category.
- [ ] I chose one canonical directory; I did not duplicate an existing item.
- [ ] I used a clear kebab-case name.
- [ ] I added or updated `metadata.json`.
- [ ] I documented the problem, approach, assumptions, and complexity in `README.md`.
- [ ] I added at least one implementation.
- [ ] I added tests for normal cases, boundary cases, and relevant invalid inputs.
- [ ] I added a visualization only if it provides useful explanatory value.
- [ ] I added related topics as metadata tags rather than duplicate directories.
- [ ] I verified that examples and complexity claims match the implementation.

## 7. Taxonomy maintenance rules

1. **Prefer the primary purpose.** Place an item where users would most naturally look for it.
2. **Avoid premature categories.** Add a category when there are real items that need it, not just because it is theoretically possible.
3. **Avoid catch-all categories.** If an item does not fit, evaluate whether a meaningful category is missing.
4. **Use aliases and tags.** Common names and alternative spellings should improve search without creating duplicate entries.
5. **Keep the taxonomy language-neutral.** Programming languages belong inside an item's implementation directory, not in the taxonomy.
6. **Keep problem solutions separate.** A challenge-specific solution does not automatically belong in the canonical algorithm registry.
7. **Revisit boundaries when necessary.** If a category becomes confusing or overloaded, update the taxonomy and move entries consistently.

## 8. Scope and evolution

This taxonomy is a guide, not a requirement to implement every listed item. Start with the categories relevant to current work and grow the registry as new material is added.

The long-term goal is to keep each item independently discoverable and distributable, while allowing a registry index, documentation site, and installation tooling to be generated from the same source structure.
