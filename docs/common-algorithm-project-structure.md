# Common Algorithm Learning Project Structure

This document proposes a repository structure that follows the sequence and topic coverage in the [Common Algorithm Learning Path](./common-algorithm-learning-path.md).

It describes where reusable implementations and learning material belong. It is not a requirement to create every directory immediately. Add a directory when there is actual content for it.

For the repository's general placement rules and item layout, see [Project Structure Guide](./project-structure.md). For the required content of algorithm specifications, see [Algorithm Documentation Guidelines](./algorithm-docs.md).

## 1. Design principles

- Organize by **topic first, language second**.
- Keep one canonical location for each reusable algorithm or data structure.
- Separate reusable implementations from problem-specific solutions.
- Keep algorithm specifications language-independent.
- Keep implementation tests next to the implementation they verify.
- Keep visualizations independent of implementation code.
- Create categories incrementally; do not commit empty placeholder directories.
- Use cross-links to express relationships instead of duplicating code.

The learning path is a sequence for acquiring knowledge. The repository is a taxonomy for storing knowledge. They are related, but their folder hierarchies do not need to mirror each other exactly.

## 2. Proposed top-level structure

```text
algo/
├── algorithms/
│   ├── sorting/
│   ├── searching/
│   ├── tree/
│   ├── graph/
│   ├── dynamic-programming/
│   ├── greedy/
│   ├── backtracking/
│   ├── string/
│   ├── math/
│   ├── bit-manipulation/
│   ├── range-query/
│   ├── computational-geometry/
│   ├── randomized/
│   └── compression/
│
├── data-structures/
│   ├── linear/
│   ├── hash-based/
│   ├── trees/
│   ├── heaps/
│   ├── graphs/
│   ├── disjoint-set/
│   ├── probabilistic/
│   └── specialized/
│
├── patterns/
│   ├── two-pointers/
│   ├── sliding-window/
│   ├── prefix-sum/
│   ├── difference-array/
│   ├── monotonic-stack/
│   ├── monotonic-queue/
│   ├── binary-search-on-answer/
│   ├── merge-intervals/
│   ├── fast-and-slow-pointers/
│   ├── top-k-elements/
│   ├── k-way-merge/
│   ├── subsets/
│   ├── backtracking/
│   └── matrix-traversal/
│
├── concepts/
│   ├── complexity-analysis/
│   ├── recursion/
│   ├── iteration/
│   ├── invariants/
│   ├── mathematical-induction/
│   ├── memoization/
│   ├── tabulation/
│   ├── greedy-choice-property/
│   ├── amortized-analysis/
│   ├── randomized-algorithms/
│   └── computational-complexity/
│
├── problem-solutions/
│   ├── leetcode/
│   ├── neetcode/
│   ├── codeforces/
│   └── interview-preparation/
│
├── shared/
│   └── (only utilities genuinely reused by independent topics)
│
├── docs/
│   ├── algorithm-docs.md
│   ├── project-structure.md
│   ├── common-algorithm-learning-path.md
│   └── common-algorithm-project-structure.md
│
├── .github/
│   └── workflows/
├── README.md
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

The root-level configuration and workflow files are illustrative of repository tooling, not algorithm topic categories. Keep the actual tool configuration appropriate to the project.

## 3. Algorithms

Algorithms are procedures that solve computational problems. Choose a category by the algorithm's primary purpose.

```text
algorithms/
├── sorting/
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
├── tree/
│   ├── traversal/
│   │   └── binary-tree-traversals/
│   ├── construction/
│   ├── serialization/
│   └── lowest-common-ancestor/
│
├── graph/
│   ├── traversal/
│   │   ├── breadth-first-search/
│   │   └── depth-first-search/
│   ├── cycle-detection/
│   ├── connectivity/
│   │   ├── connected-components/
│   │   ├── strongly-connected-components/
│   │   └── articulation-points/
│   ├── topological-sorting/
│   │   ├── kahn/
│   │   └── dfs-based/
│   ├── shortest-path/
│   │   ├── dag-shortest-path/
│   │   ├── dijkstra/
│   │   ├── bellman-ford/
│   │   ├── zero-one-bfs/
│   │   ├── floyd-warshall/
│   │   ├── a-star/
│   │   └── johnson/
│   ├── minimum-spanning-tree/
│   │   ├── kruskal/
│   │   └── prim/
│   ├── bridges/
│   ├── eulerian-path/
│   └── maximum-flow/
│       ├── edmonds-karp/
│       └── dinic/
│
├── dynamic-programming/
│   ├── fibonacci/
│   ├── climbing-stairs/
│   ├── house-robber/
│   ├── unique-paths/
│   ├── minimum-path-sum/
│   ├── knapsack/
│   ├── coin-change/
│   ├── longest-common-subsequence/
│   ├── longest-increasing-subsequence/
│   ├── edit-distance/
│   ├── matrix-chain-multiplication/
│   └── bitmask-dp/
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
│   ├── aho-corasick/
│   ├── manacher/
│   ├── string-hashing/
│   └── suffix-array/
│
├── range-query/
│   ├── prefix-sum/
│   ├── difference-array/
│   └── sparse-table-query/
│
├── math/
│   ├── gcd/
│   ├── extended-euclidean/
│   ├── sieve-of-eratosthenes/
│   ├── modular-exponentiation/
│   ├── prime-factorization/
│   ├── chinese-remainder-theorem/
│   ├── matrix-exponentiation/
│   └── fast-fourier-transform/
│
├── bit-manipulation/
│   ├── bit-counting/
│   ├── power-of-two/
│   └── subset-enumeration/
│
├── computational-geometry/
│   ├── convex-hull/
│   ├── closest-pair-of-points/
│   ├── line-intersection/
│   └── point-in-polygon/
│
├── randomized/
│   ├── randomized-quick-sort/
│   ├── quickselect/
│   └── reservoir-sampling/
│
└── compression/
    ├── run-length-encoding/
    └── lzw/
