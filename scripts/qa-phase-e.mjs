import { chromium } from "playwright-core";
import { homedir } from "node:os";
import { join } from "node:path";
import { readdirSync, existsSync } from "node:fs";
const BASE = process.env.BASE_URL ?? "http://localhost:3200";
function chromiumPath(){const root=join(homedir(),".cache/ms-playwright");for(const d of readdirSync(root).sort().reverse())for(const r of["chrome-linux/chrome","chrome-linux64/chrome","chrome-headless-shell-linux64/chrome-headless-shell"]){const p=join(root,d,r);if(existsSync(p))return p;}}
const results=[];const check=(n,p,d="")=>{results.push(Boolean(p));console.log(`${p?"PASS":"FAIL"}  ${n}${d?" — "+d:""}`);};
const browser=await chromium.launch({executablePath:chromiumPath(),args:["--no-sandbox"]});

// widths: overflow, console, images (scroll through for lazy load), sections
for(const w of [320,375,430,768,1024,1440]){
  const page=await browser.newPage({viewport:{width:w,height:900}});
  const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
  await page.goto(BASE,{waitUntil:"load"});
  await page.evaluate(async()=>{document.documentElement.style.scrollBehavior='auto';for(let y=0;y<document.body.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,160));}scrollTo(0,document.body.scrollHeight);await new Promise(r=>setTimeout(r,600));scrollTo(0,0);});
  await page.waitForLoadState('networkidle').catch(()=>{});
  await page.waitForTimeout(1200);
  const m=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,h1:document.querySelectorAll("h1").length,
    imgs:[...document.images].map(i=>({ok:i.complete&&i.naturalWidth>0,alt:i.alt})),
    sections:["home","about","why-us","facilities","programs","trainers","membership","gallery","testimonials","faq","trial","contact"].filter(id=>document.getElementById(id)).length}));
  check(`${w}px no overflow`,m.sw<=m.iw,`scrollWidth=${m.sw} inner=${m.iw}`);
  check(`${w}px no console errors`,errors.length===0,errors.join(";").slice(0,200));
  check(`${w}px images load`,m.imgs.every(i=>i.ok),`${m.imgs.filter(i=>i.ok).length}/${m.imgs.length}`);
  check(`${w}px single H1 + 12 sections`,m.h1===1&&m.sections===12,`sections=${m.sections}`);
  if(w===1440)await page.screenshot({path:"docs/screenshots/phase-e-desktop.png",fullPage:true});
  if(w===375)await page.screenshot({path:"docs/screenshots/phase-e-mobile.png",fullPage:true});
  await page.close();
}

const page=await browser.newPage({viewport:{width:1280,height:900}});
const errors=[];page.on("console",m=>{if(m.type()==="error")errors.push(m.text());});page.on("pageerror",e=>errors.push(String(e)));
await page.goto(BASE,{waitUntil:"load"});

// program modal
await page.locator("#programs").scrollIntoViewIfNeeded();
await page.getByRole("button",{name:/Learn More/}).first().click();await page.waitForTimeout(300);
check("program modal opens",await page.getByRole("dialog").isVisible());
check("modal focus inside",await page.evaluate(()=>document.querySelector("[role=dialog]")?.contains(document.activeElement)));
check("modal scroll lock",await page.evaluate(()=>document.body.style.overflow==="hidden"));
await page.keyboard.press("Escape");await page.waitForTimeout(300);
check("modal Escape closes + focus returns",!(await page.getByRole("dialog").count())&&await page.evaluate(()=>document.activeElement?.textContent?.includes("Learn More")));
// modal CTA preselects program
await page.getByRole("button",{name:/Learn More/}).nth(1).click();await page.waitForTimeout(300);
await page.getByRole("button",{name:/Book a Free Trial/}).click();await page.waitForTimeout(1100);
check("modal CTA preselects Weight Loss",await page.locator("#trial-program").inputValue()==="Weight Loss",await page.locator("#trial-program").inputValue());

// membership CTA preselects plan
await page.locator("#membership").scrollIntoViewIfNeeded();
await page.getByRole("button",{name:/Choose Premium/}).click();await page.waitForTimeout(1100);
check("membership CTA shows Premium interest",await page.locator("#trial").getByText(/Membership interest:/).isVisible()&&await page.locator("#trial").getByText("Premium",{exact:true}).first().isVisible());

// FAQ accordion
await page.locator("#faq").scrollIntoViewIfNeeded();
const faqBtn=page.getByRole("button",{name:/Can I book a trial/});
await faqBtn.click();await page.waitForTimeout(250);
check("FAQ expands aria",await faqBtn.getAttribute("aria-expanded")==="true"&&await page.locator("#faq-panel-2").isVisible());
await faqBtn.click();await page.waitForTimeout(250);
check("FAQ collapses",await faqBtn.getAttribute("aria-expanded")==="false");

