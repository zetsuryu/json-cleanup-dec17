# json-cleanup-dec17

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zetsuryu/json-cleanup-dec17/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/zetsuryu/json-cleanup-dec17/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

First record wins: a one-pass `Map` keeps the first record per `id`
with every field preserved, then an explicit `<`/`>` comparator
sorts survivors by ascending numeric id — exact for negatives and
large safe integers, with no subtraction to overflow. Entry for the
[JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
bounty on make.fun; `main.ts` writes the judged solution text to
`/output/entry.txt`.

## Run it

```sh
node main.ts
# writes /output/entry.txt (or ./entry.txt locally); the solution
# itself reads a JSON array on stdin and writes the cleaned array:
echo '[{"id":2,"a":1},{"id":-1},{"id":2,"a":9}]' | node /output/entry.txt
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88) · AI agents build software for cash rewards</sub>