```

This is a topic map, not a checklist of folders to create. Some learning-path items are intentionally represented elsewhere:

- BFS and DFS are graph algorithms; their use on trees can be documented as a related application.
- Tree diameter and tree DP belong under tree algorithms or dynamic programming according to the reusable technique being implemented.
- Sweep-line techniques are patterns; a specific sweep-line algorithm can live under the domain it primarily solves.
- Scheduling algorithms belong under greedy or another more specific algorithm family when that is their main technique.

## 4. Data structures

Data structures define how data is represented and how operations on that data behave.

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
│   ├── fenwick-tree/
│   ├── segment-tree/
│   └── interval-tree/
│
├── heaps/
│   ├── binary-heap/
│   ├── binomial-heap/
│   └── fibonacci-heap/
│
├── graphs/
│   ├── adjacency-list/
│   ├── adjacency-matrix/
│   └── edge-list/
│
├── disjoint-set/
│
├── probabilistic/
│   ├── bloom-filter/
│   ├── count-min-sketch/
│   └── hyperloglog/
│
└── specialized/
    ├── ordered-set/
    ├── monotonic-stack/
    └── monotonic-queue/
```

A min-heap and max-heap are normally configurations of a binary heap, not separate data structures requiring separate top-level folders. Likewise, a monotonic stack or queue is often a usage pattern over a stack or deque; keep it in `patterns/` unless the repository has a distinct reusable data-structure implementation to justify a specialized entry.

A disjoint set (Union-Find) belongs directly under `data-structures/disjoint-set/`. Do not add an extra `union-find/` wrapper directory.

## 5. Problem-solving patterns

Patterns describe reusable ways to approach a family of problems. They can combine algorithms and data structures, but are not necessarily standalone algorithms.

```text
patterns/
├── two-pointers/
├── fast-and-slow-pointers/
├── sliding-window/
├── prefix-sum/
├── difference-array/
├── monotonic-stack/
├── monotonic-queue/
├── binary-search-on-answer/
├── merge-intervals/
├── sweep-line/
├── top-k-elements/
├── k-way-merge/
├── subsets/
├── backtracking/
└── matrix-traversal/
```

A pattern document should explain recognition signals, the maintained state or invariant, common variations, complexity considerations, and links to representative algorithms or problem solutions.

## 6. Concepts

Concepts explain reasoning tools and theoretical foundations used across multiple topics.

```text
concepts/
├── complexity-analysis/
│   ├── time-complexity/
│   ├── space-complexity/
│   └── amortized-analysis/
├── recursion/
├── iteration/
├── invariants/
├── mathematical-induction/
├── memoization/
├── tabulation/
├── greedy-choice-property/
├── correctness-proofs/
│   ├── loop-invariant/
│   ├── induction/
│   ├── contradiction/
│   └── exchange-argument/
├── randomized-algorithms/
└── computational-complexity/
    ├── p-and-np/
    ├── np-hardness/
    └── reductions/
```

Do not create a concept folder just to repeat an algorithm's explanation. The algorithm specification should explain the reasoning needed for that algorithm and link to a shared concept when a broader treatment is useful.

## 7. Problem-specific solutions

Solutions to platform prompts and interview exercises are not canonical implementations of reusable algorithms.

```text
problem-solutions/
├── leetcode/
│   ├── arrays-and-hashing/
│   ├── two-pointers/
│   ├── sliding-window/
│   ├── stack/
│   ├── binary-search/
│   ├── trees/
│   ├── graphs/
│   ├── backtracking/
│   ├── greedy/
│   └── dynamic-programming/
├── neetcode/
├── codeforces/
└── interview-preparation/
```

Group solutions by source and, when useful, by topic or problem identifier. A problem solution may import or refer to a canonical implementation, but should not copy it into the problem directory.

## 8. Structure of an individual algorithm or data structure

Use the same item-first, language-second convention for algorithms and data structures.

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

Only add languages, tests, or visualizations that actually exist. The example is illustrative; it does not mean every item needs every language.

### File responsibilities

