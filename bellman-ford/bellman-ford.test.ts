import { describe, expect, it } from 'vitest';
import { bellmanFord } from './bellman-ford';

describe('bellmanFord', () => {
  it('finds shortest paths when the graph contains negative edges', () => {
    const result = bellmanFord(
      ['A', 'B', 'C', 'D', 'E'],
      [
        ['A', 'B', 4],
        ['A', 'C', 5],
        ['B', 'C', -2],
        ['B', 'D', 6],
        ['C', 'D', 3],
        ['D', 'E', 2],
        ['C', 'E', 8],
      ],
      'A'
    );

    expect(result).toEqual({
      distances: new Map([
        ['A', 0],
        ['B', 4],
        ['C', 2],
        ['D', 5],
        ['E', 7],
      ]),
      hasNegativeCycle: false,
    });
  });

  it('returns Infinity for unreachable vertices', () => {
    const result = bellmanFord(
      ['London', 'Paris', 'Berlin', 'Rome', 'Madrid', 'Tokyo'],
      [
        ['London', 'Paris', 5],
        ['London', 'Berlin', 9],
        ['Paris', 'Berlin', -3],
        ['Paris', 'Rome', 7],
        ['Berlin', 'Rome', 2],
        ['Rome', 'Madrid', -4],
        ['Berlin', 'Madrid', 8],
      ],
      'London'
    );

    expect(result).toEqual({
      distances: new Map([
        ['London', 0],
        ['Paris', 5],
        ['Berlin', 2],
        ['Rome', 4],
        ['Madrid', 0],
        ['Tokyo', Infinity],
      ]),
      hasNegativeCycle: false,
    });
  });

  it('detects a reachable negative cycle', () => {
    const result = bellmanFord(
      ['A', 'B', 'C', 'D', 'E'],
      [
        ['A', 'B', 4],
        ['B', 'C', 3],
        ['C', 'D', -6],
        ['D', 'B', 1],
        ['A', 'E', 8],
      ],
      'A'
    );

    expect(result).toEqual({
      distances: null,
      hasNegativeCycle: true,
    });
  });

  it('handles negative edges when there is no negative cycle', () => {
    const result = bellmanFord(
      ['Start', 'Harbor', 'Forest', 'Mountain', 'Finish'],
      [
        ['Start', 'Harbor', 7],
        ['Start', 'Forest', 3],
        ['Forest', 'Harbor', -5],
        ['Harbor', 'Mountain', 4],
        ['Forest', 'Mountain', 6],
        ['Mountain', 'Finish', 2],
        ['Harbor', 'Finish', 10],
      ],
      'Start'
    );

    expect(result).toEqual({
      distances: new Map([
        ['Start', 0],
        ['Harbor', -2],
        ['Forest', 3],
        ['Mountain', 2],
        ['Finish', 4],
      ]),
      hasNegativeCycle: false,
    });
  });
});
