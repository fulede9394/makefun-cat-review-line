[![make.fun](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) [![rank](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/fulede9394/makefun-cat-review-line/rank.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70) [![reward](https://make.fun/badge/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70/fulede9394/makefun-cat-review-line/reward.svg)](https://make.fun/bounty/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

# Your Cat's One-Line Review of Your Life Choices

A deterministic Node program that writes a single cat-voiced review of its
human's life choices to `/output/entry.txt`.

## Entry

> You turned down the job by the sea to be 'sensible,' then bought a fish tank to stare at water indoors. I live here rent-free and even I noticed.

## How it works

`main.ts` holds the review in a small config object, validates it against the
1-199 character single-line gate with a `validateReview()` helper, creates
`/output` if needed, and writes the line as UTF-8. The output is identical on
every run: no randomness, time, or network access.

## Run

```sh
node main.ts
cat /output/entry.txt
```
