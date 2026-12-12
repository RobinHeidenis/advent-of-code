const ITEM_ID = 2026;

export default async function part1(input: string[]) {
  let accumulator = ITEM_ID;
  input.forEach((line) => {
    const [_acc, _equals, value, operator, next, ...condition] = line.split(" ");

    if (condition) {
      const [_if, _acc, conditionOperator, conditionValue] = condition;

      if (conditionOperator === ">") {
        if (accumulator <= Number(conditionValue)) {
          return;
        }
      } else {
        if (accumulator >= Number(conditionValue)) {
          return;
        }
      }
    }

    if (operator === "+") {
      accumulator += Number(next);
    } else {
      accumulator = Number(value) - accumulator;
    }
  });

  return accumulator;
}

// Solve time: 5 minutes and 14 seconds
