import { shuffle } from "../recipes/pick.js";

const tally = (fn) => {
  const counts = {};
  for (let i = 0; i < 60_000; i++) {
    const key = fn([1, 2, 3]).join("");
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
};

const naive = tally((list) => list.sort(() => Math.random() - 0.5));
const fair = tally(shuffle);

console.log("order   random sort   Fisher-Yates");
for (const key of ["123", "132", "213", "231", "312", "321"]) {
  console.log(`${key}     ${String(naive[key] ?? 0).padStart(11)}   ${String(fair[key]).padStart(12)}`);
}
