# Prim's Algorithm

## Problem

Implement Prim's algorithm to find a minimum spanning tree (MST) of a connected, undirected, weighted graph.

A spanning tree:
- Includes every vertex in the graph.
- Connects all vertices.
- Contains no cycles.
- Has exactly `V - 1` edges for a graph with `V` vertices.

A minimum spanning tree is a spanning tree whose total edge weight is minimal. Edge weights may be negative, zero, or positive.

## Input

The graph is provided as:
- `nodes`: an array of unique vertex IDs.
- `edges`: an array of tuples `[from, to, weight]`. Each edge is undirected.
- `start`: the vertex from which Prim's algorithm begins.

The implementation should build an adjacency list from the edge list. Each undirected edge must be represented in both directions.

## Required API

```ts
type Edge = [string, string, number];

function prim(
  nodes: string[],
  edges: Edge[],
  start: string
): {
  mst: Edge[];
  totalWeight: number;
} | null;
```

## Requirements

1. Build an adjacency list and use a min-heap to select the lowest-weight candidate edge.
2. Grow the MST from `start`, adding only edges that connect a visited vertex to an unvisited vertex.
3. Skip candidate edges whose destination is already visited; they would create a cycle or are no longer useful.
4. Stop after selecting `V - 1` edges.
5. Return `null` if the graph is disconnected and not all vertices can be reached from `start`.
6. Do not mutate the input arrays.
7. Handle an empty graph by returning `{ mst: [], totalWeight: 0 }`.
8. Handle a graph with one vertex by returning `{ mst: [], totalWeight: 0 }`, provided `start` is that vertex.
9. Throw an error if `start` is not present in a non-empty graph.
10. Ignore self-loops when constructing or processing candidate edges.

## Example

Given:

```ts
const nodes = ["A", "B", "C", "D", "E"];

const edges: Edge[] = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 1],
  ["B", "D", 5],
  ["C", "D", 8],
  ["C", "E", 10],
  ["D", "E", 2],
];
```

Starting at `A`, one valid MST is:

```ts
{
  mst: [
    ["A", "C", 2],
    ["C", "B", 1],
    ["B", "D", 5],
    ["D", "E", 2],
  ],
  totalWeight: 10,
}
```

Different edge orders are valid when multiple MSTs have the same total weight. Tests should generally assert the total weight rather than one exact edge ordering in those cases.

## Complexity target

With an adjacency list and a binary min-heap, the expected time complexity is `O((V + E) log E)` and the space complexity is `O(V + E)`.
