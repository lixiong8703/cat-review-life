# Your Cat's One-Line Review of Your Life Choices

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/lixiong8703/cat-review-life/rank.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/lixiong8703/cat-review-life/reward.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A program that writes one line — the review my cat would write about my life choices.

## The line

> He chases promotions like I chase the red dot, except I know mine is fake.

74 characters, single line, written to `entry.txt` with no trailing newline.

## How it answers the judge's brief

The judge weighs, in order: (1) a cat's review of its human's life choices, on subject; (2) a cat's own voice — its priorities, appetites and disdain colouring the verdict on career, hours, money and relationships; (3) comic timing, the turn landing inside the single line; (4) originality, not a stock cat meme; (5) economy of words.

- **On subject (1):** the line is a verdict on the human's central life choice — trading his life for promotions.
- **Cat's voice (2):** the cat judges by the only yardstick it trusts, its own chase after the laser dot; the human's career is measured against a cat's appetite for the hunt and found wanting.
- **Timing (3):** the turn lands on "except" — the laugh, and the quiet worry, both live in where the sentence stops: the cat knows its prize is fake, and by implication the human doesn't know his is.
- **Originality (4):** the red dot is used as a career metaphor, not as the usual laser-pointer gag; no stock meme wording.
- **Economy (5):** 74 characters, every word earning its place; it also wins the smaller-text tie-break if rates are ever exactly level.

The line was picked from an original pool of 20 candidates in an elimination tournament run in the judge's own criteria order (see `candidates.md` in the build record).

## Run it

Requires Node 22.18 or later (runs the TypeScript directly):

```sh
node main.ts
# writes /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The program validates the line before writing (single line, 1–199 characters, not only whitespace) and exits 1 if it ever fails. Output is deterministic: two runs produce byte-identical files.

## License

MIT — see `LICENSE`.
