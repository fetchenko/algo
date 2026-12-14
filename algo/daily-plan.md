# Daily Learning Plan: Algorithms and Data Structures

> Sessions organize the roadmap; `roadmap.md` remains the curriculum authority. Sessions are practice units, not deadlines.

## Planning assumptions

- **Target session duration:** 15–20 minutes.
- **Target frequency:** Flexible; consistency is more important than a fixed calendar.
- **Preferred format:** Short explanation, prediction/manual trace, independent TypeScript exercise, review.
- **Pacing note:** A session may take multiple sittings. Split it when implementation or proof work exceeds the timebox. Do not advance until prerequisites and evidence are adequate.

## Session structure

1. **Recall (2–3 min):** Answer a few questions from prior sessions without notes.
2. **Learn (4–6 min):** Focus on one coherent concept and its invariant/preconditions.
3. **Apply (7–9 min):** Trace, solve, implement, test, or compare alternatives.
4. **Reflect (2 min):** State what is understood, what remains uncertain, and the next action.

## Phase 1: Foundations and complexity

### Session S01 — Formalize the problem
- **Roadmap topics:** A01
- **Objective:** Turn a prose prompt into inputs, outputs, constraints, assumptions, and edge cases.
- **Estimated time:** 15 min
- **Recall:** What information must be known before choosing an algorithm?
- **Learn:** Problem contract, constraints, examples, brute-force baseline.
- **Apply:** Formalize a small deduplication or pair-search prompt without coding.
- **Expected evidence:** A precise contract and at least five meaningful test cases.
- **Reflect:** Which unstated assumption would most change the solution?
- **If difficult:** Work only on input/output contracts and edge cases first.

### Session S02 — Analyze simple code
- **Roadmap topics:** A02
- **Objective:** Determine time and auxiliary-space growth for short snippets.
- **Estimated time:** 20 min
- **Recall:** Compare O(n), O(n log n), and O(n²).
- **Learn:** Dominant terms, nested/sequential loops, operation costs.
- **Apply:** Analyze three snippets and explain the role of input size.
- **Expected evidence:** Correct analysis with assumptions stated.
- **Reflect:** Which operation did you initially overlook?
- **If difficult:** Trace actual operation counts for n=4 and n=8 before generalizing.

### Session S03 — Amortized cost
- **Roadmap topics:** A03
- **Objective:** Explain why dynamic-array append can be amortized O(1).
- **Estimated time:** 15 min
- **Recall:** What is the worst-case cost of a single resize?
- **Learn:** Aggregate cost and geometric growth.
- **Apply:** Count copies across a sequence of appends.
- **Expected evidence:** Distinguish one expensive operation from average cost over a sequence.
- **Reflect:** Why is amortized analysis not the same as average-case analysis?
- **If difficult:** Draw capacities and copied elements for a short sequence.

## Phase 2: Linear structures and patterns

### Session S04 — Array operation costs
- **Roadmap topics:** A04
- **Objective:** Predict costs of indexed access, traversal, insertion, deletion, and copying.
- **Estimated time:** 15 min
- **Recall:** What makes a repeated slice/copy expensive?
- **Learn:** Array access and mutation costs.
- **Apply:** Implement an in-place compaction task and test boundaries.
- **Expected evidence:** Correct implementation and complexity explanation.
- **Reflect:** Which mutation could have been avoided?
- **If difficult:** First trace read and write indices manually.

### Session S05 — Hash map and set decisions
- **Roadmap topics:** A05
- **Objective:** Choose map/set representations for lookup and counting.
- **Estimated time:** 20 min
- **Recall:** When is a nested scan wasteful?
- **Learn:** Membership, frequency maps, key semantics, expected complexity.
- **Apply:** Solve a pair-sum or frequency grouping task.
- **Expected evidence:** A working solution and explanation of time/memory trade-off.
- **Reflect:** What assumption supports expected constant-time lookup?
- **If difficult:** Implement a frequency map before solving the full task.

### Session S06 — Two-pointer invariants
- **Roadmap topics:** A06
- **Objective:** Explain why pointer movement does not discard a valid answer.
- **Estimated time:** 20 min
- **Recall:** What does sorted input let us infer?
- **Learn:** Opposing and read/write pointer patterns.
- **Apply:** Solve a sorted pair-sum or in-place deduplication problem.
- **Expected evidence:** Pointer invariant, correctness reasoning, edge-case tests.
- **Reflect:** Would the same pointer movement work on unsorted input?
- **If difficult:** Trace one iteration at a time and state what candidates are eliminated.