// lightbox
await page.locator("#gallery").scrollIntoViewIfNeeded();await page.waitForTimeout(400);
await page.getByRole("button",{name:/Open gallery image: Deadlift/}).click();await page.waitForTimeout(400);
check("lightbox opens 1/8",await page.getByText("1 / 8").isVisible());
await page.keyboard.press("ArrowRight");await page.waitForTimeout(250);
check("lightbox arrow next 2/8",await page.getByText("2 / 8").isVisible());
await page.getByRole("button",{name:"Previous image"}).click();await page.waitForTimeout(250);
check("lightbox prev 1/8",await page.getByText("1 / 8").isVisible());
check("lightbox scroll lock",await page.evaluate(()=>document.body.style.overflow==="hidden"));
await page.keyboard.press("Escape");await page.waitForTimeout(300);
check("lightbox Escape closes",!(await page.locator("[data-lightbox]").count()));

// form validation
await page.locator("#trial").scrollIntoViewIfNeeded();
await page.getByRole("button",{name:"Request Free Trial"}).click();await page.waitForTimeout(300);
const errCount=await page.locator("#trial [id$='-error']").count();
check("empty form errors",errCount>=5,`errors=${errCount}`);
check("first error focused",await page.evaluate(()=>document.activeElement?.id==="trial-name"));
await page.fill("#trial-name","Test User");await page.fill("#trial-email","not-an-email");await page.fill("#trial-phone","12345");
await page.selectOption("#trial-program","Strength Training");
const past=new Date(Date.now()-86400000).toISOString().slice(0,10);
await page.fill("#trial-date",past);await page.selectOption("#trial-experience","some-experience");
await page.getByRole("button",{name:"Request Free Trial"}).click();await page.waitForTimeout(300);
check("bad email rejected",await page.locator("#trial-email-error").isVisible());
check("bad phone rejected",await page.locator("#trial-phone-error").isVisible());
check("past date rejected",await page.locator("#trial-date-error").isVisible());
const future=new Date(Date.now()+3*86400000).toISOString().slice(0,10);
await page.fill("#trial-email","test@example.com");await page.fill("#trial-phone","+92 300 1234567");await page.fill("#trial-date",future);
await page.getByRole("button",{name:"Request Free Trial"}).click();await page.waitForTimeout(400);
check("+92 valid → demo-only success",await page.getByText(/nothing was sent and your trial is not booked/).isVisible());
await page.getByRole("button",{name:"Send Another Request"}).click();await page.waitForTimeout(300);
check("reset returns form",await page.locator("#trial-name").isVisible()&&await page.locator("#trial-name").inputValue()==="");
await page.fill("#trial-name","Second User");await page.fill("#trial-email","second@example.com");await page.fill("#trial-phone","0300 1234567");
await page.selectOption("#trial-program","Beginner Fitness");await page.fill("#trial-date",future);await page.selectOption("#trial-experience","complete-beginner");
await page.getByRole("button",{name:"Request Free Trial"}).click();await page.waitForTimeout(400);
check("03xx valid → success",await page.getByText(/Demo Only/).isVisible());
check("no console errors interactions",errors.length===0,errors.join(";").slice(0,200));
await page.close();

// hours mocked: Monday 10:00 open; Sunday 21:00 closed opens tomorrow 6AM; Saturday 05:00 closed opens today
for(const [label,iso,expect] of [["Mon 10:00 open","2026-12-21T10:00:00","Open now"],["Sun 21:00 closed","2026-12-20T21:00:00","opens tomorrow at 6:00 AM"],["Sat 05:00 closed","2026-12-26T05:00:00","opens today at 6:00 AM"]]){
  const ctx=await browser.newContext({viewport:{width:1280,height:900}});
  const p=await ctx.newPage();
  await p.clock.install({time:new Date(iso)});
  await p.goto(BASE+"#contact",{waitUntil:"load"});await p.waitForTimeout(600);
  const txt=await p.locator("#contact").innerText();
  check(`hours ${label}`,txt.toLowerCase().includes(expect.toLowerCase())&&txt.toLowerCase().includes("today"),expect+" | "+txt.split("\n").filter(l=>/open|closed|today/i.test(l)).join(" / ").slice(0,160));
  await ctx.close();
}

// legal routes + anchors resolve
for(const path of ["/privacy","/terms"]){
  const p=await browser.newPage();const resp=await p.goto(BASE+path,{waitUntil:"load"});
  check(`${path} 200`,resp.status()===200);await p.close();
}
const p2=await browser.newPage({viewport:{width:1280,height:900}});
await p2.goto(BASE,{waitUntil:"load"});
const dead=await p2.evaluate(()=>[...document.querySelectorAll("a[href^='#']")].map(a=>a.getAttribute("href")).filter(h=>h.length>1&&!document.querySelector(h)));
check("all internal anchors resolve",dead.length===0,dead.join(","));
await p2.close();

await browser.close();
console.log(`\n${results.filter(Boolean).length}/${results.length} passed`);
process.exit(results.every(Boolean)?0:1);
