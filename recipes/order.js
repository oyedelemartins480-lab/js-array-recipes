/**
 * Sort by several things at once, without touching the original.
 *   sortBy(people, p => p.state, desc(p => p.age))
 */
export const sortBy = (list, ...keys) =>
  list.toSorted((a, b) => {
    for (const key of keys) {
      const { fn, sign } = typeof key === "function" ? { fn: key, sign: 1 } : key;
      const x = fn(a), y = fn(b);
      const order = typeof x === "string" ? x.localeCompare(y) : x < y ? -1 : x > y ? 1 : 0;
      if (order) return order * sign;
    }
    return 0;
  });

export const desc = (fn) => ({ fn, sign: -1 });

/** File names the way people expect: ["p10","p2"] -> ["p2","p10"] */
export const naturalSort = (list) =>
  list.toSorted(new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }).compare);

/** Drag and drop: take the item at `from` and put it at `to` */
export const move = (list, from, to) => {
  const out = [...list];
  out.splice(to, 0, ...out.splice(from, 1));
  return out;
};

/** Turn the list round so it starts at `n`. Negative goes the other way. */
export const rotate = (list, n) => {
  if (!list.length) return [];
  const k = ((n % list.length) + list.length) % list.length;
  return [...list.slice(k), ...list.slice(0, k)];
};
