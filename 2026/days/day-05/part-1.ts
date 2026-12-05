export type Instruction = {
  type: "number" | "multiply" | "divide" | "replace" | "oct" | "backspace" | "nothing";
  value?: number;
  needle?: string;
  replacement?: string;
};

export default async function part1([input]: string[]) {
  const instructions = parseInstructions(input);

  const startingInstructions = instructions.filter(
    (instruction) => instruction.type === "number" || instruction.type === "replace",
  );

  const resultMap = new Map<number, Array<Instruction[]>>();

  for (const numberInstruction of startingInstructions) {
    for (const instruction2 of instructions) {
      for (const instruction3 of instructions) {
        let result = "0";
        for (const instruction of [numberInstruction, instruction2, instruction3]) {
          result = applyInstruction(instruction, result);
        }

        if (!resultMap.has(Number(result))) {
          resultMap.set(Number(result), []);
        }

        resultMap.get(Number(result))!.push([numberInstruction, instruction2, instruction3]);
      }
    }
  }

  return resultMap.keys().reduce((total, number) => (total += number), 0);
}

export const parseInstructions = (input: string) => {
  const instructions = input
    .replaceAll("[", "")
    .replaceAll("]", "")
    .split(" ")
    .map((instruction): Instruction => {
      if (instruction.length === 1 && !isNaN(Number(instruction))) {
        return {
          type: "number",
          value: Number(instruction),
        };
      } else if (instruction.length === 2) {
        return {
          type: instruction[0] === "*" ? "multiply" : "divide",
          value: Number(instruction[1]),
        };
      } else if (instruction === "oct") {
        return {
          type: "oct",
        };
      } else if (instruction === "bksp") {
        return {
          type: "backspace",
        };
      } else {
        return {
          type: "replace",
          needle: instruction[0],
          replacement: instruction[3],
        };
      }
    });

  instructions.push({
    type: "nothing",
  });

  return instructions;
};

export const applyInstruction = (instruction: Instruction, string: string): string => {
  if (instruction.type === "number") {
    return pressNumber(instruction.value!, string);
  } else if (instruction.type === "multiply") {
    return multiply(instruction.value!, string);
  } else if (instruction.type === "divide") {
    return divide(instruction.value!, string);
  } else if (instruction.type === "replace") {
    return replace(instruction.needle!, instruction.replacement!, string);
  } else if (instruction.type === "oct") {
    return oct(string);
  } else if (instruction.type === "backspace") {
    return backspace(string);
  } else {
    return string;
  }
};

const pressNumber = (number: number, string: string): string => {
  if (string === "0") {
    return String(number);
  }

  return (string += String(number));
};

const divide = (number: number, string: string): string => {
  return String(Math.floor(Number(string) / number));
};

const multiply = (number: number, string: string): string => {
  return String(Number(string) * number);
};

const replace = (needle: string, replacement: string, string: string): string => {
  return string.replaceAll(needle, replacement);
};

const oct = (string: string) => {
  return Number(string).toString(8);
};

const backspace = (string: string) => {
  if (string.length === 1) {
    return "0";
  }
  return string.slice(0, -1);
};

// Solve time: 22 minutes and 34 seconds
