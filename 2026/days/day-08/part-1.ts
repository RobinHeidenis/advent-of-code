export default async function part1(input: string[]) {
  const [seed, startText, lengthText] = input.map((line) => line.split(": ").at(-1)!);
  const [start, length] = [startText, lengthText].map(Number);
  const minLengthNecessary = start + length;

  let step = 1;
  let text = seed;
  while (text.length < minLengthNecessary) {
    const slice = text.slice(step - 1, step - 1 + step);
    text += slice.split("").reverse().join("");
    step++;
  }

  return text.slice(start - 1, start - 1 + length);
}

// Solve time: 4 minutes and 30 seconds
