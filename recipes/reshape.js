/** Split into pieces of `size`: chunk([1,2,3,4,5], 2) -> [[1,2],[3,4],[5]] */
export const chunk = (list, size) => {
  if (!(size >= 1)) throw new RangeError("size must be at least 1");
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, i * size + size));
};

/** Every run of `size` neighbours: windows([1,2,3,4], 2) -> [[1,2],[2,3],[3,4]] */
export const windows = (list, size) =>
  Array.from({ length: Math.max(0, list.length - size + 1) }, (_, i) => list.slice(i, i + size));

/** Pair lists up, stopping at the shortest: zip(["a","b"], [1,2]) -> [["a",1],["b",2]] */
export const zip = (...lists) =>
  Array.from({ length: Math.min(...lists.map((l) => l.length)) }, (_, i) => lists.map((l) => l[i]));

/** Swap rows and columns: transpose([[1,2],[3,4]]) -> [[1,3],[2,4]] */
export const transpose = (rows) => zip(...rows);

/** range(3) -> [0,1,2]   range(2, 10, 3) -> [2,5,8]   range(3, 0, -1) -> [3,2,1] */
export const range = (start, end, step = 1) => {
  if (end === undefined) [start, end] = [0, start];
  if (step === 0) throw new RangeError("step cannot be 0");
  return Array.from({ length: Math.max(0, Math.ceil((end - start) / step)) }, (_, i) => start + i * step);
};

/** Build a lookup so you stop calling find() in a loop: keyBy(users, u => u.id).get(7) */
export const keyBy = (list, fn) => new Map(list.map((item) => [fn(item), item]));
