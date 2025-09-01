// scripts/capture.js
const fs = require("fs");
const path = require("path");
const puppeteer = require("puppeteer");

const HOST = process.env.SITE_ORIGIN || "http://localhost:3000";
const routes = ["/", "/projects", "/live/web1", "/live/web2", "/live/web3", "/live/web4"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function run() {
  const outDir = path.join(process.cwd(), "screenshots");
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);

  const browser = await puppeteer.launch({
    headless: true, // v22+: true/false (fără "new")
    defaultViewport: { width: 1440, height: 900, deviceScaleFactor: 1 },
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  const page = await browser.newPage();

  for (const route of routes) {
    const url = `${HOST}${route}`;
    console.log("→ Capturing", url);

    await page.goto(url, { waitUntil: "networkidle0", timeout: 0 });

    // mic scroll ca să forțăm încărcarea elementelor lazy (dacă există)
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await sleep(300);

    const safe = route === "/" ? "home" : route.replace(/\//g, "_").replace(/^_/, "");
    await page.screenshot({ path: path.join(outDir, `${safe}.png`), fullPage: true });
  }

  await browser.close();
  console.log("✔ Screenshots saved to /screenshots");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
