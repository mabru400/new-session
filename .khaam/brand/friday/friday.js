/* «جمعة مباركة»: a Friday story picture and sticker for «دفتر فضول», drawn in code on the channel's own kit.
   A bright morning over a whitewashed Libyan mosque with small domes and a green-capped minaret, Fudool in a red shanna on a
   woven rug, Libyan tea with its foam, incense, doves and bougainvillea. index.html#sticker keeps the same drawing in an arch. */
(function () {
  var STICKER = location.hash === "#sticker";
  var K = Khaam, E = K.el, H = K.LIBH, X = K.DERJ, L = K.SLF, f1 = K.f1, Pa = H.Pa, R = H.R, El = H.El, Ci = H.Ci, G = H.G;
  var tl = gsap.timeline({ paused: true }), P = K.places(tl, document.getElementById("places"), { duration: 4, wind: 0 });
  var pal = K.palette("dawn", { sky0: "#1f8ad6", sky1: "#63bdec", sky2: "#c9ecf2", sky3: "#fff0c4", glow: "#fff6d8", sun: "#fffbe6", sunGlow: "#ffe08a",
    haze: "#fff0cc", far: "#8cc4a4", foliage: "#5f9a44", foliageLit: "#b4d868", trunk: "#9a6a42", cloud: "#ffffff", cloudLit: "#ffffff", cloudShade: "#d4e8f2", light: "#fff2cc" });
  var S = P.place("friday", { palette: pal, horizon: 1290, light: { x: 170, y: 900 }, seed: 7 });
  function line(g, d, col, w, x) { var a = { stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, k; for (k in x || {}) a[k] = x[k]; return Pa(g, d, "none", a); }
  function shade(g, x, y, rx, ry, a) { El(g, x, y, rx, ry, "#4a2a10", { opacity: a, filter: S.blur(9) }); }
  function star8(x, y, r) { var p = [], i; for (i = 0; i < 16; i++) { var a = i * Math.PI / 8 - Math.PI / 2, q = i % 2 ? r * 0.68 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } return X.poly(p); }

  // ---------- the sky, the hills, the town ----------
  S.sky({ glowX: 200, glowW: 1100, glowH: 760 }); S.sun({ x: 120, y: 930, r: 56 });
  S.clouds({ y: 760, count: 4, seed: 19, minW: 260, maxW: 430, alpha: 0.95 });
  S.hills({ layer: "far", y: 1230, height: 150, seed: 41, role: { role: "far", mix: "sky2", k: 0.4 } });
  S.hills({ layer: "far", y: 1262, height: 90, seed: 43, role: { role: "far", mix: "haze", k: 0.1 } });
  var mid = S.L("mid"), near = S.L("near"), gr = S.L("ground"), act = S.L("actors"), r = S.rng(77), i, j;
  var WL = "#fffdf4", WM = "#f6ead2", WS = "#dcc7a0", WD = "#b89a70", BL = "#2a86b8", BLD = "#155a84", GRN = "#1f9a6e", GRD = "#0f6a4c", GOLD = "#f2b632", GLD = "#b87a14", RED = "#d8432f";

  function wall(g, x, y, w, h, k) { R(g, x, y, w, h, H.grad(S, [[0, WL], [0.7, WM], [1, WS]], x, 0, x + w, 0)); X.tex(S, g, X.rect(x, y, w, h), "plaster", { s: k || 0.45, k: 0.6 }); }
  function win(g, x, b, w, h) { Pa(g, H.archD(x, b + 4, w + 12, h + 12), WS); Pa(g, H.archD(x, b, w, h), BLD); for (var q = 1; q < 3; q++) R(g, x - w / 2 + q * w / 3 - 1.5, b - h, 3, h, "#7cc4e4"); R(g, x - w / 2, b - h * 0.45, w, 3, "#7cc4e4"); R(g, x - w / 2 - 8, b, w + 16, 6, WL); }
  function house(x, b, w, h, door) {
    wall(mid, x, b - h, w, h + 30); R(mid, x - 5, b - h - 8, w + 10, 11, WL); R(mid, x - 5, b - h + 2, w + 10, 4, WD, { opacity: 0.5 });
    for (var q = 0, n = Math.max(1, Math.floor(w / 62)); q < n; q++) win(mid, x + (q + 0.5) * w / n, b - h * 0.48, 22, 36);
  }
  S.palm({ layer: "mid", x: 62, y: 1310, h: 430, seed: 4, lean: -3, fronds: 23 });
  S.palm({ layer: "mid", x: 1052, y: 1310, h: 380, seed: 9, lean: 4, fronds: 23 });
  house(-60, 1300, 180, 150); house(112, 1300, 96, 104); house(1000, 1300, 130, 120);
  [[150, 1306, 120], [420, 1300, 130], [975, 1306, 110]].forEach(function (o, k) { L.olive(S, mid, o[0], o[1], o[2], 60 + k); });

  // ---------- the mosque ----------
  function crescent(g, x, y, s) { line(g, "M" + x + " " + (y + s * 1.9) + "V" + (y + s * 0.5), GLD, s * 0.22); Ci(g, x, y + s * 1.5, s * 0.34, GOLD); Ci(g, x, y + s * 0.92, s * 0.22, GOLD);
    Pa(g, "M" + f1(x - s * 0.1) + " " + f1(y - s * 0.62) + "A" + f1(s * 0.6) + " " + f1(s * 0.6) + " 0 1 0 " + f1(x + s * 0.55) + " " + f1(y + s * 0.1) + "A" + f1(s * 0.47) + " " + f1(s * 0.47) + " 0 1 1 " + f1(x - s * 0.1) + " " + f1(y - s * 0.62) + "Z", GOLD, { stroke: GLD, "stroke-width": 1.5 }); }
  function dome(g, x, b, q, hh, fin) {
    var d = "M" + f1(x - q) + " " + b + "C" + f1(x - q * 1.04) + " " + f1(b - hh * 0.62) + " " + f1(x - q * 0.5) + " " + f1(b - hh * 0.98) + " " + x + " " + f1(b - hh) + "C" + f1(x + q * 0.5) + " " + f1(b - hh * 0.98) + " " + f1(x + q * 1.04) + " " + f1(b - hh * 0.62) + " " + f1(x + q) + " " + b + "Z";
    Pa(g, d, H.grad(S, [[0, WL], [0.45, "#fdf3de"], [0.8, WS], [1, "#c6a97c"]], x - q, 0, x + q, 0)); X.tex(S, g, d, "plaster", { s: 0.4, k: 0.55 });
    var c = X.clip(S, g, d); El(c, x - q * 0.42, b - hh * 0.62, q * 0.2, hh * 0.24, "#ffffff", { opacity: 0.75, filter: S.blur(4) });
    R(g, x - q - 3, b - 4, q * 2 + 6, 8, WL); R(g, x - q - 3, b + 3, q * 2 + 6, 3, WD, { opacity: 0.55 });
    if (fin) crescent(g, x, b - hh - fin * 1.8, fin);
  }
  (function () {
    var g = G(near), x0 = 372, x1 = 1006, b = 1306, t = 1084, w = x1 - x0;
    // the small domes at the back, then the big one on its drum
    for (i = 0; i < 6; i++) dome(g, x0 + 54 + i * (w - 108) / 5, t - 20, 45, 50);
    var bx = 690; wall(g, bx - 106, 984, 212, 86, 0.4); for (i = 0; i < 5; i++) win(g, bx - 80 + i * 40, 1046, 15, 34); H.tiles(S, X.clip(S, g, X.rect(bx - 106, 980, 212, 20)), bx - 106, bx + 106, 980, 18);
    dome(g, bx, 980, 102, 128, 17);
    for (i = 0; i < 5; i++) dome(g, x0 + 112 + i * (w - 224) / 4, t - 2, 43, 48);
    // the hall: parapet, tile band, an arcade of pointed arches
    wall(g, x0, t, w, b - t, 0.6);
    for (i = 0; i < 24; i++) { var mx = x0 + (i + 0.5) * w / 24; Pa(g, X.poly([[mx - 11, t + 1], [mx - 11, t - 9], [mx, t - 25], [mx + 11, t - 9], [mx + 11, t + 1]]), i % 4 === 3 ? WM : WL, { stroke: WS, "stroke-width": 1.4 }); }
    R(g, x0 - 7, t - 2, w + 14, 10, WL); R(g, x0 - 7, t + 8, w + 14, 4, WD, { opacity: 0.5 });
    H.tiles(S, X.clip(S, g, X.rect(x0, t + 18, w, 32)), x0, x1, t + 20, 28);
    var n = 6, aw = w / n;
    for (i = 0; i < n; i++) {
      var ax = x0 + (i + 0.5) * aw, top = t + 66, aq = aw * 0.37, d = "M" + f1(ax - aq) + " " + b + "V" + f1(top + 60) + "C" + f1(ax - aq * 1.12) + " " + f1(top + 26) + " " + f1(ax - aq * 0.4) + " " + f1(top + 10) + " " + f1(ax) + " " + top + "C" + f1(ax + aq * 0.4) + " " + f1(top + 10) + " " + f1(ax + aq * 1.12) + " " + f1(top + 26) + " " + f1(ax + aq) + " " + f1(top + 60) + "V" + b + "Z";
      Pa(g, d, WS, { stroke: WL, "stroke-width": 13 }); Pa(g, d, H.grad(S, [[0, "#c8a06a"], [1, "#e6c48c"]], 0, top, 0, b), { stroke: GRN, "stroke-width": 4 });
      var c = X.clip(S, g, d), dw = aq * 1.14;
      Pa(c, H.archD(ax + 5, b, dw + 14, 138), WM); Pa(c, H.archD(ax + 5, b, dw, 130), GRD); line(c, "M" + f1(ax + 5) + " " + (b - 130) + "V" + b, "#0a4634", 3);
      for (j = 0; j < 4; j++) [-1, 1].forEach(function (q) { Pa(c, star8(ax + 5 + q * dw * 0.25, b - 92 + j * 26, 8), GOLD); });
      var lx = ax - 2; line(c, "M" + f1(lx) + " " + (top - 4) + "v34", "#7a4a1c", 2); Pa(c, "M" + f1(lx - 9) + " " + (top + 32) + "q9 -14 18 0l-4 20h-10Z", "#ffd76a", { stroke: GLD, "stroke-width": 2 });
      R(c, ax - aq, top, aq * 0.36, b - top, "#5a3210", { opacity: 0.22 });
    }
    for (i = 0; i <= n; i++) { var cx = x0 + i * aw; if (i > 0 && i < n) { R(g, cx - 8, t + 128, 16, b - t - 128, H.grad(S, [[0, "#ffffff"], [0.6, "#f0dfc0"], [1, "#c8a878"]], cx - 8, 0, cx + 8, 0), { rx: 3 }); R(g, cx - 14, t + 118, 28, 12, GOLD, { rx: 3 }); R(g, cx - 13, b - 12, 26, 12, WS); } }
  })();
  (function () {   // the minaret: a square foot, an eight-sided shaft, two balconies, a green cap
    var x = 268, b = 1306, ms = STICKER ? 0.74 : 0.95, g = G(near, { transform: "translate(" + x + " " + b + ") scale(" + ms + ") translate(" + -x + " " + -b + ")" });
    function shaft(y0, y1, w0, w1) { var q = [[-1, -0.42, WL], [-0.42, 0.42, "#fbf0d8"], [0.42, 1, "#d2b88c"]]; q.forEach(function (c) { var d = X.poly([[x + c[0] * w0, y0], [x + c[0] * w1, y1], [x + c[1] * w1, y1], [x + c[1] * w0, y0]]); Pa(g, d, c[2]); X.tex(S, g, d, "plaster", { s: 0.35, k: 0.5 }); }); }
    function balcony(y, w, h) { for (var k = 0; k < 3; k++) R(g, x - w * (0.72 + k * 0.14), y + (2 - k) * 8 - 2, w * 2 * (0.72 + k * 0.14), 9, k % 2 ? WS : WL, { rx: 2 }); R(g, x - w * 1.04, y - h, w * 2.08, h, BL); for (k = 0; k < 11; k++) R(g, x - w + k * w * 0.2 - 2, y - h, 4, h, "#bfe6f4"); R(g, x - w * 1.08, y - h - 6, w * 2.16, 8, WL); R(g, x - w * 1.08, y - 5, w * 2.16, 7, WL); }
    wall(g, x - 72, 1150, 144, b - 1150, 0.4); R(g, x - 80, 1142, 160, 12, WL); R(g, x - 80, 1153, 160, 4, WD, { opacity: 0.5 }); win(g, x, 1236, 34, 54); H.tiles(S, X.clip(S, g, X.rect(x - 72, 1258, 144, 26)), x - 72, x + 72, 1258, 24);
    shaft(1144, 902, 52, 46); [1096, 1010].forEach(function (y) { Pa(g, H.archD(x, y, 15, 40), BLD); }); H.tiles(S, X.clip(S, g, X.rect(x - 49, 936, 98, 20)), x - 49, x + 49, 936, 18);
    shaft(902, 790, 33, 30); Pa(g, H.archD(x, 880, 16, 40), GRD); balcony(906, 60, 32); balcony(806, 42, 24);
    shaft(782, 752, 26, 26); R(g, x - 34, 744, 68, 10, WL, { rx: 2 });
    var cone = "M" + (x - 36) + " 746C" + (x - 30) + " 712 " + (x - 8) + " 690 " + x + " 644C" + (x + 8) + " 690 " + (x + 30) + " 712 " + (x + 36) + " 746Z"; Pa(g, cone, H.grad(S, [[0, "#4fc896"], [0.45, GRN], [1, GRD]], x - 36, 0, x + 36, 0)); [-0.5, 0, 0.5].forEach(function (k) { line(g, "M" + f1(x + k * 62) + " 744Q" + f1(x + k * 26) + " 706 " + x + " 650", GRD, 2, { opacity: 0.5 }); });
    crescent(g, x, 612, 15);
  })();

  // ---------- the low garden wall with its pots ----------
  wall(near, -60, 1316, 1200, 120, 0.8); R(near, -60, 1306, 1200, 16, WL); R(near, -60, 1321, 1200, 5, WD, { opacity: 0.55 }); H.tiles(S, near, -60, 1140, 1352, 44);
  function potted(x, kind, s) {
    var g = G(near, { transform: "translate(" + x + " 1310) scale(" + s + ")" }), q = S.rng(x), k;
    shade(g, 8, 0, 40, 7, 0.4); Pa(g, "M-34 -58L-25 0H25L34 -58Z", H.grad(S, [[0, "#f09a62"], [0.5, "#d8713e"], [1, "#9a4420"]], -34, 0, 34, 0)); R(g, -39, -68, 78, 15, "#e88a52", { rx: 4 }); line(g, "M-29 -34q29 9 58 0", "#ffe4b4", 4);
    if (kind === "basil") { for (k = 0; k < 90; k++) { var a = q() * 6.283, l = Math.sqrt(q()) * 52, px = Math.cos(a) * l, py = -106 + Math.sin(a) * l * 0.86; El(g, px, py, 10, 5.5, ["#2f7a34", "#4a9a3e", "#7cc254", "#3c8a38"][k % 4], { transform: "rotate(" + f1(q() * 180) + " " + f1(px) + " " + f1(py) + ")" }); } }
    else { for (k = 0; k < 34; k++) { var lx = (q() - 0.5) * 104, ly = -74 - q() * 46; El(g, lx, ly, 15, 10, k % 3 ? "#4a9a3e" : "#79bc50", { transform: "rotate(" + f1((q() - 0.5) * 80) + " " + f1(lx) + " " + f1(ly) + ")" }); }
      [[-38, -126], [-8, -146], [26, -130], [46, -108], [-20, -112]].forEach(function (c) { line(g, "M0 -66Q" + c[0] * 0.5 + " " + (c[1] * 0.7) + " " + c[0] + " " + c[1], "#3c7a30", 3); for (var m = 0; m < 12; m++) { var an = q() * 6.283, rr = q() * 15; Ci(g, f1(c[0] + Math.cos(an) * rr), f1(c[1] + Math.sin(an) * rr), 6, ["#ff5a4a", "#e0302a", "#ff8a76"][m % 3]); } }); }
  }
  if (!STICKER) { potted(66, "geranium", 1.15); potted(1010, "geranium", 1.2); } potted(640, "basil", 1.05); potted(872, "basil", 0.9);

  // ---------- the tiled floor ----------
  (function () {
    var y0 = 1434, y1 = 1960, V = 1010, row = 9, ys = [], k; for (k = 0; k <= row; k++) ys.push(y0 + (y1 - y0) * Math.pow(k / row, 1.55));
    R(gr, -60, y0, 1200, 560, "#f3d9a8");
    function at(x, y) { return 540 + (x - 540) * (y - V) / (y0 - V); }
    for (k = 0; k < row; k++) for (j = -12; j < 12; j++) { var xa = 540 + j * 78, d = X.poly([[at(xa, ys[k]), ys[k]], [at(xa + 78, ys[k]), ys[k]], [at(xa + 78, ys[k + 1]), ys[k + 1]], [at(xa, ys[k + 1]), ys[k + 1]]]); Pa(gr, d, (k + j) & 1 ? "#ffefcc" : "#ec9a66", { stroke: "#c88a58", "stroke-width": 2 }); }
    var all = X.rect(-60, y0, 1200, 560); X.tex(S, gr, all, "rock", { s: 0.7, k: 0.45 }); R(gr, -60, y0, 1200, 34, H.grad(S, [[0, "#5a2f10", 0.4], [1, "#5a2f10", 0]], 0, y0, 0, y0 + 34)); R(gr, -60, 1740, 1200, 260, H.grad(S, [[0, "#8a3a14", 0], [1, "#8a3a14", 0.28]], 0, 1740, 0, 1960));
  })();

  // ---------- the woven rug ----------
  (function () {
    var A = [[120, 1548], [962, 1548], [1052, 1806], [30, 1806]], g = act, d = X.poly(A);
    function pt(u, v) { var t = Math.pow(v, 1.12), xl = A[0][0] + (A[3][0] - A[0][0]) * t, xr = A[1][0] + (A[2][0] - A[1][0]) * t; return [xl + (xr - xl) * u, 1548 + 258 * t]; }
    function quad(u0, v0, u1, v1) { return X.poly([pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)]); }
    Pa(g, d, "#3a1408", { opacity: 0.4, filter: S.blur(10), transform: "translate(6 12)" });
    for (i = 0; i <= 30; i++) { var l = pt(0, i / 30), q = pt(1, i / 30); line(g, "M" + f1(l[0]) + " " + f1(l[1]) + "l-24 7", "#fff0cc", 4); line(g, "M" + f1(q[0]) + " " + f1(q[1]) + "l24 7", "#fff0cc", 4); }
    Pa(g, d, "#d23a2c"); Pa(g, quad(0.03, 0.05, 0.97, 0.95), "#fff0cc"); Pa(g, quad(0.038, 0.07, 0.962, 0.93), "#17694c"); Pa(g, quad(0.1, 0.2, 0.9, 0.8), "#ffb04a"); Pa(g, quad(0.107, 0.22, 0.893, 0.78), "#c4302a");
    for (i = 0; i < 17; i++) [0.13, 0.865].forEach(function (v) { var u = 0.07 + i * 0.0538; Pa(g, X.poly([pt(u - 0.02, v), pt(u, v - 0.05), pt(u + 0.02, v), pt(u, v + 0.05)]), i % 2 ? "#ffb04a" : "#fff0cc"); });
    for (i = 0; i < 9; i++) { var u = 0.16 + i * 0.085; [[0.05, 0.24, "#17694c"], [0.034, 0.16, "#fff0cc"], [0.018, 0.085, "#ffb04a"]].forEach(function (z) { Pa(g, X.poly([pt(u - z[0], 0.5), pt(u, 0.5 - z[1]), pt(u + z[0], 0.5), pt(u, 0.5 + z[1])]), z[2]); }); }
    X.tex(S, g, d, "weave", { s: 0.13, k: 0.75 });
  })();

  // ---------- the low table: the teapot, tea with its foam, dates ----------
  (function () {
    var g = G(act, { transform: "translate(762 1712)" }), k;
    shade(g, 6, 2, 210, 22, 0.5);
    [-140, -52, 52, 140].forEach(function (x, n) { Pa(g, "M" + (x - 13) + " -118L" + (x - 9) + " " + (n % 3 ? 6 : -10) + "h18L" + (x + 13) + " -118Z", n % 3 ? "#c07a3e" : "#8e5426"); });
    El(g, 0, -108, 198, 48, "#7e4a20"); El(g, 0, -122, 202, 48, H.grad(S, [[0, "#ffe08a"], [0.5, GOLD], [1, "#c88418"]], -200, 0, 200, 0)); El(g, 0, -125, 188, 42, "#ffd868"); El(g, 0, -125, 170, 37, "none", { stroke: "#c88418", "stroke-width": 3, "stroke-dasharray": "9 7" });
    for (k = 0; k < 20; k++) { var a = k / 20 * 6.283; El(g, f1(Math.cos(a) * 179), f1(-125 + Math.sin(a) * 39), 4, 2.4, "#b87414"); }
    // the blue enamel pot
    var p = G(g, { transform: "translate(-70 -128)" }); El(p, 4, 0, 66, 12, "#7a4a10", { opacity: 0.45 });
    line(p, "M-52 -84C-118 -96 -112 -14 -50 -24", "#145a86", 13); line(p, "M-54 -87C-110 -96 -106 -24 -54 -30", "#6cc0e8", 4);
    Pa(p, "M44 -44C76 -44 74 -92 104 -104L112 -92C96 -78 92 -24 46 -18Z", H.grad(S, [[0, "#2f9ad0"], [1, "#145a86"]], 44, 0, 112, 0));
    var body = "M-34 -102C-70 -84 -72 -22 -46 0H46C72 -22 70 -84 34 -102Z"; Pa(p, body, H.grad(S, [[0, "#6cc4ec"], [0.35, "#3aa4d8"], [0.75, "#1e7cb4"], [1, "#125480"]], -66, 0, 66, 0));
    var pc = X.clip(S, p, body); line(pc, "M-70 -34Q0 -20 70 -34", "#fff6da", 5); for (k = -3; k <= 3; k++) { var fx = k * 19, fy = -57 + 3 * (9 - k * k) / 9; for (var m = 0; m < 5; m++) { var an = m * 1.2566; Ci(pc, f1(fx + Math.cos(an) * 5.5), f1(fy + Math.sin(an) * 5.5), 3.8, k % 2 ? "#fff6da" : "#ffd05a"); } Ci(pc, fx, fy, 3, RED); }
    El(pc, -36, -60, 7, 26, "#ffffff", { opacity: 0.6, transform: "rotate(12 -36 -60)" });
    El(p, 0, -102, 36, 8, "#125480"); Pa(p, "M-33 -104C-28 -128 28 -128 33 -104Z", "#3aa4d8"); El(p, 0, -104, 33, 6, "#2a8cc0"); Ci(p, 0, -128, 8, GOLD); line(p, "M-20 -112q8 -9 20 -10", "#dff4ff", 4);
    // the small glasses
    function glass(x, y) { var q = G(g, { transform: "translate(" + x + " " + y + ")" }); El(q, 3, 1, 24, 6, "#7a4a10", { opacity: 0.4 }); Pa(q, "M-20 -62L-15 0H15L20 -62Z", "#ffffff", { opacity: 0.55 }); Pa(q, "M-18 -40L-14 -3H14L18 -40Z", H.grad(S, [[0, "#c4501c"], [0.5, "#8a2c0c"], [1, "#5a1a06"]], -18, 0, 18, 0)); Pa(q, "M-20 -58L-18 -38H18L20 -58Z", "#ffe6b8"); [[-12, -46], [-3, -52], [6, -45], [13, -52], [1, -42]].forEach(function (c) { Ci(q, c[0], c[1], 4, "#fff8e4"); }); El(q, 0, -60, 20, 5, "#fff3d4"); El(q, 0, -62, 20, 5, "none", { stroke: GOLD, "stroke-width": 2.5 }); R(q, -12, -54, 4, 46, "#ffffff", { opacity: 0.75, rx: 2 }); line(q, "M-4 -74c-10 -18 12 -28 2 -48", "#ffffff", 6, { opacity: 0.6, filter: S.blur(2.5) }); }
    glass(56, -108); glass(104, -122); glass(146, -106);
    // dates in a clay dish
    var dd = G(g, { transform: "translate(18 -92)" }); El(dd, 0, 4, 44, 12, "#7a4a10", { opacity: 0.4 }); Pa(dd, "M-42 -10Q-30 8 0 8Q30 8 42 -10Z", "#d8713e"); El(dd, 0, -10, 42, 9, "#f0a070"); [[-22, -13, -20], [-4, -11, 14], [14, -12, -12], [26, -14, 24], [-12, -21, 10], [6, -22, -18], [18, -22, 8], [-2, -30, 6]].forEach(function (c, n) { El(dd, c[0], c[1], 12, 6.5, n % 2 ? "#8a4418" : "#6a2c0e", { transform: "rotate(" + c[2] + " " + c[0] + " " + c[1] + ")" }); El(dd, c[0] - 3, c[1] - 2.4, 5, 1.6, "#e0a060", { opacity: 0.8, transform: "rotate(" + c[2] + " " + c[0] + " " + c[1] + ")" }); });
  })();

  // ---------- Fudool in his Friday shanna ----------
  var C0 = K.LIB, cat = S.catSit({ x: 348, y: 1716, s: 2.12, layer: "actors" });
  (function () {
    var h = cat.head, d = "M-37 -199Q0 -213 37 -199L31 -250Q0 -263 -31 -250Z";
    Pa(h, d, H.grad(S, [[0, "#f0523e"], [0.45, "#d02a24"], [1, "#8e1216"]], -37, 0, 37, 0)); X.tex(S, h, d, "weave", { s: 0.06, k: 0.5 });
    El(h, 0, -251, 31, 8, "#e0403a"); line(h, "M-36 -201Q0 -214 36 -201", "#8e1216", 3.5); El(h, -18, -232, 4, 13, "#ffb0a0", { opacity: 0.6, transform: "rotate(-6 -18 -232)" });
    line(h, "M0 -252Q26 -262 37 -240", "#1d1410", 3); for (var k = -3; k <= 3; k++) line(h, "M37 -240Q" + (38 + k * 1.5) + " -224 " + (39 + k * 3) + " -208", k % 2 ? "#3a2a24" : "#1d1410", 2.6); Ci(h, 37, -240, 4.2, GOLD);
  })();

  // ---------- his zboun: the white souria, the sirwal, the embroidered farmla, and the zboun jacket open over them ----------
  (function () {
    var b = cat.head.parentNode, g = E("g", null, b), k, d; b.insertBefore(g, cat.head);
    var NV = "#2450a0", NL = "#4677cc", ND = "#122c66", GO = "#ffcb4d", GS = "#fff0b4", GK = "#0d2250";
    function cloth(d, x0, x1, hi) { Pa(g, d, H.grad(S, hi ? [[0, NL], [0.5, "#3566b8"], [1, NV]] : [[0, NL], [0.45, NV], [1, ND]], x0, 0, x1, 0), { stroke: GK, "stroke-width": 1.1, "stroke-linejoin": "round" }); X.tex(S, g, d, "weave", { s: 0.045, k: 0.4 }); }
    function braid(p, d, w) { line(p, d, GK, w + 1.1, { opacity: 0.55 }); line(p, d, GO, w); line(p, d, GS, w * 0.34, { opacity: 0.9 }); }
    function scroll(p, x, y, s, dir, up) { var u = up ? -1 : 1; braid(p, "M" + f1(x) + " " + f1(y) + "c" + f1(dir * s * 0.5) + " " + f1(-u * s * 0.5) + " " + f1(dir * s * 1.25) + " " + f1(-u * s * 0.2) + " " + f1(dir * s) + " " + f1(u * s * 0.32) + "c" + f1(-dir * s * 0.18) + " " + f1(u * s * 0.34) + " " + f1(-dir * s * 0.62) + " " + f1(u * s * 0.16) + " " + f1(-dir * s * 0.42) + " " + f1(-u * s * 0.16), 1.25); }

    // sirwal: two full legs gathered above the feet
    Pa(g, "M-62 -30H62V-2Q40 3 0 2Q-40 3 -62 -2Z", ND); [-5, 0, 5].forEach(function (x) { line(g, "M" + x + " -18L" + f1(x * 1.5) + " -1", NV, 1.5); });
    [-1, 1].forEach(function (q) {
      function m(x) { return f1(q * x); }
      d = "M" + m(0) + " -58L" + m(50) + " -62C" + m(72) + " -48 " + m(80) + " -18 " + m(66) + " 1C" + m(58) + " 5 " + m(50) + " 3 " + m(45) + " -4L" + m(9) + " -8L" + m(0) + " -22Z";
      cloth(d, q < 0 ? -78 : 0, q < 0 ? 0 : 78);
      [[56, -52, 66, -26, 54, -5], [44, -50, 50, -28, 42, -9], [66, -40, 74, -20, 63, -3]].forEach(function (f) { line(g, "M" + m(f[0]) + " " + f[1] + "Q" + m(f[2]) + " " + f[3] + " " + m(f[4]) + " " + f[5], ND, 1.3, { opacity: 0.6 }); });
      El(g, q * 27, -4, 19, 10.5, C0.fud); [-7, 0, 7].forEach(function (x) { line(g, "M" + (q * 27 + x) + " -1v5", C0.fudD, 1.5); });
      d = "M" + m(7) + " -13Q" + m(27) + " -22 " + m(48) + " -12L" + m(47) + " -7Q" + m(27) + " -16 " + m(8) + " -8Z"; Pa(g, d, NV, { stroke: GK, "stroke-width": 0.8 }); braid(g, "M" + m(8) + " -11.5Q" + m(27) + " -20 " + m(47) + " -10.5", 1.3); braid(g, "M" + m(9) + " -8.8Q" + m(27) + " -17 " + m(47) + " -7.8", 0.8);
    });
    // the souria hangs white between the legs and shows at the collar
    d = "M-27 -60L-25 -27Q-13 -19 0 -19Q13 -19 25 -27L27 -60Z"; Pa(g, d, H.grad(S, [[0, "#e4ecf4"], [0.4, "#ffffff"], [1, "#d3dfeb"]], -27, 0, 27, 0), { stroke: "#a9bccf", "stroke-width": 0.9 });
    [[-15, -50, -17, -25], [-5, -50, -5, -22], [7, -50, 8, -22], [17, -50, 18, -25]].forEach(function (f) { line(g, "M" + f[0] + " " + f[1] + "L" + f[2] + " " + f[3], "#b9cadb", 1.1, { opacity: 0.85 }); });
    line(g, "M-24 -30Q-12 -22.500 0 -22.500Q12 -22.500 24 -30", "#c4d2e0", 0.9);
    d = "M-36 -124H36L30 -84H-30Z"; Pa(g, d, "#f6faff"); line(g, "M-13 -106L0 -92L13 -106", "#a9bccf", 1.2);
    // the farmla: a fitted waistcoat, its two edges meeting under a row of small buttons
    d = "M-40 -116L-15 -109L0 -90L15 -109L40 -116L36 -80L33 -50Q16 -44 0 -45Q-16 -44 -33 -50Z"; cloth(d, -40, 40, true);
    var fc = X.clip(S, g, d);
    for (k = 0; k < 8; k++) { var y = -84 + k * 4.3; [-1, 1].forEach(function (q) { braid(fc, "M" + q * 2.4 + " " + f1(y) + "H" + q * 12.5, 0.95); Ci(fc, q * 14, f1(y), 1.5, GO, { stroke: GK, "stroke-width": 0.5 }); }); }
    line(fc, "M0 -90V-44", GK, 1.2); for (k = 0; k < 8; k++) { Ci(fc, 0, f1(-84 + k * 4.3), 1.75, GO, { stroke: GK, "stroke-width": 0.5 }); Ci(fc, -0.5, f1(-84.5 + k * 4.3), 0.6, GS); }
    braid(fc, "M-38 -117L-15 -109L0 -90L15 -109L38 -117", 2.1); braid(fc, "M-34 -52.500Q-16 -47 0 -47.800Q16 -47 34 -52.500", 1.7);
    // the zboun: open fronts, embroidered down the edge
    [-1, 1].forEach(function (q) {
      function m(x) { return f1(q * x); }
      d = "M" + m(22) + " -122C" + m(36) + " -124 " + m(50) + " -116 " + m(56) + " -104L" + m(67) + " -44Q" + m(50) + " -36 " + m(31) + " -39C" + m(23) + " -62 " + m(20) + " -84 " + m(22) + " -122Z";
      cloth(d, q < 0 ? -66 : 18, q < 0 ? -18 : 66); var c = X.clip(S, g, d);
      braid(c, "M" + m(23.5) + " -122C" + m(21.5) + " -84 " + m(25) + " -62 " + m(33) + " -40.500", 2.2); braid(c, "M" + m(27.5) + " -122C" + m(25.5) + " -84 " + m(29) + " -62 " + m(36.5) + " -42", 0.9);
      braid(c, "M" + m(31) + " -41.200Q" + m(50) + " -38.200 " + m(67) + " -46.500", 1.9);
      [-97, -86, -75, -64].forEach(function (y, i) { var x = 29.5 + i * 1.1; scroll(c, q * x, y, 8.6, q, false); scroll(c, q * x, y + 1.2, 6.4, q, true); });
      for (k = 0; k < 9; k++) { var v = k / 8, ex = 24.6 + 8 * v * v, ey = -104 + v * 60; Ci(c, f1(q * (ex + 0.3)), f1(ey), 0.85, "#e84a34"); }
    });
    // the sleeves, wide at the cuff, paws resting on his knees
    [-1, 1].forEach(function (q) {
      function m(x) { return f1(q * x); }
      shade(g, q * 62, -34, 16, 6, 0.35);
      El(g, q * 59, -36.5, 12.5, 9.5, C0.fud, { stroke: C0.fudD, "stroke-width": 0.8 }); [-4.5, 0.5, 5.5].forEach(function (x) { line(g, "M" + f1(q * 59 + x) + " -33v5", C0.fudD, 1.3); });
      d = "M" + m(38) + " -118C" + m(56) + " -116 " + m(69) + " -100 " + m(74) + " -78L" + m(77) + " -46Q" + m(61) + " -36 " + m(44) + " -44L" + m(46) + " -72C" + m(46) + " -84 " + m(44) + " -92 " + m(38) + " -98Z";
      cloth(d, q < 0 ? -78 : 36, q < 0 ? -36 : 78); var c = X.clip(S, g, d);
      line(c, "M" + m(50) + " -100Q" + m(58) + " -84 " + m(56) + " -66M" + m(66) + " -92Q" + m(70) + " -78 " + m(68) + " -66", ND, 1.4, { opacity: 0.55 });
      braid(c, "M" + m(43) + " -45.500Q" + m(61) + " -38 " + m(78) + " -47.500", 2); braid(c, "M" + m(43) + " -49.500Q" + m(61) + " -42 " + m(78) + " -51.500", 0.9); braid(c, "M" + m(43) + " -59Q" + m(61) + " -52 " + m(78) + " -61", 1.1);
      for (k = 0; k < 6; k++) { var px = 47.5 + k * 5.5, py = -54.500 + 5.4 * Math.sin(Math.PI * (k + 0.5) / 6) - (k > 2 ? (k - 2) * 0.5 : 0); Pa(c, star8(q * px, py, 2.5), GO); Ci(c, f1(q * px), f1(py), 0.8, "#e84a34"); }
    });
    // the head's own soft shadow on the collar
    El(g, 0, -109, 40, 8, "#0d1c44", { opacity: 0.34, filter: S.blur(3) });
  })();

  // ---------- incense ----------
  (function () {
    var g = G(act, { transform: "translate(130 1776)" }), k; shade(g, 4, 2, 58, 10, 0.5);
    Pa(g, "M-34 0Q-20 -12 -12 -32H12Q20 -12 34 0Z", "#c88418"); Pa(g, "M-46 -74Q-44 -32 0 -30Q44 -32 46 -74Z", H.grad(S, [[0, "#ffe08a"], [0.45, GOLD], [1, "#a8660e"]], -46, 0, 46, 0)); line(g, "M-43 -58Q0 -48 43 -58", "#8a5208", 3); for (k = -2; k <= 2; k++) Pa(g, star8(k * 17, -46 - Math.abs(k) * 1.5, 6), RED);
    El(g, 0, -75, 46, 10, "#7a4408"); [[-20, -77], [0, -80], [20, -77], [10, -74], [-9, -74]].forEach(function (c, n) { El(g, c[0], c[1], 12, 6, n % 2 ? "#ff8a3a" : "#4a2a1c"); });
    if (STICKER) g = G(g, { transform: "translate(0 -44) scale(1 0.5)" });   // short smoke, so it stays off the frame
    line(g, "M0 -88C-46 -140 44 -176 4 -232C-30 -280 34 -304 18 -350", "#ffffff", 15, { opacity: 0.6, filter: S.blur(6) }); line(g, "M6 -92C40 -136 -24 -182 20 -226C52 -262 2 -290 30 -330", "#ffffff", 7, { opacity: 0.6, filter: S.blur(3) });
  })();

  // ---------- doves ----------
  function dove(g, x, y, s, dir, rot) {
    var b = G(g, { transform: "translate(" + x + " " + y + ") rotate(" + rot + ") scale(" + s * dir + " " + s + ")" }), k;
    Pa(b, "M-10 -6C-30 -40 -64 -66 -98 -70C-92 -44 -66 -12 -24 4Z", "#dfeaf4"); Pa(b, "M-52 8L-96 2L-88 14L-98 24L-50 20Z", "#f2f6fa");
    Pa(b, "M-56 12C-30 -14 14 -16 40 -12C46 -24 64 -24 68 -10C66 2 52 8 42 12C16 30 -26 28 -56 12Z", "#ffffff"); Pa(b, "M-50 14C-26 28 16 28 42 12C14 20 -20 20 -50 14Z", "#cddbe8");
    Pa(b, "M18 -8C14 -50 -10 -88 -46 -108C-48 -70 -38 -24 -14 2Z", "#ffffff"); for (k = 0; k < 4; k++) line(b, "M" + (-6 + k * 5) + " -6Q" + (-14 + k * 3) + " " + (-46 + k * 8) + " " + (-40 + k * 11) + " " + (-92 + k * 18), "#c4d4e2", 2.2);
    Pa(b, "M67 -12L80 -7L67 -4Z", "#f09a3a"); Ci(b, 56, -12, 2.8, "#2b1a0f");
  }
  var sky = S.L("mid"); dove(sky, 468, 786, 0.9, 1, -12); if (!STICKER) dove(sky, 900, 716, 0.72, -1, 8); dove(sky, 806, 836, 0.5, -1, 6);

  // ---------- bougainvillea in the two upper corners ----------
  function vine(pts, seed, n, big) {
    var g = S.L("weather"), q = K.rng(S.seed * 7919 + seed * 104729 + 91), k;   // 91: fixed, so nothing drawn earlier reshuffles the flowers
    function at(t) { var u = 1 - t; return [u * u * u * pts[0][0] + 3 * u * u * t * pts[1][0] + 3 * u * t * t * pts[2][0] + t * t * t * pts[3][0], u * u * u * pts[0][1] + 3 * u * u * t * pts[1][1] + 3 * u * t * t * pts[2][1] + t * t * t * pts[3][1]]; }
    line(g, "M" + pts[0] + "C" + pts[1] + " " + pts[2] + " " + pts[3], "#7a4a2c", 9);
    for (k = 0; k < n * 1.3; k++) { var t = q(), p = at(t), sp = big * (1 - t * 0.6), lx = p[0] + (q() - 0.5) * sp * 2, ly = p[1] + (q() - 0.5) * sp * 2; El(g, f1(lx), f1(ly), 17, 9, ["#2f7a34", "#4a9a3e", "#86c458"][k % 3], { transform: "rotate(" + f1(q() * 180) + " " + f1(lx) + " " + f1(ly) + ")" }); }
    for (k = 0; k < n; k++) { var t2 = q(), p2 = at(t2), s2 = big * (1 - t2 * 0.6), x = p2[0] + (q() + q() - 1) * s2, y = p2[1] + (q() + q() - 1) * s2, a0 = q() * 120, z = 9 + q() * 6, col = [["#ff5aa0", "#d41f74"], ["#ff82b8", "#e0307e"], ["#e82c82", "#a81258"]][k % 3];
      for (j = 0; j < 3; j++) { var an = (a0 + j * 120) * Math.PI / 180, ex = x + Math.cos(an) * z * 0.72, ey = y + Math.sin(an) * z * 0.72; El(g, f1(ex), f1(ey), f1(z), f1(z * 0.72), col[0], { transform: "rotate(" + f1(a0 + j * 120) + " " + f1(ex) + " " + f1(ey) + ")", stroke: col[1], "stroke-width": 1.4 }); } Ci(g, f1(x), f1(y), 3, "#fff6b0"); }
  }
  if (!STICKER) { vine([[1100, -30], [860, 70], [1010, 300], [1060, 560]], 31, 250, 92); vine([[-30, -30], [240, 60], [60, 240], [14, 420]], 47, 210, 86); vine([[420, -40], [560, 30], [700, 40], [900, -30]], 53, 110, 46); }

  if (STICKER) {
    var ar = "M130 1700V960C130 760 330 640 540 520C750 640 950 760 950 960V1700Z", id = S.id("arch"), cp = E("clipPath", { id: id }, S.defs); Pa(cp, ar, "#000");
    ["sky", "far", "mid", "near", "ground"].forEach(function (n) { S.L(n).setAttribute("clip-path", "url(#" + id + ")"); });
    var fr = G(S.L("ground")); S.L("ground").removeAttribute("clip-path"); [].slice.call(S.L("ground").children).forEach(function (c) { if (c !== fr) c.setAttribute("clip-path", "url(#" + id + ")"); });
    Pa(fr, ar, "none", { stroke: GRD, "stroke-width": 34, "stroke-linejoin": "round" }); Pa(fr, ar, "none", { stroke: GOLD, "stroke-width": 18, "stroke-linejoin": "round" }); Pa(fr, ar, "none", { stroke: "#fff0b0", "stroke-width": 4, "stroke-linejoin": "round" });
    document.documentElement.classList.add("sticker");
  }
  P.show("friday", 0, null);
  tl.seek(1, false); window.__ready = true;
})();
