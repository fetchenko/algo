import { MinHeap } from "../../../../../data-structures/heaps/binary-heap/typescript/index";

type Edge = [string, string, number];

export function prim(
  nodes: string[],
  edges: Edge[],
  start: string,
): {
  mst: Edge[];
  totalWeight: number;
} | null {
  if (nodes.length === 0) return { mst: [], totalWeight: 0 };
  if (!nodes.includes(start)) throw new Error("Start node does not exist");

  const adjacencyList = buildAdjacencyList(nodes, edges);

  const minHeap = new MinHeap<Edge>((a, b) => a[2] - b[2]);
  const mst: Edge[] = [];
  const visited = new Set<string>();

  let totalWeight = 0;

  visited.add(start);

  for (const [to, weight] of adjacencyList.get(start) ?? []) {
    if (!visited.has(to)) {
      minHeap.push([start, to, weight]);
    }
  }

  while (minHeap.size() > 0) {
    const min = minHeap.pop()!;
    const [, to, weight] = min;

    if (visited.has(to)) continue;

    mst.push(min);
    visited.add(to);
    totalWeight += weight;

    if (mst.length === nodes.length - 1) {
      return { mst, totalWeight };
    }
    for (const [next, weight] of adjacencyList.get(to) ?? []) {
      if (!visited.has(next)) {
        minHeap.push([to, next, weight]);
      }
    }
  }

  if (mst.length < nodes.length - 1) return null;

  return { mst, totalWeight };
}

function buildAdjacencyList(nodes: string[], edges: Edge[]) {
  const map = new Map<string, [string, number][]>(
    nodes.map((node) => [node, []]),
  );

  for (const [from, to, weight] of edges) {
    map.get(from)!.push([to, weight]);
    map.get(to)!.push([from, weight]);
  }

  return map;
}
