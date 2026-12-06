# sorry-queue

A tiny task queue CLI that apologizes before it does anything. Every command
opens with an apology, the queue lives in `.queue.json`, and listing an empty
queue prints `sorry, nothing here, my bad.`

## Usage

```sh
node main.ts add "buy milk"
node main.ts list
node main.ts done 0
node main.ts clear
node main.ts version
```

Run with no arguments and it writes the Vibe Check entry line to
`/output/entry.txt` instead.

## The vibe

```
My codebase says sorry before it does anything: every command opens with an
apology, the queue lives in .queue.json, and listing an empty queue prints
'sorry, nothing here, my bad.'
```

## Badges

[![make.fun](https://make.fun/c/u-pucuys-vibe-check-d15fe71b/badge.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

Built for the [Vibe Check](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
competition on make.fun.
