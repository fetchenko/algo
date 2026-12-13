# Algorithm Learning Roadmap

This roadmap orders topics by conceptual dependencies. It is a learning sequence, not a requirement to implement every listed algorithm immediately.

The goal is to understand the underlying techniques, know when they apply, compare alternatives, and implement representative algorithms independently.

## How to use this roadmap

For each topic:

1. Understand the problem and the assumptions under which the algorithm works.
2. Trace a small example by hand before coding.
3. Implement it without copying a reference implementation.
4. Test normal cases, edge cases, and failure conditions.
5. Explain the correctness argument and time/space complexity.
6. Compare it with the closest alternative and explain the trade-offs.

Mark a topic complete only when you can explain and implement it independently. Merely reading an explanation or recognizing code is not enough.

Status:
- **Completed** — already covered in the learning sessions.
- **Current** — the topic currently being studied.
- **Next** — recommended immediate continuation.
- **Planned** — not yet covered in this sequence.

---

## Phase 1 — Foundations and core problem-solving patterns

These topics provide the vocabulary and reasoning tools used throughout the rest of the roadmap.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 1 | Complexity analysis | Big O, time vs. space, worst/average/best case, amortized analysis | Completed |
| 2 | Arrays and strings | Indexing, traversal, mutation, slices, common operation costs | Completed |
| 3 | Hash maps and sets | Hashing, lookup, counting, deduplication, collision concept | Completed |
| 4 | Two pointers | Opposing pointers, same-direction pointers, sorted-array use cases | Completed |
| 5 | Sliding window | Fixed and variable windows, maintaining window state | Completed |
| 6 | Prefix sums | Range sums, cumulative counts, prefix/suffix aggregates | Planned |
| 7 | Difference arrays | Efficient range updates and reconstruction | Planned |
| 8 | Stack and queue | LIFO/FIFO, operation costs, implementation trade-offs | Completed |
| 9 | Monotonic stack | Next/previous greater or smaller element, contribution patterns | Completed |
| 10 | Monotonic queue / deque | Sliding-window minimum/maximum | Planned |
| 11 | Binary search | Search in sorted data, lower/upper bound, boundary invariants | Completed |
| 12 | Binary search on answer | Feasibility predicate, monotonic decision space | Completed |
| 13 | Sorting fundamentals | Comparison sorting, stability, in-place behavior, sorting lower bound | Planned |
| 14 | Divide and conquer | Split, solve, combine; recurrence intuition | Planned |

### Sorting algorithms to add

Learn these in this order:

1. Insertion sort — useful for understanding simple sorting and nearly sorted inputs.
2. Merge sort — stable divide-and-conquer sorting with predictable O(n log n) time.
3. Quicksort — partitioning, pivot choice, expected vs. worst-case complexity.
4. Heap sort — connects heaps to sorting.
5. Counting sort — non-comparison sorting for bounded integer ranges.
6. Radix sort — digit-by-digit sorting, usually supported by a stable subroutine.
7. Bucket sort — useful under assumptions about input distribution.

Bubble sort and selection sort are useful for basic comparisons, but they do not need extensive practice.

### Searching algorithms to add

1. Linear search — baseline.
2. Binary search variants — already covered; practice boundary-focused variants.
3. Exponential search — find a range before binary search, useful for unbounded or unknown-size sorted data.
4. Search in a matrix — understand when row/column ordering permits binary search.

Ternary, jump, and interpolation search are lower priority. Learn them for breadth after the more common techniques.

---

## Phase 2 — Recursion, trees, and backtracking

Recursion is a useful prerequisite for tree algorithms, DFS, divide and conquer, and backtracking.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 15 | Recursion | Call stack, base cases, recursive state, recursion trees | Completed |
| 16 | Tree fundamentals | Root, parent/child, leaf, depth, height, subtree | Planned |
| 17 | Binary tree traversals | Preorder, inorder, postorder, level order | Completed in part |
| 18 | Recursive tree properties | Height, balance, path properties, subtree aggregation | Completed |
| 19 | Binary search trees | Ordering invariant, search, insertion, deletion | Completed in part |
| 20 | Tree construction | Build from traversal sequences; serialization/deserialization | Planned |
| 21 | Backtracking | Choose, explore, undo; state-space tree | Planned |
| 22 | Subsets and combinations | Include/exclude decisions, combination generation | Planned |
| 23 | Permutations | Used-state tracking, duplicate handling | Planned |
| 24 | Constraint search | N-Queens, Sudoku, word search; pruning | Planned |

