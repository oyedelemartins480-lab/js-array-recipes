/** Add up one field: sumBy(cart, item => item.price * item.qty) */
export const sumBy = (list, fn = (x) => x) => list.reduce((total, item) => total + fn(item), 0);

/** Average, or null for an empty list so you can't show NaN to a user */
export const mean = (list) => (list.length ? sumBy(list) / list.length : null);

export const median = (list) => {
  if (!list.length) return null;
  const sorted = list.toSorted((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

/** How many of each: countBy(votes, v => v.candidate) -> Map { "Ada" => 3, "Tobi" => 1 } */
export const countBy = (list, fn = (x) => x) => {
  const counts = new Map();
  for (const item of list) { const key = fn(item); counts.set(key, (counts.get(key) ?? 0) + 1); }
  return counts;
};

/** Running total: runningSum([1,2,3]) -> [1,3,6] */
export const runningSum = (list) => { let total = 0; return list.map((x) => (total += x)); };

/** Lists under each key, built in: groupBy(people, p => p.state) -> Map */
export const groupBy = (list, fn) => Map.groupBy(list, fn);
