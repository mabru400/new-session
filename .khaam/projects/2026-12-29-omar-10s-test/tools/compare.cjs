// ورقة المقارنة: القديم (v3) فوق والجديد تحت، نفس الثواني، من اليمين لليسار
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), R = path.resolve(__dirname, '..');
(async () => {
  const T = [['0', '«تعرفوا الشيخ…»'], ['1.75', '«العشرة دينار»'], ['4.35', '«أسد الصحرا»'], ['7.15', '«سنة ١٨٥٨»'], ['9.8', '«زاوية جنزور»']], u = f => 'file://' + path.join(R, f);
  const row = (n, f) => `<div class="r"><div class="n">${n}</div>${T.map((t, i) => `<img src="${u(f(t[0], i))}">`).join('')}</div>`;
  const html = `<meta charset="utf-8"><style>@font-face{font-family:D;src:url("${u('assets/fonts/display.ttf')}")}body{margin:0;background:#1a1410;color:#fffaf0;font-family:D;direction:rtl;width:2960px;padding:40px 30px 40px;box-sizing:border-box}.r{display:flex;gap:18px;margin-bottom:26px;align-items:center}.r img{width:520px;height:924px;border-radius:10px;display:block}.n{width:190px;font-size:74px;text-align:center;color:#ffb25c;line-height:1.5}.h{display:flex;gap:18px;margin-bottom:14px}.h div{width:520px;text-align:center;font-size:50px;line-height:1.6}.h .e{width:190px}</style>
  <div class="h"><div class="e"></div>${T.map(t => `<div>${t[1]}</div>`).join('')}</div>${row('القديم', t => `cache/v3/${t}.png`)}${row('الجديد', (t, i) => `cache/snap/frame-0${i}-at-${t}s.png`)}`;
  fs.writeFileSync(R + '/cache/compare.html', html); const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2960, height: 2100 } }); await p.goto(u('cache/compare.html')); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: R + '/renders/stills/عمر المختار ١٠ ثواني - القديم والجديد.jpg', type: 'jpeg', quality: 92, fullPage: true }); await b.close();
})();
