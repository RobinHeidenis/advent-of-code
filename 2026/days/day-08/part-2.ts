export default async function part2(input: string[]) {
  const [seed, startText, lengthText] = input.map((line) => line.split(": ").at(-1)!);
  const [startStart, length] = [startText, lengthText].map(Number);
  const start = 100000000000000 + startStart;

  const positions = Array.from({ length: length }).map((_, index) => start + index);
  const answer: string[] = [];

  for (const answerPosition of positions) {
    let position = answerPosition;
    while (position > seed.length) {
      let step = 0;
      let stringLength = seed.length;
      while (stringLength < position) {
        step++;
        stringLength += step;
      }

      const blockStart = stringLength - step + 1;
      const offsetInBlock = position - blockStart;
      position = step + (step - 1 - offsetInBlock);
    }

    answer.push(seed.at(position - 1)!);
  }

  return answer.join("");
}

// Solve time: 27 minutes and 52 seconds
// Total solve time: 32 minutes and 23 seconds
