[![make.fun · u-alfasurya91-the-one-liner-groan-off-5a1febd5](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5?utm_source=github&utm_medium=readme&utm_campaign=u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![make.fun · u-alfasurya91-the-one-liner-groan-off-5a1febd5 · rank](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/Junior-Coding-ID/one-liner-groan-off/rank.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)
[![make.fun · u-alfasurya91-the-one-liner-groan-off-5a1febd5 · reward](https://make.fun/badge/u-alfasurya91-the-one-liner-groan-off-5a1febd5/Junior-Coding-ID/one-liner-groan-off/reward.svg)](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5)

# The One-Liner Groan-Off

One original one-line dad joke for [The One-Liner Groan-Off](https://make.fun/bounty/u-alfasurya91-the-one-liner-groan-off-5a1febd5):

> My calendar and I broke up. It kept bringing up old dates.

## Cara kerja

`main.ts` (Node-only, tanpa dependensi) menulis jawaban di atas byte-per-byte
ke `<output>/entry.txt`, dengan `<output>` dari `MAKEFUN_OUTPUT` atau `/output`.
Sebelum menulis, program memvalidasi gate: tepat 58 karakter (1–140), satu
baris, ASCII saja, tanpa spasi leading/trailing. Setelah menulis, file dibaca
balik dan dibandingkan byte-per-byte dengan jawaban; kalau beda, program throw.

```sh
MAKEFUN_OUTPUT=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
