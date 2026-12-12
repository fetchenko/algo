import { DisjointSet } from "../../../../../data-structures/disjoint-set/union-find/typescript/disjoint-set";

export function kruskal(
  nodes: string[],
  edges: [string, string, number][],
): {
  mst: [string, string, number][];
  totalWeight: number;
} | null {
  if (nodes.length <= 1) return { mst: [], totalWeight: 0 };

  const sorted = [...edges].sort(
    ([, , weightA], [, , weightB]) => weightA - weightB,
  );

  const disjointSet = new DisjointSet(nodes);
  const mst: [string, string, number][] = [];
  let totalWeight = 0;

  for (const edge of sorted) {
    const [from, to, weight] = edge;

    if (!disjointSet.union(from, to)) {
      continue;
    }

    mst.push(edge);
    totalWeight += weight;

    if (mst.length === nodes.length - 1) {
      return { mst, totalWeight };
    }
  }

  if (mst.length < nodes.length - 1) return null;

  return { mst, totalWeight };
}
