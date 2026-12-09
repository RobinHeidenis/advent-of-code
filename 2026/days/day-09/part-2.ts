import { Grid, type Coordinate } from "~/lib/grid";

const shapePlacementRules = {
  F: {
    left: [undefined, ".", "#", "7", "J", "|"],
    top: [undefined, ".", "#", "L", "J", "-"],
    right: [".", "7", "J", "-"],
    bottom: [".", "L", "J", "|"],
  },
  7: {
    left: [".", "F", "L", "-"],
    top: [undefined, ".", "#", "L", "J", "-"],
    right: [undefined, ".", "#", "F", "L", "|"],
    bottom: [".", "L", "J", "|"],
  },
  L: {
    left: [undefined, ".", "#", "7", "J", "|"],
    top: [".", "F", "7", "|"],
    right: [".", "7", "J", "-"],
    bottom: [undefined, ".", "#", "F", "7", "-"],
  },
  J: {
    left: [".", "F", "L", "-"],
    top: [".", "F", "7", "|"],
    right: [undefined, ".", "#", "F", "L", "|"],
    bottom: [undefined, ".", "#", "F", "7", "-"],
  },
  "|": {
    left: [undefined, ".", "#", "7", "J", "|"],
    top: [".", "F", "7", "|"],
    right: [undefined, ".", "#", "F", "L", "|"],
    bottom: [".", "L", "J", "|"],
  },
  "-": {
    left: [".", "F", "L", "-"],
    top: [undefined, ".", "#", "L", "J", "-"],
    right: [".", "7", "J", "-"],
    bottom: [undefined, ".", "#", "F", "7", "-"],
  },
};

const shapeConnections: Record<string, Coordinate[]> = {
  F: [
    { x: 1, y: 0 },
    { x: 0, y: 1 },
  ],
  7: [
    { x: -1, y: 0 },
    { x: 0, y: 1 },
  ],
  L: [
    { x: 0, y: -1 },
    { x: 1, y: 0 },
  ],
  J: [
    { x: -1, y: 0 },
    { x: 0, y: -1 },
  ],
  "|": [
    { x: 0, y: -1 },
    { x: 0, y: 1 },
  ],
  "-": [
    { x: -1, y: 0 },
    { x: 1, y: 0 },
  ],
};

const costs = {
  F: 5,
  7: 7,
  L: 11,
  J: 13,
  "|": 2,
  "-": 3,
  ".": 0,
  "#": 0,
};

export default async function part2(input: string[]) {
  const grid = new Grid<string>();
  grid.setGrid(input.map((line) => line.split("")));

  const solved = solve(grid);
  if (!solved) {
    return 0;
  }

  return solved
    .getGrid()
    .flatMap((row, y) => row.map((cell, x) => costs[cell as keyof typeof costs] * (1 + y + x * 1000)))
    .reduce((total, cost) => (total += cost), 0);
}

const solve = (grid: Grid<string>): Grid<string> | undefined => {
  while (true) {
    const current = grid.getGrid();
    let emptyCells = current.flat().filter((cell) => cell === ".").length;
    let positionsFilled = 0;
    let bestPosition: Coordinate | undefined;
    let bestOptions: string[] = [];

    for (let y = 0; y < current.length; y++) {
      for (let x = 0; x < current[y].length; x++) {
        if (current[y][x] !== ".") {
          continue;
        }

        const availableOptions = getAvailableOptions(grid, x, y, emptyCells);

        if (availableOptions.length === 0) {
          return undefined;
        }

        if (availableOptions.length === 1) {
          grid.set({ x, y }, availableOptions[0]);
          positionsFilled++;
          emptyCells--;
          continue;
        }

        if (!bestPosition || availableOptions.length < bestOptions.length) {
          bestPosition = { x, y };
          bestOptions = availableOptions;
        }
      }
    }

    if (positionsFilled) {
      continue;
    }

    if (!bestPosition) {
      return isOneLoop(grid) ? grid : undefined;
    }

    for (const option of bestOptions) {
      const attempt = grid.copy();
      attempt.set(bestPosition, option);

      const solved = solve(attempt);
      if (solved) {
        return solved;
      }
    }

    return undefined;
  }
};

const getAvailableOptions = (grid: Grid<string>, x: number, y: number, emptyCells: number) => {
  const { left, top, right, bottom } = surrounding(grid, x, y);
  const availableOptions = [];

  for (const [option, rules] of Object.entries(shapePlacementRules)) {
    if (
      rules.left.includes(left) &&
      rules.top.includes(top) &&
      rules.right.includes(right) &&
      rules.bottom.includes(bottom) &&
      (emptyCells === 1 || !closesLoop(grid, { x, y }, option))
    ) {
      availableOptions.push(option);
    }
  }

  return availableOptions;
};

const closesLoop = (grid: Grid<string>, start: Coordinate, option: string) => {
  const [first, second] = shapeConnections[option].map((offset) => ({
    x: start.x + offset.x,
    y: start.y + offset.y,
  }));

  if (grid.get(first) === "." || grid.get(second) === ".") {
    return false;
  }

  let previous = start;
  let current = first;

  while (true) {
    const next = getNext(grid, current, previous);

    if (next.x === start.x && next.y === start.y) {
      return true;
    }

    if (grid.get(next) === ".") {
      return false;
    }

    previous = current;
    current = next;
  }
};

const isOneLoop = (grid: Grid<string>) => {
  const current = grid.getGrid();
  const pipes = current.flat().filter((cell) => cell !== "#").length;

  const startY = current.findIndex((row) => row.some((cell) => cell !== "#"));
  const start = { x: current[startY].findIndex((cell) => cell !== "#"), y: startY };

  let previous = start;
  let position = getNext(grid, start, { x: -1, y: -1 });
  let length = 1;

  while (position.x !== start.x || position.y !== start.y) {
    const next = getNext(grid, position, previous);
    previous = position;
    position = next;
    length++;
  }

  return length === pipes;
};

const getNext = (grid: Grid<string>, current: Coordinate, previous: Coordinate): Coordinate => {
  const [first, second] = shapeConnections[grid.get(current)].map((offset) => ({
    x: current.x + offset.x,
    y: current.y + offset.y,
  }));

  return first.x === previous.x && first.y === previous.y ? second : first;
};

const surrounding = (
  grid: Grid<string>,
  x: number,
  y: number,
): { left: string; top: string; right: string; bottom: string } => {
  return {
    left: grid.get({ x: x - 1, y }),
    top: grid.get({ x, y: y - 1 }),
    right: grid.get({ x: x + 1, y }),
    bottom: grid.get({ x, y: y + 1 }),
  };
};

// Solve time: 53 minutes
// Total solve time: 1 hour, 32 minutes, and 11 seconds