### Session S07 — Sliding-window state
- **Roadmap topics:** A07
- **Objective:** Maintain a valid contiguous window without rescanning it.
- **Estimated time:** 20 min
- **Recall:** How is a window different from two arbitrary pointers?
- **Learn:** Fixed and variable windows, expand/shrink conditions.
- **Apply:** Solve longest substring with a stated constraint.
- **Expected evidence:** Correct invariant and linear-time reasoning.
- **Reflect:** Is the constraint monotonic as the window changes?
- **If difficult:** Begin with fixed-size windows, then add shrinking.

### Session S08 — Prefix sums and counts
- **Roadmap topics:** A08
- **Objective:** Derive range queries from prefix values.
- **Estimated time:** 20 min
- **Recall:** How can a prefix value encode all earlier elements?
- **Learn:** Half-open range formula and prefix-frequency maps.
- **Apply:** Answer range-sum queries or count target-sum subarrays.
- **Expected evidence:** Correct boundary formula and tested implementation.
- **Reflect:** Where could an off-by-one error enter?
- **If difficult:** Use a four-element array and write every prefix value.

### Session S09 — Difference arrays
- **Roadmap topics:** A09
- **Objective:** Apply q range updates with boundary markers and one reconstruction pass.
- **Estimated time:** 15 min
- **Recall:** How do prefix sums reconstruct values?
- **Learn:** Difference-array update boundaries.
- **Apply:** Implement a set of inclusive range increments.
- **Expected evidence:** O(n+q) solution checked against a naive update loop.
- **Reflect:** Why is a sentinel slot sometimes useful?
- **If difficult:** Work one update by hand before coding.

### Session S10 — Stack and queue behavior
- **Roadmap topics:** A10
- **Objective:** Select LIFO/FIFO processing and implement efficient operations.
- **Estimated time:** 20 min
- **Recall:** Which structure supports undo-like processing?
- **Learn:** Stack, queue, moving-head queue implementation.
- **Apply:** Validate parentheses and implement BFS queue operations.
- **Expected evidence:** Correct API behavior and complexity.
- **Reflect:** What makes repeated front-removal costly?
- **If difficult:** Implement stack first, then queue with an array and head index.

### Session S11 — Monotonic structures
- **Roadmap topics:** A11
- **Objective:** Maintain a monotonic invariant for nearest-element or window-extrema problems.
- **Estimated time:** 20 min
- **Recall:** What information becomes irrelevant when a new larger value arrives?
- **Learn:** Monotonic stack and deque.
- **Apply:** Solve next-greater-element or sliding-window-maximum.
- **Expected evidence:** Each index is pushed/popped a bounded number of times; tests cover duplicates.
- **Reflect:** How does equality handling affect the result?
- **If difficult:** Trace a small sequence and label every push/pop.

### Session S12 — Binary search boundaries
- **Roadmap topics:** A12
- **Objective:** Implement lower bound with a correct loop invariant.
- **Estimated time:** 20 min
- **Recall:** Why does binary search require ordered structure or a monotone predicate?
- **Learn:** Half-open intervals and boundary search.
- **Apply:** Implement lower/upper bound and test empty/all-equal arrays.
- **Expected evidence:** Correct boundaries and termination argument.
- **Reflect:** What does the final left boundary represent?
- **If difficult:** Draw the active interval before and after each iteration.

### Session S13 — Binary search on feasibility
- **Roadmap topics:** A13
- **Objective:** Prove monotonicity of a feasibility predicate before searching.
- **Estimated time:** 20 min
- **Recall:** What is the difference between searching an array and searching an answer range?
- **Learn:** Parametric search and feasible/infeasible boundaries.
- **Apply:** Formulate a minimum-capacity or minimum-time problem.
- **Expected evidence:** Predicate, monotonicity argument, and boundary implementation.
- **Reflect:** What counterexample would disprove your monotonicity claim?
- **If difficult:** Separate predicate design from binary-search implementation.

## Phase 3: Sorting and heaps

