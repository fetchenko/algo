import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsPreorder } from "./preorder";

describe("recursive binary-tree preorder DFS", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsPreorder(null)).toEqual([]);
    expect(dfsPreorder(createNode("A"))).toEqual(["A"]);
  });

  it("visits node, left subtree, then right subtree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );

    expect(dfsPreorder(tree)).toEqual(["A", "B", "D", "E", "C", "F"]);
  });

  it("preserves left and right positions when one child is absent", () => {
    const tree = createNode("A", null, createNode("B", createNode("C")));

    expect(dfsPreorder(tree)).toEqual(["A", "B", "C"]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode("A", createNode("B"), createNode("C"));
    const snapshot = structuredClone(tree);
    dfsPreorder(tree);
    expect(tree).toEqual(snapshot);
  });
});
