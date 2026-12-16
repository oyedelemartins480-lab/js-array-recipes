import assert from "node:assert/strict";
import { test } from "node:test";
import * as reshape from "../recipes/reshape.js";
import * as pick from "../recipes/pick.js";
import * as sum from "../recipes/summarise.js";
import * as order from "../recipes/order.js";
import { mapLimit, mapParallel } from "../recipes/async.js";

const same = assert.deepEqual;

test("reshape", () => {
  same(reshape.chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  same(reshape.chunk([], 3), []);
  assert.throws(() => reshape.chunk([1], 0), RangeError);
  same(reshape.windows([1, 2, 3, 4], 2), [[1, 2], [2, 3], [3, 4]]);
  same(reshape.windows([1], 2), []);
  same(reshape.zip(["a", "b", "c"], [1, 2]), [["a", 1], ["b", 2]]);
  same(reshape.transpose([[1, 2, 3], [4, 5, 6]]), [[1, 4], [2, 5], [3, 6]]);
  same([reshape.range(3), reshape.range(2, 10, 3), reshape.range(3, 0, -1), reshape.range(5, 2)], [[0, 1, 2], [2, 5, 8], [3, 2, 1], []]);
  assert.equal(reshape.keyBy([{ id: 7, n: "x" }], (u) => u.id).get(7).n, "x");
});

test("pick", () => {
  same(pick.uniqueBy([1, 2, 1, NaN, NaN]), [1, 2, NaN]);
  same(pick.uniqueBy([{ e: "a", n: 1 }, { e: "a", n: 2 }], (u) => u.e), [{ e: "a", n: 1 }]);
  same(pick.partition([1, 2, 3, 4], (n) => n % 2), [[1, 3], [2, 4]]);
  same(pick.intersection([1, 2, 2, 3], [2, 3, 4]), [2, 3]);
  same(pick.difference([1, 2, 3], [2]), [1, 3]);
  same(pick.maxBy([{ s: 1 }, { s: 9 }, { s: 9, later: true }], (x) => x.s), { s: 9 });
  assert.equal(pick.maxBy([], (x) => x), undefined);
});

test("shuffle keeps every item, leaves the input alone and is fair", () => {
  const input = [1, 2, 3];
  const seen = {};
  for (let i = 0; i < 12000; i++) {
    const k = pick.shuffle(input).join("");
    seen[k] = (seen[k] ?? 0) + 1;
  }
  same(input, [1, 2, 3]);
  assert.equal(Object.keys(seen).length, 6);
  for (const n of Object.values(seen)) assert.ok(Math.abs(n - 2000) < 300, `${n} is far from 2000`);
  assert.equal(new Set(pick.sample([1, 2, 3, 4], 3)).size, 3);
});

test("summarise", () => {
  assert.equal(sum.sumBy([{ p: 2, q: 3 }, { p: 1, q: 4 }], (i) => i.p * i.q), 10);
  same([sum.mean([1, 2]), sum.mean([]), sum.median([3, 1, 2]), sum.median([4, 1, 2, 3]), sum.median([])], [1.5, null, 2, 2.5, null]);
  same([...sum.countBy(["a", "b", "a"])], [["a", 2], ["b", 1]]);
  same(sum.runningSum([1, 2, 3]), [1, 3, 6]);
  same(sum.groupBy([1, 2, 3], (n) => (n % 2 ? "odd" : "even")).get("odd"), [1, 3]);
});

test("order", () => {
  const people = [{ s: "Oyo", a: 20 }, { s: "Lagos", a: 19 }, { s: "Lagos", a: 25 }];
  same(order.sortBy(people, (p) => p.s, order.desc((p) => p.a)).map((p) => p.a), [25, 19, 20]);
  assert.equal(people[0].s, "Oyo");
  same(order.naturalSort(["p10", "p2", "P1"]), ["P1", "p2", "p10"]);
  same(order.move(["a", "b", "c"], 0, 2), ["b", "c", "a"]);
  same([order.rotate([1, 2, 3], 1), order.rotate([1, 2, 3], -1), order.rotate([], 2)], [[2, 3, 1], [3, 1, 2], []]);
});

test("async: order is kept and the limit is respected", async () => {
  let running = 0, peak = 0;
  const slow = async (n) => {
    peak = Math.max(peak, ++running);
    await new Promise((r) => setTimeout(r, 10 - n));
    running--;
    return n * 2;
  };
  same(await mapLimit([1, 2, 3, 4, 5, 6], 2, slow), [2, 4, 6, 8, 10, 12]);
  assert.equal(peak, 2);
  same(await mapParallel([1, 2], slow), [2, 4]);
  await assert.rejects(mapLimit([1], 1, () => Promise.reject(new Error("no"))));
});
