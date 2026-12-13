import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = process.argv[2] || 'http://localhost:3000';
const route = '/activities/northern-europe/';
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const errors = [];

async function openPage(viewport, hasTouch = false) {
  const page = await browser.newPage({ viewport, hasTouch, reducedMotion: 'reduce' });
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.origin !== new URL(base).origin) {
      errors.push('Unexpected request to ' + url.origin);
    }
  });
  return page;
}

try {
  const desktop = await openPage({ width: 1280, height: 900 });
  await desktop.goto(base + '/?lang=en');
  await desktop.locator('.destination[data-id=northern-europe] .dest-cta').click();
  assert.ok(desktop.url().endsWith(route + '?lang=en'));
  await desktop.locator('.leaflet-overlay-pane path').first().waitFor();
  assert.equal(await desktop.locator('h1').textContent(), 'Topo Noord-Europa • Cito 100');
  assert.equal(await desktop.locator('.topo-pin').count(), 28);
  assert.ok(await desktop.evaluate(async () => {
    const data = await getEuropeGeo();
    const [russia] = data.features.filter(feature => feature.properties.name === 'Russia');
    return russia.geometry.coordinates.flat(2).every(([longitude]) => longitude > 19);
  }), 'Russia borders stay east of 19°E when the map clips antimeridian crossings');

  const filter = desktop.locator('#map-filter-select');
  await filter.selectOption('core');
  assert.equal(await desktop.locator('.topo-pin').count(), 19);
  assert.equal(await desktop.locator('#sidebar-items-list button').count(), 19);
  await filter.selectOption('Plus TOPO');
  assert.equal(await desktop.locator('.topo-pin').count(), 9);
  await desktop.locator('#btn-zoom-2').click();
  await desktop.locator('.leaflet-marker-icon[data-item-id=place-RK]').click();
  assert.equal(await desktop.locator('#info-nl-name').textContent(), 'Reykjavik');
  await desktop.locator('#btn-toggle-hard').click();

  await desktop.locator('#btn-zoom-all').click();
  await filter.selectOption('core');
  await desktop.locator('#btn-mode-find').click();
  assert.equal(await desktop.locator('.quiz-dot:empty').count(), 19);
  const targetId = await desktop.evaluate(() => mapQuizTarget.id);
  await desktop.locator(`.leaflet-marker-icon[data-item-id="${targetId}"]`).press('Enter');
  assert.equal(await desktop.locator('#map-quiz-score').textContent(), '1');
  await desktop.locator('#btn-mode-name').click();
  assert.equal(await desktop.locator('#map-quiz-choices button').count(), 4);
  assert.ok(await desktop.evaluate(() => {
    const coreIds = new Set(itemsInCategory('core').map(item => item.id));
    return [...document.querySelectorAll('#map-quiz-choices button')].every(button => coreIds.has(button.dataset.id));
  }));

  await desktop.locator('[data-tab=vocab]').click();
  assert.deepEqual(await desktop.locator('#full-tables-container tbody td:nth-child(2)').allTextContents(), [
    'IJsland', 'Noorwegen', 'Zweden', 'Finland', 'Rusland', 'Estland', 'Letland', 'Litouwen', 'Denemarken',
    'Oslo', 'Stockholm', 'Helsinki', 'Kopenhagen', 'Sint-Petersburg',
    'Noordelijke IJszee', 'Atlantische Oceaan', 'Noordzee', 'Oostzee', 'Scandinavië',
    'Noordkaap', 'Lapland', 'Jutland', 'Reykjavik', 'Bergen', 'Göteborg', 'Tallinn', 'Riga', 'Vilnius'
  ]);

  await desktop.locator('[data-tab=flashcards]').click();
  await desktop.locator('#fc-cat-select').selectOption('hard');
  await desktop.locator('#fc-front-map .mm-dot').waitFor();
  assert.equal(await desktop.locator('#fc-counter').textContent(), '1 / 1');
  await desktop.locator('#btn-fc-flip').click();
  assert.equal(await desktop.locator('#fc-back-nl').textContent(), 'Reykjavik');

  await desktop.locator('[data-tab=quiz]').click();
  await desktop.locator('#quiz-cat-filter').selectOption('hard');
  await desktop.locator('#wq-map .mm-dot').waitFor();
  await desktop.locator('#btn-qmode-spell').click();
  await desktop.locator('#wq-spell-input').fill('Reykjavík');
  await desktop.locator('#btn-wq-check-spell').click();
  assert.equal(await desktop.locator('#written-quiz-score').textContent(), '1 / 1');
  assert.equal(await desktop.evaluate(() => localStorage.getItem('topo_hard_items_v1')), null);

  await desktop.locator('#back-to-hub').click();
  assert.equal(new URL(desktop.url()).pathname, '/');
  await desktop.goto(base + route + '?lang=en');
  await desktop.locator('.leaflet-overlay-pane path').first().waitFor();
  await desktop.screenshot({ path: 'tools/out/northern-europe-desktop-en.png' });

  const phone = await openPage({ width: 360, height: 800 }, true);
  await phone.goto(base + route + '?lang=he');
  await phone.locator('.leaflet-overlay-pane path').first().waitFor();
  assert.equal(await phone.getAttribute('html', 'dir'), 'rtl');
  assert.ok(await phone.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.ok(await phone.evaluate(() => {
    const map = document.getElementById('leaflet-map').getBoundingClientRect();
    return [...document.querySelectorAll('.topo-pin')].every(pin => {
      const dot = pin.getBoundingClientRect();
      return dot.left >= map.left && dot.top >= map.top && dot.right <= map.right && dot.bottom <= map.bottom;
    });
  }), 'all study locations fit the initial map at phone width');
  await phone.screenshot({ path: 'tools/out/northern-europe-phone-he.png' });

  await phone.locator('#btn-mode-find').tap();
  for (const [index, [id, name]] of [['place-3', 'Helsinki'], ['place-TA', 'Tallinn']].entries()) {
    await phone.evaluate(id => {
      const random = Math.random;
      try {
        Math.random = () => (topoData.findIndex(item => item.id === id) + 0.5) / topoData.length;
        document.getElementById('btn-map-quiz-next').click();
      } finally {
        Math.random = random;
      }
    }, id);
    assert.equal(await phone.locator('#map-quiz-target-main').textContent(), name);
    const dot = phone.locator(`#pin-dom-${id}`);
    // Send a real touch event at the dot's center even if another pin covers it.
    await dot.tap({ position: { x: 14, y: 14 }, force: true });
    assert.equal(await phone.locator('#map-quiz-score').textContent(), String(index + 1), name);
    assert.equal(await phone.locator('#map-quiz-total').textContent(), String(index + 1), name);
  }

  assert.deepEqual(errors, []);
  console.log('PASS  Northern Europe hub link, worksheet names, filters, quizzes, flashcards, spelling and phone map taps');
} finally {
  await browser.close();
}