### Session S14 — Comparator and sorting contracts
- **Roadmap topics:** A14
- **Objective:** Write a comparator that defines a consistent ordering.
- **Estimated time:** 15 min
- **Recall:** What does stable sorting preserve?
- **Learn:** Ordering relations, stability, comparator semantics.
- **Apply:** Sort records by multiple keys and test equal-key behavior.
- **Expected evidence:** Correct comparator and explanation of tie-breaking.
- **Reflect:** Which runtime details should not be assumed?
- **If difficult:** Write ordering examples before writing the comparator.

### Session S15 — Insertion sort
- **Roadmap topics:** A15
- **Objective:** Implement insertion sort and explain its adaptive behavior.
- **Estimated time:** 15 min
- **Recall:** What is a sorted prefix?
- **Learn:** Shifting and insertion.
- **Apply:** Trace and implement on sorted, reversed, and duplicate-heavy input.
- **Expected evidence:** Correct implementation and best/worst-case analysis.
- **Reflect:** When might this simple algorithm be useful?
- **If difficult:** Trace one insertion at a time.

### Session S16 — Merge sort
- **Roadmap topics:** A16
- **Objective:** Implement merge sort and analyze its recurrence.
- **Estimated time:** 20 min
- **Recall:** What are divide, solve, and combine?
- **Learn:** Merge procedure and recursion tree.
- **Apply:** Implement merge on two sorted arrays, then integrate.
- **Expected evidence:** Stable result, O(n log n) time, O(n) auxiliary space.
- **Reflect:** What is the cost of the merge step?
- **If difficult:** Split into two sessions: merge helper, then recursion.

### Session S17 — Quicksort partitioning
- **Roadmap topics:** A17
- **Objective:** Trace a partition invariant and explain worst-case input.
- **Estimated time:** 20 min
- **Recall:** How does a pivot divide candidates?
- **Learn:** Partition schemes and expected behavior.
- **Apply:** Trace a partition and identify poor pivot sequences.
- **Expected evidence:** Clear partition invariant and complexity comparison.
- **Reflect:** How do duplicate keys affect partition quality?
- **If difficult:** Use a fixed pivot and annotate each swap.

### Session S18 — Binary heap
- **Roadmap topics:** A18
- **Objective:** Explain heap invariants and implement push/pop.
- **Estimated time:** 20 min
- **Recall:** What does a heap guarantee that a sorted array does not?
- **Learn:** Array indexing, sift-up/down, heapify.
- **Apply:** Implement a min-heap or test an existing one.
- **Expected evidence:** Correct operations and complexity explanation.
- **Reflect:** Why is searching an arbitrary value not O(log n)?
- **If difficult:** Draw the array as a complete binary tree.

### Session S19 — Heap and non-comparison sorting
- **Roadmap topics:** A19
- **Objective:** Choose sorting approaches from key-range and memory constraints.
- **Estimated time:** 20 min
- **Recall:** What assumption enables counting sort?
- **Learn:** Heap sort, counting sort, radix sort.
- **Apply:** Compare approaches for small bounded integers versus arbitrary records.
- **Expected evidence:** A justified algorithm choice and limitation list.
- **Reflect:** Which assumptions dominate the choice?
- **If difficult:** Compare only comparison sorting and counting sort first.

## Phase 4: Recursion and trees

### Session S20 — Recursive state and termination
- **Roadmap topics:** A20
- **Objective:** Explain base case, recursive progress, and stack frames.
- **Estimated time:** 20 min
- **Recall:** What proves a loop or recursion terminates?
- **Learn:** Call stack and recurrence.
- **Apply:** Trace a recursive array or tree-like function.
- **Expected evidence:** Correct frame trace and termination argument.
- **Reflect:** What state is passed versus recomputed?
- **If difficult:** Trace only depth two or three.

### Session S21 — Tree traversals
- **Roadmap topics:** A21
- **Objective:** Implement DFS traversals and level-order BFS.
- **Estimated time:** 20 min
- **Recall:** How does a tree differ from a general graph?
- **Learn:** Preorder, inorder, postorder, level order.
- **Apply:** Traverse a sample tree and compare output sequences.
- **Expected evidence:** Correct traversal and time/space analysis.
- **Reflect:** Which traversal naturally computes child-derived information?
- **If difficult:** Work through a three-level tree manually.

