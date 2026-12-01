export default async function part2(input: string[]) {
  const groupTotals = new Map<number, number>();

  input.forEach((line) => {
    const groupId = Number(line);
    groupTotals.set(groupId, (groupTotals.get(groupId) ?? 0) + 1);
  });

  const topThree = [...groupTotals.entries()].sort(([_aId, aTotal], [_bId, bTotal]) => aTotal - bTotal).slice(0, 3);

  return topThree.reduce((total, [id]) => (total *= id), 1);
}

// Solve time: 2 minutes and 22 seconds
// Total solve time: 9 minutes and 27 seconds
