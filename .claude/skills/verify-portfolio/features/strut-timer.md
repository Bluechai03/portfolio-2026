# Strut timer

A visitor tries Strut without leaving the home page. Three minutes take 12 seconds, the timer flips between `Walk fast` and `Walk slow`, and a small paper walker keeps the pace.

## Sub-features

- `timer-start` starts the countdown and the walker.
- `timer-pause` stops both, and `Start` carries on from there.
- `timer-switch` changes the pace when three minutes are over.

## How to get to it (user POV)

- Choose `Start` in the Strut section of the home page.

## Driving it with control.mjs

- **Before.** Run `$C open / --at 2026-12-28T12:20:00+04:00`, `$C scroll-to button "Start"`, `$C timer` and `$C shot strut-timer/before`. `pace` is `Walk fast` and `clock` is `3:00`.
- **Start.** Run `$C click button "Start"`, `$C timer` and `$C timer`. `clock` goes down and `walkerX` changes from one to the next.
- **Pause.** Run `$C click button "Pause"`, `$C timer`, `$C shot strut-timer/paused` and `$C timer`. `clock` is the same both times, and the button says `Start`.
- **Carry on to the switch.** Run `$C click button "Start"`, `$C see "Walk slow"`, `$C timer` and `$C shot strut-timer/slow`. `clock` starts again from about `3:00`.

## Gotchas

- A second of the timer lasts about 0.07 seconds, so `see` misses single times such as `2:30`. Read `timer` twice instead.
- The walker takes a last step after `Pause`, so `walkerX` can still change a little.
- The walker leaves on the right and comes back on the left, so `walkerX` can go down.
- The full round, up to `Start again`, takes over a minute. Report it as unchecked unless you waited for it.
