import { MinHeap } from "../../../../../data-structures/heaps/binary-heap/typescript/index";

type WeightedNeighbor = [node: string, weight: number];

export function shortestPath(
  graph: Map<string, WeightedNeighbor[]>,
  start: string
): Record<string, number> {
  if (!graph.has(start)) {
    throw new Error(`Start node "${start}" does not exist in the graph.`);
  }

  const nodes = new Set(graph.keys());

  for (const neighbors of graph.values()) {
    for (const [neighbor, weight] of neighbors) {
      if (weight < 0) {
        throw new Error('Dijkstra\'s algorithm does not support negative edge weights.');
      }

      nodes.add(neighbor);
    }
  }

  const distances: Record<string, number> = Object.fromEntries(
    [...nodes].map((node) => [node, Infinity])
  );

  const priorityQueue = new MinHeap<WeightedNeighbor>((a, b) => a[1] - b[1]);

  distances[start] = 0;
  priorityQueue.push([start, 0]);

  while (priorityQueue.size() > 0) {
    const [node, cost] = priorityQueue.pop()!;

    // Ignore outdated queue entries when a shorter route was found later.
    if (cost > distances[node]!) {
      continue;
    }

    for (const [neighbor, weight] of graph.get(node) ?? []) {
      const candidate = cost + weight;

      if (candidate < distances[neighbor]!) {
        distances[neighbor] = candidate;
        priorityQueue.push([neighbor, candidate]);
      }
    }
  }

  return distances;
}
