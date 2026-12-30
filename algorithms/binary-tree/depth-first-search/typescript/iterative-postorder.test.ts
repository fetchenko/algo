import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsPostorderIterative } from "./iterative-postorder";

describe("iterative binary-tree postorder DFS with one stack", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsPostorderIterative(null)).toEqual([]);
    expect(dfsPostorderIterative(createNode("A"))).toEqual(["A"]);
  });

  it("visits left subtree, right subtree, then node", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );
    expect(dfsPostorderIterative(tree)).toEqual(["D", "E", "B", "F", "C", "A"]);
  });

  it("handles a node with only a left child", () => {
    const tree = createNode("A", createNode("B"), null);

    expect(dfsPostorderIterative(tree)).toEqual(["B", "A"]);
  });

  it("handles a node with only a right child", () => {
    const tree = createNode("A", null, createNode("B"));

    expect(dfsPostorderIterative(tree)).toEqual(["B", "A"]);
  });

  it("handles a deep left-skewed tree without recursion", () => {
    let tree = createNode(10_000);
    for (let value = 9_999; value >= 0; value--)
      tree = createNode(value, tree, null);

    const result = dfsPostorderIterative(tree);

    expect(result).toHaveLength(10_001);
    expect(result[0]).toBe(10_000);
    expect(result.at(-1)).toBe(0);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D")),
      createNode("C", null, createNode("E")),
    );
    const snapshot = structuredClone(tree);

    dfsPostorderIterative(tree);

    expect(tree).toEqual(snapshot);
  });
});
