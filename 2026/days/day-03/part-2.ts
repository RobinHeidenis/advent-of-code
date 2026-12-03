import { Grid } from "~/lib/grid";

export default async function part2(input: string[]) {
  const grid = new Grid();
  grid.setGrid(input.map((line) => line.split("").map((char) => char === "#")));

  let total = 0;

  for (let x = 0; x < grid.getXLength(); x++) {
    for (let y = 0; y < grid.getYLength(); y++) {
      if (grid.get({ x, y })) {
        // we have a tree
        for (let nextX = x + 1; nextX < grid.getXLength(); nextX++) {
          for (let nextY = y; nextY < grid.getYLength(); nextY++) {
            if (grid.get({ x: nextX, y: nextY })) {
              const distanceX = nextX - x;
              const distanceY = nextY - y;

              if (
                grid.get({ x: x - distanceY, y: y + distanceX }) &&
                grid.get({ x: x - distanceY + distanceX, y: y + distanceX + distanceY })
              ) {
                total++;
              }
            }
          }
        }
      }
    }
  }

  return total;
}

// Solve time: 6 minutes and 18 seconds
// Total solve time: 14 minutes and 27 seconds
