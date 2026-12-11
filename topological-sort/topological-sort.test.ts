import { describe, expect, it } from "vitest";
import { topologicalSort } from "./topological-sort";

type Edge = [string, string];

function expectValidTopologicalOrder(
  result: string[],
  nodes: string[],
  edges: Edge[],
) {
  expect(result).toHaveLength(nodes.length);
  expect(new Set(result).size).toBe(nodes.length);
  expect(new Set(result)).toEqual(new Set(nodes));

  const positions = new Map(result.map((node, index) => [node, index]));

  for (const [from, to] of edges) {
    expect(positions.get(from)!).toBeLessThan(positions.get(to)!);
  }
}

describe("topologicalSort", () => {
  it("returns an ordering that respects every dependency", () => {
    const nodes = ["A", "B", "C", "D", "E"];
    const edges: Edge[] = [
      ["A", "C"],
      ["B", "C"],
      ["B", "D"],
      ["C", "E"],
      ["D", "E"],
    ];

    const result = topologicalSort(nodes, edges);

    expect(result).not.toBeNull();
    expectValidTopologicalOrder(result!, nodes, edges);
  });

  it("returns an empty array for an empty graph", () => {
    expect(topologicalSort([], [])).toEqual([]);
  });

  it("includes a vertex with no incoming or outgoing edges", () => {
    const nodes = ["A", "B", "C"];
    const edges: Edge[] = [["A", "B"]];

    const result = topologicalSort(nodes, edges);

    expect(result).not.toBeNull();
    expectValidTopologicalOrder(result!, nodes, edges);
    expect(result).toContain("C");
  });

  it("supports disconnected components", () => {
    const nodes = ["A", "B", "C", "D", "E"];
    const edges: Edge[] = [
      ["A", "B"],
      ["C", "D"],
    ];

    const result = topologicalSort(nodes, edges);

    expect(result).not.toBeNull();
    expectValidTopologicalOrder(result!, nodes, edges);
  });

  it("supports multiple vertices with zero indegree", () => {
    const nodes = ["A", "B", "C", "D"];
    const edges: Edge[] = [
      ["A", "C"],
      ["B", "C"],
      ["C", "D"],
    ];

    const result = topologicalSort(nodes, edges);

    expect(result).not.toBeNull();
    expectValidTopologicalOrder(result!, nodes, edges);
    expect(result!.indexOf("A")).toBeLessThan(result!.indexOf("C"));
    expect(result!.indexOf("B")).toBeLessThan(result!.indexOf("C"));
  });

  it("returns null when the graph contains a directed cycle", () => {
    const nodes = ["A", "B", "C", "D"];
    const edges: Edge[] = [
      ["A", "B"],
      ["B", "C"],
      ["C", "A"],
      ["C", "D"],
    ];

    expect(topologicalSort(nodes, edges)).toBeNull();
  });

  it("returns null when a vertex has a self-loop", () => {
    expect(topologicalSort(["A"], [["A", "A"]])).toBeNull();
  });

  it("handles duplicate edges", () => {
    const nodes = ["A", "B", "C"];
    const edges: Edge[] = [
      ["A", "B"],
      ["A", "B"],
      ["B", "C"],
    ];

    const result = topologicalSort(nodes, edges);

    expect(result).not.toBeNull();
    expectValidTopologicalOrder(result!, nodes, edges);
  });

  it("throws when an edge references an unknown source vertex", () => {
    expect(() => topologicalSort(["A", "B"], [["C", "B"]])).toThrow(
      "Unknown node: C",
    );
  });

  it("throws when an edge references an unknown destination vertex", () => {
    expect(() => topologicalSort(["A", "B"], [["A", "C"]])).toThrow(
      "Unknown node: C",
    );
  });

  it("does not mutate the input arrays", () => {
    const nodes = ["A", "B", "C"];
    const edges: Edge[] = [
      ["A", "B"],
      ["B", "C"],
    ];
    const originalNodes = [...nodes];
    const originalEdges = edges.map((edge) => [...edge]);

    topologicalSort(nodes, edges);

    expect(nodes).toEqual(originalNodes);
    expect(edges).toEqual(originalEdges);
  });
});
