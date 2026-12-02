const order = "roygbv";

const getDistanceToNextOccurance = (currentLetter: string, nextLetter: string) => {
  if (currentLetter === nextLetter) {
    return order.length;
  }

  const currentIndex = order.indexOf(currentLetter) + 1;
  const nextIndex = order.indexOf(nextLetter) + 1;

  if (currentIndex < nextIndex) {
    return nextIndex - currentIndex;
  }

  return nextIndex + (order.length - currentIndex);
};

export default async function part2(input: string) {
  const occurences = new Map<string, number>();

  for (const instruction of input.trim().split("")) {
    occurences.set(instruction, (occurences.get(instruction) ?? 0) + 1);
  }

  const sequence = order[0] + [...order.slice(1)].reverse().join("");
  const getRank = (letter: string) => sequence.indexOf(letter);

  const sorted = occurences
    .entries()
    .toArray()
    .toSorted(([a], [b]) => getRank(a) - getRank(b));

  let total = 0;
  let previousInstruction = sorted[0]![0];
  for (const [instruction, count] of sorted) {
    total += (count - 1) * sequence.length + getDistanceToNextOccurance(previousInstruction, instruction);
    previousInstruction = instruction;
  }

  return total;
}

// Solve time: 25 minutes and 35 seconds
// Total solve time: 38 minutes and 4 seconds