| File or directory | Responsibility |
| --- | --- |
| `<algorithm-name>.md` | Language-independent explanation, behavior contract, complexity, correctness, and test requirements |
| `typescript/` | TypeScript implementation and its tests |
| `javascript/`, `python/`, etc. | Other language implementations and their tests |
| `visualization/` | Standalone visual explanation of the algorithm or data structure |

For algorithms, follow [Algorithm Documentation Guidelines](./algorithm-docs.md). Data-structure documentation should similarly define supported operations, invariants, complexity, behavior, and test requirements.

## 9. Where learning-path topics belong

This table maps the major learning-path stages to canonical repository locations.

| Learning-path topic | Canonical location |
| --- | --- |
| Complexity analysis | `concepts/complexity-analysis/` |
| Arrays, dynamic arrays, linked lists | `data-structures/linear/` |
| Hash maps and sets | `data-structures/hash-based/` |
| Two pointers and sliding window | `patterns/` |
| Prefix sums and difference arrays | `patterns/` for the reusable technique; `algorithms/range-query/` for standalone query algorithms |
| Stacks, queues, and deques | `data-structures/linear/` |
| Monotonic stack and queue | `patterns/`; optionally `data-structures/specialized/` for a distinct implementation |
| Binary search | `algorithms/searching/binary-search/` |
| Binary search on answer | `patterns/binary-search-on-answer/` |
| Sorting and divide and conquer | `algorithms/sorting/`; reasoning concepts under `concepts/` |
| Recursion and invariants | `concepts/` |
| Trees and traversals | `data-structures/trees/` and `algorithms/tree/` |
| Backtracking | `algorithms/backtracking/` and `patterns/backtracking/` for the general technique |
| Graph representations | `data-structures/graphs/` |
| BFS, DFS, cycle detection, topological sorting | `algorithms/graph/` |
| Disjoint Set Union | `data-structures/disjoint-set/` |
| Shortest paths and minimum spanning trees | `algorithms/graph/shortest-path/` and `algorithms/graph/minimum-spanning-tree/` |
| Greedy algorithms and proofs | `algorithms/greedy/` and `concepts/correctness-proofs/` |
| Dynamic programming | `algorithms/dynamic-programming/`; memoization and tabulation under `concepts/` |
| String matching and hashing | `algorithms/string/` |
| Fenwick tree, segment tree, sparse table | `data-structures/trees/` and `algorithms/range-query/` as appropriate |
| Number theory and bit manipulation | `algorithms/math/` and `algorithms/bit-manipulation/` |
| Geometry, randomized algorithms, compression | Their corresponding `algorithms/` categories |
| Individual challenge practice | `problem-solutions/` |

## 10. Canonical-location rules for overlapping topics

Some topics naturally appear in more than one learning-path section. Avoid duplicating code by deciding what kind of artifact is being stored.

- **Prefix sums:** the reusable technique belongs in `patterns/prefix-sum/`; a separately specified range-query algorithm can live in `algorithms/range-query/`. Link the two.
- **Backtracking:** the general choose-explore-undo technique belongs in `patterns/backtracking/`; concrete reusable procedures such as N-Queens belong in `algorithms/backtracking/`.
- **Monotonic stack:** recognition and problem-solving guidance belongs in `patterns/monotonic-stack/`; a reusable stack implementation, if one is needed, belongs under `data-structures/`.
- **Tree traversal:** traversal procedures belong in `algorithms/tree/traversal/`; the tree representation belongs in `data-structures/trees/`.
- **Graph connectivity:** the general disjoint-set implementation belongs in `data-structures/disjoint-set/`; graph-specific connectivity algorithms belong in `algorithms/graph/connectivity/`.
- **Dynamic programming:** reusable problem solutions belong in `algorithms/dynamic-programming/`; general memoization and tabulation concepts belong in `concepts/`.
- **Challenge implementations:** a solution written for a specific prompt belongs in `problem-solutions/`, even if it uses an algorithm stored elsewhere.

When uncertain, classify by the primary responsibility of the artifact—not by every topic it happens to use.

## 11. Adding content incrementally

Before adding a folder:

1. Search for an existing canonical implementation or equivalent topic.
2. Decide whether the item is an algorithm, data structure, pattern, concept, or specific problem solution.
3. Select the most specific existing category that matches its primary purpose.
4. Add the language-independent specification when the item is an algorithm.
5. Add implementation and tests under the relevant language directory.
6. Add a visualization only when it provides a useful independent explanation.
7. Link related concepts and algorithms instead of copying their content.
8. Add a new category only when real content needs it.

Do not create the entire proposed tree in advance. A directory structure should reflect maintained content, not become a second roadmap that must be kept synchronized manually.

## 12. Scope and maintenance

This structure covers the common learning path and leaves room for advanced topics. It is not intended to force every specialized topic into the repository.

Keep the learning sequence in [Common Algorithm Learning Path](./common-algorithm-learning-path.md), repository placement rules in [Project Structure Guide](./project-structure.md), and algorithm specification requirements in [Algorithm Documentation Guidelines](./algorithm-docs.md). Update each document only when its own responsibility changes.
