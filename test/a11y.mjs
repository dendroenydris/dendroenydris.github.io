// Opens the built pages in Chrome, runs axe (WCAG 2.2 A and AA) and checks the behaviour axe cannot see.
import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";

const axe = await readFile("node_modules/axe-core/axe.min.js", "utf8");
const browser = await puppeteer.launch({ channel: "chrome", args: ["--allow-file-access-from-files", "--no-sandbox"] });
const problems = [];

async function scan(page, name) {
  await new Promise(r => setTimeout(r, 400));   // let transitions end
  const found = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] }));
  for (const v of found.violations) problems.push(`${name}: ${v.id} (${v.impact}) ${v.nodes.map(n => n.target).join(", ")}`);
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const tight = await page.$$eval(".date > [aria-hidden]", all => all.filter(d => d.lastElementChild.getBoundingClientRect().right > d.closest("li").children[1].getBoundingClientRect().left - 6).length);
  if (tight) problems.push(`${name}: ${tight} dates run into the text beside them`);
  if (wide > 0) problems.push(`${name}: scrolls sideways by ${wide}px`);
}

try {
  for (const file of ["research/index.html", "work/index.html"]) {
    for (const width of [1440, 1024, 390, 320]) {
      const page = await browser.newPage(), name = `${file} ${width}`;
      page.on("pageerror", e => problems.push(`${name}: ${e.message}`));
      page.on("requestfailed", r => problems.push(`${name}: could not load ${r.url()}`));
      await page.setViewport({ width, height: 900 });
      await page.goto(pathToFileURL(`dist/${file}`).href, { waitUntil: "load" });
      await page.evaluate(axe);
      await scan(page, name);

      // keyboard: Enter opens a project and moves into the panel, Escape goes back
      const target = '.entry [data-id="compress"]';
      await page.focus(target);
      await page.keyboard.press("Enter");
      assert.equal(await page.evaluate(() => document.activeElement.id), "panel", name);
      assert.equal(await page.$eval("#p-compress", a => a.hidden), false, name);
      assert.equal(await page.$$eval("#panel article:not([hidden])", a => a.length), 1, name);
      if (await page.$(".more")) await page.$eval(".more", b => b.click());
      await scan(page, `${name} opened`);
      await page.keyboard.press("Escape");
      assert.equal(await page.evaluate(() => document.activeElement.dataset.id), "compress", name);
      await page.close();
    }
  }
} finally { await browser.close(); }

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log("accessibility: no problems found");
