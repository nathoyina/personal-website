import { mkdir } from "fs/promises";
import path from "path";
import puppeteer from "puppeteer";
import { projects, type Project } from "../data/projects";

const OUTPUT_DIR = path.join(process.cwd(), "public", "projects");
const VIEWPORT = { width: 1200, height: 750 };

const CHROME_PATH =
  process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : undefined;

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function captureScreenshot(
  url: string,
  outputPath: string,
  steps: Project["captureSteps"] = [],
) {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: CHROME_PATH,
  });
  try {
    const page = await browser.newPage();
    await page.setViewport(VIEWPORT);
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
    // 3D and realtime demos may never go idle, so a timeout here is fine.
    await page.waitForNetworkIdle({ concurrency: 2, timeout: 10000 }).catch(() => {});
    await wait(2000);
    for (const label of steps) {
      await page.locator(`button ::-p-text(${label})`).click();
      await wait(1500);
    }
    if (steps.length > 0) {
      await wait(3000);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    await page.screenshot({ path: outputPath, type: "png" });
    console.log(`✓ Captured ${outputPath}`);
  } finally {
    await browser.close();
  }
}

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const slugs = process.argv.slice(2);
  const unknown = slugs.filter((slug) => !projects.some((p) => p.slug === slug));
  if (unknown.length > 0) {
    throw new Error(`Unknown project slug: ${unknown.join(", ")}`);
  }

  for (const project of projects) {
    if (!project.demoUrl) continue;
    if (slugs.length > 0 && !slugs.includes(project.slug)) continue;
    const outputPath = path.join(OUTPUT_DIR, `${project.slug}.png`);
    try {
      await captureScreenshot(project.demoUrl, outputPath, project.captureSteps);
    } catch (err) {
      console.error(`✗ Failed ${project.slug}:`, err);
    }
  }
}

main();
