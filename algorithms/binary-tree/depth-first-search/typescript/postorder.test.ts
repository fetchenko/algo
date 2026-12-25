import { describe, expect, it } from "vitest";
import { createNode } from "@data-structures/trees/binary-tree/typescript";
import { dfsPostorder } from "./postorder";

describe("recursive binary-tree postorder DFS", () => {
  it("handles an empty tree and a single node", () => {
    expect(dfsPostorder(null)).toEqual([]);
    expect(dfsPostorder(createNode("A"))).toEqual(["A"]);
  });

  it("visits left subtree, right subtree, then node", () => {
    const tree = createNode("A",
      createNode("B", createNode("D"), createNode("E")),
      createNode("C", null, createNode("F")),
    );

    expect(dfsPostorder(tree)).toEqual(["D", "E", "B", "F", "C", "A"]);
  });

  it("visits a node after its only right child", () => {
    const tree = createNode("A", null, createNode("B"));
    expect(dfsPostorder(tree)).toEqual(["B", "A"]);
  });

  it("does not mutate the input tree", () => {
    const tree = createNode("A", createNode("B"), createNode("C"));
    const snapshot = structuredClone(tree);
    dfsPostorder(tree);
    expect(tree).toEqual(snapshot);
  });
});
