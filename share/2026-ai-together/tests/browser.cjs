// Install playwright locally for development, or point PLAYWRIGHT_MODULE at an existing installation.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const base = process.env.DECK_URL || 'http://127.0.0.1:8873/';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce',
    permissions: ['clipboard-read', 'clipboard-write']
  });
  const page = await context.newPage();
  const errors = [], layouts = [], tests = [], mobileResults = [];
  const monitor = p => {
    p.on('pageerror', e => errors.push(String(e)));
    p.on('console', m => { if (['error', 'warning'].includes(m.type())) errors.push(m.type() + ': ' + m.text()); });
  };
  monitor(page);
  function check(name, condition) {
    tests.push({ name, pass: Boolean(condition) });
    if (!condition) console.log('FAIL', name);
  }
  async function boot(p, url) {
    await p.goto(url);
    await p.waitForFunction(() => window.DECK_APP);
  }
  async function settle(p = page) {
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  }
  async function jump(n) {
    await page.evaluate(n => DECK_APP.jumpTo(n, false), n);
    await settle();
  }
  async function layout(label) {
    const metrics = await page.evaluate(() => {
      const s = document.querySelector('section.present');
      const c = s.querySelector('.slide-content');
      const foot = s.querySelector('.slide-source').getBoundingClientRect();
      const visible = [...c.querySelectorAll('*')].filter(e =>
        e.getClientRects().length && getComputedStyle(e).position !== 'absolute' &&
        !e.closest('#prompt-preview') && !(e instanceof SVGElement));
      const bottom = Math.max(...visible.map(e => e.getBoundingClientRect().bottom));
      const right = Math.max(...visible.map(e => e.getBoundingClientRect().right));
      return { id: s.id, width: innerWidth, height: innerHeight,
        overlap: Math.round(bottom - foot.top), right: Math.round(right - innerWidth),
        scrollY: c.scrollHeight - c.clientHeight };
    });
    if (metrics.overlap > 3 || metrics.right > 3) layouts.push({ label, ...metrics });
  }
  await boot(page, base);
  for (const [width, height] of [[1920, 1080], [1600, 900], [1366, 768]]) {
    await page.setViewportSize({ width, height });
    for (let n = 0; n < 30; n++) {
      await jump(n);
      await layout('default');
      if (width === 1366 && [5, 11, 12, 13, 14, 15, 19, 20, 28, 29].includes(n)) {
        await page.screenshot({ path: path.join(__dirname, `page-${String(n + 1).padStart(2, '0')}.png`) });
      }
    }
  }

  await jump(5);
  await page.click('#token-next');
  check('token-step', await page.locator('#token-output').textContent() === '自动化');
  for (let n = 0; n < 5; n++) await page.click('#token-next');
  check('public-quote-exact', await page.locator('#token-output').textContent() === '自动化止于草稿箱，正式发布由人在后台人工确认。');
  await layout('full-public-quote');
  await page.selectOption('#token-context', 'method');
  check('token-context-reset', await page.locator('#token-output').textContent() === '');
  await page.click('#token-next');
  check('token-context-value', await page.locator('#token-output').textContent() === '结构');
  for (let n = 0; n < 3; n++) await page.click('#token-next');
  check('token-stops-at-end', await page.locator('#token-next').isDisabled());
  await layout('all-tokens');
  await page.click('#token-reset');

  await jump(8);
  for (let n = 0; n < 5; n++) {
    await page.click(`[data-stage="${n}"]`);
    await layout(`agent-stage-${n}`);
  }
  await page.click('[data-stage="3"]');
  check('agent-action-explanation', (await page.locator('#agent-explain').textContent()).startsWith('行动'));

  await jump(11);
  for (const el of await page.locator('.prompt-toggle').all()) await el.check();
  await layout('all-prompt-parts');
  await page.click('#copy-prompt');
  check('clipboard-exact', await page.evaluate(async () =>
    await navigator.clipboard.readText() === document.querySelector('#prompt-preview').textContent.trim()));
  check('prompt-scroll-accessible', await page.locator('#prompt-preview').evaluate(e =>
    e.scrollHeight <= e.clientHeight + 1 || ['auto', 'scroll'].includes(getComputedStyle(e).overflowY)));
  await page.screenshot({ path: path.join(__dirname, 'page-12-expanded.png') });

  await jump(13);
  for (const kind of ['source', 'layout', 'version', 'publish']) {
    await page.click(`[data-evidence="${kind}"]`);
    await page.click(`[data-evidence-panel="${kind}"] .reveal-evidence`);
    check(`evidence-${kind}`, await page.locator(`[data-evidence-panel="${kind}"] .hidden-answer`).isVisible());
    await layout(`evidence-${kind}-expanded`);
  }
  check('evidence-tab-isolation', !await page.locator('[data-evidence-panel="layout"]').isVisible());
  await page.screenshot({ path: path.join(__dirname, 'page-14-expanded.png') });

  await jump(14);
  await page.click('[data-fact="unknown"]');
  check('fact-highlight', await page.locator('[data-kind="unknown"]').evaluate(e => e.classList.contains('is-highlighted')));
  await jump(19);
  await page.click('[data-copy-target="method-card-text"]');
  check('method-card-clipboard', await page.evaluate(async () =>
    await navigator.clipboard.readText() === document.querySelector('#method-card-text').textContent.trim()));

  await jump(20);
  for(const [key,word] of [['prepare','准备'],['draft','生成'],['review','核验'],['rework','返工']]){
    await page.click(`[data-cost="${key}"]`);
    check(`cost-${key}`, (await page.locator('#cost-detail').textContent()).startsWith(word));
    await layout(`cost-${key}`);
  }
  check('cost-no-invented-numbers', !/[0-9％%]/.test(await page.locator('#s21 .slide-content').textContent()));
  await page.keyboard.press('ArrowRight');
  check('focused-button-does-not-turn-page', await page.evaluate(() => DECK_APP.getState().current === 20));

  await jump(23);
  for (const risk of ['draft', 'send', 'sensitive']) {
    await page.click(`[data-risk="${risk}"]`);
    await layout(`risk-${risk}`);
  }
  await page.click('[data-risk="send"]');
  check('risk-confirmation', (await page.locator('#risk-result').textContent()).includes('人工确认'));
  await page.click('#btn-menu');
  check('menu-count', await page.locator('#menu-content .menu-item').count() === 30);
  await page.keyboard.press('ArrowRight');
  check('dialog-no-turn', await page.evaluate(() => DECK_APP.getState().current === 23));
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('#menu-dialog').open && document.activeElement.id === 'btn-menu');
  check('dialog-focus', await page.evaluate(() => document.activeElement.id === 'btn-menu'));

  await page.click('#btn-notes');
  check('notes-current', (await page.locator('#notes-content').textContent()).includes('能力、权限'));
  await page.keyboard.press('Escape');
  // A dialog close event restores focus asynchronously. Wait for it before testing global keys.
  await page.waitForFunction(() => !document.querySelector('#notes-dialog').open && document.activeElement.id === 'btn-notes');
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('Home');
  check('home-key', await page.evaluate(() => DECK_APP.getState().current === 0));
  await page.keyboard.press('End');
  check('end-key', await page.evaluate(() => DECK_APP.getState().current === 29));
  await page.keyboard.press('ArrowLeft');
  check('previous-key', await page.evaluate(() => DECK_APP.getState().current === 28));
  await page.keyboard.press(' ');
  check('space-key', await page.evaluate(() => DECK_APP.getState().current === 29));

  await page.click('#btn-reading');
  check('reading-toggle', await page.evaluate(() => document.body.classList.contains('reading')));
  await page.click('#btn-reading');
  check('presentation-toggle', await page.evaluate(() => !document.body.classList.contains('reading')));
  check('images-loaded', await page.evaluate(() => [...document.querySelectorAll('img')].every(x => x.complete && x.naturalWidth > 0)));
  check('cost-stages-ready', await page.evaluate(() => DECK_APP.getState().costReady));
  check('reduced-motion', await page.evaluate(() => DECK_APP.getState().reducedMotion));
  await page.click('#btn-motion');
  check('motion-opt-in', await page.evaluate(() => !DECK_APP.getState().reducedMotion && document.body.classList.contains('motion-enabled')));
  await page.click('#btn-motion');
  await boot(page, new URL('#/s14', base).href);
  check('hash-restore', await page.evaluate(() => DECK_APP.getState().current === 13));

  for (const width of [390, 768]) {
    const mobile = await context.newPage();
    monitor(mobile);
    await mobile.setViewportSize({ width, height: 844 });
    await boot(mobile, base);
    if (width === 390) check('mobile-default-reading', await mobile.evaluate(() => document.body.classList.contains('reading')));
    else await mobile.evaluate(() => DECK_APP.setReading(true));
    const metrics = await mobile.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
      slides: document.querySelectorAll('section.slide').length }));
    mobileResults.push(metrics);
    check(`reading-${width}-no-page-overflow`, metrics.scrollWidth <= width + 1);
    if (width === 390) {
      await mobile.screenshot({ path: path.join(__dirname, 'mobile-cover.png') });
      await mobile.evaluate(() => DECK_APP.jumpTo(20, false));
      await settle(mobile);
      check('mobile-cost-cards-accessible', await mobile.locator('.cost-stage').evaluateAll(items => items.length===4 && items.every(e => {const r=e.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth;})));
      await mobile.screenshot({ path: path.join(__dirname, 'mobile-cost.png') });
    }
    await mobile.close();
  }

  for (const name of ['大纲.md', '文档说明.md', '案例说明.md', '来源与阅读索引.md']) {
    const response = await context.request.get(new URL(name, base).href);
    check(`download-${name}`, response.ok() && (await response.text()).length > 300);
  }
  const offline = await context.newPage();
  monitor(offline);
  const external = [];
  offline.on('request', request => { if (/^https?:/.test(request.url())) external.push(request.url()); });
  await boot(offline, pathToFileURL(path.resolve(__dirname, '../index.html')).href);
  await offline.evaluate(() => DECK_APP.jumpTo(20, false));
  check('offline-file-mode', await offline.evaluate(() => DECK_APP.getState().costReady && DECK_APP.getState().total === 30));
  check('no-render-network-dependencies', external.length === 0);
  await offline.close();

  const results = { browser: browser.version(), desktop: [[1920, 1080], [1600, 900], [1366, 768]],
    layouts, mobile: mobileResults, tests, errors };
  fs.writeFileSync(path.join(__dirname, 'browser-results.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
  if (layouts.length || errors.length || tests.some(x => !x.pass)) process.exitCode = 1;
})().catch(error => { console.error(error); process.exitCode = 1; });
