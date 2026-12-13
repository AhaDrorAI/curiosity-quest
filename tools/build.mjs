// Builds the publishable site into dist/.
//   npm run build            -> everything (map data, illustrations, CSS, share image, dist/)
// Netlify publishes dist/ (see netlify.toml).
import { cpSync, rmSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const SITE_URL = process.env.SITE_URL || 'https://curiosity-quest-kids.netlify.app';
const run = (cmd) => execSync(cmd, { cwd: root, stdio: 'inherit' });

run('node tools/build-geo.mjs');
run('node tools/build-illustrations.mjs');
run('npx tailwindcss -c tools/tailwind.config.cjs -i tools/tailwind.input.css -o site/activities/western-europe/app.css --minify');

// Share image (1200x630) rendered from tools/og.html with a real browser, so fonts match the site.
// Optional: if no browser is available (e.g. a hosting build server), the committed og-image.png is kept.
// Browser: $CHROME_PATH if set, otherwise Playwright's own Chromium (`npx playwright install chromium`).
if (process.env.SKIP_OG_IMAGE) {
  console.log('Share image: skipped (SKIP_OG_IMAGE set), keeping site/assets/img/og-image.png');
} else {
  try {
    const { chromium } = await import('playwright');
    const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto('file://' + join(root, 'tools/og.html'), { waitUntil: 'networkidle' });
    await page.screenshot({ path: join(root, 'site/assets/img/og-image.png') });
    await browser.close();
    console.log('Share image: rendered');
  } catch (err) {
    console.warn(`Share image: no browser available (${err.message.split('\n')[0]}); keeping the existing og-image.png`);
  }
}

// Copy site/ -> dist/ and fill in the public address where pages need an absolute URL
rmSync(join(root, 'dist'), { recursive: true, force: true });
cpSync(join(root, 'site'), join(root, 'dist'), { recursive: true });
const walk = (dir) => readdirSync(dir).flatMap((f) => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const [topoHead, topoBody] = readFileSync(join(root, 'tools/topo.html'), 'utf8').split('<!-- topo:body -->\n');
for (const file of walk(join(root, 'dist')).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const built = html
    .replaceAll('__SITE_URL__', () => SITE_URL)
    .replace('<!-- topo:head -->\n', () => topoHead)
    .replace('<!-- topo:body -->\n', () => topoBody);
  if (built !== html) writeFileSync(file, built);
}
console.log(`Built dist/ for ${SITE_URL}`);
