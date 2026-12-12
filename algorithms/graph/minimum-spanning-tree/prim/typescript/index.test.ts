import { describe, expect, it } from 'vitest';
import { prim } from './index';

describe('prim', () => {
  it('finds a minimum spanning tree', () => {
    const result = prim(
      ['A', 'B', 'C', 'D', 'E'],
      [
        ['A', 'B', 4],
        ['A', 'C', 2],
        ['B', 'C', 1],
        ['B', 'D', 5],
        ['C', 'D', 8],
        ['C', 'E', 10],
        ['D', 'E', 2],
      ],
      'A',
    );

    expect(result).not.toBeNull();
    expect(result!.mst).toHaveLength(4);
    expect(result!.totalWeight).toBe(10);
  });

  it('treats edges as undirected', () => {
    const result = prim(
      ['A', 'B', 'C'],
      [
        ['B', 'A', 2],
        ['C', 'B', 3],
      ],
      'A',
    );

    expect(result).toEqual({
      mst: [
        ['A', 'B', 2],
        ['B', 'C', 3],
      ],
      totalWeight: 5,
    });
  });

  it('does not add an edge that would create a cycle', () => {
    const result = prim(
      ['A', 'B', 'C'],
      [
        ['A', 'B', 1],
        ['B', 'C', 2],
        ['A', 'C', 3],
      ],
      'A',
    );

    expect(result).not.toBeNull();
    expect(result!.mst).toHaveLength(2);
    expect(result!.totalWeight).toBe(3);
  });

  it('supports negative edge weights', () => {
    const result = prim(
      ['A', 'B', 'C', 'D'],
      [
        ['A', 'B', 4],
        ['A', 'C', -2],
        ['B', 'C', 1],
        ['B', 'D', 3],
        ['C', 'D', 5],
      ],
      'A',
    );

    expect(result).not.toBeNull();
    expect(result!.mst).toHaveLength(3);
    expect(result!.totalWeight).toBe(2);
  });

  it('returns null when the graph is disconnected', () => {
    const result = prim(
      ['A', 'B', 'C', 'D'],
      [
        ['A', 'B', 1],
        ['C', 'D', 2],
      ],
      'A',
    );

    expect(result).toBeNull();
  });

  it('returns an empty MST for an empty graph', () => {
    expect(prim([], [], 'A')).toEqual({
      mst: [],
      totalWeight: 0,
    });
  });

  it('returns an empty MST for a graph with one vertex', () => {
    expect(prim(['A'], [], 'A')).toEqual({
      mst: [],
      totalWeight: 0,
    });
  });

  it('throws when the start vertex does not exist', () => {
    expect(() => prim(['A', 'B'], [['A', 'B', 1]], 'C')).toThrow(
      'Start node does not exist',
    );
  });

  it('does not mutate the input edges', () => {
    const edges: [string, string, number][] = [
      ['A', 'B', 4],
      ['A', 'C', 2],
      ['B', 'C', 1],
    ];
    const originalEdges = edges.map((edge) => [...edge]);

    prim(['A', 'B', 'C'], edges, 'A');

    expect(edges).toEqual(originalEdges);
  });

  it('ignores self-loops', () => {
    const result = prim(
      ['A', 'B'],
      [
        ['A', 'A', -100],
        ['A', 'B', 3],
      ],
      'A',
    );

    expect(result).toEqual({
      mst: [['A', 'B', 3]],
      totalWeight: 3,
    });
  });

  it('handles multiple minimum spanning trees with the same total weight', () => {
    const result = prim(
      ['A', 'B', 'C', 'D'],
      [
        ['A', 'B', 1],
        ['A', 'C', 1],
        ['B', 'D', 1],
        ['C', 'D', 1],
      ],
      'A',
    );

    expect(result).not.toBeNull();
    expect(result!.mst).toHaveLength(3);
    expect(result!.totalWeight).toBe(3);
  });
});
