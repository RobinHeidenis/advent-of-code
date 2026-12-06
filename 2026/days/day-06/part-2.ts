import { Graph } from "~/lib/graph";
import type { Coordinate } from "~/lib/grid";

const getDistances = (graph: Graph<string>, start: string) => {
  const distances = new Map([[start, 0]]);
  const queue = [start];
  let head = 0;

  while (head < queue.length) {
    const current = queue[head++];

    for (const neighbor of graph.getNodeEdges(current)) {
      if (!distances.has(neighbor)) {
        distances.set(neighbor, distances.get(current)! + 1);
        queue.push(neighbor);
      }
    }
  }

  return distances;
};

const rotate = ({ x, y }: Coordinate) => ({ x: -y, y: x });
const flip = ({ x, y }: Coordinate) => ({ x: -x, y });

export default async function part2(input: string[]) {
  const graph = new Graph<string>();

  input.forEach((line) => {
    const [start, endNodes] = line.split("-");
    endNodes.split(",").map((node) => {
      graph.addEdge(start, node, 1);
    });
  });

  const corners = graph
    .getNodesWithEdges()
    .filter(({ edges }) => edges.length === 2)
    .map(({ node }) => node);

  const fromCorner = getDistances(graph, corners[0]);
  const [nextCorner] = corners.slice(1).sort((a, b) => fromCorner.get(a)! - fromCorner.get(b)!);
  const fromNextCorner = getDistances(graph, nextCorner);
  const width = fromCorner.get(nextCorner)!;

  let points = ["1", "2", "3", "2026"].map((id) => {
    const x = (fromCorner.get(id)! - fromNextCorner.get(id)! + width) / 2;
    return { x, y: fromCorner.get(id)! - x };
  });

  for (let flipped = 0; flipped < 2; flipped++) {
    for (let rotation = 0; rotation < 4; rotation++) {
      const [one, two, three, target] = points;
      const dx = 47 - one.x;
      const dy = 30 - one.y;

      if (two.x + dx === 29 && two.y + dy === 59 && three.x + dx === 56 && three.y + dy === 35) {
        return `${target.x + dx},${target.y + dy}`;
      }

      points = points.map(rotate);
    }

    points = points.map(flip);
  }

  return null;
}

// Solve time: 36 minutes and 28 seconds
// Total solve time: 50 minutes and 42 seconds