### Tree topics to add

- Iterative DFS traversals using an explicit stack.
- Tree diameter.
- Lowest common ancestor (covered; revisit binary-lifting later).
- Level-order variations and zigzag traversal.
- Constructing trees from traversal orders.
- Trie: prefix search and word dictionary.
- Balanced search trees (conceptual overview of AVL and red-black trees; implementation is optional).

---

## Phase 3 — Graph fundamentals and traversal

This phase builds on queues, stacks, recursion, and hash-based structures.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 25 | Graph representations | Adjacency list, adjacency matrix, edge list; directed/undirected, weighted/unweighted | Completed |
| 26 | Graph DFS | Visited state, recursion vs. explicit stack | Completed |
| 27 | Connected components | Count and collect components in undirected graphs | Completed |
| 28 | Graph BFS | Layer-by-layer traversal and shortest paths in unweighted graphs | Completed |
| 29 | Cycle detection | Undirected and directed graphs; parent tracking and recursion state | Completed |
| 30 | Multi-source BFS | Multiple initial sources and distance propagation | Completed |
| 31 | Grid graph traversal | Islands, regions, boundary traversal | Completed |
| 32 | Topological sorting — Kahn | Indegree, queue, DAG ordering, cycle detection | Completed |
| 33 | Topological sorting — DFS | Three-state DFS, finishing order, cycle detection | Planned |
| 34 | Strongly connected components — Kosaraju | Finish order, transpose graph, second DFS | Current |
| 35 | Strongly connected components — Tarjan | Discovery time, low-link values, stack membership | Planned |
| 36 | Bridges and articulation points | Low-link values, critical edges and vertices | Planned |
| 37 | Disjoint Set Union (Union-Find) | Find, union, path compression, union by rank/size | Completed |

### Graph concepts worth adding

- Strongly connected components are the next extension of directed graph traversal.
- Bridges and articulation points introduce low-link reasoning and are useful for understanding graph resilience.
- Bipartite graph checking using BFS/DFS and two-coloring.
- DSU applications beyond MST: dynamic connectivity and cycle detection in undirected graphs.
- Condensation graph: compress SCCs into vertices; the resulting graph is a DAG.

---

## Phase 4 — Shortest paths and minimum spanning trees

These algorithms rely on graph representations, traversal, heaps, and (for Kruskal) DSU.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 38 | Unweighted shortest path | BFS distances and parent reconstruction | Completed |
| 39 | DAG shortest paths | Topological order and edge relaxation; negative edges allowed | Completed |
| 40 | Dijkstra | Greedy finalization, relaxation, min-heap, stale entries; nonnegative weights | Completed |
| 41 | Bellman–Ford | Repeated relaxation, negative edges, reachable negative-cycle detection | Completed |
| 42 | Floyd–Warshall | All-pairs shortest paths, dynamic programming over intermediate vertices | Planned |
| 43 | A* search | Heuristics, admissibility, consistency; informed shortest-path search | Planned |
| 44 | Kruskal's MST | Edge sorting and DSU | Completed |
| 45 | Prim's MST | Grow one tree using a min-heap of crossing edges | Completed |

### Important comparisons

- BFS: shortest paths when all edges have equal cost (or are unweighted).
- DAG shortest path: directed acyclic graphs; negative edge weights are allowed.
- Dijkstra: nonnegative edge weights.
- Bellman–Ford: negative edges; detects negative cycles reachable from the source.
- Floyd–Warshall: all-pairs shortest paths; O(V³) time and O(V²) space.
- A*: goal-directed shortest-path search; quality depends on the heuristic.
- Prim and Kruskal: minimum spanning tree algorithms for weighted, undirected graphs. They solve a different problem from shortest paths.

### Additional graph algorithms

Add these after the core shortest-path algorithms:

- 0–1 BFS — shortest paths when edge weights are only 0 or 1.
- Bidirectional BFS — can reduce exploration for suitable single-pair unweighted searches.
- Johnson's algorithm — all-pairs shortest paths on sparse graphs with negative edges but no negative cycles.
- Maximum flow: Ford–Fulkerson / Edmonds–Karp, then Dinic.
- Minimum cut and the max-flow/min-cut relationship.
- Eulerian paths and circuits: Hierholzer's algorithm.
- Network flow applications such as bipartite matching.

