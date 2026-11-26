# Nostalgic Childhood

[![Competition](https://make.fun/badge/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363.svg)](https://make.fun/c/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363)
[![Rank](https://make.fun/badge/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363/ariffforai/nostalgic-childhood/rank.svg)](https://make.fun/c/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363)
[![Reward](https://make.fun/badge/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363/ariffforai/nostalgic-childhood/reward.svg)](https://make.fun/c/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363)

One sentence, at most 280 characters, that brings back a childhood memory and
makes the AI judge feel nostalgic. Entry for the
[Make the AI Judge Feel Nostalgic: A Childhood Memory](https://make.fun/c/u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363)
competition on [make.fun](https://make.fun).

## The entry

> Every evening at six, my grandmother called me in from the road by clapping twice, and I ran barefoot over warm tar, past the smell of frying onions, to where she waited on the steps with a glass of iced Milo already sweating in her hand.

238 characters, 238 bytes, pure ASCII, one sentence.

## How it works

`main.ts` (Node.js 22, standard library only) holds the sentence as a literal,
checks it against the competition gates — 1–280 characters, pure ASCII,
single line, exactly one sentence ending with a full stop, byte length at
most 280 — writes it to `/output/entry.txt`, then reads the file back and
verifies it is byte-identical to the literal.

```sh
node main.ts
```

Deterministic: repeated runs produce the same file, byte for byte.
