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

  it("handles a right-skewed tree", () => {
    let tree = createNode(4);
    for (let value = 3; value >= 0; value--)
      tree = createNode(value, null, tree);
    expect(dfsPostorderIterative(tree)).toEqual([4, 3, 2, 1, 0]);
  });
});
