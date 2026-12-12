import { type Coordinate, Grid } from "~/lib/grid";

const EXPANSIONS = 8;
const DOORS = ["N", "E", "S", "W"];

const STEPS: Record<string, { x: number; y: number; door: string }> = {
  N: { x: 0, y: -1, door: "S" },
  E: { x: 1, y: 0, door: "W" },
  S: { x: 0, y: 1, door: "N" },
  W: { x: -1, y: 0, door: "E" },
};

const getDoor = (door: string, size: number): Coordinate => {
  const middle = (size - 1) / 2;

  if (door === "N") return { x: middle, y: 0 };
  if (door === "E") return { x: size - 1, y: middle };
  if (door === "S") return { x: middle, y: size - 1 };
  return { x: 0, y: middle };
};

const getMundaneDistances = (mundane: string[]) => {
  const grid = new Grid<string>();
  grid.setGrid(mundane.map((line) => line.split("")));

  const distances = new Map<string, number>();

  for (const from of DOORS) {
    for (const to of DOORS) {
      const path = grid.findShortestPath(getDoor(from, mundane.length), getDoor(to, mundane.length), {
        canMove: (_, char) => char === ".",
      });

      distances.set(from + to, path ? path.length - 1 : Infinity);
    }
  }

  return distances;
};

const getExpandedDistances = (recursive: string[], roomDistances: Map<string, Map<string, number>>) => {
  const size = recursive.length;
  const distances = new Map<string, number>();

  for (const from of DOORS) {
    const start = getDoor(from, size);
    const startKey = `${start.x},${start.y},${from}`;
    const best = new Map<string, number>([[startKey, 0]]);
    const queue = [startKey];

    for (let i = 0; i < queue.length; i++) {
      const [x, y, door] = queue[i].split(",");
      const room = recursive[Number(y)][Number(x)];
      const distance = best.get(queue[i])!;

      const moves: { key: string; cost: number }[] = [];

      for (const otherDoor of DOORS) {
        const cost = roomDistances.get(room)!.get(door + otherDoor)!;
        if (otherDoor !== door && cost !== Infinity) {
          moves.push({ key: `${x},${y},${otherDoor}`, cost });
        }
      }

      const step = STEPS[door];
      const nextX = Number(x) + step.x;
      const nextY = Number(y) + step.y;
      if (recursive[nextY]?.[nextX]) {
        moves.push({ key: `${nextX},${nextY},${step.door}`, cost: 1 });
      }

      for (const move of moves) {
        if (distance + move.cost < (best.get(move.key) ?? Infinity)) {
          best.set(move.key, distance + move.cost);
          queue.push(move.key);
        }
      }
    }

    for (const to of DOORS) {
      const end = getDoor(to, size);
      distances.set(from + to, best.get(`${end.x},${end.y},${to}`) ?? Infinity);
    }
  }

  return distances;
};

export default async function part1(input: string) {
  const rooms = new Map<string, { recursive: string[]; mundane: string[] }>();

  for (const room of input.trim().split("\n\n\n")) {
    const [header, recursive, mundane] = room.split("\n\n");
    rooms.set(header.split('"')[1], {
      recursive: recursive.split("\n"),
      mundane: mundane.split("\n"),
    });
  }

  let distances = new Map<string, Map<string, number>>();
  rooms.forEach(({ mundane }, name) => {
    distances.set(name, getMundaneDistances(mundane));
  });

  for (let level = 0; level <= EXPANSIONS; level++) {
    const nextDistances = new Map<string, Map<string, number>>();
    rooms.forEach(({ recursive }, name) => {
      nextDistances.set(name, getExpandedDistances(recursive, distances));
    });
    distances = nextDistances;
  }

  return distances.get("T")!.get("WE");
}

// Solve time: 48 minutes and 35 seconds
