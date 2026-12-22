/*
 * Builds the presentation PDF from the live code in this repository.
 *
 *   node build.js shots   screenshots of the site into ../img (as JPEG, via compress.py)
 *   node build.js art     striped PRIVÉ wordmark and QR code into ../img
 *   node build.js pdf     renders ../deck.html to ../../prezantimi.pdf
 *   node build.js all     all three
 *
 * Chromium comes from CHROME, or the Playwright browser in /opt/pw-browsers.
 */
const { execFileSync } = require("child_process");
const fs = require("fs");
const http = require("http");
const path = require("path");
const { chromium } = require("playwright-core");
const QRCode = require("qrcode");

const ROOT = path.resolve(__dirname, "../..");
const DECK = path.resolve(__dirname, "..");
const IMG = path.join(DECK, "img");
const SITE_URL = "https://ariongj.github.io/barber/";
const CHROME = process.env.CHROME || "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome";

const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json" };

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let file = path.join(ROOT, decodeURIComponent(new URL(req.url, "http://x").pathname));
      if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); return res.end(); }
        res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
        res.end(data);
      });
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// show every scroll-reveal block and jump without smooth scrolling
const settle = (p) => p.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  document.querySelectorAll(".reveal").forEach((e) => e.classList.add("in"));
});
async function at(p, sel, off = 0) {
  await p.evaluate(([s, o]) => {
    const el = document.querySelector(s);
    window.scrollTo(0, el.getBoundingClientRect().top + scrollY + o);
  }, [sel, off]);
  await wait(900);
}
// wait until the photos in view have finished loading (or failed and fallen back)
async function photos(p, sel = "img", ms = 15000) {
  await p.waitForFunction((s) => [...document.querySelectorAll(s)]
    .filter((i) => { const r = i.getBoundingClientRect(); return r.width > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight; })
    .every((i) => i.complete), sel, { timeout: ms }).catch(() => console.warn("photos still loading:", sel));
  await wait(400);
}
const shot = (p, name, opts = {}) => p.screenshot({ path: path.join(IMG, `${name}.png`), ...opts });
// the Google Maps embed in the visit section: wait for it to load and draw its tiles
async function mapReady(p) {
  const t0 = Date.now();
  while (Date.now() - t0 < 15000) {
    const f = p.frames().find((fr) => /google\.com\/maps\/embed/.test(fr.url()));
    if (f) { await f.waitForLoadState("load").catch(() => {}); await wait(3500); return; }
    await wait(250);
  }
  console.warn("map did not load");
}

// answer the style finder: square face, curly hair, 5 minutes, modern (top three all have photos)
async function quiz(p) {
  // only the current question's options are on the page, so the value alone picks the button
  for (const v of ["square", "curly", "1", "modern"]) {
    await p.waitForSelector(`#quiz .opt[data-v="${v}"]`, { timeout: 5000 });
    await p.evaluate((x) => document.querySelector(`#quiz .opt[data-v="${x}"]`).click(), v);
    await wait(800);
  }
  await p.waitForSelector("#quiz .match", { timeout: 5000 });
  await wait(1600);
}
// scroll the ritual so that `share` of its pinned run has passed
async function ritualAt(p, share) {
  await p.evaluate((f) => {
    const r = document.querySelector("#ritual");
    const top = r.getBoundingClientRect().top + scrollY;
    window.scrollTo(0, top + f * (r.offsetHeight - innerHeight));
  }, share);
  await wait(900);
}

