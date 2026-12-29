---
name: verify-portfolio
description: Drive the portfolio site (annamontero.dev) in a real browser at desktop and phone size, and save proof of what it does. Use to check a change on the real site, reproduce a bug a visitor would see, or take screenshots of the site.
---

# Verify the portfolio

The portfolio is a Next.js website: a home page, two project pages, the build notes and a playground. Every page is static. There is no sign-in, server data or environment variable to set up. What makes it worth driving is what a visitor can play with: a sun that lights every page, a sped-up timer, a paper map and a few smaller things.

One script does everything. Run it from the repo root:

```bash
C=.claude/skills/verify-portfolio/scripts/control.mjs
$C            # lists the commands
```

Read [the feature map](features/README.md) before you drive, and follow the file for the feature you are checking.

This checks one change by using the site. It doesn't replace `pnpm test` and `pnpm test:e2e`, which run in CI.

## Launch

```bash
$C launch
```

This installs packages if `node_modules` is missing, makes a production build, starts it on a free port of `127.0.0.1` and opens the home page in Chromium. It's ready when it prints `Ready at http://127.0.0.1:<port>`; the page has loaded by then. The server and browser stay up between commands until `cleanup`.

- One run per checkout, because two builds would overwrite each other's `.next`. A second `launch` refuses. For runs side by side, use a git worktree for each.
- Don't run `pnpm build`, `pnpm dev` or `pnpm test:e2e` in the same checkout while a run is up.
- After changing code, run `cleanup` and `launch` again. The running site is a fixed build.
- The build downloads the fonts from Google, so it needs the internet.
- If no browser is found, run `pnpm exec playwright install chromium`. Claude Code on the web already has one, and the script uses it.

## Doctor

```bash
$C doctor
```

Read-only. Run it after launch and whenever something looks off. It checks that both processes are the ones this run started, the port serves this site and this build, the code hasn't changed since the build, the browser answers, and no page has logged an error. Any `FAIL` line exits with code 1: clean up and launch again before trusting a result. If `page has no errors` still fails on a fresh run, that is a bug in the site to report.

## Drive

`open` starts a fresh visit, so nothing carries over from the last one:

```bash
$C open / --screen phone --at 2026-12-28T12:20:00+04:00
```

| Option | What it does |
| --- | --- |
| `--screen phone\|desktop` | iPhone 14 size with touch, or 1280x720 with a mouse, which is the default |
| `--at <time>` | Sets the visitor's clock, which then keeps running. The default is the real time |
| `--zone <zone>` | The visitor's time zone. The default is `Asia/Dubai` |
| `--reduced-motion` | The visitor asked their device for less motion |

The sun follows the visitor's clock, so pass `--at` whenever you compare pictures.

| Command | What it does |
| --- | --- |
| `click <role> "<name>"` | Clicks, or taps on a phone. The name is exact. For a fold-out, the role is `summary` |
| `tab-to <role> "<name>"`, `press <key>` | Gets there with the keyboard and presses a key |
| `scroll-to <role> "<name>"` | Brings something into view |
| `see "<text>"`, `gone "<text>"` | Waits until the exact text is shown, or is no longer shown |
| `see-page <path>` | Waits for the address, and prints the title and heading |
| `link "<name>"` | Prints where a link goes. For a link inside the site it also asks for the page and prints the status |
| `drag-sun <percent>` | Drags the sun across the sky, or the corner slider when that is on the screen. Prints the state before and after |
| `drag-map <pixels>` | Drags the paper map sideways. Prints the picture before and after |
| `sun`, `timer`, `phones`, `map`, `plane`, `traffic` | Prints what that part shows, or `null` when the page doesn't have it. `sun` and `map` wait until they stop moving |
| `clipboard` | Prints what was copied |
| `walk-through` | Scrolls the whole page like a reader, then prints broken images, sideways scroll, layout shift, errors and requests to other sites |
| `shot <feature>/<name>` | Saves evidence |

Waits give up after 15 seconds. A failed command prints `FAIL` and exits with code 1. When the site gains something these commands can't reach, add a command to the script instead of driving the page another way.

## Evidence

Everything goes to `.verify/evidence/<run>/`, which git ignores. `launch`, `doctor` and `cleanup` print the full path.

- `transcript.jsonl` has every driving command and its result, in order. It is written for you.
- `shot` adds a `.png` of the screen, an `.aria.txt` with the accessibility tree of the page, and a `.json` with the state of every part of it.
- `app.log` is the server's output.

A proof has to:

- Use what a visitor uses: the buttons, a drag, a tap, the keyboard. Don't change the page from code.
- Show the state before and after the action, not only the last screen. A button that says `Pause` doesn't prove the timer runs; a clock that changed does.
- Cover both screens when the change is visible, because the phone has its own layout and its own way to reach the sun slider.
- Look at the `.png` itself. A passing command says nothing about how the page looks.

The clock you set with `--at` is the only stand-in. Permission to use the clipboard is given in advance.

This is Chromium, not Safari or Firefox, and `phone` is Chromium at iPhone size. It doesn't open the other sites the portfolio links to, and it doesn't check annamontero.dev itself. Say those are unchecked.

## Cleanup

```bash
$C cleanup
```

Stops the server and browser this run started, and removes its temporary files. It never stops a process by name. The evidence stays. Run it after every run, failed ones included; it's safe to run twice.
