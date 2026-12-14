# Recommended Learning Path

This is the recommended end-to-end sequence, starting from the foundations in the [Common Algorithm Learning Path](./common-algorithm-learning-path.md). It is ordered by conceptual dependencies and updated with topics already covered in our learning sessions.

## 1. Foundations and problem-solving patterns

| Topic                         | Solution | Visualization |
| ----------------------------- | -------- | ------------- |
| Complexity analysis and Big O | [x]      | [ ]           |
| Arrays and strings            | [x]      | [ ]           |
| Hash maps and sets            | [x]      | [ ]           |
| Two pointers                  | [ ]      | [ ]           |
| Sliding window                | [ ]      | [ ]           |
| Prefix sums and prefix counts | [ ]      | [ ]           |
| Difference arrays             | [ ]      | [ ]           |
| Stack and queue               | [x]      | [ ]           |
| Monotonic stack               | [ ]      | [ ]           |
| Monotonic queue / deque       | [ ]      | [ ]           |
| Binary search                 | [x]      | [ ]           |
| Binary search on answer       | [ ]      | [ ]           |
| Sorting fundamentals          | [ ]      | [ ]           |
| Insertion sort                | [ ]      | [ ]           |
| Merge sort                    | [ ]      | [ ]           |
| Quicksort                     | [ ]      | [ ]           |
| Heap sort                     | [ ]      | [ ]           |
| Counting sort and radix sort  | [ ]      | [ ]           |
| Divide and conquer            | [ ]      | [ ]           |

## 2. Recursion, trees, and backtracking

| Topic                                   | Solution | Visualization |
| --------------------------------------- | -------- | ------------- |
| Recursion and call-stack reasoning      | [x]      | [ ]           |
| Binary tree traversals: DFS and BFS     | [ ]      | [ ]           |
| Tree properties and subtree information | [ ]      | [ ]           |
| Balanced binary tree                    | [ ]      | [ ]           |
| Binary search tree validation           | [ ]      | [ ]           |
| Path Sum                                | [ ]      | [ ]           |
| Lowest Common Ancestor                  | [ ]      | [ ]           |
| Iterative tree traversals               | [ ]      | [ ]           |
| Tree construction and serialization     | [ ]      | [ ]           |
| Tree diameter                           | [ ]      | [ ]           |
| Trie                                    | [ ]      | [ ]           |
| Backtracking fundamentals               | [ ]      | [ ]           |
| Subsets, combinations, and permutations | [ ]      | [ ]           |
| Constraint search and pruning           | [ ]      | [ ]           |

## 3. Graph fundamentals and traversal

| Topic                                   | Solution                                                                         | Visualization |
| --------------------------------------- | -------------------------------------------------------------------------------- | ------------- |
| Graph representations                   | [ ]                                                                              | [ ]           |
| Graph DFS                               | [ ]                                                                              | [ ]           |
| Graph BFS                               | [ ]                                                                              | [ ]           |
| Connected components                    | [ ]                                                                              | [ ]           |
| Directed and undirected cycle detection | [ ]                                                                              | [ ]           |
| Course Schedule I and II                | [ ]                                                                              | [ ]           |
| Multi-source BFS                        | [ ]                                                                              | [ ]           |
| Number of Islands                       | [ ]                                                                              | [ ]           |
| Pacific Atlantic Water Flow             | [ ]                                                                              | [ ]           |
| Bipartite graph checking                | [ ]                                                                              | [ ]           |
| Topological sorting — Kahn's algorithm  | [x] [solution](../algorithms/graph/topological-sorting/kahn/typescript/index.ts) | [ ]           |
| Topological sorting — DFS approach      | [ ]                                                                              | [ ]           |
| Strongly Connected Components — concept | [ ]                                                                              | [ ]           |
| Kosaraju's algorithm                    | [ ]                                                                              | [ ]           |
| Tarjan's SCC algorithm                  | [ ]                                                                              | [ ]           |
| Bridges and articulation points         | [ ]                                                                              | [ ]           |
| Disjoint Set Union (Union-Find)         | [ ]                                                                              | [ ]           |
| Condensation graphs                     | [ ]                                                                              | [ ]           |

## 4. Shortest paths and minimum spanning trees

### Shortest paths

| Topic                              | Solution                                                                           | Visualization |
| ---------------------------------- | ---------------------------------------------------------------------------------- | ------------- |
| Unweighted shortest paths with BFS | [ ]                                                                                | [ ]           |
| Dijkstra's algorithm               | [x] [solution](../algorithms/graph/shortest-path/dijkstra/typescript/index.ts)     | [ ]           |
| Network Delay Time                 | [ ]                                                                                | [ ]           |
| Bellman–Ford                       | [x] [solution](../algorithms/graph/shortest-path/bellman-ford/typescript/index.ts) | [ ]           |
| Negative-cycle detection           | [ ]                                                                                | [ ]           |
| DAG shortest paths                 | [ ]                                                                                | [ ]           |
| 0–1 BFS                            | [ ]                                                                                | [ ]           |
| Floyd–Warshall                     | [ ]                                                                                | [ ]           |
| A\* search                         | [ ]                                                                                | [ ]           |
| Johnson's algorithm                | [ ]                                                                                | [ ]           |

