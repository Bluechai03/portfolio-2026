#!/usr/bin/env node
// Drives the real site in a browser. Usage is in ../SKILL.md, or run it with no arguments.
//
// `launch` leaves one background process running. It owns the Next.js server and the browser, and
// takes the other commands over a socket, so the page keeps its state between commands.
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, stripVTControlCharacters } from "node:util";

const script = fileURLToPath(import.meta.url);
const root = path.resolve(path.dirname(script), "../../../..");
const outputDir = path.join(root, ".verify");
const runFile = path.join(outputDir, "run.json");
// The sped-up Strut timer needs 12 seconds between paces.
const TIMEOUT = 15_000;

const usage = `control.mjs <command>
  launch                       build the site, start it and open the home page
  doctor                       read-only check that this run is worth driving
  open <path> [options]        open a page in a fresh browser window
      --screen phone|desktop   iPhone 14 size with touch, or 1280x720 with a mouse (default)
      --at <time>              the visitor's clock, such as 2026-12-28T12:20:00+04:00 (default: now)
      --zone <zone>            the visitor's time zone (default Asia/Dubai)
      --reduced-motion         the visitor asked their device for less motion
  click <role> <name>          click, or tap on a phone. Exact name, such as: click button "Start"
  tab-to <role> <name>         press Tab until this has the focus
  press <key>                  press a key, such as End, ArrowRight, Enter or Escape
  scroll-to <role> <name>      bring something into view
  see <text>, gone <text>      wait until the exact text is shown, or is no longer shown
  see-page <path>              wait until the address is this path, with its # part if it has one
  link <name>                  print where a link goes, and what this site answers there
  drag-sun <percent>           drag the sun, or the corner slider when that is shown
  drag-map <pixels>            drag the paper map sideways
  sun, timer, phones, map, plane, traffic
                               print what that part of the page shows now
  clipboard                    print what was copied
  walk-through                 scroll the whole page and print what is broken or moved
  shot <feature>/<name>        save a screenshot, the accessibility tree and the state as evidence
  cleanup                      stop what launch started; evidence stays`;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const readRun = () => (fs.existsSync(runFile) ? JSON.parse(fs.readFileSync(runFile, "utf8")) : null);

// Everything that goes into the build, so a build from older code is noticed.
const sourceHash = () => {
  const hash = createHash("sha256");
  const add = (name) => {
    const full = path.join(root, name);
    if (!fs.existsSync(full)) return;
    if (fs.statSync(full).isDirectory()) {
      for (const child of fs.readdirSync(full).sort()) add(path.join(name, child));
    } else {
      hash.update(name).update(fs.readFileSync(full));
    }
  };
  ["src", "public", "package.json", "pnpm-lock.yaml", "next.config.ts", "postcss.config.mjs"].forEach(add);
  return hash.digest("hex");
};

// A process id can be reused, so a process counts as ours only if its start time matches too.
const startedAt = (pid) => {
  const { stdout } = spawnSync("ps", ["-o", "stat=,lstart=", "-p", String(pid)], { encoding: "utf8" });
  const [state, ...time] = stdout.trim().split(/\s+/);
  // "Z" is a process that has stopped but is still listed.
  return !state || state.startsWith("Z") ? null : time.join(" ");
};
const isOurs = ({ pid, started }) => started !== null && startedAt(pid) === started;

const send = (socket, command, args) =>
  new Promise((resolve, reject) => {
    const request = http.request({ socketPath: socket, method: "POST", path: "/" }, (response) => {
      let body = "";
      response.on("data", (chunk) => (body += chunk));
      response.on("end", () => resolve(JSON.parse(body)));
    });
    request.on("error", reject);
    request.end(JSON.stringify({ command, args }));
  });

const freePort = () =>
  new Promise((resolve) => {
    const server = net.createServer().listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });

