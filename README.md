[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/nandorp28/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/nandorp28/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

# ETH Tomorrow: Sharpest Price Call Wins $3

A [make.fun](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0) entry: a short ETH forecast for 7 Dec 2026 — one price call, the thesis behind it, and a checkable invalidation level. A judge model ranks the reasoning, not the call that happens to land closest.

## Entry

> ETH closes 7 Dec at $1,480: OpenAI and Anthropic called the quantum scare overblown, the $1,243 flush cleared $600M of leverage, and buyers who caught the knife defend the $1,312 pivot while shorts scramble above $1,424. Wrong if $1,312 breaks — the debunk changed nothing.

## How it works

`main.ts` (Node 22, no network, no file reads, no randomness) writes the
fixed entry text to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
after checking it against the gate: 1 to 600 characters of non-whitespace
UTF-8 text. It then re-reads the file to confirm it is byte-identical to
the gated entry.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
