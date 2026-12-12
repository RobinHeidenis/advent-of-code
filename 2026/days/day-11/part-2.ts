const TARGET = 2026;

type Range = [from: number, to: number];

type Instruction = {
  operator: "+" | "-";
  value: number;
  condition?: { operator: "<" | ">"; value: number };
};

const parse = (line: string): Instruction => {
  const [_acc, _equals, left, operator, right, ...condition] = line.split(" ");
  const value = operator === "+" ? Number(right) : Number(left);
  const instruction: Instruction = { operator: operator as "+" | "-", value };

  if (condition.length > 0) {
    const [_if, _acc2, conditionOperator, conditionValue] = condition;
    instruction.condition = {
      operator: conditionOperator as "<" | ">",
      value: Number(conditionValue),
    };
  }

  return instruction;
};

const intersect = ([a, b]: Range, [c, d]: Range): Range | undefined => {
  const from = Math.max(a, c);
  const to = Math.min(b, d);
  return from <= to ? [from, to] : undefined;
};

const conditionRanges = (instruction: Instruction) => {
  const all: Range = [-Infinity, Infinity];
  if (!instruction.condition) return { met: all, notMet: undefined };

  const { operator, value } = instruction.condition;
  return operator === "<"
    ? { met: [-Infinity, value - 1] as Range, notMet: [value, Infinity] as Range }
    : { met: [value + 1, Infinity] as Range, notMet: [-Infinity, value] as Range };
};

const undo = ([from, to]: Range, instruction: Instruction): Range => {
  return instruction.operator === "+"
    ? [from - instruction.value, to - instruction.value]
    : [instruction.value - to, instruction.value - from];
};

const rangesBefore = (after: Range, instruction: Instruction) => {
  const { met, notMet } = conditionRanges(instruction);
  const before: Range[] = [];

  const ran = intersect(undo(after, instruction), met);
  if (ran) before.push(ran);

  if (notMet) {
    const skipped = intersect(after, notMet);
    if (skipped) before.push(skipped);
  }

  return before;
};

const merge = (ranges: Range[]) => {
  const sorted = ranges.toSorted((x, y) => x[0] - y[0]);
  const merged: Range[] = [];

  for (const [from, to] of sorted) {
    const last = merged.at(-1);
    if (last && from <= last[1] + 1) {
      last[1] = Math.max(last[1], to);
    } else {
      merged.push([from, to]);
    }
  }

  return merged;
};

export default async function part2(input: string[]) {
  const instructions = input.map(parse);

  let ranges: Range[] = [[TARGET, TARGET]];
  for (const instruction of instructions.toReversed()) {
    ranges = merge(ranges.flatMap((range) => rangesBefore(range, instruction)));
  }

  return ranges.reduce((total, [from, to]) => total + (to - from + 1), 0);
}

// Solve time: 43 minutes and 39 seconds
// Total solve time: 48 minutes and 53 seconds
