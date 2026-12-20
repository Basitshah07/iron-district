/**
 * IRON DISTRICT FITNESS QA harness (Phase F/G). Run against a production server:
 *   npm run build && npx next start -p 3200
 *   node scripts/qa.mjs                 # full matrix + final screenshots
 * Env: BASE_URL (default http://localhost:3200), QA_SCREENSHOTS=0 to skip shots.
 */
import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync, mkdirSync } from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const SHOTS = process.env.QA_SCREENSHOTS !== "0";
const results = [];
function check(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail: String(detail) });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}
function chromiumPath() {
  const root = join(homedir(), ".cache/ms-playwright");
  if (!existsSync(root)) return undefined;
  for (const dir of readdirSync(root).sort().reverse())
    for (const rel of ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-headless-shell-linux64/chrome-headless-shell"]) {
      const p = join(root, dir, rel);
      if (existsSync(p)) return p;
    }
}
const browser = await chromium.launch({ executablePath: chromiumPath(), args: ["--no-sandbox"] });
if (SHOTS) mkdirSync("docs/screenshots", { recursive: true });

async function newPage(opts = {}) {
  const page = await browser.newPage({ timezoneId: "Asia/Karachi", ...opts });
  const errors = [], badResponses = [], failed = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("response", (r) => { if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`); });
  page.on("requestfailed", (r) => failed.push(`${r.url()} ${r.failure()?.errorText}`));
  page._qa = { errors, badResponses, failed };
  return page;
}
async function scrollThrough(page) {
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    for (let y = 0; y < document.body.scrollHeight; y += 450) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 130)); }
    scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 500));
    scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.waitForTimeout(700);
}

/* ---------- Responsive matrix + console/network + images ---------- */
for (const w of [320, 375, 430, 768, 1024, 1440]) {
  const page = await newPage({ viewport: { width: w, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" });
  await scrollThrough(page);
  const m = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth, iw: innerWidth,
    h1: document.querySelectorAll("h1").length,
    imgs: [...document.images].map((i) => ({ ok: i.complete && i.naturalWidth > 0, alt: i.getAttribute("alt") })),
    hamburger: (() => { const b = document.querySelector('button[aria-controls="mobile-menu"]'); return b ? getComputedStyle(b).display !== "none" : false; })(),
    desktopNav: (() => { const n = document.querySelector('nav[aria-label="Primary"]'); return n ? getComputedStyle(n).display !== "none" : false; })(),
    heroH: document.getElementById("home")?.getBoundingClientRect().height ?? 0,
    headings: [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => Number(h.tagName[1])),
  }));
  check(`${w}px zero horizontal overflow`, m.sw <= m.iw, `scrollWidth=${m.sw} inner=${m.iw}`);
  check(`${w}px nav mode correct`, w < 1024 ? m.hamburger && !m.desktopNav : m.desktopNav && !m.hamburger);
  check(`${w}px hero fills viewport`, m.heroH >= 880, `hero=${Math.round(m.heroH)}px`);
  check(`${w}px zero console/page errors`, page._qa.errors.length === 0, page._qa.errors.join("; ").slice(0, 200));
  check(`${w}px zero failed/≥400 requests`, page._qa.failed.length === 0 && page._qa.badResponses.length === 0,
    [...page._qa.failed, ...page._qa.badResponses].join("; ").slice(0, 200));
  check(`${w}px all images load`, m.imgs.every((i) => i.ok), `${m.imgs.filter((i) => i.ok).length}/${m.imgs.length}`);
  check(`${w}px single H1`, m.h1 === 1);
  if (w === 1440) {
    let sane = true, prev = 0;
    for (const lvl of m.headings) { if (lvl > prev + 1) sane = false; prev = lvl; }
    check("heading order sane (no skipped levels)", sane, m.headings.join(","));
    check("all images have alt attribute", m.imgs.every((i) => i.alt !== null), `empty-alt=${m.imgs.filter((i) => i.alt === "").length} (decorative)`);
  }
  if (SHOTS && [320, 375, 768, 1440].includes(w)) {
    for (const sec of ["home", "programs", "membership", "gallery", "trial"]) {
      const el = page.locator(`#${sec}`);
      await el.scrollIntoViewIfNeeded(); await page.waitForTimeout(350);
      await el.screenshot({ path: `docs/screenshots/qa-${w}-${sec}.png` }).catch(() => {});
    }
    await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
  }
  if (SHOTS && w === 1440) await page.screenshot({ path: "docs/screenshots/phase-g-desktop.png", fullPage: true });
  if (SHOTS && w === 375) await page.screenshot({ path: "docs/screenshots/phase-g-mobile.png", fullPage: true });
  if (SHOTS && w === 320) await page.screenshot({ path: "docs/screenshots/phase-g-320.png", fullPage: true });
  await page.close();
}

