# Common Algorithm Learning Path

This document describes a broadly useful order for learning data structures and algorithms. It is organized around conceptual dependencies: learn the tools and reasoning patterns that later algorithms build on before studying those algorithms.

It is a general path, not a personalized progress tracker. For an individual sequence based on topics already studied, see [Recommended Learning Path](./recommended-learning-path.md).

## How to study each topic

For each algorithm or data structure:

1. Understand the problem it solves and its preconditions.
2. Identify the data representation and state it maintains.
3. Trace a small example manually.
4. Implement it independently.
5. Test edge cases and invalid inputs.
6. Explain correctness, time complexity, space complexity, and trade-offs.
7. Compare it with the closest alternative and explain when to choose each.

A topic is learned when you can reason about and implement it independently, not merely recognize its code.

---

## 1. Foundations and problem-solving patterns

Start with the basic tools used across most algorithm families.

1. Complexity analysis: Big O, time and space, worst/average case, amortized analysis.
2. Arrays and strings: traversal, indexing, mutation, operation costs.
3. Hash maps and sets: lookup, counting, grouping, deduplication.
4. Two pointers: opposing and same-direction pointers.
5. Sliding window: fixed and variable windows.
6. Prefix sums and prefix aggregates.
7. Difference arrays for range updates.
8. Stacks and queues.
9. Monotonic stacks and monotonic queues/deques.
10. Binary search: exact search, lower/upper bounds, boundary invariants.
11. Binary search on answer: monotonic feasibility predicates.
12. Sorting fundamentals and divide and conquer.

### Sorting sequence

- Insertion sort — simple baseline and nearly sorted data.
- Merge sort — stable divide-and-conquer sorting.
- Quicksort — partitioning and expected vs. worst-case behavior.
- Heap sort — applying heap operations to sorting.
- Counting sort — bounded integer keys.
- Radix sort — stable digit-by-digit sorting.
- Bucket sort — distribution-based assumptions.

Bubble sort and selection sort are useful for basic comparisons, but usually need only brief study.

---

## 2. Recursion, trees, and backtracking

Recursion supports tree traversal, divide and conquer, graph DFS, and backtracking.

1. Recursion: call stack, base cases, recursive state, recursion trees.
2. Tree fundamentals: roots, subtrees, depth, height, and invariants.
3. Binary tree traversals: preorder, inorder, postorder, level order.
4. Recursive tree properties: height, balance, paths, subtree aggregation.
5. Binary search trees: search, insertion, deletion, validation.
6. Iterative tree traversals with an explicit stack or queue.
7. Tree construction and serialization/deserialization.
8. Tree diameter and lowest common ancestor.
9. Tries for prefix-based lookup.
10. Backtracking: choose, explore, undo, and prune.
11. Subsets, combinations, and permutations.
12. Constraint search: N-Queens, Sudoku, and word search.

For broader data-structure knowledge, study the ideas behind AVL trees, red-black trees, and B-trees after ordinary BSTs.

---

## 3. Graph fundamentals and traversal

Graphs build on adjacency structures, queues, stacks, sets, and recursion.

1. Graph representations: adjacency list, adjacency matrix, edge list.
2. Directed vs. undirected; weighted vs. unweighted graphs.
3. DFS and BFS.
4. Connected components in undirected graphs.
5. Cycle detection in directed and undirected graphs.
6. Multi-source BFS and grid traversal.
7. Bipartite checking with two-coloring.
8. Topological sorting: Kahn's algorithm, then DFS-based sorting.
9. Strongly connected components: Kosaraju, then Tarjan.
10. Bridges and articulation points using low-link values.
11. Disjoint Set Union (Union-Find): find, union, path compression, union by rank/size.
12. Condensation graphs and connectivity applications.

---

## 4. Shortest paths and spanning trees

These algorithms build on graph traversal and representations. Heaps are useful for priority-driven algorithms; DSU is useful for Kruskal.

### Shortest paths

1. BFS shortest paths for unweighted graphs.
2. DAG shortest paths using topological order.
3. Dijkstra for nonnegative edge weights.
4. Bellman–Ford for negative edges and reachable negative-cycle detection.
5. 0–1 BFS when edge weights are only 0 or 1.
6. Floyd–Warshall for all-pairs shortest paths.
7. A* for goal-directed search with a heuristic.
8. Johnson's algorithm for sparse all-pairs problems with negative edges but no negative cycles.

### Minimum spanning trees

1. Kruskal with DSU.
2. Prim with a min-heap.

