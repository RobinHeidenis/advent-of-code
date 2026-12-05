import { applyInstruction, parseInstructions } from "./part-1";

export default async function part2([input]: string[]) {
  const instructions = parseInstructions(input);

  const seen = new Set([0]);
  const toCheck = [0];

  while (toCheck.length > 0) {
    const current = toCheck.pop();

    for (const instruction of instructions) {
      const result = Number(applyInstruction(instruction, String(current)));

      if (result > 9999) continue;

      if (!seen.has(result)) {
        seen.add(result);
        toCheck.push(result);
      }
    }
  }

  return [...seen].reduce((a, b) => a + b, 0);
}

// Solve time: 27 minutes and 14 seconds
// Total solve time: 49 minutes and 48 seconds
