---
name: verify-portfolio
description: Drive Anna Montero’s portfolio web UI with Playwright and capture evidence for changes to navigation, case studies, or the interactive sun.
---

# Verify the portfolio

## Launch

From the repository root, use Node 24 and the pinned pnpm version. Run `pnpm install --frozen-lockfile`, `pnpm exec playwright install --only-shell chromium`, and `pnpm build`. Stop on any failure. The build downloads Google Fonts. The app needs no account, environment file, database, or seed data.

Playwright starts `pnpm start` on port 3026 during the drive. It waits for HTTP readiness. The journey then checks the rendered destination and its images. Run one verification per checkout and one per machine on this port.

## Doctor

From PowerShell, run `Test-Path .next/BUILD_ID; Get-NetTCPConnection -LocalPort 3026 -State Listen -ErrorAction SilentlyContinue`. Expect True and no listener. Rebuild if the build is missing or predates the changes. If a listener exists, stop the verification and identify the owner before driving anything. Never terminate another session’s process.

## Drive

Read the [feature map](features/README.md) and choose a journey. This command proves the home-to-Strut path in desktop and phone Chromium.

```powershell
$env:CI = '1'
$run = Join-Path '.verify' ([guid]::NewGuid().ToString())
$env:PLAYWRIGHT_HTML_OUTPUT_DIR = "$run/report"
$env:PLAYWRIGHT_HTML_OPEN = 'never'
pnpm test:e2e e2e/home.spec.ts -g 'opens the Strut case study from the work section' --workers=2 --retries=0 --trace=on --reporter=list,html --output "$run/results"
```

Use a dedicated shell so these environment variables stay local. Keep CI enabled so Playwright rejects an occupied port instead of reusing its server. Replace the spec and filter with the feature map command when checking another path.

## Evidence

Require a zero exit code and the expected desktop and phone results. Keep the report at `$run/report/index.html` and traces under `$run/results`. Traces show the click, resulting route, DOM snapshots and screenshots. Record failures and skips separately. For contact links, check the href without sending a message. The resume test checks the actual PDF response. Phone Chromium covers the layout at an iPhone viewport. Use a physical phone for device-specific checks.

## Cleanup

Playwright stops the server it starts on success or failure. After exit, check port 3026 again and confirm that the report and traces still exist. If interrupted and the port is occupied, identify the listener and verify that it came from this run before stopping it by PID. Close the dedicated shell. Keep the evidence directory.

## Helpers

Use the repository’s existing Playwright specs. No helper scripts are required.
