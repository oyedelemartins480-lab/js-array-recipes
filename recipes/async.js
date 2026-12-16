/** All at once. Fine for 5 requests, rude for 500. */
export const mapParallel = (list, fn) => Promise.all(list.map((item, i) => fn(item, i)));

/** At most `limit` running together, results in the original order. */
export const mapLimit = async (list, limit, fn) => {
  const results = new Array(list.length);
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const i = next++;
      results[i] = await fn(list[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, list.length) }, worker));
  return results;
};
