import type { Coordinate } from "~/lib/grid";

const solveEquations = (equations: number[][], pointCount: number) => {
  const solved = new Map<number, Coordinate>();
  const usedRows: number[][] = [];
  let remaining = equations;

  for (let point = 0; point < pointCount; point++) {
    const equation = remaining.find((row) => Math.abs(row[point]) > 1e-9);
    if (!equation) {
      continue;
    }

    const normalized = equation.map((value) => value / equation[point]);
    const eliminate = (row: number[]) =>
      row[point] === 0 ? row : row.map((value, i) => value - row[point] * normalized[i]);

    remaining = remaining.filter((row) => row !== equation).map(eliminate);
    usedRows.forEach((row, i) => {
      usedRows[i] = eliminate(row);
    });
    usedRows.push(normalized);
  }

  usedRows.forEach((row) => {
    const points = row.slice(0, pointCount).flatMap((value, point) => (Math.abs(value) > 1e-9 ? [point] : []));
    if (points.length === 1) {
      solved.set(points[0], { x: Math.round(row[pointCount]), y: Math.round(row[pointCount + 1]) });
    }
  });

  return solved;
};

export default async function part2(input: string[]) {
  const indexes = new Map<string, number>();
  const getIndex = (point: string) => {
    if (!indexes.has(point)) {
      indexes.set(point, indexes.size);
    }

    return indexes.get(point)!;
  };

  const equations: Array<{ terms: Array<[string, number]>; x: number; y: number }> = [];

  input.forEach((line) => {
    const [point, ...rest] = line.split(" ");
    if (rest.at(1) === "at") {
      const [x, y] = rest.at(2)!.split(",").map(Number);
      equations.push({ terms: [[point, 1]], x, y });
    } else if (rest.at(1) === "between") {
      equations.push({
        terms: [
          [point, 2],
          [rest.at(2)!, -1],
          [rest.at(4)!, -1],
        ],
        x: 0,
        y: 0,
      });
    } else {
      const [x, y] = rest.at(1)!.split(",").map(Number);
      equations.push({
        terms: [
          [point, 1],
          [rest.at(3)!, -1],
        ],
        x,
        y,
      });
    }
  });

  equations.forEach(({ terms }) => terms.forEach(([point]) => getIndex(point)));

  const matrix = equations.map(({ terms, x, y }) => {
    const row = Array.from({ length: indexes.size + 2 }, () => 0);
    terms.forEach(([point, factor]) => {
      row[getIndex(point)] += factor;
    });
    row[indexes.size] = x;
    row[indexes.size + 1] = y;
    return row;
  });

  const solved = solveEquations(matrix, indexes.size);
  const x = solved.get(getIndex("X"));
  if (!x) {
    return null;
  }

  return `${x.x},${x.y}`;
}

// Solve time: 47 minutes and 13 seconds
// Total solve time: 59 minutes and 37 seconds
