import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync } from "node:fs";
const BASE = process.env.BASE_URL ?? "http://localhost:3200";
function chromiumPath(){const root=join(homedir(),".cache/ms-playwright");for(const d of readdirSync(root).sort().reverse())for(const r of["chrome-linux/chrome","chrome-linux64/chrome","chrome-headless-shell-linux64/chrome-headless-shell"]){const p=join(root,d,r);if(existsSync(p))return p;}}
const results=[];const check=(n,p,d="")=>{results.push(p);console.log(`${p?"PASS":"FAIL"}  ${n}${d?" — "+d:""}`);};
const browser=await chromium.launch({executablePath:chromiumPath(),args:["--no-sandbox"]});
for(const w of [320,375,430,768,1024,1440]){
  const page=await browser.newPage({viewport:{width:w,height:900}});
  const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(BASE,{waitUntil:"load"});await page.waitForTimeout(2600);
  const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,h1:document.querySelectorAll("h1").length,imgs:[...document.images].map(i=>({ok:i.complete&&i.naturalWidth>0,alt:i.alt}))}));
  check(`${w}px no overflow`,m.sw<=m.iw,`scrollWidth=${m.sw} inner=${m.iw}`);
  check(`${w}px no console errors`,errors.length===0,errors.join(";"));
  check(`${w}px images load`,m.imgs.every(i=>i.ok),`${m.imgs.filter(i=>i.ok).length}/${m.imgs.length}`);
  check(`${w}px single H1`,m.h1===1);
  if(w===1440)await page.screenshot({path:"docs/screenshots/phase-d-desktop.png",fullPage:true});
  if(w===375)await page.screenshot({path:"docs/screenshots/phase-d-mobile.png",fullPage:true});
  await page.close();
}
// mobile menu + active nav
const page=await browser.newPage({viewport:{width:375,height:800}});
await page.goto(BASE,{waitUntil:"load"});
await page.getByRole("button",{name:"Open navigation menu"}).click();
check("mobile menu opens",await page.locator("#mobile-menu").isVisible());
await page.keyboard.press("Escape");await page.waitForTimeout(200);
check("Escape closes menu",!(await page.locator("#mobile-menu").count()));
await page.getByRole("button",{name:"Open navigation menu"}).click();
await page.locator("#mobile-menu a[href='#about']").click();await page.waitForTimeout(900);
check("close on select + about reached",!(await page.locator("#mobile-menu").count())&&(await page.evaluate(()=>scrollY))>200);
await page.close();
const desk=await browser.newPage({viewport:{width:1440,height:900}});
await desk.goto(BASE+"#about",{waitUntil:"load"});await desk.waitForTimeout(800);
const active=await desk.evaluate(()=>document.querySelector("nav[aria-label='Primary'] a[aria-current='true']")?.textContent?.trim());
check("active nav = About at #about",active==="About",String(active));
await browser.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} passed`);
process.exit(results.every(Boolean)?0:1);
