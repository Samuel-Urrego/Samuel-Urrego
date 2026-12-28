// Renders assets/banner/banner.html to a crisp 2x PNG using a local
// Chromium-based browser (Edge or Chrome) in headless mode.
// Usage: node assets/banner/render.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..', '..');
const input = join(here, 'banner.html');
const output = join(repoRoot, 'banner.png');

const candidates = [
  process.env.BROWSER_BIN,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error('No Chromium-based browser found. Set BROWSER_BIN to chrome/msedge.');
  process.exit(1);
}

const profile = mkdtempSync(join(tmpdir(), 'banner-render-'));
const args = [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--force-device-scale-factor=2',
  '--window-size=1280,320',
  `--user-data-dir=${profile}`,
  `--screenshot=${output}`,
  pathToFileURL(input).href,
];
const res = spawnSync(browser, args, { encoding: 'utf8', timeout: 90000 });
rmSync(profile, { recursive: true, force: true });

if (res.error) {
  console.error(res.error.message);
  process.exit(1);
}
if (!existsSync(output)) {
  console.error('Browser did not write banner.png', res.stderr);
  process.exit(1);
}
console.log(`banner.png written (${statSync(output).size} bytes) via ${browser}`);
