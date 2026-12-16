import { execFileSync } from "node:child_process";
import { createServer } from "node:http";
import { dirname, extname, join, resolve } from "node:path";
import { readFile, stat, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const root = resolve("dist");
const outDir = resolve("public");
const port = 4329;
const origin = `http://127.0.0.1:${port}`;

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".xml": "application/xml; charset=utf-8",
};

async function resolveFile(urlPath) {
  const decodedPath = decodeURIComponent(urlPath.split("?")[0]);
  const safePath = decodedPath.replace(/^\/+/, "");
  const requested = resolve(root, safePath);

  if (!requested.startsWith(root)) {
    return null;
  }

  try {
    const fileStat = await stat(requested);
    if (fileStat.isFile()) return requested;
    if (fileStat.isDirectory()) return join(requested, "index.html");
  } catch {
    return join(requested, "index.html");
  }
}

function createStaticServer() {
  return createServer(async (req, res) => {
    try {
      const filePath = await resolveFile(req.url ?? "/");
      if (!filePath) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
      }

      const body = await readFile(filePath);
      res.writeHead(200, {
        "content-type":
          mimeTypes[extname(filePath)] ?? "application/octet-stream",
      });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  });
}

async function listen(server) {
  await new Promise((resolveListen) =>
    server.listen(port, "127.0.0.1", resolveListen),
  );
}

async function ensureChromium() {
  try {
    const browser = await chromium.launch();
    await browser.close();
    return;
  } catch (error) {
    if (!String(error).includes("Executable doesn't exist")) {
      throw error;
    }
  }

  console.log("Installing Playwright Chromium...");
  const cli = join(scriptDir, "../node_modules/playwright/cli.js");
  execFileSync(process.execPath, [cli, "install", "chromium"], {
    stdio: "inherit",
  });
}

async function printResume(page, locale, path, output) {
  const source = await readFile(
    resolve("src/content/resume", locale + ".md"),
    "utf8",
  );
  const markdown = source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n+/, "");
  await writeFile(join(outDir, output + ".md"), markdown);
  await page.goto(`${origin}${path}`, { waitUntil: "networkidle" });
  await page.pdf({
    path: join(outDir, output + ".pdf"),
    format: "A4",
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate: `<div style="display:flex;justify-content:space-between;width:100%;margin:0 12mm;font:9px sans-serif;color:#54646b">
      <span>${locale === "zh" ? "陈尚千" : "Shangqian Chen"} · hi@emm.sh</span>
      <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
    </div>`,
    margin: {
      top: "12mm",
      right: "12mm",
      bottom: "12mm",
      left: "12mm",
    },
  });
}

const server = createStaticServer();
await listen(server);

await ensureChromium();
const browser = await chromium.launch();
const page = await browser.newPage();

try {
  await printResume(page, "zh", "/resume/", "resume");
  await printResume(page, "en", "/resume/en/", "resume-en");
} finally {
  await browser.close();
  server.close();
}
