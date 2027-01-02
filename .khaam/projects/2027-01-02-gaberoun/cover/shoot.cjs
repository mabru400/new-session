const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 2 });
  p.on('pageerror', e => console.log('PAGE', e.message)); p.on('requestfailed', r => console.log('MISSING', r.url().slice(-80)));
  await p.goto('file://' + path.resolve(__dirname, 'index.html')); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => window.__cover(1.3)); await p.waitForTimeout(1500);
  await p.screenshot({ path: path.resolve(__dirname, 'cover.png'), timeout: 120000 }); await b.close(); })();
