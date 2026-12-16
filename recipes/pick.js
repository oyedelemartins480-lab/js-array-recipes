/** Keep the first of each, judged by a key: uniqueBy(users, u => u.email) */
export const uniqueBy = (list, fn = (x) => x) => {
  const seen = new Set();
  return list.filter((item) => {
    const key = fn(item);
    return seen.has(key) ? false : seen.add(key);
  });
};

/** Two lists in one pass: const [adults, minors] = partition(people, p => p.age >= 18) */
export const partition = (list, test) => {
  const yes = [], no = [];
  for (const item of list) (test(item) ? yes : no).push(item);
  return [yes, no];
};

/** In both lists */
export const intersection = (a, b) => { const set = new Set(b); return uniqueBy(a).filter((x) => set.has(x)); };

/** In a but not in b */
export const difference = (a, b) => { const set = new Set(b); return a.filter((x) => !set.has(x)); };

/** The item with the highest score, not the score: maxBy(goals, g => g.minute) */
export const maxBy = (list, fn) => {
  let best, top = -Infinity;
  for (const item of list) { const score = fn(item); if (score > top) { top = score; best = item; } }
  return best;
};

/** n different items, each equally likely */
export const sample = (list, n = 1) => shuffle(list).slice(0, n);

/** Fisher-Yates. `sort(() => Math.random() - 0.5)` looks shorter but is not fair. */
export const shuffle = (list, random = Math.random) => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