async function launch() {
  if (readRun()) fail("This checkout already has a run. Use it (doctor), or end it (cleanup) first.");
  if (!fs.existsSync(path.join(root, "node_modules"))) {
    execFileSync("pnpm", ["install", "--frozen-lockfile"], { cwd: root, stdio: "inherit" });
  }
  execFileSync("pnpm", ["build"], { cwd: root, stdio: "inherit" });

  const id = new Date().toISOString().replace(/[:.]/g, "-");
  const evidence = path.join(outputDir, "evidence", id);
  const scratch = fs.mkdtempSync(path.join(os.tmpdir(), "verify-portfolio-"));
  fs.mkdirSync(evidence, { recursive: true });
  const run = {
    id,
    port: await freePort(),
    buildId: fs.readFileSync(path.join(root, ".next/BUILD_ID"), "utf8").trim(),
    sourceHash: sourceHash(),
    commit: execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim(),
    evidence,
    scratch,
    socket: path.join(scratch, "control.sock"),
    processes: [],
  };

  const log = fs.openSync(path.join(evidence, "app.log"), "a");
  const keeper = spawn(process.execPath, [script, "keep-running", JSON.stringify(run)], {
    cwd: root,
    detached: true,
    stdio: ["ignore", log, log, "ipc"],
  });
  run.processes.push({ name: "keeper", pid: keeper.pid, started: startedAt(keeper.pid) });
  fs.writeFileSync(runFile, JSON.stringify(run, null, 2));

  const ready = await new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), 60_000);
    keeper.on("message", (message) => {
      if (message.server) {
        run.processes.push(message.server);
        fs.writeFileSync(runFile, JSON.stringify(run, null, 2));
      }
      if (message.ready) {
        clearTimeout(timer);
        resolve(true);
      }
    });
    keeper.on("exit", () => {
      clearTimeout(timer);
      resolve(false);
    });
  });
  if (!ready) {
    console.error(fs.readFileSync(path.join(evidence, "app.log"), "utf8"));
    await cleanup();
    fail("Launch failed. The log is above.");
  }
  keeper.disconnect();
  keeper.unref();
  console.log(`Ready at http://127.0.0.1:${run.port}\nEvidence: ${evidence}`);
}

async function doctor() {
  const run = readRun();
  if (!run) fail("No run in this checkout. Start one with launch.");
  const checks = {};
  for (const item of run.processes) checks[`${item.name} process is running`] = isOurs(item);
  const html = await fetch(`http://127.0.0.1:${run.port}`)
    .then((response) => response.text())
    .catch(() => "");
  checks["port serves the portfolio"] = html.includes("<title>Anna Montero |");
  checks["port serves the build from launch"] = html.includes(run.buildId);
  checks["code has not changed since launch"] = sourceHash() === run.sourceHash;
  const page = await send(run.socket, "doctor", []).catch(() => null);
  checks["browser answers"] = page?.ok === true;
  checks["page has no errors"] = page?.result?.errors.length === 0;

  for (const [name, ok] of Object.entries(checks)) console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  for (const error of page?.result?.errors ?? []) console.log(`     ${error}`);
  console.log(`commit ${run.commit}, port ${run.port}, evidence ${run.evidence}`);
  if (Object.values(checks).includes(false)) process.exit(1);
}

async function cleanup() {
  const run = readRun();
  if (!run) return console.log("Nothing to clean up.");
  await send(run.socket, "stop", []).catch(() => {});
  const running = () => run.processes.filter(isOurs);
  for (let i = 0; i < 50 && running().length; i++) await new Promise((resolve) => setTimeout(resolve, 100));
  for (const { pid } of running()) process.kill(pid, "SIGKILL");
  fs.rmSync(run.scratch, { recursive: true, force: true });
  fs.rmSync(runFile);
  console.log(`Stopped. Evidence kept in ${run.evidence}`);
}

async function drive(command, args) {
  const run = readRun();
  if (!run) fail("No run in this checkout. Start one with launch.");
  const reply = await send(run.socket, command, args).catch((error) => fail(`${error.message}. Run doctor.`));
  // The transcript pairs every action with what it led to.
  fs.appendFileSync(
    path.join(run.evidence, "transcript.jsonl"),
    `${JSON.stringify({ at: new Date().toISOString(), command, args, ...reply })}\n`,
  );
  if (!reply.ok) fail(`FAIL ${command} ${args.join(" ")}\n${reply.error}`);
  console.log("result" in reply ? JSON.stringify(reply.result, null, 2) : "ok");
}

