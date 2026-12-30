import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsPreorderIterative } from "./iterative-preorder";

describe("iterative binary-tree preorder DFS", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsPreorderIterative(null)).toEqual([]);
    expect(dfsPreorderIterative(createNode("A"))).toEqual(["A"]);
  });

  it("visits node, left subtree, then right subtree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );
    expect(dfsPreorderIterative(tree)).toEqual(["A", "B", "D", "E", "C", "F"]);
  });

  it("handles a deep skewed tree without recursion", () => {
    let tree = createNode(10_000);
    for (let value = 9_999; value >= 0; value--)
      tree = createNode(value, null, tree);

    const result = dfsPreorderIterative(tree);
    expect(result).toHaveLength(10_001);
    expect(result[0]).toBe(0);
    expect(result.at(-1)).toBe(10_000);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D")),
      createNode("C", null, createNode("E")),
    );
    const snapshot = structuredClone(tree);

    dfsPreorderIterative(tree);

    expect(tree).toEqual(snapshot);
  });
});