/* legal routes */
for (const route of ["/privacy", "/terms", "/icon.svg"]) {
  const page = await newPage({ viewport: { width: 375, height: 800 } });
  const resp = await page.goto(BASE + route, { waitUntil: "load" });
  check(`${route} returns 200`, resp.status() === 200, `status=${resp.status()}`);
  check(`${route} zero console errors`, page._qa.errors.length === 0, page._qa.errors.join("; ").slice(0, 150));
  await page.close();
}

/* ---------- Tap targets (375) ---------- */
{
  const page = await newPage({ viewport: { width: 375, height: 900 } });
  await page.goto(BASE, { waitUntil: "load" });
  await page.getByRole("button", { name: /Open navigation menu/ }).click();
  await page.waitForTimeout(300);
  const small = await page.evaluate(() => {
    const out = [];
    for (const el of document.querySelectorAll("a,button,input,select,textarea")) {
      const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0) continue;
      const iconOnly = !el.textContent.trim();
      if (r.height < 43.5 || (iconOnly && r.width < 43.5))
        out.push(`${el.tagName.toLowerCase()} "${(el.getAttribute("aria-label") || el.textContent).trim().slice(0, 32)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return out;
  });
  check("375px all tap targets ≥44px tall (icon-only ≥44 wide)", small.length === 0, small.slice(0, 8).join(" | "));
  await page.close();
}

/* ---------- Links crawl + nav behaviour (desktop) ---------- */
const page = await newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(BASE, { waitUntil: "load" });
await scrollThrough(page);
const links = await page.evaluate(() =>
  [...document.querySelectorAll("a[href]")].map((a) => ({
    href: a.getAttribute("href"), target: a.getAttribute("target"), rel: a.getAttribute("rel") || "",
    text: (a.getAttribute("aria-label") || a.textContent).trim().slice(0, 40),
  })));
check("links crawled", links.length >= 30, `${links.length} links`);
const anchors = links.filter((l) => l.href.startsWith("#"));
const anchorOk = await page.evaluate((hrefs) => hrefs.every((h) => h.length > 1 && document.getElementById(h.slice(1))), anchors.map((l) => l.href));
check("all internal anchors resolve, no dead #", anchorOk, `${anchors.length} anchors`);
check("tel: links well-formed", links.filter((l) => l.href.startsWith("tel:")).every((l) => /^tel:\+92\d{10}$/.test(l.href)));
check("mailto: links well-formed", links.filter((l) => l.href.startsWith("mailto:")).every((l) => /^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l.href)));
const external = links.filter((l) => l.href.startsWith("http"));
check("external links https + noopener + new tab", external.every((l) => l.href.startsWith("https://") && l.rel.includes("noopener") && l.target === "_blank"), `${external.length} external`);
check("internal routes present (/privacy /terms)", links.some((l) => l.href === "/privacy") && links.some((l) => l.href === "/terms"));

await page.evaluate(() => scrollTo(0, 1400)); await page.waitForTimeout(500);
const headerBg = await page.evaluate(() => getComputedStyle(document.querySelector("header")).backgroundColor);
check("sticky header solid after scroll", headerBg !== "rgba(0, 0, 0, 0)" && /0\.95\)$/.test(headerBg), headerBg);

for (const [label, id] of [["About", "about"], ["Programs", "programs"], ["Trainers", "trainers"], ["Membership", "membership"], ["Contact", "contact"]]) {
  await page.evaluate((secId) => document.getElementById(secId)?.scrollIntoView(), id);
  await page.waitForTimeout(900);
  const current = await page.evaluate(() =>
    document.querySelector('nav[aria-label="Primary"] a[aria-current="true"]')?.textContent.trim());
  check(`active nav = ${label}`, current === label, `got ${current}`);
}
await page.locator("header a[aria-label*='back to home']").click(); await page.waitForTimeout(1200);
check("logo returns to top", (await page.evaluate(() => scrollY)) < 60, `scrollY=${await page.evaluate(() => scrollY)}`);

/* mobile menu */
{
  const mp = await newPage({ viewport: { width: 375, height: 800 } });
  await mp.goto(BASE, { waitUntil: "load" });
  await mp.getByRole("button", { name: /Open navigation menu/ }).click(); await mp.waitForTimeout(300);
  check("mobile menu opens", await mp.locator("#mobile-menu").isVisible());
  await mp.keyboard.press("Escape"); await mp.waitForTimeout(300);
  check("mobile menu Escape closes", (await mp.locator("#mobile-menu").count()) === 0);
  await mp.getByRole("button", { name: /Open navigation menu/ }).click(); await mp.waitForTimeout(300);
  await mp.locator("#mobile-menu a[href='#programs']").click(); await mp.waitForTimeout(1200);
  check("mobile menu close-on-select + navigates", (await mp.locator("#mobile-menu").count()) === 0 &&
    (await mp.evaluate(() => document.getElementById("programs").getBoundingClientRect().top)) < 200);
  await mp.close();
}

/* ---------- Program modals (all 6) ---------- */
const programTitles = ["Strength Training", "Weight Loss", "Muscle Building", "Personal Training", "Functional Fitness", "Beginner Fitness"];
await page.locator("#programs").scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
for (let i = 0; i < 6; i++) {
  await page.getByRole("button", { name: /Learn More/ }).nth(i).click(); await page.waitForTimeout(350);
  const title = await page.locator("#program-dialog-title").textContent().catch(() => "");
  const body = await page.getByRole("dialog").textContent();
  check(`modal ${i + 1} correct content (${programTitles[i]})`,
    title.trim() === programTitles[i] && body.includes("What's included") && body.includes("Who it's for"));
  if (i === 0) {
    check("modal focus inside + scroll lock", await page.evaluate(() =>
      document.querySelector("[role=dialog]").contains(document.activeElement) && document.body.style.overflow === "hidden"));
    // focus trap: tab from last wraps to first, shift-tab from first wraps to last
    await page.evaluate(() => {
      const items = [...document.querySelectorAll("[role=dialog] a[href],[role=dialog] button")];
      items[items.length - 1].focus();
    });
    await page.keyboard.press("Tab"); await page.waitForTimeout(150);
    check("modal Tab trap wraps last→first", await page.evaluate(() =>
      document.activeElement === document.querySelector("[role=dialog] button")));
    await page.keyboard.press("Shift+Tab"); await page.waitForTimeout(150);
    check("modal Shift+Tab trap wraps first→last", await page.evaluate(() => {
      const items = [...document.querySelectorAll("[role=dialog] a[href],[role=dialog] button")];
      return document.activeElement === items[items.length - 1];
    }));
    await page.keyboard.press("Escape"); await page.waitForTimeout(350);
    check("modal Escape closes + focus returns", (await page.getByRole("dialog").count()) === 0 &&
      (await page.evaluate(() => document.activeElement?.textContent.includes("Learn More"))));
  } else if (i === 1) {
    await page.mouse.click(30, 30); await page.waitForTimeout(350);
    check("modal backdrop click closes", (await page.getByRole("dialog").count()) === 0);
  } else if (i === 2) {
    await page.getByRole("button", { name: "Close dialog" }).click(); await page.waitForTimeout(350);
    check("modal close button closes", (await page.getByRole("dialog").count()) === 0);
  } else {
    await page.keyboard.press("Escape"); await page.waitForTimeout(300);
  }
}
/* modal CTA preselects program */
await page.locator("#programs").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: /Learn More/ }).nth(3).click(); await page.waitForTimeout(350);
await page.getByRole("button", { name: /Book a Free Trial/ }).click(); await page.waitForTimeout(1300);
check("modal CTA preselects Personal Training", (await page.locator("#trial-program").inputValue()) === "Personal Training");

/* ---------- Membership CTAs (all 3) ---------- */
for (const plan of ["Basic", "Standard", "Premium"]) {
  await page.locator("#membership").scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
  await page.getByRole("button", { name: new RegExp(`Choose ${plan} membership`) }).click(); await page.waitForTimeout(1300);
  const txt = await page.locator("#trial").textContent();
  check(`membership CTA preselects ${plan}`, txt.includes(`Membership interest: ${plan}`));
}

/* ---------- FAQ (all 6, keyboard) ---------- */
await page.locator("#faq").scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
for (let i = 0; i < 6; i++) {
  const btn = page.locator(`#faq-button-${i}`);
  if ((await btn.getAttribute("aria-expanded")) === "true") { await btn.click(); await page.waitForTimeout(250); }
  await btn.focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(250);
  const open = (await btn.getAttribute("aria-expanded")) === "true" && (await page.locator(`#faq-panel-${i}`).isVisible());
  await page.keyboard.press("Space"); await page.waitForTimeout(250);
  const closed = (await btn.getAttribute("aria-expanded")) === "false";
  check(`FAQ ${i + 1} keyboard expand/collapse aria`, open && closed);
}

/* ---------- Lightbox ---------- */
await page.locator("#gallery").scrollIntoViewIfNeeded(); await page.waitForTimeout(400);
const firstThumb = page.locator("#gallery button[aria-label^='Open gallery image']").first();
await firstThumb.click(); await page.waitForTimeout(450);
check("lightbox opens 1/8 + scroll lock + focus inside", (await page.locator("[data-lightbox]").textContent()).includes("1 / 8") &&
  (await page.evaluate(() => document.body.style.overflow === "hidden" &&
    document.querySelector("[data-lightbox]").contains(document.activeElement))));
await page.getByRole("button", { name: "Next image" }).click(); await page.waitForTimeout(250);
check("lightbox next 2/8", (await page.locator("[data-lightbox]").textContent()).includes("2 / 8"));
await page.keyboard.press("ArrowRight"); await page.waitForTimeout(250);
check("lightbox ArrowRight 3/8", (await page.locator("[data-lightbox]").textContent()).includes("3 / 8"));
await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(250);
check("lightbox ArrowLeft 2/8", (await page.locator("[data-lightbox]").textContent()).includes("2 / 8"));
await page.getByRole("button", { name: "Previous image" }).click(); await page.waitForTimeout(250);
check("lightbox prev 1/8", (await page.locator("[data-lightbox]").textContent()).includes("1 / 8"));
await page.evaluate(() => document.querySelector("[data-lightbox] button").focus());
await page.keyboard.press("Shift+Tab"); await page.waitForTimeout(150);
check("lightbox Shift+Tab trap wraps", await page.evaluate(() => {
  const items = [...document.querySelectorAll("[data-lightbox] button")];
  return document.activeElement === items[items.length - 1];
}));
await page.keyboard.press("Tab"); await page.waitForTimeout(150);
check("lightbox Tab trap wraps", await page.evaluate(() =>
  document.activeElement === document.querySelector("[data-lightbox] button")));
await page.mouse.click(20, 20); await page.waitForTimeout(350);
check("lightbox backdrop closes + focus returns", (await page.locator("[data-lightbox]").count()) === 0 &&
  (await page.evaluate(() => document.activeElement?.getAttribute("aria-label")?.startsWith("Open gallery image"))));
await firstThumb.click(); await page.waitForTimeout(400);
await page.keyboard.press("Escape"); await page.waitForTimeout(350);
check("lightbox Escape closes", (await page.locator("[data-lightbox]").count()) === 0);

/* hover states */
await page.locator("#programs").scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
const card = page.locator("#programs li").first();
await page.mouse.move(5, 5); await page.waitForTimeout(500);
const before = await card.evaluate((el) => getComputedStyle(el).borderTopColor);
await card.hover(); await page.waitForTimeout(450);
const after = await card.evaluate((el) => getComputedStyle(el).borderTopColor);
check("program card hover changes border", before !== after, `${before} → ${after}`);

/* ---------- Trial form edge cases ---------- */
await page.locator("#trial").scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
// clear preselection via reset path: reload for clean form
await page.goto(BASE + "/#trial", { waitUntil: "load" }); await page.reload({ waitUntil: "load" }); await page.waitForTimeout(800);
await page.getByRole("button", { name: "Request Free Trial" }).click(); await page.waitForTimeout(350);
const errIds = await page.evaluate(() => [...document.querySelectorAll("#trial [id$='-error']")].map((e) => e.id));
check("empty form: 6 required errors", errIds.length === 6, errIds.join(","));
check("empty form: first error focused + aria-invalid/describedby", await page.evaluate(() => {
  const el = document.getElementById("trial-name");
  return document.activeElement === el && el.getAttribute("aria-invalid") === "true" &&
    el.getAttribute("aria-describedby") === "trial-name-error";
}));
const karachi = (d) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(d);
const iso = karachi;
const past = iso(new Date(Date.now() - 86400000));
await page.fill("#trial-name", "Test User");
await page.fill("#trial-email", "not-an-email");
await page.fill("#trial-phone", "12345");
await page.selectOption("#trial-program", "Strength Training");
await page.fill("#trial-date", past);
await page.selectOption("#trial-experience", "some-experience");
await page.getByRole("button", { name: "Request Free Trial" }).click(); await page.waitForTimeout(350);
check("bad email rejected", await page.locator("#trial-email-error").isVisible());
check("short phone rejected", await page.locator("#trial-phone-error").isVisible());
check("past date rejected", await page.locator("#trial-date-error").isVisible());
await page.fill("#trial-phone", "abcdefghijk");
await page.getByRole("button", { name: "Request Free Trial" }).click(); await page.waitForTimeout(350);
check("letters phone rejected", await page.locator("#trial-phone-error").isVisible());
await page.fill("#trial-email", "test@example.com");
await page.fill("#trial-phone", "+92 300 1234567");
await page.fill("#trial-date", iso(new Date()));
await page.getByRole("button", { name: "Request Free Trial" }).click(); await page.waitForTimeout(450);
const success = await page.locator("#trial").textContent();
check("today date + +92 phone accepted, demo-only success", /nothing was sent/i.test(success) && /not booked/i.test(success));
await page.getByRole("button", { name: "Send Another Request" }).click(); await page.waitForTimeout(350);
check("reset clears form", (await page.locator("#trial-name").inputValue()) === "" && (await page.locator("#trial-program").inputValue()) === "");
await page.fill("#trial-name", "Test User");
await page.fill("#trial-email", "test@example.com");
await page.fill("#trial-phone", "0300-1234567");
await page.selectOption("#trial-program", "Beginner Fitness");
await page.fill("#trial-date", iso(new Date(Date.now() + 86400000)));
await page.selectOption("#trial-experience", "complete-beginner");
await page.fill("#trial-message", "First time training.");
await page.getByRole("button", { name: "Request Free Trial" }).click(); await page.waitForTimeout(450);
check("03xx phone accepted", /Demo Only/.test(await page.locator("#trial").textContent()));
check("form labels all associated", await page.evaluate(() =>
  [...document.querySelectorAll("#trial input,#trial select,#trial textarea")].every((el) =>
    !el.id || document.querySelector(`label[for="${el.id}"]`))));

/* focus-visible ring via real Tab */
await page.goto(BASE, { waitUntil: "load" }); await page.waitForTimeout(400);
await page.keyboard.press("Tab"); await page.waitForTimeout(200);
check("focus-visible ring on Tab", await page.evaluate(() => {
  const el = document.activeElement, cs = getComputedStyle(el);
  return el !== document.body && cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2;
}), await page.evaluate(() => document.activeElement?.tagName + " " + (document.activeElement?.textContent || "").trim().slice(0, 24)));

/* ---------- Contrast (computed styles) ---------- */
function lum([r, g, b]) {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function ratio(fg, bg) { const [a, b] = [lum(fg), lum(bg)].sort((x, y) => y - x); return (a + 0.05) / (b + 0.05); }
const pairs = await page.evaluate(() => {
  const ctx = document.createElement("canvas").getContext("2d");
  const rgb = (s) => { ctx.fillStyle = "#000"; ctx.fillStyle = s; ctx.fillRect(0, 0, 1, 1);
    return [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const pick = (sel, bgSel) => {
    const el = document.querySelector(sel); if (!el) return null;
    let bgEl = bgSel ? document.querySelector(bgSel) : el;
    let bg = getComputedStyle(bgEl).backgroundColor;
    while ((bg === "rgba(0, 0, 0, 0)" || bg === "transparent") && bgEl.parentElement) {
      bgEl = bgEl.parentElement; bg = getComputedStyle(bgEl).backgroundColor;
    }
    return { fg: rgb(getComputedStyle(el).color), bg: rgb(bg) };
  };
  return {
    "body text on iron": pick("#about p.text-muted, #about p:not(.text-accent-light)", "#about"),
    "muted on iron": pick("#about .text-muted", "#about"),
    "muted on card": pick("#programs li p", "#programs li"),
    "eyebrow accent on surface": pick("#programs .text-accent-light", "#programs"),
    "trainer specialty accent on card": pick("#trainers .text-accent-light", "#trainers li"),
    "learn-more accent on card": pick("#programs li button", "#programs li"),
    "white on accent button": pick("header a[href='#trial']"),
    "footer muted on iron": pick("footer .text-muted", "footer"),
    "footer free-trial accent": pick("footer a[href='#trial']", "footer"),
    "today label accent": pick("#contact table .text-accent-light", "#contact .bg-card"),
    "demo pricing label muted": pick("#membership p.border", "#membership"),
  };
});
for (const [name, p] of Object.entries(pairs)) {
  if (!p) { check(`contrast ${name}`, false, "element not found"); continue; }
  const r = ratio(p.fg, p.bg);
  check(`contrast ${name} ≥4.5:1`, r >= 4.5, `${r.toFixed(2)}:1`);
}

/* ---------- Hours at mocked times ---------- */
const hourCases = [
  ["Mon 10:00 open", "2026-12-21T10:00:00+05:00", /Open now · closes 11:00 PM/, "Monday"],
  ["Mon 05:00 closed→today 6AM", "2026-12-21T05:00:00+05:00", /Closed · opens today at 6:00 AM/, "Monday"],
  ["Sat 22:30 open", "2026-12-26T22:30:00+05:00", /Open now · closes 11:00 PM/, "Saturday"],
  ["Sat 23:30 closed→Sun 8AM", "2026-12-26T23:30:00+05:00", /Closed · opens tomorrow at 8:00 AM/, "Saturday"],
  ["Sun 21:00 closed→Mon 6AM", "2026-12-27T21:00:00+05:00", /Closed · opens tomorrow at 6:00 AM/, "Sunday"],
  ["Sun 07:00 closed→today 8AM", "2026-12-27T07:00:00+05:00", /Closed · opens today at 8:00 AM/, "Sunday"],
];
for (const [name, time, pattern, day] of hourCases) {
  const hp = await newPage({ viewport: { width: 900, height: 900 } });
  await hp.clock.install({ time: new Date(time) });
  await hp.goto(BASE + "/#contact", { waitUntil: "load" });
  await hp.waitForTimeout(700);
  const txt = await hp.locator("#contact").textContent();
  const todayRow = await hp.evaluate(() => {
    const row = [...document.querySelectorAll("#contact table tr")].find((tr) => tr.textContent.includes("Today"));
    return row ? row.querySelector("th").textContent.replace("Today", "").trim() : "";
  });
  check(`hours ${name} + today=${day}`, pattern.test(txt) && todayRow === day, `todayRow=${todayRow}`);
  await hp.close();
}

/* ---------- Reduced motion ---------- */
{
  const rp = await newPage({ viewport: { width: 900, height: 900 }, reducedMotion: "reduce" });
  await rp.goto(BASE, { waitUntil: "load" }); await rp.waitForTimeout(400);
  const rm = await rp.evaluate(() => ({
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    anim: getComputedStyle(document.querySelector(".hero-rise")).animationName,
    trans: getComputedStyle(document.querySelector("#programs li")).transitionDuration,
  }));
  check("reduced motion: smooth scroll off, hero animation none, transitions ~0",
    rm.scroll === "auto" && rm.anim === "none" && parseFloat(rm.trans) < 0.001, JSON.stringify(rm));
  await rp.close();
}

check("desktop session zero console errors overall", page._qa.errors.length === 0, page._qa.errors.join("; ").slice(0, 200));
await page.close();
await browser.close();
const passed = results.filter((r) => r.pass).length;
console.log(`\n=== ${passed}/${results.length} checks passed ===`);
if (passed !== results.length) {
  console.log("FAILURES:\n" + results.filter((r) => !r.pass).map((r) => `- ${r.name} ${r.detail}`).join("\n"));
  process.exit(1);
}
