# Topological Sort

## Problem

Given a directed graph, return a topological ordering of its vertices using **Kahn's algorithm**.

A topological ordering is a sequence containing every vertex exactly once such that, for every directed edge `u -> v`, vertex `u` appears before vertex `v`.

A topological ordering exists if and only if the directed graph is acyclic (a DAG).

## Input

- `nodes: string[]` — the graph's vertices. Node identifiers are unique.
- `edges: [string, string][]` — directed edges represented as `[from, to]`.
- Every edge endpoint must exist in `nodes`.
- Duplicate edges are allowed and must be handled correctly.

## Expected API

```ts
type Edge = [string, string];

function topologicalSort(
  nodes: string[],
  edges: Edge[],
): string[] | null;
```

## Requirements

1. Return a valid topological ordering containing every node exactly once.
2. Return `null` if the graph contains a directed cycle.
3. Support disconnected graphs and vertices with no incoming or outgoing edges.
4. Return an empty array for an empty graph.
5. Handle multiple valid topological orderings; callers must not rely on one particular ordering.
6. Do not mutate the input arrays.
7. Throw an error with message `Unknown node: <id>` if an edge references a node not present in `nodes`.

## Kahn's algorithm

1. Build an adjacency list. For each vertex, store its outgoing neighbors.
2. Calculate each vertex's indegree (the number of incoming edges).
3. Initialize a queue with every vertex whose indegree is zero.
4. While the queue is not empty:
   - Remove a vertex from the front and append it to the result.
   - For each outgoing neighbor, decrement its indegree.
   - If a neighbor's indegree becomes zero, add it to the queue.
5. If the result contains all vertices, return it. Otherwise, some vertices were blocked by a directed cycle, so return `null`.

Use a queue with a moving head index rather than repeatedly removing the first array element.

## Example

Input:

```ts
const nodes = ["A", "B", "C", "D", "E"];
const edges: [string, string][] = [
  ["A", "C"],
  ["B", "C"],
  ["B", "D"],
  ["C", "E"],
  ["D", "E"],
];
```

Possible output:

```ts
["A", "B", "C", "D", "E"]
```

Other valid outputs are possible. For example, `["B", "A", "D", "C", "E"]` also respects every edge.

## Complexity target

- **Time:** `O(V + E)`, where `V` is the number of vertices and `E` is the number of edges.
- **Space:** `O(V + E)` for the adjacency list, indegree map, queue, and result.