### Session S22 — Tree properties and paths
- **Roadmap topics:** A22
- **Objective:** Compute a property from subtree results in one traversal.
- **Estimated time:** 20 min
- **Recall:** What should a recursive call return to its parent?
- **Learn:** Height, balance, path sum, diameter.
- **Apply:** Implement one property and identify repeated work in a naive version.
- **Expected evidence:** Correct postorder reasoning and O(n) solution where applicable.
- **Reflect:** Is state local to a subtree or global to the traversal?
- **If difficult:** Define the return value in words before code.

### Session S23 — BST invariants
- **Roadmap topics:** A23
- **Objective:** Validate a BST using propagated bounds.
- **Estimated time:** 20 min
- **Recall:** Why are parent-child comparisons insufficient?
- **Learn:** Global ordering invariant and tree height.
- **Apply:** Validate trees containing duplicates and boundary values.
- **Expected evidence:** Correct validation and worst-case complexity explanation.
- **Reflect:** What duplicate policy does the contract require?
- **If difficult:** Trace allowed min/max bounds down one path.

### Session S24 — Iterative traversal and serialization
- **Roadmap topics:** A24
- **Objective:** Replace recursion with explicit stack state and preserve tree shape in serialization.
- **Estimated time:** 20 min
- **Recall:** What does the call stack store implicitly?
- **Learn:** Explicit frames, null markers, round-trip property.
- **Apply:** Implement iterative preorder or serialize/deserialize.
- **Expected evidence:** Correct traversal or round-trip tests.
- **Reflect:** Which edge case could make the encoding ambiguous?
- **If difficult:** Implement iterative preorder before serialization.

### Session S25 — Trie
- **Roadmap topics:** A25
- **Objective:** Implement insert, exact search, and prefix search.
- **Estimated time:** 20 min
- **Recall:** What information is shared by words with a common prefix?
- **Learn:** Trie nodes and terminal markers.
- **Apply:** Implement a small dictionary and autocomplete prefix check.
- **Expected evidence:** Correct behavior for shared prefixes and empty input.
- **Reflect:** What determines memory use?
- **If difficult:** Start with a fixed alphabet, then generalize children to a Map.

### Session S26 — Backtracking
- **Roadmap topics:** A26
- **Objective:** Implement choose/explore/unchoose with safe state restoration.
- **Estimated time:** 20 min
- **Recall:** How is backtracking different from ordinary recursion?
- **Learn:** Search tree, pruning, and state.
- **Apply:** Generate subsets or combinations.
- **Expected evidence:** No missing/duplicate outputs and explanation of search-space growth.
- **Reflect:** Which partial states can be pruned safely?
- **If difficult:** Generate subsets first; add constraints later.

## Phase 5: Graphs and connectivity

### Session S27 — Graph modeling
- **Roadmap topics:** A27
- **Objective:** Choose a graph representation for a concrete relationship problem.
- **Estimated time:** 20 min
- **Recall:** When is an adjacency matrix preferable to an adjacency list?
- **Learn:** Directedness, weights, isolated vertices, representation costs.
- **Apply:** Model a dependency graph in two representations.
- **Expected evidence:** Correct model and justified representation.
- **Reflect:** What input detail changes the representation choice?
- **If difficult:** Draw the graph before encoding it.

### Session S28 — DFS, BFS, and components
- **Roadmap topics:** A28
- **Objective:** Implement traversal and count components.
- **Estimated time:** 20 min
- **Recall:** What prevents revisiting vertices indefinitely?
- **Learn:** Frontier and visited-state invariants.
- **Apply:** Solve a grid-island or component-count problem.
- **Expected evidence:** O(V+E) implementation and disconnected-graph tests.
- **Reflect:** When must a traversal restart from another vertex?
- **If difficult:** Implement BFS on a tiny graph first.

### Session S29 — Cycles and bipartite graphs
- **Roadmap topics:** A29
- **Objective:** Distinguish directed and undirected cycle detection.
- **Estimated time:** 20 min
- **Recall:** Why is a visited neighbor not always a cycle in an undirected graph?
- **Learn:** Parent tracking, DFS states, two-coloring.
- **Apply:** Detect a directed cycle and test bipartiteness.
- **Expected evidence:** Correctly handles self-loops and disconnected components.
- **Reflect:** Which invariant differs between the two cycle algorithms?
- **If difficult:** Solve undirected cycle detection separately before directed.

