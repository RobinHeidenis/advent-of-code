import { Grid } from "~/lib/grid";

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

export default async function part1(input: string[]) {
  const grid = new Grid<string>();
  grid.setGrid(input.map((line) => line.split("")));

  let positionsFilled = 0;
  while (true) {
    const current = grid.getGrid();

    for (let y = 0; y < current.length; y++) {
      for (let x = 0; x < current[y].length; x++) {
        if (current[y][x] !== ".") {
          continue;
        }

        const { left, top, right, bottom } = surrounding(grid, x, y);
        const availableOptions = [];

        for (const [option, rules] of Object.entries(shapePlacementRules)) {
          if (
            rules.left.includes(left) &&
            rules.top.includes(top) &&
            rules.right.includes(right) &&
            rules.bottom.includes(bottom)
          ) {
            availableOptions.push(option);
          }
        }

        if (availableOptions.length === 1) {
          grid.set({ x, y }, availableOptions[0]);
          positionsFilled++;
        }
      }
    }

    if (!positionsFilled) {
      break;
    }
    positionsFilled = 0;
  }

  return grid
    .getGrid()
    .flatMap((row, y) => row.map((cell, x) => costs[cell as keyof typeof costs] * (1 + y + x * 1000)))
    .reduce((total, cost) => (total += cost), 0);
}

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

// Solve time: 39 minute and 11 seconds
