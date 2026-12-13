# Recommended Learning Path

This document is the practical learning sequence recommended for the current study track. It uses the general dependencies described in [Common Algorithm Learning Path](./common-algorithm-learning-path.md), but prioritizes topics based on what has already been covered.

The aim is to build independent problem-solving ability: understand the invariant, select the right representation, implement without copying, test edge cases, and justify complexity and correctness.

## Current progress

### Covered in the learning sessions

- Complexity analysis and Big O.
- Arrays and strings.
- Hash maps and sets.
- Two pointers and sliding window.
- Stack and queue.
- Monotonic stack.
- Binary search and binary search on answer.
- Recursive DFS and tree traversals.
- Tree properties: subtree information, balance, BST validation, path sum, and lowest common ancestor.
- Heaps and priority queues.
- Top K Frequent Elements and interval merging.
- Graph representation, DFS, BFS, connected components, and cycle detection.
- Course Schedule I and II.
- Multi-source BFS, Number of Islands, Pacific Atlantic, and unweighted shortest paths.
- Dijkstra and Network Delay Time.
- Bellman–Ford and negative-cycle detection.
- DAG shortest paths.
- Disjoint Set Union.
- Kruskal's and Prim's minimum spanning tree algorithms.
- Topological sorting with Kahn's algorithm.

Some areas above have been covered through individual problems rather than a complete survey of every variant. Revisit them when a later topic depends on a missing detail.

### Current topic

**Strongly Connected Components (SCC)**

The concept has been introduced. Continue with Kosaraju's algorithm, then compare it with Tarjan's algorithm.

---

## Recommended next sequence

### Finish graph algorithms first

| Order | Topic | Why now |
|---:|---|---|
| 1 | Kosaraju's algorithm | Completes the SCC concept using DFS finishing order and a reversed graph. |
| 2 | Tarjan's SCC algorithm | Reuses DFS but introduces discovery times and low-link values. |
| 3 | Bridges and articulation points | Extends low-link reasoning to critical edges and vertices. |
| 4 | Bipartite graph checking | A compact BFS/DFS application using two-coloring. |
| 5 | Eulerian paths and circuits | Adds degree conditions and Hierholzer's traversal. |
| 6 | Floyd–Warshall | Completes the core shortest-path family with all-pairs DP. |
| 7 | 0–1 BFS | Shows how a deque handles a restricted weighted shortest-path problem. |
| 8 | A* search | Extends shortest-path reasoning with heuristics. |

Do not rush through Tarjan after Kosaraju. The low-link invariant is subtle and is reused by bridges and articulation points.

### Fill important foundations

| Order | Topic | Why it matters |
|---:|---|---|
| 9 | Prefix sums and prefix counts | Frequent pattern for range queries and subarray problems. |
| 10 | Difference arrays | Efficient range updates; a natural follow-up to prefix sums. |
| 11 | Sorting algorithms | Understand merge sort, quicksort, heap sort, and non-comparison sorting. |
| 12 | Tree fundamentals and construction | Consolidates traversal knowledge and fills gaps in tree construction and iterative traversals. |
| 13 | Tree diameter and serialization | Useful reusable tree patterns. |
| 14 | Backtracking | Builds on recursion and state-space exploration. |
| 15 | Subsets, combinations, permutations | Core backtracking templates and duplicate handling. |
| 16 | Constraint search and pruning | Apply backtracking to N-Queens, Sudoku, and word search. |

### Learn core algorithm-design families

| Order | Topic | Suggested progression |
|---:|---|---|
| 17 | Greedy algorithms | Interval scheduling, exchange arguments, Huffman coding. |
| 18 | Dynamic programming foundations | State, transition, base cases, memoization, tabulation. |
| 19 | 1D and grid DP | Climbing stairs, house robber, unique paths, minimum path sum. |
| 20 | Knapsack family | 0/1 knapsack, unbounded knapsack, subset sum, partition. |
| 21 | Sequence DP | LCS, LIS, edit distance. |
| 22 | Advanced DP patterns | Interval DP, tree DP, DP on DAGs, bitmask DP. |

For DP, spend more time on state design and transition reasoning than memorizing templates.

### Add strings and range-query structures

| Order | Topic | Suggested progression |
|---:|---|---|
| 23 | String matching | Naive matching, KMP, prefix function, Z algorithm. |
| 24 | Rolling hash | Rabin–Karp, collision probability, verification. |
| 25 | Trie | Prefix lookup and word dictionary. |
| 26 | Fenwick tree | Point updates and prefix/range sums. |
| 27 | Segment tree | Range queries and point updates. |
| 28 | Lazy propagation and sparse table | Range updates and static range queries. |

### Advanced topics — defer until the foundations are solid

- Johnson's all-pairs shortest-path algorithm.
- Maximum flow: Edmonds–Karp, then Dinic.
- Bipartite matching.
- Aho–Corasick, Manacher, suffix arrays.
- Persistent segment trees and advanced DP optimizations.
- Number theory, bitmask techniques, randomized algorithms, and computational geometry.
- FFT and matrix exponentiation.

---

## How to decide whether to move on

Before marking a topic complete, try to do all of the following without looking at a solution:

1. State the problem and its assumptions.
2. Explain the core invariant or greedy/DP choice.
3. Choose and justify the data structures.
4. Implement the algorithm in TypeScript.
5. Test empty input, minimal input, duplicates, disconnected/unreachable cases, and invalid input where relevant.
6. Explain time and space complexity.
7. Compare it with at least one alternative and state when that alternative is preferable.

If implementation works but the correctness argument is unclear, treat the topic as still in progress.

## Suggested immediate focus

Continue with **Kosaraju's algorithm**. Learn the complete algorithm and its correctness argument before implementing it. Then implement and test it, and only afterward move to Tarjan's algorithm.
