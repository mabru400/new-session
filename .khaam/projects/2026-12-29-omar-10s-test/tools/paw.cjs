// Fudool's paw, seen from above, painted once with a soft edge (the channel's orange cat)
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let fur = '';
  for (let i = 0; i < 900; i++) { const x = 330 + r() * 1070, y = 90 + r() * 420, l = 16 + r() * 26, a = -8 + r() * 16; fur += `<path d="M${x} ${y}q${-l * .5} ${a * .4} ${-l} ${a}" stroke="${r() < .5 ? '#f6a65c' : '#b85a1c'}" stroke-width="${1.6 + r() * 2}" opacity="${.16 + r() * .24}"/>`; }
  const body = 'M1420 96C1120 84 860 100 640 116C600 78 520 52 430 56C380 34 296 40 262 82C196 80 140 116 132 172C84 196 72 256 96 300C70 344 84 404 132 424C146 482 210 512 270 502C312 548 400 552 452 520C540 528 620 506 690 474C920 486 1160 500 1420 492Z';
  const toe = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#t)"/>`;
  const html = `<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="1400" height="600" viewBox="0 0 1400 600" fill="none" stroke-linecap="round">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3984a"/><stop offset=".45" stop-color="#e07b2a"/><stop offset="1" stop-color="#b9591c"/></linearGradient><radialGradient id="t" cx=".42" cy=".36" r=".68"><stop offset="0" stop-color="#fdeacb"/><stop offset=".62" stop-color="#f8ddb6"/><stop offset="1" stop-color="#e3b37e"/></radialGradient><clipPath id="c"><path d="${body}"/></clipPath><filter id="b"><feGaussianBlur stdDeviation="16"/></filter><filter id="b3"><feGaussianBlur stdDeviation="3.5"/></filter><filter id="b2"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <path d="${body}" fill="url(#g)"/><g clip-path="url(#c)">
  <g filter="url(#b2)" fill="#a94f16" opacity=".85"><path d="M720 80C700 170 712 230 760 276C752 206 766 144 786 76Z"/><path d="M880 80C858 180 868 246 916 296C908 220 926 146 948 76Z"/><path d="M1050 80C1030 180 1038 250 1086 300C1080 224 1098 146 1122 76Z"/></g>
  <path d="M400 40C300 20 140 40 60 200C0 340 60 520 260 560C360 570 430 540 420 470C340 440 330 400 372 330C400 280 380 240 330 210C350 160 420 120 400 40Z" fill="#f6d9b0" filter="url(#b)"/>
  <g filter="url(#b2)" opacity=".42" fill="#a8622a"><ellipse cx="352" cy="112" rx="158" ry="84"/><ellipse cx="226" cy="212" rx="176" ry="82"/><ellipse cx="226" cy="360" rx="178" ry="82"/><ellipse cx="372" cy="466" rx="162" ry="84"/></g>
  <g filter="url(#b3)">${toe(338, 100, 154, 82)}${toe(362, 474, 158, 82)}${toe(208, 204, 172, 78)}${toe(208, 360, 174, 78)}</g>${fur}
  </g></svg></body>`;
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1400, height: 600 } }); await p.setContent(html);
  await p.screenshot({ path: path.resolve(__dirname, '../assets/tex/paw.png'), omitBackground: true }); await b.close(); // the clear pixels are then filled with the nearest colour: tools/fill.py
})();