### Session S30 — Topological sorting
- **Roadmap topics:** A30
- **Objective:** Implement Kahn's algorithm and verify ordering.
- **Estimated time:** 20 min
- **Recall:** What property must hold for every directed edge?
- **Learn:** Indegree and zero-indegree queue.
- **Apply:** Inspect repository Kahn implementation, then implement or reconstruct independently.
- **Expected evidence:** Valid order or cycle result; O(V+E) analysis.
- **Reflect:** How would you validate an output without reproducing the algorithm?
- **If difficult:** First calculate indegrees by hand.

### Session S31 — Disjoint Set Union
- **Roadmap topics:** A31
- **Objective:** Implement union by size and path compression.
- **Estimated time:** 20 min
- **Recall:** What does a representative identify?
- **Learn:** Parent forest and component sizes.
- **Apply:** Process connectivity queries.
- **Expected evidence:** Correct representatives and component counts after unions.
- **Reflect:** Which graph operations does DSU not support?
- **If difficult:** Implement find without compression first.

### Session S32 — Strongly connected components
- **Roadmap topics:** A32
- **Objective:** Explain and trace Kosaraju's two passes.
- **Estimated time:** 20 min
- **Recall:** What does mutual reachability mean?
- **Learn:** Finish order, reverse graph, condensation DAG.
- **Apply:** Identify SCCs in a small directed graph.
- **Expected evidence:** Correct component partition and explanation of condensation acyclicity.
- **Reflect:** Why does pass order matter?
- **If difficult:** Trace DFS finish times before coding.

### Session S33 — Bridges and articulation points
- **Roadmap topics:** A33
- **Objective:** Use low-link values to identify critical edges or vertices.
- **Estimated time:** 20 min
- **Recall:** What does a back edge tell us about alternate paths?
- **Learn:** Discovery times and low-link conditions.
- **Apply:** Trace a graph with one bridge and one articulation point.
- **Expected evidence:** Correct conditions, including DFS-root handling.
- **Reflect:** Why are bridge and articulation conditions not identical?
- **If difficult:** Work through one DFS tree with timestamps.

## Phase 6: Weighted graphs

### Session S34 — BFS and DAG shortest paths
- **Roadmap topics:** A34
- **Objective:** Choose BFS or DAG relaxation from graph properties.
- **Estimated time:** 20 min
- **Recall:** What makes BFS minimize edge count?
- **Learn:** Relaxation and topological order.
- **Apply:** Compute shortest paths on an unweighted graph and a weighted DAG.
- **Expected evidence:** Correct precondition-based selection.
- **Reflect:** What fails if the graph contains a directed cycle in the DAG method?
- **If difficult:** Trace distances after each BFS layer/topological vertex.

### Session S35 — Dijkstra
- **Roadmap topics:** A35
- **Objective:** Implement min-heap relaxation and stale-entry handling.
- **Estimated time:** 20 min
- **Recall:** Why must edge weights be nonnegative?
- **Learn:** Greedy finalization and distance updates.
- **Apply:** Inspect repository implementation, then trace and independently reconstruct the core loop.
- **Expected evidence:** Correct distances, negative-edge guard, disconnected tests, complexity.
- **Reflect:** Why can a node appear in the heap more than once?
- **If difficult:** Use a graph with four vertices and manually track heap entries.

### Session S36 — Bellman–Ford
- **Roadmap topics:** A36
- **Objective:** Explain V−1 passes and reachable negative-cycle detection.
- **Estimated time:** 20 min
- **Recall:** Which Dijkstra precondition does Bellman–Ford relax?
- **Learn:** Edge relaxation and pass invariant.
- **Apply:** Inspect repository implementation and test a reachable negative cycle.
- **Expected evidence:** Correct handling of negative and unreachable edges.
- **Reflect:** Why should unreachable negative cycles not necessarily affect a source query?
- **If difficult:** Trace a single edge ordering over two passes.

### Session S37 — 0–1 BFS and Floyd–Warshall
- **Roadmap topics:** A37
- **Objective:** Match algorithm to binary weights or all-pairs query requirements.
- **Estimated time:** 20 min
- **Recall:** What makes a deque useful for 0/1 weights?
- **Learn:** Front/back deque updates and Floyd–Warshall recurrence.
- **Apply:** Work one small example of each.
- **Expected evidence:** Correct algorithm choice and complexity comparison.
- **Reflect:** Which graph sizes make O(V³) impractical?
- **If difficult:** Study 0–1 BFS first and defer Floyd–Warshall.

