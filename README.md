# The Router's Alibi

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
[![Live on make.fun](https://img.shields.io/badge/live-make.fun-green)](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

One funny line, 140 characters or fewer, as the excuse a WiFi router gives for
dropping the connection at the worst possible moment.

## Run

```sh
node main.ts
```

`main.ts` writes the line to `/output/entry.txt` (or to `entry.txt` in the
current directory when `/output` is not writable). The line is a fixed,
deterministic string: no network, no randomness, no environment secrets.

## The line

> Sorry — I overheard your boss say 'let's circle back' and dropped the call
> to save us both. You're welcome.

Why this line: it is the router's own excuse for the drop, at the worst
possible moment (a call with the boss); the laugh comes from the swerve — the
router did not fail, it *intervened* out of mercy; it sounds like a person
with a flimsy excuse and a smug personality; and it does not rerun the tired
"have you tried turning it off and on again" outage joke.

## Entry

- Competition: [The Router's Alibi](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
- Entrypoint: `main.ts` (Node 22)
- License: MIT
