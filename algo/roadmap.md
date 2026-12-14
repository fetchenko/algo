# Roadmap: Algorithms and Data Structures

> Canonical curriculum. Topic IDs are stable; other files reference these IDs.

## Scope and learning standard

The path combines the repository's `docs/common-algorithm-learning-path.md` and `docs/recommended-learning-path.md`. It prioritizes transferable problem-solving skills, then expands into specialized algorithm families. The recommended path's breadth is retained, but advanced material is separated from the core so it does not block practical fluency.

For every implementation topic, the expected standard is: explain the problem and preconditions, choose a representation, trace a small case, implement independently in TypeScript, test edge cases, justify correctness, analyze time and space, and compare a meaningful alternative.

## Phase 1: Foundations and complexity

**Phase outcome:** Translate problem constraints into an initial complexity target and reason accurately about basic operations.

### A01 — Problem decomposition and constraints
- **Purpose:** Prevent coding before the problem is understood.
- **Prerequisites:** None.
- **Learning objectives:** Restate inputs, outputs, constraints, and assumptions; derive useful examples and edge cases.
- **Core concepts:** Input domain, invariants, constraints, brute-force baseline, ambiguity.
- **Practical application:** Convert a prose problem into a precise contract and test cases.
- **Trade-offs and failure modes:** Premature pattern matching; overlooking empty, duplicate, or invalid inputs.
- **Completion evidence:** Independently formalize an unfamiliar small problem and identify cases that would break a naive solution.
- **Recommended references:** [MIT 6.006 Introduction to Algorithms](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A02 — Asymptotic analysis and Big O
- **Purpose:** Predict how an approach scales.
- **Prerequisites:** A01.
- **Learning objectives:** Analyze nested and sequential operations; distinguish time, auxiliary space, and input storage; compare best, average, and worst cases when relevant.
- **Core concepts:** O, Θ, Ω, growth rates, logarithms, dominant terms, input size.
- **Practical application:** Analyze loops, array operations, map/set operations, and simple algorithms.
- **Trade-offs and failure modes:** Treating Big O as exact runtime; ignoring constants, input assumptions, or nested library operations.
- **Completion evidence:** Analyze several short snippets and defend the dominant complexity and assumptions.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/); [Open Data Structures](https://opendatastructures.org/).

### A03 — Amortized analysis
- **Purpose:** Understand operations whose occasional high cost is spread over many operations.
- **Prerequisites:** A02.
- **Learning objectives:** Explain aggregate and accounting intuition; analyze dynamic-array append sequences.
- **Core concepts:** Amortized cost, resizing, aggregate analysis, potential intuition.
- **Practical application:** Explain why repeated dynamic-array appends are amortized constant time under geometric growth.
- **Trade-offs and failure modes:** Confusing amortized guarantees with worst-case cost of each operation.
- **Completion evidence:** Analyze a sequence of appends and distinguish per-operation worst case from amortized cost.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

## Phase 2: Linear structures and problem-solving patterns

**Phase outcome:** Select simple structures and patterns for sequence, lookup, counting, range, and boundary problems.

### A04 — Arrays and strings
- **Purpose:** Build the foundation for most interview and production data transformations.
- **Prerequisites:** A01–A02.
- **Learning objectives:** Reason about indexing, traversal, insertion/deletion costs, mutation, and string immutability.
- **Core concepts:** Contiguous storage model, indexing, slicing, copying, two-dimensional arrays.
- **Practical application:** Implement scans, in-place transformations, and frequency-independent sequence operations.
- **Trade-offs and failure modes:** Accidental quadratic copying; confusing logical and physical size.
- **Completion evidence:** Implement and test array transformations with explicit complexity analysis.
- **Recommended references:** [MDN JavaScript data structures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures).

### A05 — Hash maps and sets
- **Purpose:** Enable fast lookup, counting, grouping, and deduplication.
- **Prerequisites:** A04.
- **Learning objectives:** Choose keys and values; reason about expected lookup and collision caveats; identify when order matters.
- **Core concepts:** Hashing, buckets, collisions, frequency maps, set membership.
- **Practical application:** Solve pair-sum, frequency-count, grouping, and duplicate-detection tasks.
- **Trade-offs and failure modes:** Assuming worst-case constant time; using object keys where identity semantics are misunderstood; extra memory.
- **Completion evidence:** Independently replace a repeated-search solution with a map/set solution and explain its assumptions.
- **Recommended references:** [MDN Map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map); [MDN Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set).

### A06 — Two pointers
- **Purpose:** Reduce repeated work in ordered or partitionable sequences.
- **Prerequisites:** A04; A05 is useful.
- **Learning objectives:** Distinguish opposing and same-direction pointers; state the condition that permits pointer movement.
- **Core concepts:** Sorted input, convergence, read/write pointers, partitioning.
- **Practical application:** Pair search in sorted arrays, deduplication, and in-place compaction.
- **Trade-offs and failure modes:** Applying the pattern without a monotonic or ordering argument.
- **Completion evidence:** Solve one opposing-pointer and one read/write-pointer problem and justify why no candidate is skipped.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A07 — Sliding window
- **Purpose:** Maintain information about a contiguous range without recomputing it from scratch.
- **Prerequisites:** A04–A06.
- **Learning objectives:** Implement fixed and variable windows; define the invariant and expansion/shrink conditions.
- **Core concepts:** Window boundaries, running aggregate, frequency counts, monotonic constraints.
- **Practical application:** Maximum fixed-window sum and longest valid substring/subarray.
- **Trade-offs and failure modes:** Assuming a variable window works when the constraint is not monotonic (for example, arbitrary negative values in some sum constraints).
- **Completion evidence:** Explain the window invariant and solve a variable-window problem with adversarial tests.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A08 — Prefix sums and prefix counts
- **Purpose:** Answer repeated range-sum or range-count queries efficiently.
- **Prerequisites:** A04–A05.
- **Learning objectives:** Build prefix arrays; derive half-open range formulas; use prefix-frequency maps for subarray conditions.
- **Core concepts:** Prefix aggregate, inclusive/exclusive boundaries, frequency of prior prefixes.
- **Practical application:** Range-sum queries and counting subarrays with a target sum.
- **Trade-offs and failure modes:** Off-by-one errors; numeric overflow for large integer constraints.
- **Completion evidence:** Derive and test a range formula and one prefix-map solution.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A09 — Difference arrays
- **Purpose:** Convert repeated range updates into a small number of boundary changes.
- **Prerequisites:** A08.
- **Learning objectives:** Apply range increments with boundary markers; reconstruct final values using a prefix pass.
- **Core concepts:** Discrete differences, boundary updates, reconstruction.
- **Practical application:** Batch interval updates over an array.
- **Trade-offs and failure modes:** Incorrect endpoint handling and failure to size the sentinel boundary correctly.
- **Completion evidence:** Implement a batch range-update problem and explain the O(n + q) approach.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A10 — Stacks and queues
- **Purpose:** Model last-in-first-out and first-in-first-out processing.
- **Prerequisites:** A04.
- **Learning objectives:** Choose stack versus queue from processing order; implement efficient queue behavior.
- **Core concepts:** LIFO, FIFO, monotonic processing, head-index queue.
- **Practical application:** Parentheses validation, breadth-first work queues, undo-like histories.
- **Trade-offs and failure modes:** Using repeated front-removal from an array and accidentally making queue operations linear.
- **Completion evidence:** Implement stack and queue APIs and apply each to a representative problem.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A11 — Monotonic stack and deque
- **Purpose:** Solve nearest-greater/smaller and sliding-extrema problems in linear time.
- **Prerequisites:** A10; A06–A07.
- **Learning objectives:** Maintain increasing/decreasing invariants; explain why each element is pushed and popped at most once.
- **Core concepts:** Monotonic invariant, next/previous greater element, deque window.
- **Practical application:** Next greater element and sliding-window maximum.
- **Trade-offs and failure modes:** Incorrect equality handling; losing index information when window expiry matters.
- **Completion evidence:** Derive the invariant and implement one monotonic-stack and one deque problem in O(n).
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A12 — Binary search and boundary search
- **Purpose:** Find positions in ordered spaces without scanning every candidate.
- **Prerequisites:** A04; A02.
- **Learning objectives:** Maintain a precise search interval; implement lower/upper bound; prove termination.
- **Core concepts:** Sorted predicate, half-open intervals, loop invariant, overflow-safe midpoint.
- **Practical application:** Exact lookup, insertion position, first/last occurrence.
- **Trade-offs and failure modes:** Off-by-one boundaries; searching unsorted data; ambiguous duplicate behavior.
- **Completion evidence:** Implement lower bound and upper bound and explain the invariant at loop entry and exit.
- **Recommended references:** [CP-Algorithms: Binary Search](https://cp-algorithms.com/num_methods/binary_search.html).

### A13 — Binary search on the answer
- **Purpose:** Search a numeric answer space when feasibility is monotonic.
- **Prerequisites:** A12.
- **Learning objectives:** Define a feasibility predicate; prove monotonicity; choose inclusive/exclusive bounds.
- **Core concepts:** Parametric search, monotone predicate, feasible/infeasible boundary.
- **Practical application:** Minimum capacity, minimum time, or maximum achievable threshold problems.
- **Trade-offs and failure modes:** Binary-searching a quantity without proving monotonic feasibility.
- **Completion evidence:** Formulate a predicate, prove its direction, and implement the boundary search.
- **Recommended references:** [CP-Algorithms: Binary Search](https://cp-algorithms.com/num_methods/binary_search.html).

## Phase 3: Sorting, heaps, and divide and conquer

**Phase outcome:** Choose ordering and priority structures based on constraints and required operations.

### A14 — Sorting fundamentals and comparator correctness
- **Purpose:** Use ordering as a tool for simplifying problems.
- **Prerequisites:** A02, A04.
- **Learning objectives:** Explain stability, in-place behavior, comparison lower bound, and comparator contracts.
- **Core concepts:** Ordering relation, stable sort, comparison sorting, comparator transitivity.
- **Practical application:** Sort records by multiple fields and use sorting to enable greedy or two-pointer solutions.
- **Trade-offs and failure modes:** Invalid comparators; assuming runtime sort implementation details are language guarantees.
- **Completion evidence:** Design a correct comparator and explain what sorting enables downstream.
- **Recommended references:** [MDN Array.prototype.sort](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort).

### A15 — Insertion sort
- **Purpose:** Understand a simple adaptive sorting algorithm.
- **Prerequisites:** A14.
- **Learning objectives:** Implement insertion sort; explain best, average, and worst-case behavior.
- **Core concepts:** Sorted prefix, shifting, stability, adaptive behavior.
- **Practical application:** Sort small or nearly sorted arrays.
- **Trade-offs and failure modes:** O(n²) worst-case behavior on large random inputs.
- **Completion evidence:** Trace and implement insertion sort; compare comparisons and shifts on ordered versus reversed input.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A16 — Merge sort and divide and conquer
- **Purpose:** Understand recursive decomposition and predictable O(n log n) sorting.
- **Prerequisites:** A02, A04, A14, A15.
- **Learning objectives:** Define divide, solve, combine; implement merge; analyze recurrence and auxiliary space.
- **Core concepts:** Recursion tree, merge step, stability, recurrence.
- **Practical application:** Stable sorting and divide-and-conquer counting problems.
- **Trade-offs and failure modes:** Extra memory; incorrect merge boundaries; recursion overhead.
- **Completion evidence:** Implement merge sort and justify O(n log n) time and O(n) auxiliary space.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A17 — Quicksort and partitioning
- **Purpose:** Understand partition-based sorting and expected versus worst-case performance.
- **Prerequisites:** A14–A16.
- **Learning objectives:** Implement a partition scheme; explain pivot effects and expected complexity.
- **Core concepts:** Pivot, partition invariant, randomized pivot, recursion depth.
- **Practical application:** Partitioning and reasoning about average-case algorithms.
- **Trade-offs and failure modes:** Degenerate partitions; duplicate-heavy inputs; recursion stack depth.
- **Completion evidence:** Trace partitioning and identify inputs that trigger poor behavior.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A18 — Heaps and priority queues
- **Purpose:** Support repeated access to the current minimum or maximum.
- **Prerequisites:** A04, A14.
- **Learning objectives:** Explain heap invariants; implement push/pop; analyze heapify and priority-queue operations.
- **Core concepts:** Complete binary tree, array indexing, sift-up/down, heapify.
- **Practical application:** Top-k elements, scheduling, and graph algorithms.
- **Trade-offs and failure modes:** A heap is not a fully sorted collection; arbitrary deletion/update may require extra indexing.
- **Completion evidence:** Implement a binary heap or use a tested one while explaining its invariant and operation costs.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A19 — Heap sort, counting sort, and radix sort
- **Purpose:** Understand alternatives to comparison sorting.
- **Prerequisites:** A15–A18.
- **Learning objectives:** Explain heap sort; identify bounded-key assumptions for counting sort; explain stable digit passes in radix sort.
- **Core concepts:** Heap ordering, key range, counting frequencies, stable passes.
- **Practical application:** Select a sorting strategy for bounded integers or specialized key formats.
- **Trade-offs and failure modes:** Memory proportional to key range; invalid assumptions about digit representation or stability.
- **Completion evidence:** Compare comparison and non-comparison sorts for explicit input constraints.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

## Phase 4: Recursion, trees, and backtracking

**Phase outcome:** Model hierarchical data, reason about recursive state, and systematically explore constrained search spaces.

### A20 — Recursion and call-stack reasoning
- **Purpose:** Build the reasoning foundation for trees, DFS, divide and conquer, and DP.
- **Prerequisites:** A02, A04.
- **Learning objectives:** Define base cases and recursive progress; trace stack frames; derive recurrence relations.
- **Core concepts:** Call stack, recursive state, termination, recursion tree.
- **Practical application:** Recursive traversal and decomposition of a smaller problem.
- **Trade-offs and failure modes:** Missing base cases, repeated subproblems, stack overflow.
- **Completion evidence:** Trace a recursive function and explain termination, state, and complexity.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A21 — Binary trees and DFS/BFS traversals
- **Purpose:** Traverse hierarchical structures in different orders.
- **Prerequisites:** A10, A20.
- **Learning objectives:** Implement preorder, inorder, postorder, and level-order traversal; distinguish DFS and BFS state.
- **Core concepts:** Root, child, subtree, depth, height, recursion and explicit stacks/queues.
- **Practical application:** Traverse nested data and compute tree properties.
- **Trade-offs and failure modes:** Confusing depth with height; recursion limits; queue inefficiency.
- **Completion evidence:** Implement recursive DFS and iterative BFS, then select traversal for a stated task.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A22 — Tree properties, paths, and subtree aggregation
- **Purpose:** Derive answers by combining information from child subtrees.
- **Prerequisites:** A21.
- **Learning objectives:** Compute height, balance, path properties, and subtree aggregates; state what each recursive call returns.
- **Core concepts:** Postorder reasoning, return values, global versus local state.
- **Practical application:** Balanced-tree check, path sum, diameter.
- **Trade-offs and failure modes:** Recomputing subtree values; mixing node-local and global state.
- **Completion evidence:** Solve a tree-property problem in one traversal and justify its complexity.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

### A23 — Binary search trees and validation
- **Purpose:** Understand ordered tree operations and their invariants.
- **Prerequisites:** A21–A22, A12.
- **Learning objectives:** Explain BST ordering; implement search/insert; validate using bounds rather than only parent-child comparisons.
- **Core concepts:** Ordering invariant, inorder traversal, height-dependent complexity.
- **Practical application:** Validate a BST and explain degenerate versus balanced shapes.
- **Trade-offs and failure modes:** Assuming ordinary BST operations are always O(log n); duplicate-key policy ambiguity.
- **Completion evidence:** Implement validation with propagated bounds and analyze worst-case height.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A24 — Iterative traversals, construction, and serialization
- **Purpose:** Translate recursive tree algorithms into explicit state and persist tree structure.
- **Prerequisites:** A21–A23.
- **Learning objectives:** Implement iterative DFS traversals; reconstruct trees from traversal data when valid; serialize and deserialize without ambiguity.
- **Core concepts:** Explicit stack frames, traversal order, null markers, reconstruction constraints.
- **Practical application:** Avoid recursion depth issues and represent trees for transport or tests.
- **Trade-offs and failure modes:** Inconsistent traversal assumptions; serialization formats that lose shape.
- **Completion evidence:** Implement an iterative traversal and a round-trip serialization test.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

### A25 — Tries
- **Purpose:** Support prefix-oriented lookup over strings or token sequences.
- **Prerequisites:** A05, A21.
- **Learning objectives:** Implement insert/search/prefix search; reason about branching factor and memory.
- **Core concepts:** Prefix tree, terminal markers, child maps.
- **Practical application:** Autocomplete or dictionary prefix lookup.
- **Trade-offs and failure modes:** High memory use for sparse alphabets; choosing array versus map children.
- **Completion evidence:** Implement a trie and test shared prefixes, empty strings, and missing branches.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

### A26 — Backtracking and constraint search
- **Purpose:** Explore combinatorial spaces while pruning invalid partial solutions.
- **Prerequisites:** A20–A21.
- **Learning objectives:** Define choice, constraint, recursion state, and undo step; estimate search-space growth.
- **Core concepts:** Search tree, choose/explore/unchoose, pruning, state restoration.
- **Practical application:** Generate subsets, combinations, permutations, and solve a constrained search problem.
- **Trade-offs and failure modes:** Duplicate branches, incomplete undo, weak pruning, exponential growth.
- **Completion evidence:** Implement one generator and one constraint-search problem; explain the search tree and pruning correctness.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

## Phase 5: Graphs and connectivity

**Phase outcome:** Model relationships as graphs and apply traversal, ordering, and connectivity algorithms correctly.

### A27 — Graph representations and modeling
- **Purpose:** Translate real relationships and dependencies into graph structures.
- **Prerequisites:** A05, A10, A21.
- **Learning objectives:** Choose adjacency list, matrix, or edge list; distinguish directed/undirected and weighted/unweighted graphs.
- **Core concepts:** Vertices, edges, degree, path, cycle, component, sparse/dense graph.
- **Practical application:** Model module dependencies, routes, or state transitions.
- **Trade-offs and failure modes:** Wrong edge direction; omitted isolated vertices; unsuitable representation.
- **Completion evidence:** Model the same problem in two representations and justify the selected one.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A28 — Graph DFS, BFS, and connected components
- **Purpose:** Explore reachable vertices and identify components.
- **Prerequisites:** A27–A28, A20–A21.
- **Learning objectives:** Implement iterative/recursive DFS and BFS; track visited state; compute components.
- **Core concepts:** Adjacency traversal, visited set, frontier, O(V+E).
- **Practical application:** Reachability, grid traversal, islands, multi-source BFS.
- **Trade-offs and failure modes:** Marking visited too late; repeated work; recursion depth; treating directed reachability as undirected connectivity.
- **Completion evidence:** Implement DFS/BFS and solve a component-counting problem with O(V+E) analysis.
- **Recommended references:** [CP-Algorithms: BFS](https://cp-algorithms.com/graph/breadth-first-search.html); [CP-Algorithms: DFS](https://cp-algorithms.com/graph/depth-first-search.html).

### A29 — Cycle detection and bipartite checking
- **Purpose:** Detect structural properties needed by scheduling and graph algorithms.
- **Prerequisites:** A28.
- **Learning objectives:** Detect cycles in directed and undirected graphs; two-color an undirected graph.
- **Core concepts:** Parent tracking, recursion colors/states, back edges, bipartite coloring.
- **Practical application:** Dependency-cycle validation and conflict graph checking.
- **Trade-offs and failure modes:** Using undirected cycle logic on directed graphs; mishandling parallel edges or self-loops.
- **Completion evidence:** Implement directed and undirected cycle checks and explain their distinct invariants.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

### A30 — Topological sorting
- **Purpose:** Order tasks subject to directed dependencies.
- **Prerequisites:** A27–A29, A10.
- **Learning objectives:** Implement Kahn's algorithm and DFS-based ordering; detect cycles; explain when multiple orders exist.
- **Core concepts:** DAG, indegree, zero-indegree queue, postorder.
- **Practical application:** Build/dependency scheduling and prerequisite planning.
- **Trade-offs and failure modes:** Assuming an order exists; forgetting disconnected nodes or duplicate-edge semantics.
- **Completion evidence:** Independently implement topological sort and validate every edge ordering; repository reference implementation exists but is not assumed mastered.
- **Recommended references:** [CP-Algorithms: Topological Sorting](https://cp-algorithms.com/graph/topological-sort.html).

### A31 — Disjoint Set Union (Union-Find)
- **Purpose:** Maintain dynamic connectivity under component merges.
- **Prerequisites:** A27–A28.
- **Learning objectives:** Implement find/union; explain path compression and union by size/rank.
- **Core concepts:** Parent forest, representative, component size, inverse Ackermann bound.
- **Practical application:** Connectivity queries and Kruskal's MST.
- **Trade-offs and failure modes:** DSU does not directly support arbitrary edge deletion or provide graph paths.
- **Completion evidence:** Implement DSU and test repeated unions, disconnected components, and representative consistency.
- **Recommended references:** [CP-Algorithms: DSU](https://cp-algorithms.com/data_structures/disjoint_set_union.html).

### A32 — Strongly connected components and condensation
- **Purpose:** Group mutually reachable vertices in directed graphs.
- **Prerequisites:** A28–A30.
- **Learning objectives:** Explain SCCs; implement Kosaraju; understand Tarjan's low-link approach; construct condensation DAG.
- **Core concepts:** DFS finishing order, reverse graph, discovery index, low-link.
- **Practical application:** Analyze dependency cycles and compress directed graphs into DAGs.
- **Trade-offs and failure modes:** Confusing low-link and discovery indices; incorrect graph reversal/order.
- **Completion evidence:** Find SCCs in a directed example and explain why the condensation graph is acyclic.
- **Recommended references:** [CP-Algorithms: SCC](https://cp-algorithms.com/graph/strongly-connected-components.html).

### A33 — Bridges and articulation points
- **Purpose:** Find edges or vertices whose removal disconnects an undirected graph.
- **Prerequisites:** A28, A32's DFS timestamp/low-link ideas.
- **Learning objectives:** Derive bridge and articulation conditions from discovery and low-link values.
- **Core concepts:** DFS tree, back edge, low-link, root special case.
- **Practical application:** Identify critical links or failure points.
- **Trade-offs and failure modes:** Incorrect root handling; confusing bridge and articulation conditions.
- **Completion evidence:** Implement one low-link algorithm and trace a graph containing cycles and a bridge.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

## Phase 6: Weighted graphs and optimization on graphs

**Phase outcome:** Choose shortest-path or spanning-tree algorithms from edge-weight and graph constraints.

### A34 — Shortest paths: BFS and DAG relaxation
- **Purpose:** Find minimum path costs under special graph structures.
- **Prerequisites:** A28, A30.
- **Learning objectives:** Use BFS for unweighted edges; use topological order for weighted DAGs.
- **Core concepts:** Distance relaxation, predecessor, unreachable state, DAG order.
- **Practical application:** Minimum-hop paths and shortest paths in dependency DAGs.
- **Trade-offs and failure modes:** Using BFS with arbitrary weights; assuming every graph is acyclic.
- **Completion evidence:** Implement both methods and explain their preconditions.
- **Recommended references:** [CP-Algorithms: BFS](https://cp-algorithms.com/graph/breadth-first-search.html); [CP-Algorithms: Shortest Paths](https://cp-algorithms.com/graph/bellman_ford.html).

### A35 — Dijkstra's algorithm
- **Purpose:** Compute single-source shortest paths with nonnegative edge weights.
- **Prerequisites:** A18, A27–A28, A34.
- **Learning objectives:** Implement relaxation with a min-priority queue; explain stale-entry handling and nonnegative-weight requirement.
- **Core concepts:** Greedy finalization, distance estimate, relaxation, heap.
- **Practical application:** Routing and minimum-cost reachability.
- **Trade-offs and failure modes:** Negative edges invalidate the standard correctness argument; inefficient priority-queue updates.
- **Completion evidence:** Implement Dijkstra, reject or explicitly handle negative weights, test disconnected nodes, and justify complexity.
- **Recommended references:** [CP-Algorithms: Dijkstra](https://cp-algorithms.com/graph/dijkstra.html).

### A36 — Bellman–Ford and negative cycles
- **Purpose:** Handle negative edge weights and detect reachable negative cycles.
- **Prerequisites:** A34–A35.
- **Learning objectives:** Explain V−1 relaxation passes; detect a further improvement; distinguish reachable from unreachable negative cycles.
- **Core concepts:** Edge relaxation, pass invariant, negative cycle.
- **Practical application:** Cost models with negative adjustments and arbitrage-style reasoning.
- **Trade-offs and failure modes:** Higher O(VE) cost; incorrect negative-cycle reachability interpretation.
- **Completion evidence:** Implement Bellman–Ford and test negative edges, unreachable nodes, and reachable negative cycles.
- **Recommended references:** [CP-Algorithms: Bellman–Ford](https://cp-algorithms.com/graph/bellman_ford.html).

### A37 — Specialized shortest paths: 0–1 BFS and Floyd–Warshall
- **Purpose:** Match shortest-path technique to edge weights and query shape.
- **Prerequisites:** A34–A36.
- **Learning objectives:** Use a deque for 0/1 weights; derive all-pairs dynamic programming for Floyd–Warshall.
- **Core concepts:** Deque relaxation, intermediate vertex recurrence, all-pairs distances.
- **Practical application:** Binary-cost transitions and dense small-graph all-pairs queries.
- **Trade-offs and failure modes:** Applying 0–1 BFS to other weights; O(V³) and O(V²) memory for Floyd–Warshall.
- **Completion evidence:** Select and implement the appropriate method for a constrained graph.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

### A38 — Minimum spanning trees: Kruskal and Prim
- **Purpose:** Connect all vertices with minimum total edge weight.
- **Prerequisites:** A18, A27–A28, A31.
- **Learning objectives:** Implement Kruskal with DSU and Prim with a min-heap; distinguish MST from shortest paths.
- **Core concepts:** Cut/cycle properties, edge sorting, component merging, frontier expansion.
- **Practical application:** Minimum-cost network construction.
- **Trade-offs and failure modes:** Assuming MST paths are shortest paths; failing to handle disconnected graphs.
- **Completion evidence:** Implement or independently reconstruct both algorithms, compare results, and justify complexity; repository implementations exist but are not assumed mastered.
- **Recommended references:** [CP-Algorithms: MST](https://cp-algorithms.com/graph/mst_kruskal.html).

### A39 — Advanced graph algorithms: A*, Johnson, flow, and matching
- **Purpose:** Extend graph problem-solving to goal-directed search and capacity constraints.
- **Prerequisites:** A32, A35–A38.
- **Learning objectives:** Explain admissible heuristics in A*; understand Johnson reweighting; model max-flow/min-cut; recognize bipartite matching as a flow problem.
- **Core concepts:** Heuristics, reweighting, residual graph, augmenting paths, blocking flow.
- **Practical application:** Route search, assignment, and network-capacity problems.
- **Trade-offs and failure modes:** Invalid heuristic guarantees; wrong residual-edge updates; complexity depends on chosen flow algorithm.
- **Completion evidence:** Model a small flow or matching problem and explain algorithm selection; implement only when a use case warrants it.
- **Recommended references:** [CP-Algorithms: Flows](https://cp-algorithms.com/graph/edmonds_karp.html); [Red Blob Games: A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html).

## Phase 7: Greedy algorithms and dynamic programming

**Phase outcome:** Recognize when local choices can be proven optimal and when state-based optimization is required.

### A40 — Greedy reasoning and correctness
- **Purpose:** Avoid relying on intuition where a proof is required.
- **Prerequisites:** A14, A18, A20, A29.
- **Learning objectives:** Identify a greedy-choice property; use exchange arguments and counterexamples.
- **Core concepts:** Local choice, optimal substructure, exchange argument, invariant.
- **Practical application:** Interval scheduling and resource allocation.
- **Trade-offs and failure modes:** Assuming a locally optimal choice implies a global optimum.
- **Completion evidence:** Prove a simple greedy strategy and construct a counterexample to a tempting invalid strategy.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A41 — Greedy applications
- **Purpose:** Apply proof-backed greedy strategies to common optimization problems.
- **Prerequisites:** A40, A14, A18.
- **Learning objectives:** Solve interval scheduling; reason about sweep lines; explain fractional knapsack and Huffman coding.
- **Core concepts:** Sorting by finish time, event ordering, priority queue, prefix choices.
- **Practical application:** Scheduling, merging intervals, compression.
- **Trade-offs and failure modes:** Confusing fractional with 0/1 knapsack; incorrect event tie-breaking.
- **Completion evidence:** Solve two different greedy problems and provide a correctness argument for each.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A42 — Dynamic programming foundations
- **Purpose:** Turn overlapping subproblems into a systematic optimization.
- **Prerequisites:** A20, A26, A40.
- **Learning objectives:** Define state, transition, base case, and evaluation order before coding; distinguish overlapping subproblems from divide and conquer.
- **Core concepts:** Optimal substructure, memoization, tabulation, state graph.
- **Practical application:** Derive a small recurrence from a brute-force recursive solution.
- **Trade-offs and failure modes:** Coding before state definition; missing state dimensions; invalid transition order.
- **Completion evidence:** Derive a recurrence, prove state meaning, and implement memoized and tabulated forms.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/); [USACO Guide: DP](https://usaco.guide/gold/intro-dp).

### A43 — 1D and grid DP
- **Purpose:** Build fluency with state transitions over sequences and grids.
- **Prerequisites:** A42, A08.
- **Learning objectives:** Define compact states; choose iteration order; distinguish path count and path cost.
- **Core concepts:** Prefix state, grid dependency, rolling state.
- **Practical application:** Climbing stairs, house robber, unique paths, minimum path sum.
- **Trade-offs and failure modes:** Incorrect update order; overwriting a value needed later.
- **Completion evidence:** Solve one sequence and one grid DP problem, explain the recurrence and space use.
- **Recommended references:** [USACO Guide: DP](https://usaco.guide/gold/intro-dp).

### A44 — Knapsack, subset sum, and coin change
- **Purpose:** Handle resource selection and combination-counting problems.
- **Prerequisites:** A42–A43.
- **Learning objectives:** Distinguish 0/1 from unbounded transitions; explain loop direction; distinguish minimum count from number of combinations.
- **Core concepts:** Capacity state, item iteration, boolean reachability, counting recurrence.
- **Practical application:** Subset sum, partition, coin change.
- **Trade-offs and failure modes:** Counting permutations instead of combinations; wrong iteration direction; pseudo-polynomial complexity.
- **Completion evidence:** Implement 0/1 and unbounded variants and explain why their loops differ.
- **Recommended references:** [USACO Guide: DP](https://usaco.guide/gold/intro-dp).

### A45 — Sequence and string DP
- **Purpose:** Compare sequences using dynamic programming.
- **Prerequisites:** A42–A44, A04.
- **Learning objectives:** Derive LCS and edit-distance states; compare O(n²) LIS with O(n log n) tails approach.
- **Core concepts:** Prefix pairs, transitions, reconstruction, subsequence.
- **Practical application:** Diff-like comparisons and sequence similarity.
- **Trade-offs and failure modes:** Confusing substring with subsequence; incorrect reconstruction pointers.
- **Completion evidence:** Implement one sequence-comparison DP and explain state dimensions and complexity.
- **Recommended references:** [USACO Guide: DP](https://usaco.guide/gold/intro-dp).

### A46 — Advanced DP patterns
- **Purpose:** Recognize DP over intervals, trees, DAGs, and bitmask states.
- **Prerequisites:** A32, A42–A45.
- **Learning objectives:** Define interval and tree states; use topological order on DAGs; identify bitmask state costs; explain space optimization.
- **Core concepts:** Interval DP, tree DP, DAG DP, bitmask DP, rolling arrays.
- **Practical application:** Matrix-chain multiplication, tree optimization, subset-state problems.
- **Trade-offs and failure modes:** State explosion; unsafe space compression; missing dependency order.
- **Completion evidence:** Formulate one nontrivial state space and estimate its time and memory before implementation.
- **Recommended references:** [USACO Guide](https://usaco.guide/).

## Phase 8: Strings, range queries, and advanced data structures

**Phase outcome:** Recognize specialized workloads where ordinary arrays, maps, and sorting are insufficient.

### A47 — String matching: KMP, Z, and rolling hash
- **Purpose:** Search patterns efficiently and reuse prefix/suffix information.
- **Prerequisites:** A04–A05, A20.
- **Learning objectives:** Explain prefix function and Z values; implement KMP; understand rolling-hash collisions.
- **Core concepts:** Prefix/suffix, failure links, rolling hash, collision verification.
- **Practical application:** Pattern search and repeated-substring tasks.
- **Trade-offs and failure modes:** Incorrect fallback indices; treating hashes as collision-free.
- **Completion evidence:** Trace and implement KMP; compare deterministic matching with hashing.
- **Recommended references:** [CP-Algorithms: Prefix Function](https://cp-algorithms.com/string/prefix-function.html); [CP-Algorithms: String Hashing](https://cp-algorithms.com/string/string-hashing.html).

### A48 — Advanced string algorithms
- **Purpose:** Handle many-pattern search and substring indexing.
- **Prerequisites:** A25, A47.
- **Learning objectives:** Explain Aho–Corasick; understand Manacher; explain suffix arrays and LCP at a conceptual level.
- **Core concepts:** Failure links, palindrome radius, suffix order, longest common prefix.
- **Practical application:** Multi-pattern search and repeated-substring analysis.
- **Trade-offs and failure modes:** High implementation complexity and memory; using specialized indexing without workload need.
- **Completion evidence:** Choose the suitable technique for a stated string workload and trace its core invariant.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

### A49 — Fenwick and segment trees
- **Purpose:** Support repeated range queries and updates efficiently.
- **Prerequisites:** A08–A09, A18.
- **Learning objectives:** Implement Fenwick point updates/prefix queries; build segment-tree range queries and updates.
- **Core concepts:** Binary indexed representation, tree aggregation, associative operation.
- **Practical application:** Dynamic prefix sums, range minimum/sum queries.
- **Trade-offs and failure modes:** Overengineering static queries; incorrect indexing and identity values.
- **Completion evidence:** Implement a Fenwick tree and a basic segment tree with randomized comparison against a naive model.
- **Recommended references:** [CP-Algorithms: Fenwick Tree](https://cp-algorithms.com/data_structures/fenwick.html); [CP-Algorithms: Segment Tree](https://cp-algorithms.com/data_structures/segment_tree.html).

### A50 — Lazy propagation, sparse tables, and balanced trees
- **Purpose:** Extend range-query structures to range updates and static query workloads.
- **Prerequisites:** A49, A23.
- **Learning objectives:** Explain lazy propagation; select sparse tables for suitable immutable queries; understand balanced-tree guarantees.
- **Core concepts:** Deferred updates, idempotent operations, rotations, height invariants.
- **Practical application:** Range updates, static RMQ, ordered sets/maps.
- **Trade-offs and failure modes:** Invalid lazy composition; sparse tables do not support arbitrary updates efficiently; implementation complexity.
- **Completion evidence:** Select among Fenwick, segment tree, sparse table, and balanced search tree for contrasting workloads.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/); [Open Data Structures](https://opendatastructures.org/).

### A51 — Practical composite structures: LRU and probabilistic structures
- **Purpose:** Connect algorithmic structures to common software-system workloads.
- **Prerequisites:** A05, A10, A18, A49.
- **Learning objectives:** Combine a hash map with a doubly linked list for LRU; explain Bloom filters and approximate frequency structures conceptually.
- **Core concepts:** Multiple-index invariants, eviction, false positives, approximation.
- **Practical application:** Implement an LRU cache and reason about cache lookup/eviction.
- **Trade-offs and failure modes:** Stale cross-index state; probabilistic false positives; memory/accuracy trade-offs.
- **Completion evidence:** Implement an LRU cache with O(1) expected operations and test list/map consistency.
- **Recommended references:** [Open Data Structures](https://opendatastructures.org/).

## Phase 9: Mathematical, randomized, and theoretical foundations

**Phase outcome:** Understand specialized techniques and the limits of efficient computation.

### A52 — Number theory and modular arithmetic
- **Purpose:** Solve problems involving divisibility, primes, and modular computations.
- **Prerequisites:** A02, basic arithmetic.
- **Learning objectives:** Implement GCD and sieve; explain modular exponentiation and inverse preconditions.
- **Core concepts:** Euclidean algorithm, primality, modular arithmetic, exponentiation by squaring.
- **Practical application:** Counting and arithmetic problems with large values.
- **Trade-offs and failure modes:** Incorrect negative modulo assumptions; modular inverse when operands are not coprime (outside prime-modulus conditions).
- **Completion evidence:** Implement GCD, sieve, and fast exponentiation; state the conditions for modular inverse.
- **Recommended references:** [CP-Algorithms: Algebra](https://cp-algorithms.com/algebra/euclid-algorithm.html).

### A53 — Bit manipulation and bitmasking
- **Purpose:** Represent compact sets and exploit bitwise operations.
- **Prerequisites:** A04, A02.
- **Learning objectives:** Set, clear, toggle, and test bits; enumerate subsets; reason about signed bitwise behavior in JavaScript/TypeScript.
- **Core concepts:** Bit masks, shifts, XOR, popcount, fixed-width integer semantics.
- **Practical application:** Subset enumeration and compact state representation.
- **Trade-offs and failure modes:** JavaScript bitwise operators coerce to 32-bit integers; use BigInt or other representations when wider integer semantics are required.
- **Completion evidence:** Implement common bit operations and explain TypeScript/JavaScript numeric constraints.
- **Recommended references:** [MDN Bitwise Operators](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators); [MDN BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt).

### A54 — Selection, randomized algorithms, and sampling
- **Purpose:** Understand expected-time techniques and sampling from streams.
- **Prerequisites:** A14, A17, A18.
- **Learning objectives:** Explain quickselect; analyze randomized pivots; implement reservoir sampling.
- **Core concepts:** Partition selection, expectation, uniform sampling.
- **Practical application:** Top-k selection and sampling unknown-length streams.
- **Trade-offs and failure modes:** Worst-case quickselect; biased random sampling; reproducibility and random-source quality.
- **Completion evidence:** Implement quickselect or reservoir sampling and justify its probability or complexity argument.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/).

### A55 — Computational geometry, FFT, and matrix exponentiation
- **Purpose:** Recognize specialized algorithm families for geometric and algebraic workloads.
- **Prerequisites:** A16, A52–A53.
- **Learning objectives:** Explain orientation and convex hull; understand FFT's divide-and-conquer purpose; use matrix exponentiation for linear recurrences conceptually.
- **Core concepts:** Cross product, hull, divide-and-conquer convolution, matrix powers.
- **Practical application:** Geometry problems, polynomial multiplication, recurrence acceleration.
- **Trade-offs and failure modes:** Numeric precision, degeneracies, and substantial implementation complexity.
- **Completion evidence:** Identify when one of these techniques is applicable and explain its high-level invariant; implementation is optional absent a concrete need.
- **Recommended references:** [CP-Algorithms](https://cp-algorithms.com/).

### A56 — Correctness proofs and complexity theory
- **Purpose:** Make algorithmic decisions defensible rather than intuitive.
- **Prerequisites:** A02–A03, A16, A29, A40, A42.
- **Learning objectives:** Use loop invariants, induction, contradiction, and exchange arguments; explain P, NP, NP-hard, and NP-complete at an introductory level.
- **Core concepts:** Correctness proof, reduction, decision problem, tractability, approximation.
- **Practical application:** Justify a greedy or graph algorithm and recognize when exact optimization may be infeasible.
- **Trade-offs and failure modes:** Treating empirical success as proof; confusing NP with “not polynomial”; claiming hardness without a reduction.
- **Completion evidence:** Write a concise correctness argument and explain the meaning of a basic complexity-class claim.
- **Recommended references:** [MIT 6.006](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/); [MIT 6.046J Design and Analysis of Algorithms](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/).

## Phase 10: Independent problem solving and integration

**Phase outcome:** Solve unfamiliar problems end-to-end and make justified algorithm choices without step-by-step guidance.

### A57 — Pattern recognition without premature matching
- **Purpose:** Convert a problem statement into a justified approach.
- **Prerequisites:** A01–A56, with core phases 1–7 required.
- **Learning objectives:** Identify constraints and candidate approaches; reject patterns whose preconditions fail; articulate a brute-force baseline and bottleneck.
- **Core concepts:** Constraint-driven design, invariant, data-structure fit, counterexample.
- **Practical application:** Analyze unfamiliar problems from mixed topic families.
- **Trade-offs and failure modes:** Forcing a memorized template; optimizing before proving correctness.
- **Completion evidence:** Produce an approach comparison before coding and defend the selected method.
- **Recommended references:** [USACO Guide](https://usaco.guide/); [MIT 6.046J](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/).

### A58 — Implementation, testing, and performance review
- **Purpose:** Turn a correct idea into reliable code.
- **Prerequisites:** A57.
- **Learning objectives:** Define contracts; test boundary/adversarial cases; use randomized differential tests when useful; distinguish asymptotic from measured performance.
- **Core concepts:** Invariants in code, test oracle, property-based/differential testing, profiling.
- **Practical application:** Implement a solution in TypeScript, test against a simple reference implementation, and review complexity.
- **Trade-offs and failure modes:** Testing only examples; benchmarking noisy runs; accidental mutation and numeric limitations.
- **Completion evidence:** Deliver a tested implementation with explicit assumptions, complexity, and failure cases.
- **Recommended references:** [Vitest documentation](https://vitest.dev/guide/); [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html).

## Dependencies and sequencing

- Phases 1–2 establish analysis, sequence operations, and core patterns used throughout.
- Phase 3 builds sorting, recursion, and priority structures before tree and graph algorithms.
- Phase 4 teaches recursive state and hierarchical traversal before graph DFS and backtracking.
- Phase 5 builds graph representation, traversal, ordering, and connectivity before weighted optimization.
- Phase 6 explicitly separates shortest paths from minimum spanning trees: they solve different optimization problems.
- Phase 7 requires recursion and proof reasoning; greedy and DP are taught as different strategies, not interchangeable templates.
- Phase 8 is specialized and workload-driven; it should not delay core problem-solving.
- Phase 9 is an advanced branch. A52–A54 can be studied independently after foundations; A55 is optional.
- Phase 10 integrates core capabilities and should be revisited repeatedly after Phase 7.
- The recommended learning path's existing Kahn, Dijkstra, Bellman–Ford, Kruskal, and Prim files are repository artifacts to inspect and critique during their corresponding topics, not proof of learner mastery.

## Optional branches

- For general interview/problem-solving fluency, prioritize Phases 1–7 and A57–A58.
- For graph-heavy work, deepen A32–A39.
- For text search/indexing, deepen A47–A48.
- For range-query workloads, deepen A49–A51.
- For competitive programming, deepen A52–A56 and advanced DP.
- Do not require FFT, computational geometry, Johnson, max-flow, suffix arrays, or persistent structures unless a goal or problem justifies them.

## Overall completion criteria

The core path is complete when the learner can independently:
1. Translate constraints into an appropriate complexity target.
2. Select data structures and algorithm patterns based on their operation and input assumptions.
3. Derive and explain correctness using invariants, induction, or an appropriate proof argument.
4. Implement representative array, search, sort, tree, graph, greedy, and DP solutions in TypeScript.
5. Test edge cases and validate implementations against simpler references where practical.
6. Analyze time and auxiliary space and identify limitations.
7. Explain why at least one plausible alternative is less suitable.
8. Solve an unfamiliar mixed-topic problem without step-by-step hints.

Advanced phases are considered explored only when their specific topic evidence is demonstrated. Reading or completing sessions alone is not completion evidence.

## Maintenance notes

- The curriculum is algorithmically stable; TypeScript/JavaScript language behavior and testing-library APIs can change. Verify those details against official documentation at the time of use.
- JavaScript bitwise operators use 32-bit integer coercion; do not transfer arbitrary-width integer assumptions from C++ or Java without adapting to BigInt or another representation.
- Runtime sort guarantees and APIs should be checked against the current JavaScript documentation rather than assuming a specific engine's internal algorithm.
- Repository implementations can evolve. Re-read the current source and tests before using them as examples.
- This track assumes TypeScript as the implementation language, but the algorithmic reasoning is language-independent.
