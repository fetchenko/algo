type Edge = [string, string];

export function topologicalSort(
  nodes: string[],
  edges: Edge[],
): string[] | null {
  const map = new Map<string, Set<string>>(
    nodes.map((node) => [node, new Set()]),
  );
  const indegrees = new Map<string, number>(nodes.map((node) => [node, 0]));

  for (const [from, to] of edges) {
    if (!nodes.includes(from)) throw new Error(`Unknown node: ${from}`);
    if (!nodes.includes(to)) throw new Error(`Unknown node: ${to}`);

    if (map.get(from)!.has(to)) continue;

    map.get(from)!.add(to);
    indegrees.set(to, indegrees.get(to)! + 1);
  }

  const queue: string[] = [];

  for (const [node, indegree] of indegrees) {
    if (indegree === 0) queue.push(node);
  }

  const result: string[] = [];
  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of map.get(node)!) {
      const newIndegree = indegrees.get(neighbor)! - 1;
      indegrees.set(neighbor, newIndegree);

      if (newIndegree === 0 && !queue.includes(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  return result.length === nodes.length ? result : null;
}
