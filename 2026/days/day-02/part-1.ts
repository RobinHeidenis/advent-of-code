const sequence = "roygbv";

const getDistanceToNextOccurance = (currentLetter: string, nextLetter: string) => {
  if (currentLetter === nextLetter) {
    return sequence.length;
  }

  const currentIndex = sequence.indexOf(currentLetter) + 1;
  const nextIndex = sequence.indexOf(nextLetter) + 1;

  if (currentIndex < nextIndex) {
    return nextIndex - currentIndex;
  }

  return nextIndex + (sequence.length - currentIndex);
};

export default async function part1(input: string) {
  let total = 0;
  let currentLetter = "r";

  for (const instruction of input.trim().split("")) {
    total += getDistanceToNextOccurance(currentLetter, instruction);
    currentLetter = instruction;
  }

  return total;
}

// Solve time: 12 minutes and 29 seconds