---

## Phase 5 — Greedy algorithms

Greedy algorithms make locally optimal choices. The important skill is proving that a local choice can be part of a global optimum.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 46 | Greedy strategy and proof techniques | Exchange arguments, greedy-choice property, optimal substructure | Planned |
| 47 | Interval scheduling | Sort by finish time and select compatible intervals | Planned |
| 48 | Merge intervals | Sorting and overlap handling | Completed as a pattern |
| 49 | Minimum number of resources for intervals | Sweep line / event sorting, heaps | Planned |
| 50 | Fractional knapsack | Greedy by value density; contrast with 0/1 knapsack | Planned |
| 51 | Huffman coding | Repeatedly combine minimum frequencies using a heap | Planned |
| 52 | Scheduling and job sequencing | Deadlines, profits, priority choices | Planned |

Do not assume a problem is greedy just because a locally attractive choice exists. Practice constructing counterexamples and proving correctness.

---

## Phase 6 — Dynamic programming

Study DP after recursion, backtracking, and greedy reasoning. Learn to define state and transitions before writing code.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 53 | DP foundations | State, transition, base case, evaluation order | Planned |
| 54 | Memoization vs. tabulation | Top-down and bottom-up approaches | Planned |
| 55 | 1D DP | Fibonacci, climbing stairs, house robber | Planned |
| 56 | Grid DP | Unique paths, minimum path sum | Planned |
| 57 | Knapsack family | 0/1, unbounded, subset sum, partition | Planned |
| 58 | Coin change | Minimum coins and number of combinations; distinguish transitions | Planned |
| 59 | Longest common subsequence | 2D state and sequence reconstruction | Planned |
| 60 | Longest increasing subsequence | O(n²) DP, then O(n log n) optimization | Planned |
| 61 | Edit distance | Insert, delete, replace transitions | Planned |
| 62 | Interval DP | Matrix-chain multiplication, burst balloons | Planned |
| 63 | Tree DP | Subtree states and combining child results | Planned |
| 64 | DP on DAGs | Topological order as a DP evaluation order | Planned |
| 65 | State-space optimization | Rolling arrays, bitmask DP, memory reduction | Planned |

Advanced DP, after the foundations:

- Longest path in a DAG.
- Digit DP.
- Bitmask DP for subsets and assignment problems.
- DP with monotonic queues or convex hull optimization (advanced).
- Tree rerooting DP.

---

## Phase 7 — String algorithms

Start with basic string operations and hashing, then learn pattern matching algorithms.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 66 | String matching fundamentals | Naive matching, prefix/suffix relationships | Planned |
| 67 | KMP | Prefix function / failure links; linear-time matching | Planned |
| 68 | Z algorithm | Z-array and matching applications | Planned |
| 69 | Rabin–Karp | Rolling hash, collision handling | Planned |
| 70 | Trie | Prefix indexing, insert/search, word dictionary | Planned |
| 71 | Aho–Corasick | Multiple-pattern matching using failure links | Planned |
| 72 | Manacher's algorithm | Longest palindromic substring in linear time | Planned |
| 73 | Suffix array and LCP | Substring ordering and repeated-substring problems | Planned |

String hashing is useful, but it should be taught with collision probability and verification rather than treated as collision-free.

---

## Phase 8 — Range queries and advanced data structures

These topics become useful when many queries or updates must be handled efficiently.

| Order | Topic | What to learn | Status |
|---:|---|---|---|
| 74 | Prefix sums and prefix aggregates | Static range queries | Planned |
| 75 | Fenwick tree (Binary Indexed Tree) | Point updates and prefix/range sums | Planned |
| 76 | Segment tree | Range queries and point updates | Planned |
| 77 | Lazy propagation | Efficient range updates | Planned |
| 78 | Sparse table | Static idempotent range queries such as min/max/GCD | Planned |
| 79 | Monotonic queue | Sliding-window extrema | Planned |
| 80 | Ordered sets and balanced trees | Ordered queries and updates | Planned |
| 81 | LRU cache | Hash map + doubly linked list | Planned |

Additional structures for later study:

- Treap.
- Persistent segment tree.
- Interval tree.
- B-tree and B+ tree (useful for database/storage-system context).
- Bloom filter and Count-Min Sketch (probabilistic structures).
- Skip list.

---

## Phase 9 — Math, bit manipulation, and specialized algorithms

