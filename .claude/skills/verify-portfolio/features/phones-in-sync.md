# Phones in sync

In the Strut case study, three phones count down with clocks that disagree. One button fixes them, and the same button breaks them again.

## Sub-features

- `phones-apart` shows three different countdowns.
- `phones-sync` makes them agree.
- `phones-break` takes the fix away.
- `phones-how` unfolds the explanation and its code.

## How to get to it (user POV)

- Open the Strut case study and choose `Sync the phones`.
- Choose the line under the phones to unfold how it works.

## Driving it with control.mjs

- **Before.** Run `$C open /work/interval-walking-timer`, `$C scroll-to button "Sync the phones"`, `$C phones` and `$C shot phones-in-sync/before`. `secondsApart` is over `10`.
- **Sync.** Run `$C click button "Sync the phones"`, `$C phones` and `$C shot phones-in-sync/synced`. `secondsApart` is `0` or `1`, and `message` starts with `Fixed.`
- **Break.** Run `$C click button "Break it again"` and `$C phones`. `secondsApart` is over `10` again.
- **How it works.** Run `$C click summary "See how it works"` and `$C shot phones-in-sync/how`. The picture shows the text and the code.

## Gotchas

- The delays are random, so the number of milliseconds in `message` differs every time.
- A pretend server in the page gives the time. This proves the demo, not Strut itself.
