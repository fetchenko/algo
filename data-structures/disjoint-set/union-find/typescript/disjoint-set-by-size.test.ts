import { describe, expect, it } from "vitest";
import { DisjointSetBySize } from "./disjoint-set-by-size";

describe("DisjointSetBySize", () => {
  it("initializes every node as its own set", () => {
    const sets = new DisjointSetBySize(["A", "B", "C"]);

    expect(sets.find("A")).toBe("A");
    expect(sets.find("B")).toBe("B");
    expect(sets.find("C")).toBe("C");
  });

  it("merges two sets", () => {
    const sets = new DisjointSetBySize(["A", "B", "C"]);

    sets.union("A", "B");

    expect(sets.find("A")).toBe(sets.find("B"));
    expect(sets.find("A")).not.toBe(sets.find("C"));
  });

  it("merges sets transitively", () => {
    const sets = new DisjointSetBySize(["A", "B", "C", "D"]);

    sets.union("A", "B");
    sets.union("C", "D");
    sets.union("B", "D");

    expect(sets.find("A")).toBe(sets.find("B"));
    expect(sets.find("A")).toBe(sets.find("C"));
    expect(sets.find("A")).toBe(sets.find("D"));
  });

  it("does not change connectivity when union is called for nodes in the same set", () => {
    const sets = new DisjointSetBySize(["A", "B", "C"]);

    sets.union("A", "B");
    const rootBefore = sets.find("A");

    sets.union("A", "B");

    expect(sets.find("A")).toBe(rootBefore);
    expect(sets.find("B")).toBe(rootBefore);
    expect(sets.find("C")).toBe("C");
  });

  it("uses union by size when merging components of different sizes", () => {
    const sets = new DisjointSetBySize(["A", "B", "C", "D", "E"]);

    sets.union("A", "B");
    sets.union("A", "C");
    sets.union("D", "E");
    sets.union("D", "A");

    // The larger component (A, B, C) remains the representative.
    expect(sets.find("A")).toBe("A");
    expect(sets.find("D")).toBe("A");
    expect(sets.find("E")).toBe("A");
  });

  it("supports path compression without changing set membership", () => {
    const sets = new DisjointSetBySize(["A", "B", "C", "D", "E"]);

    sets.union("A", "B");
    sets.union("C", "D");
    sets.union("A", "C");
    sets.union("E", "D");

    const root = sets.find("E");

    expect(sets.find("A")).toBe(root);
    expect(sets.find("B")).toBe(root);
    expect(sets.find("C")).toBe(root);
    expect(sets.find("D")).toBe(root);
  });

  it("throws when find references an unknown node", () => {
    const sets = new DisjointSetBySize(["A", "B"]);

    expect(() => sets.find("C")).toThrow("Unknown node: C");
  });

  it("throws when union references an unknown node", () => {
    const sets = new DisjointSetBySize(["A", "B"]);

    expect(() => sets.union("A", "C")).toThrow("Unknown node: C");
  });
});
