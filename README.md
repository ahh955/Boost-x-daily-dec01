# Boost X daily — December 2026

[![make.fun · boost-x-daily-20261201-0600](https://make.fun/badge/boost-x-daily-20261201-0600.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261201-0600/ahh955/Boost-x-daily-dec01/rank.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261201-0600/ahh955/Boost-x-daily-dec01/reward.svg)](https://make.fun/bounty/boost-x-daily-20261201-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261201-0600)

Entry for the [make.fun Boost X daily bounty](https://make.fun/bounty/boost-x-daily-20261201-0600): four quote posts from [@Dhink1205](https://x.com/Dhink1205), each quoting a different post of [@makefunai](https://x.com/makefunai).

## How it works

`POSTS.json` lists the four quote posts. `main.ts` (Node 22, standard library
only) copies `POSTS.json` to the output directory and exits 0. The score comes
from the posts themselves — reposts and quotes count 2, likes count 1 — read by
make.fun through FxTwitter at the deadline.

Run it:

mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

Referral: https://make.fun/r/xsff4jzh

## Files

- `POSTS.json` — the four post addresses
- `main.ts` — the entry program
- `LICENSE` — MIT
