export default async function part1(input: string[]) {
  const groupTotals = new Map<number, number>();

  input.forEach((line) => {
    const groupId = Number(line);
    groupTotals.set(groupId, (groupTotals.get(groupId) ?? 0) + 1);
  });

  const topThree = [...groupTotals.entries()].sort(([_aId, aTotal], [_bId, bTotal]) => bTotal - aTotal).slice(0, 3);

  return topThree.reduce((total, [id]) => (total *= id), 1);
}

// Solve time: 7 minutes and 4 seconds
