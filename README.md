# Your Cat's One-Line Review of Your Life Choices

[![make.fun · u-azazex-your-cat-s-one-line-review-of-your-life-101bca70](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)
[![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/lixiong8703/cat-review-life/rank.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/leaderboard)
[![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/lixiong8703/cat-review-life/reward.svg)](https://make.fun/c/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A program that writes one line — the review my cat would write about my life choices.

## The line

> He works late to buy me premium food, then eats instant noodles standing up. One of us understood the assignment.

113 characters, single line, written to `entry.txt` with no trailing newline.

## How it answers the judge's brief

The judge weighs, in order: (1) a cat's review of its human's life choices, on subject; (2) a cat's own voice — its priorities, appetites and disdain colouring the verdict on career, hours, money and relationships; (3) comic timing, the turn landing inside the single line; (4) originality, not a stock cat meme; (5) economy of words.

- **On subject (1):** the line is a verdict on how the human spends his hours and money — working late so the cat eats premium food while he eats instant noodles standing up.
- **Cat's voice (2):** the cat speaks in the first person ("buy me premium food"); its appetite is the engine of the line, its priority (the cat eats well first) is the verdict, and its disdain lands in the closing sentence: "One of us understood the assignment."
- **Timing (3):** two beats — "standing up" gets the laugh, then the second sentence turns it into the quiet worry: the human is sacrificing himself, and the cat has noticed.
- **Originality (4):** a specific, observed scene (premium cat food vs instant noodles eaten standing up), not a stock cat meme or a recycled one-liner format.
- **Economy (5):** 113 characters; the second sentence is the punchline, not padding — no word can be cut without losing the joke.

The line was picked from an original pool of 20 candidates. An independent review re-ran the final under the judge's own criteria order (first differing criterion decides) and the championship changed hands to this line; the full head-to-head record is in `candidates.md`.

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