async function shots(browser, base) {
  // ---------- desktop ----------
  let ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  let p = await ctx.newPage();
  await p.goto(base, { waitUntil: "domcontentloaded" });
  // the black first screen as the panels start to lift, then half way
  await p.waitForFunction(() => document.querySelector(".hero")?.classList.contains("is-open"), null, { polling: "raf" });
  await wait(250); await shot(p, "curtain-1");
  await wait(200); await shot(p, "curtain-2");
  await wait(2600);
  await p.mouse.move(1500, 850);
  await shot(p, "d-hero");
  await settle(p);

  await at(p, "#lab", 130);
  await p.evaluate(() => {
    document.querySelector("#labFade [data-fade=skin]").click();
    document.querySelector("#labBeard [data-beard=short]").click();
    document.querySelector("#labExtras [data-extra=lineup]").click();
  });
  await photos(p, "#lab img");
  await wait(800);
  await shot(p, "d-lab");

  await at(p, "#looksFilters", -80);
  await p.mouse.move(10, 10);
  await photos(p, "#looksRail img");
  const clip = await p.evaluate(() => {
    const a = document.querySelector("#looksFilters").getBoundingClientRect();
    const b = document.querySelector("#looksTrack").getBoundingClientRect();
    return { x: 0, y: Math.max(0, a.top - 28), width: innerWidth, height: Math.min(innerHeight, b.bottom + 28) - Math.max(0, a.top - 28) };
  });
  await shot(p, "d-catalog", { clip });

  await p.evaluate(() => document.querySelector('#looksRail .look[data-id="skin"]:not([aria-hidden])').click());
  await wait(900);
  await photos(p, "#sheet img");
  await shot(p, "d-guide");
  await p.keyboard.press("Escape");
  await wait(500);

  await at(p, "#finder", 40); await shot(p, "d-finder-q");
  await quiz(p);
  await at(p, "#quiz", -40); await photos(p, "#quiz img"); await shot(p, "d-finder");
  await ritualAt(p, 0.48); await shot(p, "d-ritual");
  await at(p, "#menu", 40); await shot(p, "d-menu");
  await at(p, "#visit", 40); await mapReady(p); await shot(p, "d-visit");
  await ctx.close();

  // ---------- phone ----------
  const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
  ctx = await browser.newContext(phone);
  p = await ctx.newPage();
  await p.goto(base, { waitUntil: "domcontentloaded" });
  await p.waitForFunction(() => document.querySelector(".hero")?.classList.contains("is-open"));
  await wait(2800);
  await shot(p, "m-hero");
  await settle(p);
  await at(p, "#looksFilters", -150); await photos(p, "#looksRail img"); await shot(p, "m-catalog");
  await p.evaluate(() => document.querySelector("#labFade [data-fade=skin]").click());
  await at(p, "#lab", -100); await photos(p, "#lab img"); await shot(p, "m-lab");
  await at(p, "#menu", 0); await shot(p, "m-menu");
  await at(p, "#quiz", -90); await shot(p, "m-finder-q");
  await quiz(p);
  await at(p, "#quiz", -84); await photos(p, "#quiz img"); await shot(p, "m-finder");
  await ritualAt(p, 0.55); await shot(p, "m-ritual");
  await at(p, "#lookbook", 0);
  await p.evaluate(() => document.querySelector('#looksRail .look[data-id="hitop"]:not([aria-hidden])').click());
  await wait(900); await photos(p, "#sheet img"); await shot(p, "m-guide");
  await ctx.close();

  // ---------- booking page ----------
  ctx = await browser.newContext({ ...phone, permissions: ["clipboard-read", "clipboard-write"] });
  await ctx.route(/ig\.me|instagram\.com|wa\.me/, (r) => r.abort());
  p = await ctx.newPage();
  p.on("popup", (pg) => pg.close().catch(() => {}));
  await p.goto(new URL("book.html?look=crop", base).href, { waitUntil: "networkidle" });
  await wait(600);
  await shot(p, "b-1");
  await p.evaluate(() => document.querySelectorAll("#days .day:not([disabled])")[1].click());
  await wait(300);
  await p.evaluate(() => {
    const s = [...document.querySelectorAll("#slots .slot")];
    (s.find((b) => b.dataset.time === "11:00") || s[2] || s[0]).click();
  });
  await wait(300);
  await p.fill("#name", "Arben Krasniqi");
  await p.fill("#phone", "+383 44 123 456");
  await p.evaluate(() => { document.activeElement.blur(); document.documentElement.style.scrollBehavior = "auto"; const el = document.querySelector("#stepTime"); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 70); });
  await wait(600);
  await shot(p, "b-2");
  await p.click("#send");
  await p.waitForSelector("#done:not([hidden])", { timeout: 5000 }).catch(() => console.warn("done card not shown"));
  await wait(900);
  await shot(p, "b-3");
  await ctx.close();
}

async function art(browser) {
  // striped wordmark, as a transparent PNG
  const p = await browser.newPage({ viewport: { width: 1800, height: 900 }, deviceScaleFactor: 1.5 });
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&display=swap" rel="stylesheet" />
<style>html,body{margin:0;background:transparent}
#w{display:inline-block;padding:150px 10px 10px;font:900 680px/.8 "Big Shoulders Display";letter-spacing:-.01em;
background:repeating-linear-gradient(-35deg,#d23b2a 0 .06em,#efe8dc .06em .1em,#2848a8 .1em .16em,#efe8dc .16em .2em);
-webkit-background-clip:text;background-clip:text;color:transparent}</style></head>
<body><span id="w">PRIVÉ</span></body></html>`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await (await p.$("#w")).screenshot({ path: path.join(IMG, "word-raw.png"), omitBackground: true });
  await p.close();
  // QR code to the live site
  fs.writeFileSync(path.join(IMG, "qr.svg"), await QRCode.toString(SITE_URL, { type: "svg", margin: 0, color: { dark: "#0f0e0dff", light: "#efe8dcff" } }));
}

async function pdf(browser) {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto("file://" + path.join(DECK, "deck.html"), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  // anything that spills below its slide
  const over = await p.evaluate(() => [...document.querySelectorAll(".slide")].map((s, i) => {
    const r = s.getBoundingClientRect(); let worst = -Infinity;
    s.querySelectorAll("*").forEach((e) => { const q = e.getBoundingClientRect(); if (q.height) worst = Math.max(worst, q.bottom - r.bottom); });
    return [i + 1, Math.round(worst)];
  }).filter((x) => x[1] > 0));
  if (over.length) console.warn("overflowing slides [slide, px]:", JSON.stringify(over));
  const out = path.join(ROOT, "prezantimi.pdf");
  await p.pdf({ path: out, width: "1920px", height: "1080px", printBackground: true, preferCSSPageSize: true });
  console.log("wrote", out);
}

(async () => {
  const step = process.argv[2] || "all";
  fs.mkdirSync(IMG, { recursive: true });
  const browser = await chromium.launch({ executablePath: CHROME });
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}/`;
  try {
    if (step === "shots" || step === "all") await shots(browser, base);
    if (step === "art" || step === "all") await art(browser);
    if (step !== "pdf") execFileSync("python3", [path.join(__dirname, "compress.py")], { stdio: "inherit" });
    if (step === "pdf" || step === "all") await pdf(browser);
  } finally {
    server.close();
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
