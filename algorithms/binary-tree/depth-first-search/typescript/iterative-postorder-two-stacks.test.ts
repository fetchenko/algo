import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsPostorderIterativeTwoStacks } from "./iterative-postorder-two-stacks";

describe("iterative binary-tree postorder DFS with two stacks", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsPostorderIterativeTwoStacks(null)).toEqual([]);
    expect(dfsPostorderIterativeTwoStacks(createNode("A"))).toEqual(["A"]);
  });

  it("visits left subtree, right subtree, then node", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );
    expect(dfsPostorderIterativeTwoStacks(tree)).toEqual([
      "D",
      "E",
      "B",
      "F",
      "C",
      "A",
    ]);
  });

  it("agrees with recursive postorder for an asymmetric tree", () => {
    const tree = createNode(
      1,
      createNode(2, null, createNode(4, createNode(6), null)),
      createNode(3, createNode(5), null),
    );
    expect(dfsPostorderIterativeTwoStacks(tree)).toEqual([6, 4, 2, 5, 3, 1]);
  });
});
