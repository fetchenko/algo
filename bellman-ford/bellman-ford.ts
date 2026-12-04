export function bellmanFord(
  nodes: string[],
  edges: [string, string, number][],
  start: string
): {
  distances: Map<string, number> | null;
  hasNegativeCycle: boolean;
} {
  const distances = new Map<string, number>(
    nodes.map((node) => [node, Infinity])
  );

  distances.set(start, 0);

  // Relax every edge at most |V| - 1 times.
  for (let i = 0; i < nodes.length - 1; i++) {
    let distanceUpdated = false;

    for (const [from, to, weight] of edges) {
      const fromDistance = distances.get(from);

      // Ignore edges from unreachable vertices.
      if (fromDistance === undefined || fromDistance === Infinity) {
        continue;
      }

      const candidate = fromDistance + weight;
      const toDistance = distances.get(to);

      if (toDistance !== undefined && candidate < toDistance) {
        distances.set(to, candidate);
        distanceUpdated = true;
      }
    }

    // No changes means another pass cannot improve any distance.
    if (!distanceUpdated) {
      break;
    }
  }

  // A further possible relaxation means a reachable negative cycle exists.
  for (const [from, to, weight] of edges) {
    const fromDistance = distances.get(from);

    if (fromDistance === undefined || fromDistance === Infinity) {
      continue;
    }

    const toDistance = distances.get(to);

    if (toDistance !== undefined && fromDistance + weight < toDistance) {
      return {
        distances: null,
        hasNegativeCycle: true,
      };
    }
  }

  return {
    distances,
    hasNegativeCycle: false,
  };
}
