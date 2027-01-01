/** Prints the /company-profile page to the PDF that visitors download. Run `npm run build` first. */
import { execFile, spawn } from "node:child_process";
import { once } from "node:events";
import { promisify } from "node:util";
import { companyProfilePath } from "../src/config/site.ts";

const PORT = 4173;
const PAGE_URL = `http://localhost:${PORT}/company-profile`;
const START_TIMEOUT_MS = 20_000;
const PRINT_TIMEOUT_MS = 60_000;
const chrome = process.env.CHROME_PATH ?? "google-chrome";
const output = `public${companyProfilePath}`;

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

try {
  await Promise.race([waitForPage(), serverExit]);
  await promisify(execFile)(
    chrome,
    ["--headless", "--no-pdf-header-footer", "--virtual-time-budget=10000", `--print-to-pdf=${output}`, PAGE_URL],
    { timeout: PRINT_TIMEOUT_MS },
  );
  console.log(`Saved ${output}`);
} finally {
  serverExit.catch(() => {});
  server.kill();
}