### Session S38 — Minimum spanning trees
- **Roadmap topics:** A38
- **Objective:** Explain and compare Kruskal and Prim.
- **Estimated time:** 20 min
- **Recall:** How does an MST objective differ from a source shortest-path objective?
- **Learn:** Cut/cycle properties, DSU, heap frontier.
- **Apply:** Inspect repository implementations and verify total weight on a small graph.
- **Expected evidence:** Correct MST or disconnected result; explain algorithm selection.
- **Reflect:** Can two valid MSTs have different edge sets?
- **If difficult:** Trace Kruskal first, then compare Prim's growth process.

### Session S39 — Flow, matching, A*, and Johnson overview
- **Roadmap topics:** A39
- **Objective:** Recognize the problem shapes addressed by advanced graph algorithms.
- **Estimated time:** 20 min
- **Recall:** What is a residual edge?
- **Learn:** Heuristic search, reweighting, augmenting paths, matching.
- **Apply:** Model a small assignment problem as a flow network.
- **Expected evidence:** Correct model and explanation of a suitable algorithm family.
- **Reflect:** What additional invariant makes this family more complex?
- **If difficult:** Focus only on residual networks and one augmenting path.

## Phase 7: Greedy and dynamic programming

### Session S40 — Greedy proof
- **Roadmap topics:** A40
- **Objective:** Justify a local choice with an exchange argument.
- **Estimated time:** 20 min
- **Recall:** Why is a plausible greedy choice not automatically correct?
- **Learn:** Exchange argument and counterexample.
- **Apply:** Prove earliest-finish-time interval scheduling.
- **Expected evidence:** A concise correctness argument.
- **Reflect:** Which assumption is essential to the proof?
- **If difficult:** Compare greedy output with brute force on tiny instances.

### Session S41 — Greedy applications
- **Roadmap topics:** A41
- **Objective:** Select and justify greedy approaches for interval or priority problems.
- **Estimated time:** 20 min
- **Recall:** What does sorting make easier?
- **Learn:** Sweep line, fractional knapsack, Huffman overview.
- **Apply:** Solve one interval or scheduling problem and defend the choice.
- **Expected evidence:** Correct solution and proof outline.
- **Reflect:** Why does fractional knapsack not prove 0/1 knapsack greedy?
- **If difficult:** Focus on one problem family per session.

### Session S42 — DP state design
- **Roadmap topics:** A42
- **Objective:** Define state, transition, base case, and order before implementation.
- **Estimated time:** 20 min
- **Recall:** What makes subproblems overlap?
- **Learn:** Memoization and tabulation.
- **Apply:** Derive a recurrence from a small brute-force recursion.
- **Expected evidence:** Correct state semantics and dependency order.
- **Reflect:** What information must the state remember?
- **If difficult:** Write a sentence defining dp[i] before writing code.

### Session S43 — 1D and grid DP
- **Roadmap topics:** A43
- **Objective:** Implement sequence and grid transitions.
- **Estimated time:** 20 min
- **Recall:** How do base cases encode the smallest subproblem?
- **Learn:** 1D recurrence and grid dependency.
- **Apply:** Solve one 1D and one grid DP problem.
- **Expected evidence:** Correct recurrence, iteration order, and space analysis.
- **Reflect:** Can the state be compressed safely?
- **If difficult:** Fill a table manually before coding.

### Session S44 — Knapsack and coin change
- **Roadmap topics:** A44
- **Objective:** Distinguish 0/1 and unbounded state updates.
- **Estimated time:** 20 min
- **Recall:** What changes when an item may be reused?
- **Learn:** Loop direction and counting semantics.
- **Apply:** Solve subset sum or coin change.
- **Expected evidence:** Correct update order and explanation of combinations versus permutations.
- **Reflect:** Which dimension or iteration order prevents item reuse?
- **If difficult:** Trace capacity values after one item.

