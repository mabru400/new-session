// the lettering used on the props, in the channel's own font, as white-on-black masks
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => {
  const root = path.resolve(__dirname, '..'), out = root + '/cache/masks'; fs.mkdirSync(out, { recursive: true });
  const T = [['cover', 'دفتر فضول', 260], ['lion', 'أسد الصحرا', 220], ['year', '١٨٥٨', 520], ['libya', 'ليبيا', 260], ['bengh', 'بنغازي', 200],
    ['sea', 'البحر المتوسط', 200], ['egypt', 'مصر', 200], ['janz', 'زاوية جنزور', 260], ['tobr', 'طبرق', 260]];
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2600, height: 1400 } });
  const font = fs.readFileSync(root + '/assets/fonts/display.ttf').toString('base64');
  await p.setContent(`<style>@font-face{font-family:D;src:url(data:font/ttf;base64,${font});font-weight:100 900}body{margin:0;background:#000;color:#fff;font-family:D;font-weight:700}
    div{display:inline-block;padding:120px 90px;white-space:nowrap;direction:rtl;line-height:1.5;background:#000}</style><div id=x>ا</div>`);
  await p.evaluate(() => document.fonts.load('700 100px D', 'دفتر')); await p.evaluate(() => document.fonts.ready);
  for (const [n, s, z] of T) { await p.evaluate(([s, z]) => { const x = document.getElementById('x'); x.style.fontSize = z + 'px'; x.textContent = s; }, [s, z]); await (await p.$('#x')).screenshot({ path: `${out}/${n}.png` }); }
  await b.close();
})();
