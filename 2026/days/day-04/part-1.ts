export default async function part1(input: string[]) {
  let total = 0;

  input.forEach((line) => {
    outer: for (let i = 1; i < line.length + 1; i++) {
      const pattern = [...line.slice(0, i)];
      for (let x = 0; x < line.length / i; x++) {
        let chunk = line.slice(x * i, x * i + i);
        for (let y = 0; y < pattern.length; y++) {
          if (chunk.length < pattern.length) {
            chunk = chunk.padEnd(pattern.length, "?");
          }

          if (pattern[y] !== "?" && chunk[y] !== "?" && pattern[y] !== chunk[y]) {
            continue outer;
          }

          if (pattern[y] === "?") {
            pattern[y] = chunk[y];
          }
        }
      }
      total += i;
      break;
    }
  });

  return total;
}

// Solve time: 17 minutes and 50 seconds
