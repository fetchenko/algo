# Recommended Learning Path

This document is the practical learning sequence recommended for the current study track. It uses the general dependencies described in [Common Algorithm Learning Path](./common-algorithm-learning-path.md), but prioritizes topics based on what has already been covered.

The aim is to build independent problem-solving ability: understand the invariant, select the right representation, implement without copying, test edge cases, and justify complexity and correctness.

## Progress tracking

Each topic has two independent completion markers:

- **Solution** — checked when an implementation has been added to this repository. The link opens the implementation.
- **Visualization** — checked when a visualization for the algorithm has been added.

A topic can be covered in a learning session without having a repository solution or visualization yet. Do not mark either as complete until the corresponding artifact exists.

### Covered in the learning sessions

| Topic | Solution | Visualization |
|---|---|---|
| Complexity analysis and Big O | [ ] | [ ] |
| Arrays and strings | [ ] | [ ] |
| Hash maps and sets | [ ] | [ ] |
| Two pointers | [ ] | [ ] |
| Sliding window | [ ] | [ ] |
| Stack and queue | [ ] | [ ] |
| Monotonic stack | [ ] | [ ] |
| Binary search | [ ] | [ ] |
| Binary search on answer | [ ] | [ ] |
| Recursive DFS and tree traversals | [ ] | [ ] |
| Tree properties: subtree information and balance | [ ] | [ ] |
| BST validation | [ ] | [ ] |
| Path Sum | [ ] | [ ] |
| Lowest Common Ancestor | [ ] | [ ] |
| Heaps and priority queues | [ ] | [ ] |
| Top K Frequent Elements | [ ] | [ ] |
| Merge Intervals | [ ] | [ ] |
| Graph representation | [ ] | [ ] |
| Graph DFS and BFS | [ ] | [ ] |
| Connected components | [ ] | [ ] |
| Directed and undirected cycle detection | [ ] | [ ] |
| Course Schedule I and II | [ ] | [ ] |
| Multi-source BFS | [ ] | [ ] |
| Number of Islands | [ ] | [ ] |
| Pacific Atlantic Water Flow | [ ] | [ ] |
| Unweighted shortest paths | [ ] | [ ] |
| Dijkstra | [x] [solution](../algorithms/graph/shortest-path/dijkstra/typescript/index.ts) | [ ] |
| Network Delay Time | [ ] | [ ] |
| Bellman–Ford | [x] [solution](../algorithms/graph/shortest-path/bellman-ford/typescript/index.ts) | [ ] |
| DAG shortest paths | [ ] | [ ] |
| Disjoint Set Union | [ ] | [ ] |
| Kruskal's minimum spanning tree | [x] [solution](../algorithms/graph/minimum-spanning-tree/kruskal/typescript/index.ts) | [ ] |
| Prim's minimum spanning tree | [x] [solution](../algorithms/graph/minimum-spanning-tree/prim/typescript/index.ts) | [ ] |
| Topological sorting — Kahn's algorithm | [x] [solution](../algorithms/graph/topological-sorting/kahn/typescript/index.ts) | [ ] |

Some areas above have been covered through individual problems rather than a complete survey of every variant. Revisit them when a later topic depends on a missing detail.

### Current topic

**Strongly Connected Components (SCC)**

The concept has been introduced. Continue with Kosaraju's algorithm, then compare it with Tarjan's algorithm.

| Topic | Solution | Visualization |
|---|---|---|
| Kosaraju's algorithm | [ ] | [ ] |
| Tarjan's SCC algorithm | [ ] | [ ] |

---

## Recommended next sequence

### Finish graph algorithms first

