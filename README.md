# Unpaused — One Word Monday

[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/epanpai/u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/epanpai/u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

**unpaused** — one word for Monday. The weekend is a pause: life on hold,
alarms off, nothing due. Monday is somebody else pressing play again,
whether you are ready or not. The program scores a small table of
candidate words against the judge's own criteria (recognisable at once,
fresh, witty, works alone) and writes the winner to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

It writes exactly one word, `unpaused`, to `/output/entry.txt` — no
trailing newline, deterministic across runs.

## Files

- `main.ts` — the entry program (Node 22, standard library only): candidate
  table scored against the judge's criteria, gate check, writes the entry
- `BUILD_LOG.md` — how this entry was built and verified

## License

MIT — see [LICENSE](LICENSE).