These topics can be studied independently once the core foundations are solid.

### Number theory

1. Greatest common divisor (Euclidean algorithm).
2. Extended Euclidean algorithm.
3. Prime testing and Sieve of Eratosthenes.
4. Prime factorization.
5. Modular arithmetic and modular exponentiation.
6. Modular inverse and combinatorics.
7. Chinese Remainder Theorem.

### Bit manipulation

1. Bitwise operators and masks.
2. Set, clear, toggle, and test a bit.
3. Count set bits (Brian Kernighan's algorithm).
4. Power-of-two checks.
5. Enumerate subsets using bitmasks.
6. XOR properties and single-number problems.

### Other specialized areas

- Reservoir sampling and randomized selection.
- Quickselect for the k-th smallest/largest element.
- Randomized quicksort.
- Convex hull (Graham scan / monotonic chain).
- Closest pair of points.
- Fast Fourier Transform (FFT).
- Matrix exponentiation.
- Compression: run-length encoding and Huffman coding.

---

## Phase 10 — Algorithm design and problem-solving maturity

These are not single algorithms. They are techniques for recognizing and designing solutions.

- Divide and conquer.
- Greedy-choice proofs and exchange arguments.
- Dynamic programming state design.
- Amortized analysis (aggregate, accounting, potential methods).
- Randomized algorithms and expected complexity.
- Approximation algorithms and trade-offs.
- Reductions and basic complexity classes (P, NP, NP-hard, NP-complete).
- Recognizing when a problem needs a data structure rather than a new algorithm.
- Proving correctness with invariants, induction, and contradiction.

---

## Recommended immediate sequence

Based on the topics already covered, continue in this order:

1. Kosaraju's algorithm — finish SCCs.
2. Tarjan's algorithm — SCCs using one DFS and low-link values.
3. Bridges and articulation points — extend low-link reasoning.
4. Bipartite graph checking — BFS/DFS two-coloring.
5. Eulerian paths and circuits — Hierholzer's algorithm.
6. Floyd–Warshall — all-pairs shortest paths.
7. A* — heuristic shortest-path search.
8. 0–1 BFS — a useful bridge between BFS and Dijkstra.
9. Tree fundamentals and tree construction — fill gaps in the tree curriculum.
10. Backtracking — subsets, combinations, permutations, and constraint search.
11. Prefix sums and difference arrays.
12. Sorting algorithms — merge sort, quicksort, heap sort, counting sort.
13. Greedy algorithms and correctness proofs.
14. Dynamic programming — start with 1D problems and build toward advanced DP.
15. String matching — KMP, Z, Rabin–Karp, and tries.
16. Range-query data structures — Fenwick tree and segment tree.
17. Advanced graph algorithms — max flow, matching, and Johnson's algorithm.
18. Math, bit manipulation, randomized algorithms, and computational geometry.

This order deliberately completes the graph family while the concepts are fresh, then broadens into other major algorithm families.

---

## Topics to prioritize vs. defer

### High priority

These appear frequently in interviews and provide reusable problem-solving techniques:

- Sorting and binary search.
- Prefix sums and difference arrays.
- Recursion and backtracking.
- Tree traversals and tree DP.
- BFS, DFS, topological sorting, SCCs.
- Dijkstra, Bellman–Ford, MST.
- Greedy algorithms.
- Core dynamic programming.
- KMP or another linear-time string-matching algorithm.
- Fenwick tree and segment tree (especially for advanced problem sets).

### Lower priority / specialization

Learn these after the core sequence or when a problem domain requires them:

- Fibonacci and binomial heaps.
- Ternary, jump, and interpolation search.
- Manacher's algorithm.
- Aho–Corasick.
- Suffix arrays.
- Johnson's algorithm.
- Dinic's max flow.
- FFT.
- Computational geometry.
- Persistent data structures and advanced DP optimizations.

The lower-priority label does not mean unimportant; it means these are less universally useful for general frontend engineering and typical interview preparation.

## Learning progress

Update the status column as topics are completed. Keep this roadmap as the single source of truth for learning order; individual algorithm folders should document the algorithm itself, not duplicate the whole curriculum.

For a topic to count as complete, aim to be able to:

- Explain the problem and preconditions.
- Choose an appropriate representation and data structure.
- Implement the algorithm without following a reference.
- State and justify time and space complexity.
- Explain why it is correct.
- Identify failure cases and when another algorithm is preferable.
