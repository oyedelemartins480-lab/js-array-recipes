<p align="center"><img src="assets/banner.svg" alt="js-array-recipes" width="100%"></p>

[![CI](https://github.com/oyedelemartins480-lab/js-array-recipes/actions/workflows/ci.yml/badge.svg)](https://github.com/oyedelemartins480-lab/js-array-recipes/actions/workflows/ci.yml) ![25 recipes](https://img.shields.io/badge/25%20recipes-fbbf24?style=flat&labelColor=0e131b) ![JavaScript ESM](https://img.shields.io/badge/JavaScript%20ESM-fbbf24?style=flat&labelColor=0e131b) [![MIT](https://img.shields.io/badge/licence-MIT-8b98a9?style=flat)](LICENSE)

You know `map` and `filter`. Then you need to sort by two fields, shuffle a quiz, or fetch 200 things without hammering a server, and you end up on Stack Overflow again.

These are short, readable answers to that kind of problem. Copy the one you need; each stands on its own or imports from its own file.

## Find your problem

| I want to… | Recipe | File |
| --- | --- | --- |
| Split a list into pages | `chunk(list, 10)` | [reshape](recipes/reshape.js) |
| Compare each item with the next | `windows(list, 2)` | reshape |
| Join two lists into pairs | `zip(names, scores)` | reshape |
| Swap rows and columns | `transpose(table)` | reshape |
| Count from 2 to 10 in threes | `range(2, 10, 3)` | reshape |
| Stop calling `find` inside a loop | `keyBy(users, u => u.id)` | reshape |
| Remove duplicates by email | `uniqueBy(users, u => u.email)` | [pick](recipes/pick.js) |
| Split a list into yes and no | `partition(list, test)` | pick |
| See what two lists share, or don't | `intersection`, `difference` | pick |
| Get the top scorer, not the top score | `maxBy(players, p => p.goals)` | pick |
| Shuffle fairly, or draw winners | `shuffle`, `sample(list, 3)` | pick |
| Total a cart | `sumBy(cart, i => i.price * i.qty)` | [summarise](recipes/summarise.js) |
| Average and middle value | `mean`, `median` | summarise |
| Count votes | `countBy(votes, v => v.name)` | summarise |
| Show a running balance | `runningSum(amounts)` | summarise |
| Group people by state | `groupBy(people, p => p.state)` | summarise |
| Sort by state, then oldest first | `sortBy(list, p => p.state, desc(p => p.age))` | [order](recipes/order.js) |
| Put `page2` before `page10` | `naturalSort(files)` | order |
| Reorder after drag and drop | `move(list, from, to)` | order |
| Start the week on Monday | `rotate(days, 1)` | order |
| Fetch many things, a few at a time | `mapLimit(urls, 5, fetch)` | [async](recipes/async.js) |

## Three traps worth knowing

**The popular shuffle is broken.** `sort(() => Math.random() - 0.5)` gives some orders more often than others. Here it is against the proper one, shuffling `[1,2,3]` 60,000 times. Fair would be 10,000 each:

```console
$ node examples/shuffle-bias.js
order   random sort   Fisher-Yates
123           22510           9978
132            3752          10077
213            7365          10118
231            3720           9986
312            3774           9919
321           18879           9922
```

**`sort` changes your original list.** `toSorted` returns a new one. Every recipe here leaves its input alone.

**`Promise.all(urls.map(fetch))` sends everything at once.** With 200 URLs that can get you rate limited. `mapLimit` keeps a fixed number in flight and still returns results in order.

## Run it

```bash
node --test
```

Needs Node 21 or later, or a browser from 2024 onwards, for `toSorted` and `Map.groupBy`.

## Licence

MIT. See [LICENSE](LICENSE).

---

Built by [Martins Oyedele](https://wmars.live) in Lagos, Nigeria.
