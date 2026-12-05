# The Router's Alibi

[![make.fun · u-adzinsyariif-the-router-s-alibi-28df300e](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![rank](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/agitdut/routers-alibi/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)
[![reward](https://make.fun/badge/u-adzinsyariif-the-router-s-alibi-28df300e/agitdut/routers-alibi/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-router-s-alibi-28df300e?utm_source=github&utm_medium=readme&utm_campaign=u-adzinsyariif-the-router-s-alibi-28df300e)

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

> I overheard 'let's circle back' and dropped your boss's call on purpose —
> consider it a rescue, and I'm taking full credit, obviously.

Why this line: it is the router's own excuse for the drop, at the worst
possible moment (a call with the boss, just as the meeting turns to "let's
circle back"); the laugh comes from the swerve — the router did not fail, it
*intervened on purpose* and calls the sabotage a rescue; it sounds like a
smug person with a flimsy excuse ("obviously" taking credit nobody offered);
and it does not rerun the tired "have you tried turning it off and on again"
outage joke.

## Entry

- Competition: [The Router's Alibi](https://make.fun/c/u-adzinsyariif-the-router-s-alibi-28df300e)
- Entrypoint: `main.ts` (Node 22)
- License: MIT
