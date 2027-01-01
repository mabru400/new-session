// node shoot.cjs [scale] → story.png and sticker-raw.png (transparent)
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), k = +(process.argv[2] || 2);
  await Promise.all([['', 'story.png'], ['#sticker', 'sticker-raw.png']].map(async ([h, out]) => {
    const p = await b.newPage({ viewport: { width: 1080, height: h ? 2200 : 1920 }, deviceScaleFactor: k });
    p.on('pageerror', e => console.log('PAGE', out, e.message)); p.on('requestfailed', r => console.log('MISSING', r.url().slice(-80)));
    await p.goto('file://' + path.resolve(__dirname, 'index.html') + h); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.resolve(__dirname, out), timeout: 120000, omitBackground: true }); }));
  await b.close(); })();