// The background process.
async function keepRunning(run) {
  const { chromium, devices } = await import("@playwright/test");

  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(run.port)],
    { cwd: root, stdio: ["ignore", "pipe", "inherit"] },
  );
  await new Promise((resolve, reject) => {
    server.on("exit", (code) => reject(new Error(`The server stopped with code ${code}`)));
    server.stdout.on("data", (chunk) => {
      process.stdout.write(chunk);
      if (String(chunk).includes("Ready in")) resolve();
    });
  });
  process.send({ server: { name: "server", pid: server.pid, started: startedAt(server.pid) } });

  // Claude Code on the web ships its own Chromium; elsewhere Playwright's is used.
  const shipped = "/opt/pw-browsers/chromium";
  const browser = await chromium.launch(fs.existsSync(shipped) ? { executablePath: shipped } : {});
  const origin = `http://127.0.0.1:${run.port}`;
  // Errors stay on the list when another page is opened, so doctor sees every one from this run.
  const errors = [];
  const outside = [];
  let context;
  let page;
  let visitor;

  const open = async (...args) => {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        screen: { type: "string", default: "desktop" },
        at: { type: "string" },
        zone: { type: "string", default: "Asia/Dubai" },
        "reduced-motion": { type: "boolean", default: false },
      },
    });
    const [route] = positionals;
    if (positionals.length !== 1 || !route.startsWith("/")) throw new Error("Use a path, such as /playground");
    const screens = { phone: devices["iPhone 14"], desktop: devices["Desktop Chrome"] };
    if (!Object.hasOwn(screens, values.screen)) throw new Error("Use --screen phone or --screen desktop");
    if (values.at && Number.isNaN(Date.parse(values.at))) throw new Error(`Not a time: ${values.at}`);

    await context?.close();
    visitor = values;
    context = await browser.newContext({
      ...screens[values.screen],
      defaultBrowserType: undefined,
      baseURL: origin,
      timezoneId: values.zone,
      reducedMotion: values["reduced-motion"] ? "reduce" : "no-preference",
      permissions: ["clipboard-read", "clipboard-write"],
    });
    await context.addInitScript(() => {
      window.verifyShift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) window.verifyShift += entry.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    page = await context.newPage();
    page.setDefaultTimeout(TIMEOUT);
    if (values.at) await page.clock.setSystemTime(new Date(values.at));
    page.on("pageerror", (error) => errors.push(`${page.url()} ${error.message}`));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(`${page.url()} ${message.text()} ${message.location().url}`);
    });
    page.on("request", (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith("http") && url.origin !== origin) outside.push(`${request.method()} ${url}`);
    });
    const response = await page.goto(route, { waitUntil: "networkidle" });
    // On the home page the sun rises into place first.
    if (await page.locator(".sun-hint").count()) await page.locator(".sun-hint[data-ready]").waitFor({ state: "attached" });
    return { url: page.url(), status: response.status(), title: await page.title() };
  };

  const isPhone = () => visitor.screen === "phone";
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const find = (role, name) => {
    if (!role || !name) throw new Error('Use a role and a name, such as: button "Start"');
    // A fold-out's heading has no role of its own to find it by.
    if (role === "summary") return page.locator("summary").getByText(name, { exact: true });
    return page.getByRole(role, { name, exact: true });
  };
  const until = async (check, message) => {
    const end = Date.now() + TIMEOUT;
    while (Date.now() < end) {
      if (await check()) return;
      await pause(50);
    }
    throw new Error(message());
  };
  /** Reads something until it gives the same answer three times in a row. */
  const settled = async (read) => {
    let last;
    let same = 0;
    let value;
    await until(
      async () => {
        await pause(150);
        value = await read();
        const now = JSON.stringify(value);
        same = now === last ? same + 1 : 0;
        last = now;
        return same === 2;
      },
      () => `It never stopped changing. Last: ${last}`,
    );
    return value;
  };

  /** Drags with a finger on a phone and with the mouse on a desktop. */
  const drag = async (from, to) => {
    const steps = 10;
    const points = Array.from({ length: steps + 1 }, (_, i) => ({
      x: from.x + ((to.x - from.x) * i) / steps,
      y: from.y + ((to.y - from.y) * i) / steps,
    }));
    if (!isPhone()) {
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      for (const { x, y } of points) await page.mouse.move(x, y);
      return page.mouse.up();
    }
    const session = await context.newCDPSession(page);
    const touch = (type, touchPoints) => session.send("Input.dispatchTouchEvent", { type, touchPoints });
    await touch("touchStart", [from]);
    for (const point of points) {
      await touch("touchMove", [point]);
      await pause(16);
    }
    await touch("touchEnd", []);
    await session.detach();
  };

  /** The slider a visitor can use right now: the one in the corner when it is open, or the sun itself. */
  const visibleSun = async () => {
    const corner = page.locator(".sun-dock input");
    if (await corner.isVisible()) return { slider: corner, where: "corner" };
    const big = page.locator(".hero [role=slider]");
    const top = (await big.count()) ? await big.boundingBox() : null;
    if (top && top.y + top.height > 0) return { slider: big, where: "sky" };
    return null;
  };
  const readSun = async () => {
    const found = await visibleSun();
    const slider = found && {
      where: found.where,
      ...(await found.slider.evaluate((el) => ({
        time: el.getAttribute("aria-valuetext"),
        value: Number(el.getAttribute("aria-valuenow") ?? el.value),
        x: Math.round(el.getBoundingClientRect().x),
      }))),
    };
    return page.evaluate((slider) => {
      const hero = document.querySelector(".hero");
      const isHeroShown = hero && hero.getBoundingClientRect().bottom > 0;
      return {
        slider,
        // The page only repaints the sky while it is on the screen.
        sky: isHeroShown ? getComputedStyle(hero).backgroundColor : null,
        hintOpacity: hero && Number(getComputedStyle(hero.querySelector(".sun-hint")).opacity),
        shadowX: document.querySelector(".sun-dock").style.getPropertyValue("--sx"),
      };
    }, slider);
  };
  const readTimer = async () => {
    if (!(await page.locator(".timer").count())) return null;
    return page.evaluate(() => ({
      pace: document.querySelector(".timer-pace").textContent,
      clock: document.querySelector(".timer-clock").textContent,
      walkerX: Math.round(document.querySelector(".strut .walker").getBoundingClientRect().x),
    }));
  };
  const readPhones = async () => {
    const clocks = await page.locator(".phone-screen b").allTextContents();
    if (!clocks.length) return null;
    const seconds = clocks.map((clock) => clock.split(":").reduce((total, part) => total * 60 + Number(part), 0));
    return {
      clocks,
      secondsApart: Math.max(...seconds) - Math.min(...seconds),
      message: await page.locator(".phones-result").textContent(),
    };
  };
  const theMap = () => page.locator("canvas.hike-map");
  /** A fingerprint of the map's picture. The same picture has the same fingerprint. */
  const readMap = async () => {
    if (!(await theMap().count())) return null;
    const picture = await theMap().evaluate((canvas) => canvas.toDataURL());
    return { picture: createHash("sha256").update(picture).digest("hex").slice(0, 12) };
  };
  const readPlane = async () => {
    const plane = page.locator("svg .plane");
    if (!(await plane.count())) return null;
    return plane.evaluate((el) => ({
      flying: el.getAnimations().some((animation) => animation.playState === "running"),
      x: Math.round(el.getBoundingClientRect().x),
    }));
  };
  const readTraffic = async () => {
    if (!(await page.locator(".hero .vehicle").count())) return null;
    return page.evaluate(() => ({
      vehiclesX: [...document.querySelectorAll(".hero .vehicle")].map((el) => Math.round(new DOMMatrix(getComputedStyle(el).transform).e)),
      isTyping: document.querySelector(".coder").getAnimations({ subtree: true }).some((animation) => animation.playState === "running"),
    }));
  };
  const readPage = () =>
    page.evaluate(() => ({
      url: location.href,
      heading: document.querySelector("h1")?.innerText.replace(/\s+/g, " "),
      sidewaysScroll: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      layoutShift: Number(window.verifyShift.toFixed(4)),
    }));

  const commands = {
    doctor: async () => ({ url: page.url(), errors }),
    open,
    click: async (role, name) => void (await (isPhone() ? find(role, name).tap() : find(role, name).click())),
    "tab-to": async (role, name) => {
      const target = find(role, name);
      await target.waitFor();
      for (let presses = 1; presses <= 80; presses++) {
        await page.keyboard.press("Tab");
        if (await target.evaluate((el) => el === document.activeElement)) return { presses };
      }
      throw new Error("80 presses of Tab didn't reach it.");
    },
    press: async (key) => void (await page.keyboard.press(key)),
    "scroll-to": async (role, name) => void (await find(role, name).scrollIntoViewIfNeeded()),
    see: async (text) => void (await page.getByText(text, { exact: true }).filter({ visible: true }).first().waitFor()),
    gone: async (text) =>
      until(
        async () => (await page.getByText(text, { exact: true }).filter({ visible: true }).count()) === 0,
        () => "It is still shown.",
      ),
    "see-page": async (route) => {
      await until(
        () => page.url() === origin + route,
        () => `The address is ${page.url()}`,
      );
      return { title: await page.title(), heading: (await readPage()).heading };
    },
    link: async (name) => {
      const target = find("link", name);
      const { href, tab } = await target.evaluate((el) => ({ href: el.href, tab: el.target }));
      const result = { href, opens: tab === "_blank" ? "new tab" : "same tab" };
      if (!href.startsWith(origin)) return result;
      const response = await context.request.get(href);
      return { ...result, status: response.status(), type: response.headers()["content-type"] };
    },
    "drag-sun": async (percent) => {
      const share = Number(percent) / 100;
      if (!percent || !(share >= 0 && share <= 1)) throw new Error("Use a number from 0 to 100");
      const before = await settled(readSun);
      const found = await visibleSun();
      if (!found) throw new Error('No sun on the screen. On a phone, first: click button "Show the sun slider"');
      const box = await found.slider.boundingBox();
      const y = box.y + box.height / 2;
      if (found.where === "sky") {
        const { width } = page.viewportSize();
        await drag({ x: box.x + box.width / 2, y }, { x: Math.min(width - 1, Math.max(1, width * share)), y });
      } else {
        // The handle is 30 pixels wide, and its middle stays inside the track.
        const at = (part) => ({ x: box.x + 15 + (box.width - 30) * part, y });
        await drag(at(before.slider.value / 100), at(share));
      }
      return { before, after: await settled(readSun) };
    },
    "drag-map": async (pixels) => {
      if (!Number(pixels)) throw new Error("Use a number of pixels, such as 120 or -120");
      await theMap().scrollIntoViewIfNeeded();
      const before = await settled(readMap);
      const box = await theMap().boundingBox();
      const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
      await drag(from, { x: from.x + Number(pixels), y: from.y });
      return { before, after: await settled(readMap) };
    },
    sun: () => settled(readSun),
    timer: readTimer,
    phones: readPhones,
    plane: readPlane,
    traffic: readTraffic,
    map: async () => {
      await theMap().scrollIntoViewIfNeeded();
      return settled(readMap);
    },
    clipboard: () => page.evaluate(() => navigator.clipboard.readText()),
    "walk-through": async () => {
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 400) {
        await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
        await pause(100);
      }
      await page.waitForLoadState("networkidle");
      const images = await page
        .locator("img")
        .evaluateAll((all) => all.map((el) => ({ src: el.currentSrc || el.src, ok: el.complete && el.naturalWidth > 0 })));
      const result = {
        ...(await readPage()),
        images: images.length,
        brokenImages: images.filter(({ ok }) => !ok).map(({ src }) => src),
        errors,
        outside,
      };
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      return result;
    },
    shot: async (name) => {
      const file = path.join(run.evidence, name ?? "");
      if (!file.startsWith(run.evidence + path.sep)) throw new Error("Use <feature>/<name>");
      fs.mkdirSync(path.dirname(file), { recursive: true });
      // The header links scroll smoothly, and a picture halfway shows neither place.
      await settled(() => page.evaluate(() => window.scrollY));
      await page.screenshot({ path: `${file}.png` });
      fs.writeFileSync(`${file}.aria.txt`, `${await page.locator("body").ariaSnapshot()}\n`);
      const state = {
        visitor,
        page: await readPage(),
        sun: await readSun(),
        timer: await readTimer(),
        phones: await readPhones(),
        map: await readMap(),
        plane: await readPlane(),
        traffic: await readTraffic(),
        errors,
        outside,
      };
      fs.writeFileSync(`${file}.json`, `${JSON.stringify(state, null, 2)}\n`);
      return { saved: `${file}.{png,aria.txt,json}` };
    },
  };

  const stop = async () => {
    await browser.close().catch(() => {});
    server.removeAllListeners("exit");
    server.kill();
    process.exit(0);
  };
  process.on("SIGTERM", stop);

  http
    .createServer(async (request, response) => {
      let body = "";
      for await (const chunk of request) body += chunk;
      const { command, args } = JSON.parse(body);
      if (command === "stop") {
        response.end(JSON.stringify({ ok: true }));
        return void response.on("close", stop);
      }
      let reply;
      try {
        if (!Object.hasOwn(commands, command)) throw new Error(`Unknown command: ${command}`);
        reply = { ok: true, result: await commands[command](...args) };
      } catch (error) {
        reply = { ok: false, error: stripVTControlCharacters(error.message) };
      }
      response.end(JSON.stringify(reply));
    })
    .listen(run.socket, async () => {
      await commands.open("/");
      process.send({ ready: true });
    });
}

const [command, ...args] = process.argv.slice(2);
if (!command) console.log(usage);
else if (command === "launch") await launch();
else if (command === "doctor") await doctor();
else if (command === "cleanup") await cleanup();
else if (command === "keep-running") await keepRunning(JSON.parse(args[0]));
else await drive(command, args);
