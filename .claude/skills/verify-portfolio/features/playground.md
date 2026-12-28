# Playground

Four small interface ideas a visitor can try on their own page.

## Sub-features

- `play-press` counts presses of a button that sinks.
- `play-focus` shows where the keyboard is.
- `play-reveal` brings lines in one after another, and hides them.
- `play-confirm` asks first, then says it worked, or does nothing after `Cancel`.

## How to get to it (user POV)

- Open `/playground`. [Find your way around](./find-your-way.md) covers the ways there.

## Driving it with control.mjs

- **Press.** Run `$C open /playground`, `$C click button "Press me"` and `$C see "Presses: 1"`. Run `$C press Enter` and `$C see "Presses: 2"`.
- **Focus.** Run `$C tab-to button "02Details"` and `$C shot playground/focus`. The picture shows a clear outline around `Details`.
- **Reveal.** Run `$C click button "Show the lines"`, `$C see "And this one is last"` and `$C shot playground/reveal`. Run `$C click button "Hide the lines"` and `$C gone "And this one is last"`.
- **Cancel.** Run `$C click button "Archive draft"`, `$C see "Archive this draft?"`, `$C shot playground/confirm`, `$C click button "Cancel"` and `$C gone "Archive this draft?"`.
- **Confirm.** Run `$C click button "Archive draft"`, `$C click button "Archive"`, `$C see "Draft archived"` and `$C shot playground/archived`.

## Gotchas

- `Draft archived` goes away by itself after about three seconds.
- Nothing is really archived. The page keeps nothing.
