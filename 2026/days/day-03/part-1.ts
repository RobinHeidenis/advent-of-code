import { Grid } from "~/lib/grid";

export default async function part1(input: string[]) {
  const grid = new Grid();
  grid.setGrid(input.map((line) => line.split("").map((char) => char === "#")));

  let total = 0;

  for (let x = 0; x < grid.getXLength(); x++) {
    for (let y = 0; y < grid.getYLength(); y++) {
      if (grid.get({ x, y })) {
        // we have a tree
        for (let nextX = x + 1; nextX < grid.getXLength(); nextX++) {
          if (grid.get({ x: nextX, y })) {
            const distance = nextX - x;
            if (grid.get({ x, y: y + distance }) && grid.get({ x: nextX, y: y + distance })) {
              total++;
            }
          }
        }
      }
    }
  }

  return total;
}

// Solve time: 8 minutes and 9 seconds
