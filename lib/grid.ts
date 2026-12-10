export type Coordinate = { x: number; y: number };
export type Coordinate3D = Coordinate & { z: number };

export const makeCoordinateKey = (coordinate: Coordinate) => {
  return `${coordinate.x},${coordinate.y}`;
};

export const make3DCoordinateKey = (coordinate: Coordinate3D) => {
  return `${coordinate.x},${coordinate.y},${coordinate.z}`;
};

export class Grid<T = boolean> {
  protected grid: T[][] = [];

  public getGrid() {
    return this.grid;
  }

  public setGrid(grid: T[][]) {
    this.grid = grid;
  }

  public get({ x, y }: Coordinate) {
    return this.grid[y]?.[x];
  }

  public set({ x, y }: Coordinate, value: T) {
    if (!this.grid[y]) {
      this.grid[y] = [];
    }

    this.grid[y][x] = value;
  }

  public setBulk(coordinates: Coordinate[], value: T) {
    coordinates.forEach((coordinate) => {
      this.set(coordinate, value);
    });
  }

  public getSurrounding({ x, y }: Coordinate) {
    return [
      this.get({ x: x - 1, y: y - 1 }),
      this.get({ x, y: y - 1 }),
      this.get({ x: x + 1, y: y - 1 }),
      this.get({ x: x + 1, y }),
      this.get({ x: x + 1, y: y + 1 }),
      this.get({ x, y: y + 1 }),
      this.get({ x: x - 1, y: y + 1 }),
      this.get({ x: x - 1, y }),
    ];
  }

  public getNeighbours({ x, y }: Coordinate, diagonal = false): Coordinate[] {
    const offsets = diagonal
      ? [
          [-1, -1],
          [0, -1],
          [1, -1],
          [1, 0],
          [1, 1],
          [0, 1],
          [-1, 1],
          [-1, 0],
        ]
      : [
          [0, -1],
          [1, 0],
          [0, 1],
          [-1, 0],
        ];

    return offsets
      .map(([dx, dy]) => ({ x: x + dx, y: y + dy }))
      .filter((coordinate) => this.get(coordinate) !== undefined);
  }

  public findShortestPath(
    start: Coordinate,
    end: Coordinate,
    {
      canMove = () => true,
      diagonal = false,
    }: {
      canMove?: (to: Coordinate, toValue: T, from: Coordinate, fromValue: T) => boolean;
      diagonal?: boolean;
    } = {},
  ): Coordinate[] | null {
    const endKey = makeCoordinateKey(end);
    const previous = new Map<string, Coordinate | null>([[makeCoordinateKey(start), null]]);
    const queue: Coordinate[] = [start];

    for (let i = 0; i < queue.length; i++) {
      const current = queue[i];

      if (makeCoordinateKey(current) === endKey) {
        const path: Coordinate[] = [];
        let step: Coordinate | null | undefined = current;
        while (step) {
          path.push(step);
          step = previous.get(makeCoordinateKey(step));
        }
        return path.reverse();
      }

      for (const next of this.getNeighbours(current, diagonal)) {
        const key = makeCoordinateKey(next);
        if (previous.has(key)) continue;
        if (!canMove(next, this.get(next), current, this.get(current))) {
          continue;
        }
        previous.set(key, current);
        queue.push(next);
      }
    }

    return null;
  }

  public copy() {
    const newGrid = new Grid<T>();
    newGrid.setGrid(this.grid.map((row) => row.slice()));
    return newGrid;
  }

  public getYLength() {
    return this.grid.length;
  }

  public getXLength() {
    return this.grid[0].length;
  }

  toString() {
    return this.grid.map((row) => row.join("")).join("\n");
  }
}

export class BooleanGrid extends Grid<boolean> {
  private character = "#";
  public import(input: string[], character = "#") {
    this.character = character;
    this.grid = input.map((line) => line.split("").map((c) => c === character));
    return this;
  }

  toString() {
    return this.grid.map((row) => row.map((c) => (c ? this.character : ".")).join("")).join("\n");
  }
}
