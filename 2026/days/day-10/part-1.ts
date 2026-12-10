import { type Coordinate, Grid } from "~/lib/grid";

export default async function part1(input: string) {
  let total = 1;

  const regions = input.split("\n\n");
  for (const region of regions) {
    let regionTotal = 0;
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

    for (const robot of robots) {
      for (const shelter of shelters) {
        const distance = grid.findShortestPath(robot, shelter, { canMove: (_, char) => char !== "#" });

        if (!distance) {
          continue;
        }

        regionTotal += distance.length - 1;
      }
    }

    total *= regionTotal;
  }

  return total;
}

// Solve time: 12 minutes and 50 seconds
