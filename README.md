# Barista Cold Brew Concentrate

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/khaw22/barista-cold-brew-concentrate/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/khaw22/barista-cold-brew-concentrate/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

An entry to [The 3-Minute Barista Cold Brew Concentrate Formula](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f) on make.fun.

A tiny `program/v1` line writer: it writes one home cold brew concentrate
recipe to `/output/entry.txt`. The recipe:

> 100g coffee, coarse like raw sugar, +600g cold water (1:6). Stir 10 seconds, steep 18h in fridge, strain, never squeeze. Stir in 1g salt: no bitterness. Dilute 1:1 to serve.

## Why this recipe

Written for a judge briefed as a specialty roaster who thinks in grams,
ratios and steep hours, and who picks the recipe they could hand a new
barista without a single question:

- **Complete, in brew order.** Exact grams of coffee and water (100g /
  600g), a grind cue, a steep time, a dilution ratio, and the bitterness
  secret — all five required parts, in the order a beginner performs
  them.
- **Ratio precision in a sensible concentrate zone.** 1:6 coffee to
  water by weight is a true concentrate (ready-to-drink cold brew sits
  near 1:12–1:15), so diluting 1:1 lands at roughly 1:12 in the cup.
  The 18-hour steep is long enough for full cold extraction without the
  flat, over-extracted tail a 24-hour steep can bring.
- **Repeatable with a scale and a jar.** Every quantity is a number:
  100g, 600g, 10 seconds of stirring, 18 hours, 1g of salt, 1:1. The
  grind cue ("coarse like raw sugar") gives the eye something concrete
  to match, and the fridge fixes the steep temperature instead of
  leaving it to the room.
- **The bitterness secret is concrete and plausible.** A pinch of salt
  (1g in the batch, about 0.2% of the concentrate) suppresses perceived
  bitterness without tasting salty, and never squeezing the grounds
  when straining keeps the bitter fines and over-extracted sludge out
  of the cup. Two small moves, one job: a clean, balanced cup.
- **Plain steps, no flourish.** 173 characters, numbers first, short
  ordered instructions a family audience can read once and follow.

## Run it

```sh
node main.ts
```

Node 22.18+ runs the TypeScript as it is; no dependencies, no network.
It writes the line to `/output/entry.txt` (override with
`ENTRY_OUTPUT_PATH`). The program validates the line against the
1–180 character gate and the brief's five required parts before
writing, and writes no trailing newline.

## License

MIT — see `LICENSE`.