### Session S45 — LCS, LIS, and edit distance
- **Roadmap topics:** A45
- **Objective:** Define a two-dimensional or sequence state for comparing inputs.
- **Estimated time:** 20 min
- **Recall:** What is the difference between a subsequence and substring?
- **Learn:** Prefix-pair DP and LIS alternatives.
- **Apply:** Fill a small LCS/edit-distance table.
- **Expected evidence:** Correct transition and complexity.
- **Reflect:** What would reconstruction require beyond the final score?
- **If difficult:** Focus on LCS before other variants.

### Session S46 — Advanced DP patterns
- **Roadmap topics:** A46
- **Objective:** Estimate state-space size for interval, tree, DAG, or bitmask DP.
- **Estimated time:** 20 min
- **Recall:** What determines DP time complexity?
- **Learn:** State dimensions, dependency order, rolling storage.
- **Apply:** Formulate a small interval or bitmask DP state.
- **Expected evidence:** State definition and time/memory estimate before coding.
- **Reflect:** What causes state explosion?
- **If difficult:** Revisit one-dimensional DP and add one dimension deliberately.

## Phase 8: Strings and advanced structures

### Session S47 — KMP and prefix function
- **Roadmap topics:** A47
- **Objective:** Explain how prefix information avoids rescanning.
- **Estimated time:** 20 min
- **Recall:** What is a proper prefix that is also a suffix?
- **Learn:** Prefix function and fallback.
- **Apply:** Trace KMP on a pattern with repeated prefixes.
- **Expected evidence:** Correct prefix table and linear scan reasoning.
- **Reflect:** Which characters are not reconsidered after a mismatch?
- **If difficult:** Build the prefix function separately from the search.

### Session S48 — Multi-pattern and substring algorithms
- **Roadmap topics:** A48
- **Objective:** Choose among Aho–Corasick, Manacher, and suffix indexing by workload.
- **Estimated time:** 20 min
- **Recall:** Why is one KMP run not ideal for many patterns?
- **Learn:** Failure links, palindrome radius, suffix order.
- **Apply:** Explain which technique fits one of three stated search tasks.
- **Expected evidence:** Correct workload-to-technique mapping and invariant.
- **Reflect:** Which structure is worth its preprocessing cost?
- **If difficult:** Study Aho–Corasick conceptually before implementation.

### Session S49 — Fenwick and segment trees
- **Roadmap topics:** A49
- **Objective:** Support point updates and range queries with logarithmic operations.
- **Estimated time:** 20 min
- **Recall:** When does a prefix array stop being efficient?
- **Learn:** Fenwick indexing and segment aggregation.
- **Apply:** Implement Fenwick tree and compare to naive sums.
- **Expected evidence:** Correct updates/queries and differential tests.
- **Reflect:** What operation properties does the structure rely on?
- **If difficult:** Implement prefix sum only before range queries.

### Session S50 — Lazy propagation and sparse tables
- **Roadmap topics:** A50
- **Objective:** Select a range-query structure based on update/query pattern.
- **Estimated time:** 20 min
- **Recall:** What does a static sparse table trade away?
- **Learn:** Deferred range updates and idempotent static queries.
- **Apply:** Choose a structure for three workload descriptions.
- **Expected evidence:** Accurate comparison of supported operations and costs.
- **Reflect:** What complexity is paid for flexibility?
- **If difficult:** Compare only Fenwick and segment tree first.

### Session S51 — LRU and composite structures
- **Roadmap topics:** A51
- **Objective:** Maintain consistency across a map and doubly linked list.
- **Estimated time:** 20 min
- **Recall:** Why is a plain Map not enough for O(1) LRU eviction?
- **Learn:** Node links, recency updates, eviction invariant.
- **Apply:** Implement get/put and test capacity and recency behavior.
- **Expected evidence:** O(1) expected operations and consistent list/map state.
- **Reflect:** Which operations must update both structures?
- **If difficult:** Implement list primitives before the cache API.

## Phase 9: Specialized foundations

### Session S52 — Number theory
- **Roadmap topics:** A52
- **Objective:** Implement GCD, sieve, and modular exponentiation.
- **Estimated time:** 20 min
- **Recall:** Why does Euclid's algorithm reduce the problem?
- **Learn:** Divisibility, sieve, exponentiation by squaring.
- **Apply:** Implement GCD and fast modular power.
- **Expected evidence:** Correct edge cases and complexity explanation.
- **Reflect:** When does modular inverse exist?
- **If difficult:** Separate GCD from modular arithmetic.

