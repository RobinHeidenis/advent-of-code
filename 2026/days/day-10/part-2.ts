import { type Coordinate, Grid, makeCoordinateKey } from "~/lib/grid";

const dirs = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const getDistancesToShelter = (grid: Grid<string>, shelters: Coordinate[]) => {
  const distances = new Map<string, number>();
  const queue = shelters.map((shelter) => ({ coordinate: shelter, distance: 0 }));
  shelters.forEach((shelter) => distances.set(makeCoordinateKey(shelter), 0));

  while (queue.length) {
    const { coordinate, distance } = queue.shift()!;

    for (const neighbour of grid.getNeighbours(coordinate)) {
      const key = makeCoordinateKey(neighbour);
      if (grid.get(neighbour) === "#" || distances.has(key)) continue;

      distances.set(key, distance + 1);
      queue.push({ coordinate: neighbour, distance: distance + 1 });
    }
  }

  return distances;
};

const moveRobots = (grid: Grid<string>, robots: Coordinate[], [dx, dy]: number[]) => {
  return robots.map((robot) => {
    const next = { x: robot.x + dx, y: robot.y + dy };
    return grid.get(next) === "#" ? robot : next;
  });
};

const getMinimumMoves = (grid: Grid<string>, robots: Coordinate[], shelters: Coordinate[]) => {
  const distances = getDistancesToShelter(grid, shelters);

  const getMinimumMovesLeft = (robots: Coordinate[]) =>
    Math.max(...robots.map((robot) => distances.get(makeCoordinateKey(robot))!));

  for (let limit = getMinimumMovesLeft(robots); ; limit++) {
    let current = [robots];
    const visited = new Set<string>([robots.map(makeCoordinateKey).join("|")]);

    for (let moves = 0; current.length; moves++) {
      const next: Coordinate[][] = [];

      for (const state of current) {
        if (state.every((robot) => grid.get(robot) === "S")) return moves;

        for (const dir of dirs) {
          const moved = moveRobots(grid, state, dir);
          const key = moved.map(makeCoordinateKey).join("|");

          if (visited.has(key)) continue;
          if (moves + 1 + getMinimumMovesLeft(moved) > limit) continue;

          visited.add(key);
          next.push(moved);
        }
      }

      current = next;
    }
  }
};

export default async function part2(input: string) {
  let total = 1;

  const regions = input.trim().split("\n\n");
  for (const region of regions) {
    const grid = new Grid<string>();
    grid.setGrid(region.split("\n").map((line) => line.split("")));

    const robots: Coordinate[] = [];
    const shelters: Coordinate[] = [];

    for (let y = 0; y < grid.getYLength(); y++) {
      for (let x = 0; x < grid.getXLength(); x++) {
        const char = grid.get({ x, y });
        if (char === "@") {
          robots.push({ x, y });
        } else if (char === "S") {
          shelters.push({ x, y });
        }
      }
    }

    total *= getMinimumMoves(grid, robots, shelters);
  }

  return total;
}

// Solve time: 36 minutes and 3 seconds
// Total solve time: 48 minutes and 53 seconds
