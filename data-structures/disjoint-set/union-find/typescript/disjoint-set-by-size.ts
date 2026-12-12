export class DisjointSetBySize {
  private parent = new Map<string, string>();
  private size = new Map<string, number>();

  constructor(nodes: string[]) {
    this.parent = new Map(nodes.map((node) => [node, node]));
    this.size = new Map(nodes.map((node) => [node, 1]));
  }

  find(x: string): string {
    const parent = this.parent.get(x);

    if (parent === undefined) throw new Error(`Unknown node: ${x}`);

    if (parent === x) {
      return parent;
    }

    const root = this.find(parent);

    this.parent.set(x, root);
    return root;
  }

  union(a: string, b: string) {
    const rootA = this.find(a);
    const rootB = this.find(b);

    if (rootA === rootB) return false;

    const sizeA = this.size.get(rootA)!;
    const sizeB = this.size.get(rootB)!;

    if (sizeA >= sizeB) {
      this.parent.set(rootB, rootA);
      this.size.set(rootA, sizeA + sizeB);
    } else {
      this.parent.set(rootA, rootB);
      this.size.set(rootB, sizeA + sizeB);
    }

    return true;
  }
}
