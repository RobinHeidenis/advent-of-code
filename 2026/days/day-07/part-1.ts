import type { Coordinate } from "~/lib/grid";

export default async function part1(input: string[]) {
  const points = new Map<string, Coordinate>();
  let unknownPoints: Array<
    | { point: string; type: "relative"; x: number; y: number; referencePoint: string }
    | { point: string; type: "between"; a: string; b: string }
  > = [];

  input.forEach((line) => {
    const [point, ...rest] = line.split(" ");
    if (rest.at(1) === "at") {
      const [x, y] = rest.at(2)!.split(",").map(Number);
      points.set(point, { x, y });
    } else if (rest.at(1) === "between") {
      unknownPoints.push({ point, type: "between", a: rest.at(2)!, b: rest.at(4)! });
    } else {
      const [x, y] = rest.at(1)!.split(",").map(Number);
      const referencePoint = rest.at(3)!;

      unknownPoints.push({ point, type: "relative", x, y, referencePoint });
    }
  });

  while (unknownPoints.length && !points.get("SHOVEL")) {
    for (const point of unknownPoints) {
      if (point.type === "relative") {
        const referencePoint = points.get(point.referencePoint);
        if (!referencePoint) {
          continue;
        }

        points.set(point.point, { x: referencePoint.x + point.x, y: referencePoint.y + point.y });
        unknownPoints = unknownPoints.filter((p) => p !== point);
      } else if (point.type === "between") {
        const a = points.get(point.a);
        const b = points.get(point.b);
        if (!a || !b) {
          continue;
        }

        points.set(point.point, { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
        unknownPoints = unknownPoints.filter((p) => p !== point);
      }
    }
  }

  const shovel = points.get("SHOVEL")!;
  return `${shovel.x},${shovel.y}`;
}

// Solve time: 12 minutes and 24 seconds
