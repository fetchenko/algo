import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsInorderIterative } from "./iterative-inorder";

describe("iterative binary-tree inorder DFS", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsInorderIterative(null)).toEqual([]);
    expect(dfsInorderIterative(createNode("A"))).toEqual(["A"]);
  });

  it("visits left subtree, node, then right subtree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );
    expect(dfsInorderIterative(tree)).toEqual(["D", "B", "E", "A", "C", "F"]);
  });

  it("handles a deep left-skewed tree without recursion", () => {
    let tree = createNode(10_000);
    for (let value = 9_999; value >= 0; value--)
      tree = createNode(value, tree, null);

    const result = dfsInorderIterative(tree);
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

    dfsInorderIterative(tree);

    expect(tree).toEqual(snapshot);
  });
});