Remember that shortest paths and minimum spanning trees solve different problems. An MST minimizes the total weight connecting all vertices; it does not generally preserve shortest paths from a source.

### Further graph topics

- Eulerian paths and circuits: Hierholzer's algorithm.
- Maximum flow: Ford–Fulkerson, Edmonds–Karp, then Dinic.
- Minimum cut and max-flow/min-cut.
- Bipartite matching and flow-based applications.

---

## 5. Greedy algorithms

Study greedy algorithms after learning sorting, heaps, and basic proof techniques.

1. Greedy-choice property and optimal substructure.
2. Exchange arguments and other correctness proofs.
3. Interval scheduling.
4. Sweep-line interval problems and resource allocation.
5. Fractional knapsack; contrast with 0/1 knapsack.
6. Huffman coding with a priority queue.
7. Scheduling and job sequencing.

Do not assume a locally attractive choice is optimal. Look for a proof or a counterexample.

---

## 6. Dynamic programming

Study DP after recursion and backtracking. The essential skill is defining a state and transition before coding.

1. DP foundations: state, transition, base case, evaluation order.
2. Memoization vs. tabulation.
3. 1D DP: climbing stairs, house robber.
4. Grid DP: unique paths, minimum path sum.
5. Knapsack family: 0/1, unbounded, subset sum, partition.
6. Coin change: minimum count vs. number of combinations.
7. Longest common subsequence.
8. Longest increasing subsequence: O(n²), then O(n log n).
9. Edit distance.
10. Interval DP: matrix-chain multiplication, burst balloons.
11. Tree DP.
12. DP on DAGs.
13. Space optimization, rolling arrays, and bitmask DP.

Advanced topics after the foundations: digit DP, rerooting DP, and optimized transitions using monotonic queues or convex hull techniques.

---

## 7. String algorithms

Learn basic string representation and hashing before specialized matching algorithms.

1. Naive pattern matching and prefix/suffix reasoning.
2. KMP and the prefix function.
3. Z algorithm.
4. Rabin–Karp and rolling hashes, including collision handling.
5. Trie and word dictionary.
6. Aho–Corasick for multiple-pattern matching.
7. Manacher's algorithm for palindromic substrings.
8. Suffix arrays and LCP.

---

## 8. Range queries and advanced data structures

These are useful when many queries and updates must be processed efficiently.

1. Fenwick tree (Binary Indexed Tree).
2. Segment tree.
3. Lazy propagation for range updates.
4. Sparse table for static idempotent range queries.
5. Ordered sets and balanced search trees.
6. LRU cache: hash map plus doubly linked list.

Specialized structures for later study: treaps, persistent segment trees, interval trees, skip lists, Bloom filters, Count-Min Sketch, and B-trees/B+ trees.

---

## 9. Math, bit manipulation, and specialized algorithms

These topics can be studied alongside or after the core sequence.

### Number theory

1. Euclidean GCD and extended Euclidean algorithm.
2. Prime testing, Sieve of Eratosthenes, and factorization.
3. Modular arithmetic and modular exponentiation.
4. Modular inverse and combinatorics.
5. Chinese Remainder Theorem.

### Bit manipulation

1. Bitwise operators and masks.
2. Set, clear, toggle, and test a bit.
3. Count set bits (Brian Kernighan's algorithm).
4. Power-of-two checks.
5. Enumerating subsets with bitmasks.
6. XOR properties.

### Specialized algorithms

- Quickselect and randomized selection.
- Reservoir sampling.
- Convex hull and closest pair of points.
- Fast Fourier Transform.
- Matrix exponentiation.
- Compression algorithms.

---

## 10. Algorithm design and analysis

Develop these skills throughout the curriculum rather than treating them as one-time topics.

- Correctness proofs using invariants, induction, contradiction, and exchange arguments.
- Amortized analysis: aggregate, accounting, and potential methods.
- Randomized algorithms and expected complexity.
- Reductions and basic complexity classes: P, NP, NP-hard, NP-complete.
- Approximation algorithms and trade-offs.
- Recognizing when a problem calls for a data structure, a known algorithm, or a new combination of techniques.

## Priority guidance

For general software engineering and interview preparation, prioritize:

- Arrays, hash maps, two pointers, sliding windows, prefix sums.
- Binary search and sorting.
- Trees, recursion, and backtracking.
- BFS, DFS, topological sorting, shortest paths, and DSU.
- Greedy reasoning and core dynamic programming.
- Common string matching and range-query techniques.

Advanced graph algorithms, suffix arrays, FFT, computational geometry, and specialized DP optimizations are valuable but can be deferred until a concrete need arises.
