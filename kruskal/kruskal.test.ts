import { describe, expect, it } from "vitest";
import { kruskal } from "./kruskal";

describe("kruskal", () => {
  it("finds a minimum spanning tree", () => {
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

    const result = kruskal(nodes, edges);

    expect(result).toEqual({
      mst: [
        ["B", "C", 1],
        ["A", "C", 2],
        ["D", "E", 2],
        ["B", "D", 5],
      ],
      totalWeight: 10,
    });
  });

  it("does not include edges that would create a cycle", () => {
    const nodes = ["A", "B", "C"];
    const edges: [string, string, number][] = [
      ["A", "B", 1],
      ["B", "C", 2],
      ["A", "C", 3],
    ];

    const result = kruskal(nodes, edges);

    expect(result).toEqual({
      mst: [
        ["A", "B", 1],
        ["B", "C", 2],
      ],
      totalWeight: 3,
    });
  });

  it("supports negative edge weights", () => {
    const nodes = ["A", "B", "C"];
    const edges: [string, string, number][] = [
      ["A", "B", -2],
      ["B", "C", 4],
      ["A", "C", 3],
    ];

    const result = kruskal(nodes, edges);

    expect(result).toEqual({
      mst: [
        ["A", "B", -2],
        ["A", "C", 3],
      ],
      totalWeight: 1,
    });
  });

  it("returns null when the graph is disconnected", () => {
    const nodes = ["A", "B", "C", "D"];
    const edges: [string, string, number][] = [
      ["A", "B", 1],
      ["C", "D", 2],
    ];

    expect(kruskal(nodes, edges)).toBeNull();
  });

  it("returns an empty MST for an empty graph", () => {
    expect(kruskal([], [])).toEqual({
      mst: [],
      totalWeight: 0,
    });
  });

  it("returns an empty MST for a graph with one vertex", () => {
    expect(kruskal(["A"], [])).toEqual({
      mst: [],
      totalWeight: 0,
    });
  });

  it("does not mutate the input edge array", () => {
    const nodes = ["A", "B", "C"];
    const edges: [string, string, number][] = [
      ["A", "B", 4],
      ["B", "C", 1],
      ["A", "C", 2],
    ];
    const originalEdges = edges.map((edge) => [...edge]);

    kruskal(nodes, edges);

    expect(edges).toEqual(originalEdges);
  });

  it("ignores self-loops when building the spanning tree", () => {
    const nodes = ["A", "B", "C"];
    const edges: [string, string, number][] = [
      ["A", "A", -10],
      ["A", "B", 1],
      ["B", "C", 2],
    ];

    const result = kruskal(nodes, edges);

    expect(result).toEqual({
      mst: [
        ["A", "B", 1],
        ["B", "C", 2],
      ],
      totalWeight: 3,
    });
  });

  it("handles multiple minimum spanning trees with equal total weight", () => {
    const nodes = ["A", "B", "C", "D"];
    const edges: [string, string, number][] = [
      ["A", "B", 1],
      ["B", "C", 1],
      ["C", "D", 1],
      ["D", "A", 1],
    ];

    const result = kruskal(nodes, edges);

    expect(result).not.toBeNull();
    expect(result!.mst).toHaveLength(nodes.length - 1);
    expect(result!.totalWeight).toBe(3);
  });
});
