import { Graph } from "~/lib/graph";

export default async function part1(input: string[]) {
  const graph = new Graph<string>();

  input.forEach((line) => {
    const [start, endNodes] = line.split("-");
    endNodes.split(",").map((node) => {
      graph.addEdge(start, node, 1);
    });
  });

  const queue: string[] = [];
  const visited = new Set<string>();

  for (const { node, edges } of graph.getNodesWithEdges()) {
    if (edges.length === 2) {
      queue.push(node);
      visited.add(node);
    }
  }

  let head = 0;
  let lastVisited: string | null = null;

  while (head < queue.length) {
    const current = queue[head++];
    lastVisited = current;

    for (const neighbor of graph.getNodeEdges(current)) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return Number(lastVisited);
}

// Solve time: 14 minutes and 14 seconds