### Minimum spanning trees

| Topic               | Solution                                                                              | Visualization |
| ------------------- | ------------------------------------------------------------------------------------- | ------------- |
| Kruskal's algorithm | [x] [solution](../algorithms/graph/minimum-spanning-tree/kruskal/typescript/index.ts) | [ ]           |
| Prim's algorithm    | [x] [solution](../algorithms/graph/minimum-spanning-tree/prim/typescript/index.ts)    | [ ]           |

### Further graph algorithms

| Topic                                        | Solution | Visualization |
| -------------------------------------------- | -------- | ------------- |
| Eulerian paths and circuits — Hierholzer     | [ ]      | [ ]           |
| Maximum flow — Ford–Fulkerson / Edmonds–Karp | [ ]      | [ ]           |
| Dinic's algorithm                            | [ ]      | [ ]           |
| Bipartite matching                           | [ ]      | [ ]           |

## 5. Greedy algorithms

| Topic                                         | Solution | Visualization |
| --------------------------------------------- | -------- | ------------- |
| Greedy-choice property and correctness proofs | [ ]      | [ ]           |
| Interval scheduling                           | [ ]      | [ ]           |
| Sweep-line interval problems                  | [ ]      | [ ]           |
| Fractional knapsack                           | [ ]      | [ ]           |
| Huffman coding                                | [ ]      | [ ]           |
| Scheduling and job sequencing                 | [ ]      | [ ]           |

## 6. Dynamic programming

| Topic                                        | Solution | Visualization |
| -------------------------------------------- | -------- | ------------- |
| DP foundations: state, transition, base case | [ ]      | [ ]           |
| Memoization and tabulation                   | [ ]      | [ ]           |
| 1D DP                                        | [ ]      | [ ]           |
| Grid DP                                      | [ ]      | [ ]           |
| 0/1 and unbounded knapsack                   | [ ]      | [ ]           |
| Subset sum and partition                     | [ ]      | [ ]           |
| Coin change                                  | [ ]      | [ ]           |
| Longest Common Subsequence                   | [ ]      | [ ]           |
| Longest Increasing Subsequence               | [ ]      | [ ]           |
| Edit distance                                | [ ]      | [ ]           |
| Interval DP                                  | [ ]      | [ ]           |
| Tree DP and DP on DAGs                       | [ ]      | [ ]           |
| Bitmask DP and space optimization            | [ ]      | [ ]           |

## 7. String algorithms

| Topic                       | Solution | Visualization |
| --------------------------- | -------- | ------------- |
| Naive pattern matching      | [ ]      | [ ]           |
| KMP and prefix function     | [ ]      | [ ]           |
| Z algorithm                 | [ ]      | [ ]           |
| Rabin–Karp and rolling hash | [ ]      | [ ]           |
| Aho–Corasick                | [ ]      | [ ]           |
| Manacher's algorithm        | [ ]      | [ ]           |
| Suffix arrays and LCP       | [ ]      | [ ]           |

## 8. Range queries and advanced data structures

| Topic                                              | Solution | Visualization |
| -------------------------------------------------- | -------- | ------------- |
| Fenwick tree                                       | [ ]      | [ ]           |
| Segment tree                                       | [ ]      | [ ]           |
| Lazy propagation                                   | [ ]      | [ ]           |
| Sparse table                                       | [ ]      | [ ]           |
| Balanced search trees                              | [ ]      | [ ]           |
| LRU cache                                          | [ ]      | [ ]           |
| Persistent segment tree and specialized structures | [ ]      | [ ]           |

## 9. Math, bit manipulation, and specialized algorithms

| Topic                                   | Solution | Visualization |
| --------------------------------------- | -------- | ------------- |
| GCD and extended Euclidean algorithm    | [ ]      | [ ]           |
| Prime testing and Sieve of Eratosthenes | [ ]      | [ ]           |
| Modular arithmetic and exponentiation   | [ ]      | [ ]           |
| Modular inverse and combinatorics       | [ ]      | [ ]           |
| Bitwise operators and bitmasks          | [ ]      | [ ]           |
| Counting set bits and XOR patterns      | [ ]      | [ ]           |
| Quickselect and randomized selection    | [ ]      | [ ]           |
| Reservoir sampling                      | [ ]      | [ ]           |
| Computational geometry                  | [ ]      | [ ]           |
| Fast Fourier Transform                  | [ ]      | [ ]           |
| Matrix exponentiation                   | [ ]      | [ ]           |

## 10. Algorithm design and analysis

Develop these skills throughout the sequence rather than treating them as one-time topics:

- Correctness proofs using invariants, induction, contradiction, and exchange arguments.
- Amortized analysis: aggregate, accounting, and potential methods.
- Randomized algorithms and expected complexity.
- Reductions and complexity classes: P, NP, NP-hard, and NP-complete.
- Approximation algorithms and trade-offs.
- Recognizing when a problem calls for a data structure, a known algorithm, or a new combination of techniques.
