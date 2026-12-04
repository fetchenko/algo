import { describe, expect, it } from 'vitest';
import { shortestPath } from './shortest-path';

describe('shortestPath', () => {
  it('finds the shortest distance from the start to every reachable node', () => {
    const graph = new Map<string, [string, number][]>([
      ['A', [['B', 3], ['E', 7], ['C', 9]]],
      ['B', [['A', 3], ['C', 2]]],
      ['C', [['B', 2], ['D', 6], ['A', 9]]],
      ['D', [['C', 6]]],
      ['E', [['A', 7]]],
    ]);

    expect(shortestPath(graph, 'A')).toEqual({
      A: 0,
      B: 3,
      C: 5,
      D: 11,
      E: 7,
    });
  });

  it('returns Infinity for unreachable nodes', () => {
    const graph = new Map<string, [string, number][]>([
      ['A', [['B', 4]]],
      ['B', []],
      ['C', []],
    ]);

    expect(shortestPath(graph, 'A')).toEqual({
      A: 0,
      B: 4,
      C: Infinity,
    });
  });

  it('updates a distance when a shorter route is discovered', () => {
    const graph = new Map<string, [string, number][]>([
      ['A', [['B', 10], ['C', 2]]],
      ['B', []],
      ['C', [['B', 3]]],
    ]);

    expect(shortestPath(graph, 'A')).toEqual({
      A: 0,
      B: 5,
      C: 2,
    });
  });

  it('supports zero-weight edges', () => {
    const graph = new Map<string, [string, number][]>([
      ['A', [['B', 0]]],
      ['B', []],
    ]);

    expect(shortestPath(graph, 'A')).toEqual({
      A: 0,
      B: 0,
    });
  });

  it('throws when the graph contains a negative edge weight', () => {
    const graph = new Map<string, [string, number][]>([
      ['A', [['B', -1]]],
      ['B', []],
    ]);

    expect(() => shortestPath(graph, 'A')).toThrow(
      "Dijkstra's algorithm does not support negative edge weights."
    );
  });

  it('throws when the start node is not in the graph', () => {
    const graph = new Map<string, [string, number][]>([['A', []]]);

    expect(() => shortestPath(graph, 'B')).toThrow(
      'Start node "B" does not exist in the graph.'
    );
  });
});
