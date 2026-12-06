export class DisjointSet {
  private parent = new Map<string, string>();
  private rank = new Map<string, number>();

  constructor(nodes: string[]) {
    this.parent = new Map(nodes.map((node) => [node, node]));
    this.rank = new Map(nodes.map((node) => [node, 0]));
  }

  find(node: string): string {
    let parent = this.parent.get(node);

    if (parent === undefined) throw new Error(`Unknown node: ${node}`);

    if (parent === node) {
      return node;
    }

    const root = this.find(parent);
    this.parent.set(node, root);

    return root;
  }

  union(a: string, b: string): boolean {
    const rootA = this.find(a);
    const rootB = this.find(b);

    if (rootA === rootB) {
      return false;
    }

    const rankB = this.rank.get(rootB)!;
    const rankA = this.rank.get(rootA)!;

    if (rankB === rankA) {
      this.parent.set(rootB, rootA);
      this.rank.set(rootA, rankA + 1);
    } else if (rankB < rankA) {
      this.parent.set(rootB, rootA);
    } else {
      this.parent.set(rootA, rootB);
    }

    return true;
  }
}
