/** Prints the /company-profile page to the PDF that visitors download. Run `npm run build` first. */
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { companyProfilePath } from "../src/config/site.ts";

const PORT = 4173;
const PAGE_URL = `http://localhost:${PORT}/company-profile`;
const START_TIMEOUT_MS = 20_000;
const PRINT_TIMEOUT_MS = 60_000;
const chrome = process.env.CHROME_PATH ?? "google-chrome";
const output = `public${companyProfilePath}`;
const ghostscript = process.env.GHOSTSCRIPT_PATH ?? "gs";
const COMPRESS_TIMEOUT_MS = 60_000;
const run = promisify(execFile);

async function waitForPage(): Promise<void> {
  const deadline = Date.now() + START_TIMEOUT_MS;
  while (Date.now() < deadline) {
    const response = await fetch(PAGE_URL).catch(() => null);
    if (response?.ok) return;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(`The website did not start on port ${PORT} within ${START_TIMEOUT_MS / 1000} seconds.`);
}

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], {
  stdio: ["ignore", "ignore", "inherit"],
});
const serverExit = once(server, "exit").then(([code]) => {
  throw new Error(`The website stopped early with exit code ${code}. Is port ${PORT} in use, or is the build missing?`);
});

const workDirectory = await mkdtemp(join(tmpdir(), "company-profile-"));
try {
  await Promise.race([waitForPage(), serverExit]);
  const printed = join(workDirectory, "printed.pdf");
  await run(
    chrome,
    ["--headless", "--no-pdf-header-footer", "--virtual-time-budget=10000", `--print-to-pdf=${printed}`, PAGE_URL],
    { timeout: PRINT_TIMEOUT_MS },
  );
  // Chrome embeds photographs at full size. This brings them down to screen resolution for phone downloads.
  await run(
    ghostscript,
    ["-sDEVICE=pdfwrite", "-dPDFSETTINGS=/ebook", "-dCompatibilityLevel=1.4", "-dNOPAUSE", "-dBATCH", "-dQUIET", `-sOutputFile=${output}`, printed],
    { timeout: COMPRESS_TIMEOUT_MS },
  );
  console.log(`Saved ${output}`);
} finally {
  serverExit.catch(() => {});
  server.kill();
  await rm(workDirectory, { recursive: true, force: true });
}
