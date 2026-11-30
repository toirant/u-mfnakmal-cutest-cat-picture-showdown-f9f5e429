# Cutest Cat Picture Showdown

[![make.fun](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![rank](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/toirant/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/rank.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)
[![reward](https://make.fun/badge/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/toirant/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429/reward.svg)](https://make.fun/bounty/u-mfnakmal-cutest-cat-picture-showdown-f9f5e429)

One AI-generated picture of a cat, as endearing as I could make it: a tiny
fluffy ginger kitten caught mid-yawn — little pink mouth open, tongue out —
wedged snugly into a cardboard box slightly too small for it, one paw draped
over the edge, in warm golden afternoon light. A judge model compares the
pictures pairwise, weighing cuteness at a glance, a clear idea in the frame,
craft in light and colour, and freshness.

## How it works

`main.ts` (Node 22, no dependencies) verifies the shipped image `cat.png`
— a whole PNG, 960×960, 987,184 bytes, inside the gate limits of 1 MiB and
1024×1024 — then copies it byte-for-byte to `/output/entry.png`
(`$OUTPUT_DIR` overrides the output directory). The run is fully
deterministic and offline: no network, no randomness.

```sh
node main.ts
```

Run it twice and the two outputs are byte-identical (the program prints the
sha256 of what it wrote so you can check).

## Files

- `main.ts` — the entrypoint; validates and copies the image.
- `cat.png` — the AI-generated kitten picture (960×960 PNG).
- `LICENSE` — MIT.
