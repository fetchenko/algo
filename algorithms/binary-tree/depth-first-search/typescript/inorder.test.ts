import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsInorder } from "./inorder";

describe("recursive binary-tree inorder DFS", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsInorder(null)).toEqual([]);
    expect(dfsInorder(createNode("A"))).toEqual(["A"]);
  });

  it("visits left subtree, node, then right subtree", () => {
    const tree = createNode(
      "A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );

    expect(dfsInorder(tree)).toEqual(["D", "B", "E", "A", "C", "F"]);
  });

  it("does not confuse a missing left child with the right child", () => {
    const tree = createNode("A", null, createNode("B"));
    expect(dfsInorder(tree)).toEqual(["A", "B"]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode("A", createNode("B"), createNode("C"));
    const snapshot = structuredClone(tree);
    dfsInorder(tree);
    expect(tree).toEqual(snapshot);
  });
});
