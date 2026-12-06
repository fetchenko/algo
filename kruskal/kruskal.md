# Kruskal's Algorithm

## Problem

Given a connected, undirected, weighted graph, find a **minimum spanning tree (MST)**: a subset of edges that connects every vertex, contains no cycles, and has the minimum possible total edge weight.

A spanning tree of a graph with (V) vertices contains exactly (V - 1) edges.

## Input

- `nodes`: all graph vertices. Include isolated vertices.
- `edges`: an array of tuples in the form `[from, to, weight]`. Each edge is undirected, so its endpoints can be considered connected in either direction.

Example:

```ts
const nodes = ["A", "B", "C", "D", "E"];

const edges: [string, string, number][] = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 1],
  ["B", "D", 5],
  ["C", "D", 8],
  ["C", "E", 10],
  ["D", "E", 2],
];
```

## Expected result

For the example above, one minimum spanning tree contains:

- B-C with weight 1
- A-C with weight 2
- D-E with weight 2
- B-D with weight 5

The total weight is 10, and the result contains (V - 1 = 4) edges.

## Algorithm requirements

1. Consider edges in ascending order of weight.
2. Add an edge only when its endpoints belong to different connected components.
3. Use a Disjoint Set (Union-Find) to detect whether adding an edge would create a cycle.
4. Stop after accepting (V - 1) edges.
5. Do not mutate the input edge array.

## Return value

Implement the following API:

```ts
type Edge = [string, string, number];

function kruskal(
  nodes: string[],
  edges: Edge[]
): {
  mst: Edge[];
  totalWeight: number;
} | null;
```

Return `null` when the graph is disconnected and therefore has no spanning tree.

For a graph with zero or one vertex, return an empty MST with total weight 0.

## Complexity target

With an adjacency-independent edge list, sorting dominates the running time:

- Time: (O(E \log E + E\alpha(V))), commonly simplified to (O(E \log E)).
- Auxiliary space: (O(V + E)), including the copied/sorted edge list and Disjoint Set.

Here, (V) is the number of vertices, (E) is the number of edges, and α is the inverse Ackermann function.