### Session S53 — Bit operations
- **Roadmap topics:** A53
- **Objective:** Manipulate masks and account for JavaScript numeric semantics.
- **Estimated time:** 20 min
- **Recall:** How does XOR behave when values are equal?
- **Learn:** Masks, shifts, popcount, 32-bit coercion, BigInt.
- **Apply:** Enumerate subsets for a small set and test boundary bit positions.
- **Expected evidence:** Correct operations and explicit integer-width assumptions.
- **Reflect:** Why can a bitwise expression fail for a large positive number?
- **If difficult:** Use a small binary table before TypeScript code.

### Session S54 — Quickselect and reservoir sampling
- **Roadmap topics:** A54
- **Objective:** Explain expected selection time or uniform stream sampling.
- **Estimated time:** 20 min
- **Recall:** How is selection different from full sorting?
- **Learn:** Partition-based selection and reservoir replacement probability.
- **Apply:** Trace quickselect or prove reservoir sampling for a short stream.
- **Expected evidence:** Correct expected-complexity or probability reasoning.
- **Reflect:** What randomness assumption is being made?
- **If difficult:** Focus on one algorithm and verify it by simulation or enumeration.

### Session S55 — Geometry, FFT, and matrix powers
- **Roadmap topics:** A55
- **Objective:** Recognize when specialized mathematical techniques apply.
- **Estimated time:** 15 min
- **Recall:** What is a cross product useful for in 2D geometry?
- **Learn:** Orientation, convex hull, convolution, recurrence acceleration.
- **Apply:** Match example problem statements to technique families.
- **Expected evidence:** Correct high-level model and limitations.
- **Reflect:** Is implementation justified by the problem constraints?
- **If difficult:** Treat this as a conceptual survey and choose one branch to deepen later.

### Session S56 — Proofs and complexity classes
- **Roadmap topics:** A56
- **Objective:** Write a correctness argument and explain introductory complexity classes.
- **Estimated time:** 20 min
- **Recall:** What does an invariant establish?
- **Learn:** Induction, contradiction, reductions, P/NP/NP-hard/NP-complete.
- **Apply:** Prove a loop invariant and explain a small reduction at a high level.
- **Expected evidence:** A valid proof outline and accurate terminology.
- **Reflect:** Which claim would require a formal reduction?
- **If difficult:** Focus on loop invariants and defer complexity classes.

## Phase 10: Integration and independence

### Session S57 — Unfamiliar problem analysis
- **Roadmap topics:** A57
- **Objective:** Compare candidate approaches before implementation.
- **Estimated time:** 20 min
- **Recall:** What should be extracted from constraints first?
- **Learn:** Pattern recognition, preconditions, baseline, counterexamples.
- **Apply:** Analyze an unfamiliar problem and write two candidate approaches.
- **Expected evidence:** Justified selection without relying on a memorized label.
- **Reflect:** What evidence would make you reject the chosen pattern?
- **If difficult:** Work only on problem decomposition and brute-force baseline.

### Session S58 — Test and performance review
- **Roadmap topics:** A58
- **Objective:** Deliver a robust TypeScript solution with tests and complexity analysis.
- **Estimated time:** 20 min
- **Recall:** Which edge cases are commonly omitted?
- **Learn:** Differential testing, invariants, profiling caveats.
- **Apply:** Implement a mixed-topic problem and compare with a simple oracle on generated small inputs.
- **Expected evidence:** Passing tests, explicit contract, complexity, and trade-off notes.
- **Reflect:** What would you improve before production use?
- **If difficult:** Split implementation, testing, and review into separate sessions.

## Flexible pacing rules

- A session may span multiple days or be repeated with a different problem.
- A topic may require multiple sessions; do not infer mastery from completing one session.
- Do not skip prerequisites because of sequence position.
- Insert retrieval sessions after several new topics and before dependent phases.
- If prior evidence demonstrates mastery, record it in `progress.md` and adapt the plan rather than repeating material.
- Advanced sessions S39 and S47–S56 are optional/deferable based on the learner's goal.
- Keep session IDs stable; append new sessions rather than renumbering history.

## Mapping validation

Every session references roadmap topic IDs. S01–S58 map to A01–A58 respectively. Session evidence is intended to support the corresponding roadmap objectives; topic completion still requires the full evidence standard in `roadmap.md`.
