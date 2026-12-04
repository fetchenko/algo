export class DisjointSet {
  private readonly parent = new Map<string, string>();
  private readonly size = new Map<string, number>();

  constructor(nodes: string[]) {
    for (const node of nodes) {
      this.parent.set(node, node);
      this.size.set(node, 1);
    }
  }

  find(x: string): string {
    const parent = this.parent.get(x);

    if (parent === undefined) {
      throw new Error(`Unknown node: ${x}`);
    }

    if (parent === x) {
      return x;
    }

    // Path compression: point every visited node directly to the root.
    const root = this.find(parent);
    this.parent.set(x, root);

    return root;
  }

  union(a: string, b: string): void {
    let rootA = this.find(a);
    let rootB = this.find(b);

    if (rootA === rootB) {
      return;
    }

    const sizeA = this.size.get(rootA)!;
    const sizeB = this.size.get(rootB)!;

    // Attach the smaller component below the larger component.
    if (sizeA < sizeB) {
      [rootA, rootB] = [rootB, rootA];
    }

    this.parent.set(rootB, rootA);
    this.size.set(rootA, sizeA + sizeB);
    this.size.delete(rootB);
  }
}
