# The sun

The sun sits where it is for the visitor right now, and lights the sky and every paper shadow. The visitor can drag it to change the time of day, and it stays there on the other pages.

## Sub-features

- `sun-clock` starts at the visitor's time of day, by their clock and time zone.
- `sun-drag` moves the sun with a mouse or a finger.
- `sun-hint` says `Drag me!` until the sun is used.
- `sun-keys` moves it with the keyboard.
- `sun-corner` offers a small slider when the big sun is off the screen.
- `sun-stays` keeps the light when the visitor opens another page.
- `sun-less-motion` jumps to the new light instead of gliding.

## How to get to it (user POV)

- Drag the sun or the moon at the top of the home page.
- Press Tab until it has the focus, then use the arrow keys, Page Up, Page Down, Home or End.
- Scroll down, or open another page, and use the slider in the bottom right corner. On a phone, tap the small sun there first.

## Driving it with control.mjs

- **Clock.** Run `$C open / --at 2026-12-28T07:30:00+04:00` and `$C sun`. `time` is `Sunrise`. With `12:20` it is `Daytime`, with `17:15` `Sunset` and with `21:00` `Night`.
- **Time zone.** Run `$C open / --at 2026-12-28T12:20:00+04:00 --zone America/New_York` and `$C sun`. It is before dawn there, so `time` is `Night`.
- **Drag.** Run `$C open / --at 2026-12-28T12:20:00+04:00`, `$C sun`, `$C shot sun/before`, `$C drag-sun 98` and `$C shot sun/after`. `time` goes from `Daytime` to `Night`, `sky` and `shadowX` change, and `hintOpacity` goes from `1` to `0`.
- **Keyboard.** Run `$C tab-to slider "Move the sun"`, `$C press Home` and `$C sun`: `value` is `0`. Run `$C press ArrowRight` and `$C sun`: `value` is `4`. Run `$C press End` and `$C sun`: `value` is `100`.
- **Stays on the next page.** Run `$C click link "Read the case study : Strut"`, `$C see-page /work/interval-walking-timer` and `$C sun`. `where` is `corner` and `value` is still `100`.
- **Corner slider.** Run `$C drag-sun 5` and `$C shot sun/corner`. `time` goes to `Sunrise` and `shadowX` changes.
- **On a phone.** Run `$C open / --screen phone --at 2026-12-28T12:20:00+04:00`, `$C drag-sun 98`, `$C scroll-to heading "A bit about me"`, `$C click button "Show the sun slider"`, `$C drag-sun 5` and `$C shot sun/phone`. Both drags change `time`, and the picture shows the open slider.
- **Close it.** Run `$C press Escape` and `$C sun`. `slider` is `null`.
- **Less motion.** Run `$C open / --at 2026-12-28T12:20:00+04:00 --reduced-motion`, `$C tab-to slider "Move the sun"`, `$C press End` and `$C sun`. `time` is `Night`.

## Gotchas

- Without `--at`, the sun starts wherever it is now, so pictures from two runs differ.
- `slider` is `null` while no sun can be reached: on a phone, after scrolling, until the small sun is tapped.
- `sky` is `null` when the top of the home page is off the screen, because the page stops painting it.
- `sun` waits until the light stops, so it doesn't show the gliding. That the light glides, or jumps with `--reduced-motion`, is not proven by it.