| Order | Topic | Why now | Solution | Visualization |
|---:|---|---|---|---|
| 1 | Kosaraju's algorithm | Completes the SCC concept using DFS finishing order and a reversed graph. | [ ] | [ ] |
| 2 | Tarjan's SCC algorithm | Reuses DFS but introduces discovery times and low-link values. | [ ] | [ ] |
| 3 | Bridges and articulation points | Extends low-link reasoning to critical edges and vertices. | [ ] | [ ] |
| 4 | Bipartite graph checking | A compact BFS/DFS application using two-coloring. | [ ] | [ ] |
| 5 | Eulerian paths and circuits | Adds degree conditions and Hierholzer's traversal. | [ ] | [ ] |
| 6 | Floyd–Warshall | Completes the core shortest-path family with all-pairs DP. | [ ] | [ ] |
| 7 | 0–1 BFS | Shows how a deque handles a restricted weighted shortest-path problem. | [ ] | [ ] |
| 8 | A* search | Extends shortest-path reasoning with heuristics. | [ ] | [ ] |

### Fill important foundations

| Order | Topic | Why it matters | Solution | Visualization |
|---:|---|---|---|---|
| 9 | Prefix sums and prefix counts | Frequent pattern for range queries and subarray problems. | [ ] | [ ] |
| 10 | Difference arrays | Efficient range updates; a natural follow-up to prefix sums. | [ ] | [ ] |
| 11 | Sorting algorithms | Understand merge sort, quicksort, heap sort, and non-comparison sorting. | [ ] | [ ] |
| 12 | Tree fundamentals and construction | Consolidates traversal knowledge and fills gaps in tree construction and iterative traversals. | [ ] | [ ] |
| 13 | Tree diameter and serialization | Useful reusable tree patterns. | [ ] | [ ] |
| 14 | Backtracking | Builds on recursion and state-space exploration. | [ ] | [ ] |
| 15 | Subsets, combinations, permutations | Core backtracking templates and duplicate handling. | [ ] | [ ] |
| 16 | Constraint search and pruning | Apply backtracking to N-Queens, Sudoku, and word search. | [ ] | [ ] |

### Learn core algorithm-design families

| Order | Topic | Suggested progression | Solution | Visualization |
|---:|---|---|---|---|
| 17 | Greedy algorithms | Interval scheduling, exchange arguments, Huffman coding. | [ ] | [ ] |
| 18 | Dynamic programming foundations | State, transition, base cases, memoization, tabulation. | [ ] | [ ] |
| 19 | 1D and grid DP | Climbing stairs, house robber, unique paths, minimum path sum. | [ ] | [ ] |
| 20 | Knapsack family | 0/1 knapsack, unbounded knapsack, subset sum, partition. | [ ] | [ ] |
| 21 | Sequence DP | LCS, LIS, edit distance. | [ ] | [ ] |
| 22 | Advanced DP patterns | Interval DP, tree DP, DP on DAGs, bitmask DP. | [ ] | [ ] |

For DP, spend more time on state design and transition reasoning than memorizing templates.

### Add strings and range-query structures

| Order | Topic | Suggested progression | Solution | Visualization |
|---:|---|---|---|---|
| 23 | String matching | Naive matching, KMP, prefix function, Z algorithm. | [ ] | [ ] |
| 24 | Rolling hash | Rabin–Karp, collision probability, verification. | [ ] | [ ] |
| 25 | Trie | Prefix lookup and word dictionary. | [ ] | [ ] |
| 26 | Fenwick tree | Point updates and prefix/range sums. | [ ] | [ ] |
| 27 | Segment tree | Range queries and point updates. | [ ] | [ ] |
| 28 | Lazy propagation and sparse table | Range updates and static range queries. | [ ] | [ ] |

### Advanced topics — defer until the foundations are solid

- Johnson's all-pairs shortest-path algorithm.
- Maximum flow: Edmonds–Karp, then Dinic.
- Bipartite matching.
- Aho–Corasick, Manacher, suffix arrays.
- Persistent segment trees and advanced DP optimizations.
- Number theory, bitmask techniques, randomized algorithms, and computational geometry.
- FFT and matrix exponentiation.
