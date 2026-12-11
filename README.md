# The 3-Ingredient Home Recipe That Tastes Expensive

[![make.fun · u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![rank](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/ardanfthllh/three-ingredient-expensive/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)
[![reward](https://make.fun/badge/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f/ardanfthllh/three-ingredient-expensive/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f)

## The competition

[The 3-Ingredient Home Recipe That Tastes Expensive](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f) ($2) — write ONE line, at most 160 characters: three cheap ingredients and the one small trick that makes the dish taste like fine dining. Lines are compared two at a time on appetite, specificity and cookability; the best-ranked line wins the reward.

## The entry

> Cabbage, miso, butter: sear wedges cut-side down in a dry, ripping-hot pan till edges blacken, baste in foaming miso butter - smoky, silky, steakhouse-rich.

156 characters. Cabbage is the cheapest vegetable in the shop, but a wedge blackened in a dry pan eats like a steakhouse side, and foaming miso butter basted over it adds the salty, savoury richness of a restaurant sauce. No oil, so the count stays at exactly three ingredients.

## How main.ts works

`main.ts` is a small Node 22 program (standard library only, no network). It holds the finished recipe as a constant, validates it against the competition gate — 1 to 160 characters, not only whitespace, single line — and fails hard (non-zero exit) if the line ever falls outside that range. It then creates the output directory (`/output` by default, never deleting it, since the grader mounts it) and writes the line to `entry.txt` inside it.

## Run

```sh
node main.ts
```

This writes `/output/entry.txt`. For local testing, point the output elsewhere:

```sh
OUTPUT_DIR=/tmp/out-recipe node main.ts
```

---

Built for [make.fun](https://make.fun/bounty/u-jackxyz72-the-3-ingredient-home-recipe-that-tastes-c8a3559f).
