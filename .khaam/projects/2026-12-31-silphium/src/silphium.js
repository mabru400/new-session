/* «دفتر فضول» – السلفيوم: pieces drawn in code (ours), on a Khaam stage, 9:16.
   The plant as Cyrene struck it on its coins (a thick ribbed stem, pairs of clasping leaves, round yellow flower heads),
   tied bundles, gold and silver, a balance, a Greek temple, a merchant ship, a pot and a mortar, sheep, a throne.
   People are the kit's faceless figures; nothing here draws a face on a person. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, X = K.DERJ, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var L = K.SLF = {};
  var C = L.C = {
    stem: "#83a043", stemL: "#b4c764", stemD: "#54692c", leaf: "#8fae46", leafD: "#5b7a2f", leafL: "#c2d274",
    flower: "#e9bd34", flowerL: "#fbe27c", flowerD: "#b8861c",
    gold: "#e8b33c", goldL: "#ffe08a", goldD: "#96691a", silver: "#c9cdd2", silverL: "#f4f6f8", silverD: "#7d848c",
    marble: "#efe6d4", marbleSh: "#cbbd9f", marbleD: "#9d8d6e", clay: "#b7603a", clayD: "#7c3a22", clayL: "#d88a5c",
    wood: "#6e4628", woodD: "#3f2616", woodL: "#9a6c42", iron: "#6a4a22", red: "#b8322a", purple: "#7a3290", purpleL: "#a552b8",
    ink: "#5a3a1e", org: "#e07b2a"
  };
  function P(pts) { return "M" + pts.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L"); }
  function line(g, d, col, w, extra) { var a = { stroke: col, "stroke-width": f1(w), "stroke-linecap": "round", "stroke-linejoin": "round" }, k; for (k in extra || {}) a[k] = extra[k]; return Pa(g, d, "none", a); }
  function q(x0, y0, cx, cy, x1, y1) { return "M" + f1(x0) + " " + f1(y0) + "Q" + f1(cx) + " " + f1(cy) + " " + f1(x1) + " " + f1(y1); }
  function qpt(x0, y0, cx, cy, x1, y1, t) { var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }

  /** a round flower head (an umbel): rays from one point to small clusters of yellow flowers; close up each floret has a heart and a glint */
  function umbel(S, g, x, y, r, seed) {
    var rnd = S.rng(seed), u = G(g), i, big = r > 44, mid = r > 22, n = big ? 21 : 15, tips = [];
    for (i = 0; i < n; i++) {
      var a = -Math.PI + (i + 0.5) / n * Math.PI + (rnd() - 0.5) * 0.16, len = r * (0.78 + rnd() * 0.3);
      var tx = x + Math.cos(a) * len, ty = y - r * 0.12 + Math.sin(a) * len * 0.82, ray = q(x, y, (x + tx) / 2, ty + r * 0.06, tx, ty);
      if (mid) line(u, ray, C.stemD, Math.max(2.2, r * 0.062), { opacity: 0.55 });
      line(u, ray, C.stemL, Math.max(1.6, r * 0.04));
      tips.push([tx, ty]);
    }
    if (mid) for (i = 0; i < 7; i++) { var b = Math.PI * (i + 0.5) / 7; line(u, "M" + f1(x) + " " + f1(y) + "l" + f1(Math.cos(b) * r * 0.2) + " " + f1(Math.sin(b) * r * 0.12), C.stem, Math.max(1.5, r * 0.035)); }
    for (i = 0; i < (big ? 9 : 5); i++) tips.push([x + (rnd() - 0.5) * r * 1.05, y - r * (0.56 + rnd() * 0.46)]);
    tips.forEach(function (t) {
      if (mid) El(u, t[0], t[1] + r * 0.05, r * 0.19, r * 0.11, C.flowerD, { opacity: 0.8 });
      for (var k = 0; k < (big ? 11 : 7); k++) {
        var dx = (rnd() - 0.5) * r * 0.32, dy = (rnd() - 0.5) * r * 0.21, fr = Math.max(1.8, r * (0.045 + rnd() * 0.032)), fx = t[0] + dx, fy = t[1] + dy;
        Ci(u, fx, fy, fr, k < 2 ? C.flowerD : k < (big ? 7 : 5) ? C.flower : C.flowerL);
        if (big && k > 3) { Ci(u, fx - fr * 0.28, fy - fr * 0.34, fr * 0.36, C.flowerL, { opacity: 0.95 }); Ci(u, fx + fr * 0.2, fy + fr * 0.3, fr * 0.22, C.flowerD, { opacity: 0.8 }); }
      }
    });
    return u;
  }
  L.umbel = umbel;
  /** one clasping leaf: a long pointed blade that leaves the stem and bows outward, with a middle rib and side veins */
  function blade(g, x, y, dx, dy, w, lit) {
    var mx = x + dx * 0.55, my = y + dy * 0.2, tx = x + dx, ty = y + dy, n = dx < 0 ? -1 : 1, i;
    var d = "M" + f1(x) + " " + f1(y) + "Q" + f1(mx - n * w * 0.2) + " " + f1(my - w) + " " + f1(tx) + " " + f1(ty) +
      "Q" + f1(mx + n * w * 0.3) + " " + f1(my + w * 0.55) + " " + f1(x) + " " + f1(y + w * 0.95) + "Z";
    Pa(g, d, lit ? C.leafL : C.leaf);
    Pa(g, "M" + f1(x) + " " + f1(y + w * 0.95) + "Q" + f1(mx + n * w * 0.3) + " " + f1(my + w * 0.55) + " " + f1(tx) + " " + f1(ty) +
      "Q" + f1(mx) + " " + f1(my) + " " + f1(x) + " " + f1(y + w * 0.4) + "Z", C.leafD, { opacity: 0.75 });
    if (w > 13) for (i = 1; i <= 7; i++) {   // veins, up and down from the rib
      var t = i / 8.2, a = qpt(x, y + w * 0.4, mx, my - w * 0.05, tx, ty, t), h = w * 0.62 * Math.sin(Math.PI * (0.2 + t * 0.72)), run = dx * 0.075;
      line(g, "M" + f1(a[0]) + " " + f1(a[1]) + "q" + f1(run * 0.4) + " " + f1(-h * 0.2) + " " + f1(run) + " " + f1(-h * 0.62), C.leafD, Math.max(1, w * 0.032), { opacity: 0.55 });
      line(g, "M" + f1(a[0]) + " " + f1(a[1]) + "q" + f1(run * 0.4) + " " + f1(h * 0.14) + " " + f1(run) + " " + f1(h * 0.4), C.leafL, Math.max(1, w * 0.028), { opacity: 0.4 });
    }
    line(g, q(x, y + w * 0.4, mx, my - w * 0.05, tx, ty), C.stemL, Math.max(1.5, w * 0.08), { opacity: 0.85 });
    if (w > 13) line(g, d, C.leafD, Math.max(1, w * 0.035), { opacity: 0.7 });
  }
  /** a feathery base leaf: a curved midrib with small lobed leaflets along it */
  function frond(g, x, y, dx, dy, s) {
    var cx = x + dx * 0.35, cy = y + dy * 1.25, x1 = x + dx, y1 = y + dy * 0.45, i;
    line(g, q(x, y, cx, cy, x1, y1), C.stemD, s * 0.09);
    for (i = 1; i <= 7; i++) {
      var p = qpt(x, y, cx, cy, x1, y1, i / 7.4), k = s * (1 - i * 0.07);
      [-1, 1].forEach(function (side) {
        El(g, p[0] + side * k * 0.14, p[1] - k * 0.26, k * 0.17, k * 0.3, side < 0 ? C.leaf : C.leafD, { transform: "rotate(" + (side * 34 + (dx < 0 ? -18 : 18)) + " " + f1(p[0]) + " " + f1(p[1]) + ")" });
        if (s > 34) line(g, "M" + f1(p[0]) + " " + f1(p[1]) + "l" + f1(side * k * 0.26) + " " + f1(-k * 0.4), side < 0 ? C.leafL : C.stem, k * 0.035, { opacity: 0.8 });
      });
    }
    El(g, x1, y1, s * 0.14, s * 0.24, C.leafL, { transform: "rotate(" + (dx < 0 ? -62 : 62) + " " + f1(x1) + " " + f1(y1) + ")" });
  }
  /** the whole plant standing on (x, base), h tall. o: {seed, shadow, lean, fronds} → {g, sway, x, base} */
  L.plant = function (S, parent, x, base, h, o) {
    o = o || {};
    var g = G(parent), seed = o.seed || 5, lean = (o.lean || 0) * h * 0.001;
    if (o.shadow !== false) El(g, x + h * 0.03, base + h * 0.008, h * 0.26, h * 0.028, "#2a1606", { opacity: 0.34, filter: S.blur(8) });
    var sway = G(g);
    if (o.fronds !== false) [[-0.34, -0.11], [0.34, -0.12], [-0.25, -0.2], [0.27, -0.21], [-0.14, -0.14], [0.15, -0.15]].forEach(function (f) {
      frond(sway, x, base - h * 0.015, f[0] * h, f[1] * h, h * 0.085);
    });
    function sx(t) { return x + lean * h * t * t * 0.1 + Math.sin(t * Math.PI) * h * 0.008; }
    var wb = h * 0.082, wt = h * 0.032, top = 0.8, i, left = [], right = [];
    for (i = 0; i <= 10; i++) { var t = i / 10 * top, w = wb + (wt - wb) * (i / 10); left.push([sx(t) - w / 2, base - h * t]); right.unshift([sx(t) + w / 2, base - h * t]); }
    var d = P(left.concat(right)) + "Z";
    Pa(sway, d, C.stem);
    var mid = [], hi = [], lo = [];
    for (i = 0; i <= 10; i++) { var t2 = i / 10 * top, w2 = wb + (wt - wb) * (i / 10); mid.push([sx(t2), base - h * t2]); hi.push([sx(t2) - w2 * 0.24, base - h * t2]); lo.push([sx(t2) + w2 * 0.27, base - h * t2]); }
    line(sway, P(lo), C.stemD, h * 0.016, { opacity: 0.85 }); line(sway, P(hi), C.stemL, h * 0.011); line(sway, P(mid), C.stemD, h * 0.004, { opacity: 0.6 });
    if (h > 230) {   // close up: fine ribs, an edge and a soft down on the stalk
      [-0.38, -0.1, 0.12, 0.4].forEach(function (k) { line(sway, P(mid.map(function (m, j) { return [m[0] + (wb + (wt - wb) * (j / 10)) * k, m[1]]; })), k < 0 ? C.stemL : C.stemD, h * 0.0028, { opacity: 0.6 }); });
      line(sway, P(left.slice()), C.stemD, h * 0.004, { opacity: 0.7 }); line(sway, P(right.slice()), C.stemD, h * 0.004, { opacity: 0.85 });
    }
    if (h > 420) { var hr = S.rng(seed + 77), hd = ""; for (i = 0; i < 70; i++) { var tt = hr() * top * 0.96, sd = hr() < 0.5 ? -1 : 1, ww = wb + (wt - wb) * (tt / top); hd += "M" + f1(sx(tt) + sd * ww * 0.5) + " " + f1(base - h * tt) + "l" + f1(sd * h * 0.009) + " " + f1(-h * 0.004); } line(sway, hd, C.stemL, h * 0.002, { opacity: 0.9 }); }
    // the nodes: a pair of clasping leaves, then a side branch with its flower head
    [[0.25, 0.25, 0.085, 0.052], [0.46, 0.21, 0.08, 0.046], [0.65, 0.165, 0.07, 0.038]].forEach(function (n, k) {
      var ny = base - h * n[0], nx = sx(n[0]);
      blade(sway, nx - h * 0.012, ny, -h * n[1], h * (0.03 - 0.012 * k), h * n[3], false);
      blade(sway, nx + h * 0.012, ny, h * n[1], h * (0.02 - 0.012 * k), h * n[3], true);
      [-1, 1].forEach(function (side) {
        var bx = nx + side * h * (0.17 - k * 0.022), by = ny - h * (0.13 - k * 0.006);
        line(sway, q(nx, ny, nx + side * h * 0.11, ny - h * 0.015, bx, by), C.stem, h * 0.012);
        umbel(S, sway, bx, by, h * n[2] * 0.82, seed + k * 7 + side);
      });
      El(sway, nx, ny, h * 0.028 * (1 - k * 0.18), h * 0.02, C.leafD);
      if (h > 230) { El(sway, nx, ny - h * 0.004, h * 0.024 * (1 - k * 0.18), h * 0.012, C.stem); line(sway, "M" + f1(nx - h * 0.018) + " " + f1(ny - h * 0.006) + "q" + f1(h * 0.018) + " " + f1(h * 0.012) + " " + f1(h * 0.036) + " 0", C.stemL, h * 0.004); }
    });
    umbel(S, sway, sx(top), base - h * top, h * 0.165, seed + 31);
    return { g: g, sway: sway, x: x, base: base };
  };
  /** cut stalks tied together with a red cord, lying a little fanned. (x, y) = the knot */
  L.bundle = function (S, parent, x, y, w, o) {
    o = o || {};
    var g = G(parent), r = S.rng(o.seed || 17), n = o.n || 11, i, h = w * 0.3;
    if (o.shadow !== false) El(g, x, y + h * 0.56, w * 0.54, h * 0.18, "#140a04", { opacity: 0.5, filter: S.blur(9) });
    var rows = [];
    for (i = 0; i < n; i++) rows.push({ o: (i / (n - 1) - 0.5), j: r(), c: r() });
    rows.forEach(function (s) {
      var x0 = x - w * (0.46 + s.j * 0.05), y0 = y + s.o * h * 0.9, x1 = x + w * (0.36 + s.j * 0.1), y1 = y - s.o * h * 0.2 + s.o * h * 1.15;
      line(g, q(x0, y0, x, y + s.o * h * 0.24, x1, y1), s.c < 0.4 ? C.stemD : C.stem, w * 0.028);
      line(g, q(x0, y0 - w * 0.006, x, y + s.o * h * 0.24 - w * 0.006, x1, y1 - w * 0.006), C.stemL, w * 0.008, { opacity: 0.8 });
      Ci(g, x0, y0, w * 0.0155, C.stemD); Ci(g, x0, y0, w * 0.0125, "#e9e6b4"); Ci(g, x0, y0, w * 0.005, "#b9b877");
      line(g, q(x0, y0 + w * 0.008, x, y + s.o * h * 0.24 + w * 0.008, x1, y1 + w * 0.008), C.stemD, w * 0.005, { opacity: 0.7 });
      if (s.c > 0.56) umbel(S, g, x1, y1, w * 0.07, 90 + Math.floor(s.j * 1000));
      else blade(g, x1 - w * 0.02, y1, w * 0.13, -w * 0.03 + s.o * w * 0.05, w * 0.03, s.c > 0.3);
    });
    [-0.012, 0.012, 0.036].forEach(function (k) {
      var cd = q(x + w * k - w * 0.03, y - h * 0.52, x + w * k + w * 0.02, y, x + w * k - w * 0.02, y + h * 0.52);
      line(g, cd, "#7c1c16", w * 0.022); line(g, cd, C.red, w * 0.017); line(g, cd, "#ff9a7a", w * 0.006, { "stroke-dasharray": f1(w * 0.008) + " " + f1(w * 0.016) });
    });
    line(g, q(x + w * 0.02, y + h * 0.3, x + w * 0.08, y + h * 0.66, x + w * 0.05, y + h * 0.9), C.red, w * 0.012);
    line(g, q(x + w * 0.02, y + h * 0.3, x - w * 0.02, y + h * 0.62, x - w * 0.06, y + h * 0.8), C.red, w * 0.012);
    return g;
  };
  /** one coin, seen from a little above: a reeded edge, a beaded rim and a small stamped sprig */
  L.coin = function (g, x, y, rx, silver, face) {
    var a = silver ? C.silver : C.gold, l = silver ? C.silverL : C.goldL, d = silver ? C.silverD : C.goldD, ry = rx * (face ? 1 : 0.42), c = G(g), i, e = rx * (face ? 0.08 : 0.2);
    El(c, x, y + e, rx, ry, d);
    if (!face && rx > 14) { var rd = ""; for (i = 0; i < 11; i++) { var t = Math.PI * (0.1 + i / 10 * 0.8), ex = x + Math.cos(t) * rx * 0.99, ey = y + Math.sin(t) * ry; rd += "M" + f1(ex) + " " + f1(ey) + "v" + f1(e * 0.9); } Pa(c, rd, "none", { stroke: l, "stroke-width": f1(Math.max(1, rx * 0.04)), opacity: 0.55 }); }
    El(c, x, y, rx, ry, a);
    El(c, x, y, rx * 0.96, ry * 0.96, "none", { stroke: l, "stroke-width": f1(Math.max(1, rx * 0.05)), opacity: 0.75 });
    El(c, x, y, rx * 0.78, ry * 0.78, "none", { stroke: d, "stroke-width": f1(Math.max(1.2, rx * 0.07)), opacity: 0.7 });
    if (face) for (i = 0; i < 30; i++) Ci(c, x + Math.cos(i / 30 * 6.2832) * rx * 0.87, y + Math.sin(i / 30 * 6.2832) * ry * 0.87, rx * 0.028, l);
    else if (rx > 14) line(c, "M" + f1(x) + " " + f1(y + ry * 0.46) + "V" + f1(y - ry * 0.4) + "M" + f1(x - rx * 0.3) + " " + f1(y - ry * 0.1) + "Q" + f1(x) + " " + f1(y + ry * 0.2) + " " + f1(x + rx * 0.3) + " " + f1(y - ry * 0.1) + "M" + f1(x - rx * 0.24) + " " + f1(y - ry * 0.4) + "Q" + f1(x) + " " + f1(y - ry * 0.1) + " " + f1(x + rx * 0.24) + " " + f1(y - ry * 0.4), d, Math.max(1, rx * 0.055), { opacity: 0.75 });
    El(c, x - rx * 0.36, y - ry * 0.4, rx * 0.24, ry * 0.14, "#fffdf0", { opacity: 0.85 });
    return c;
  };
  /** a heap of coins standing on (x, base), w wide */
  L.heap = function (S, parent, x, base, w, silver, seed, hk) {
    var g = G(parent), r = S.rng(seed || 3), rx = w * 0.085, rows = 7, i, k;
    El(g, x, base + 6, w * 0.58, w * 0.07, "#140a04", { opacity: 0.5, filter: S.blur(9) });
    for (k = 0; k < rows; k++) {
      var half = w * 0.5 * (1 - k / rows), y = base - k * rx * 0.55 * (hk || 1), n = Math.max(1, Math.round(half * 2 / (rx * 1.45)));
      for (i = 0; i < n; i++) L.coin(g, x - half + (i + 0.5) / n * half * 2 + (r() - 0.5) * rx * 0.6, y + (r() - 0.5) * rx * 0.3, rx * (0.85 + r() * 0.25), silver);
    }
    return g;
  };
  /** an open iron-bound chest with gold in it; (x, base) = its foot */
  L.chest = function (S, parent, x, base, w) {
    var g = G(parent), h = w * 0.5, x0 = x - w / 2, y0 = base - h;
    El(g, x, base + 4, w * 0.62, w * 0.07, "#140a04", { opacity: 0.55, filter: S.blur(10) });
    Pa(g, "M" + f1(x0 + 6) + " " + f1(y0) + "V" + f1(y0 - h * 0.55) + "Q" + f1(x) + " " + f1(y0 - h * 1.02) + " " + f1(x0 + w - 6) + " " + f1(y0 - h * 0.55) + "V" + f1(y0) + "Z", "#8e2c28");
    [0.2, 0.4, 0.6, 0.8].forEach(function (k) { line(g, "M" + f1(x0 + w * k) + " " + f1(y0) + "V" + f1(y0 - h * (0.6 + 0.16 * Math.sin(Math.PI * k))), "#c8524a", w * 0.008, { opacity: 0.7 }); });
    line(g, q(x0 + 6, y0 - h * 0.55, x, y0 - h * 1.02, x0 + w - 6, y0 - h * 0.55), C.iron, w * 0.04);
    L.heap(S, g, x, y0 + h * 0.12, w * 0.86, false, 11, 0.9);
    R(g, x0, y0, w, h, "#a8683a", { rx: 6 }); X.tex(S, g, X.rect(x0, y0, w, h), "wood", { s: 0.5, k: 0.9 });
    [0.33, 0.66].forEach(function (k) { line(g, "M" + f1(x0) + " " + f1(y0 + h * k) + "H" + f1(x0 + w), "#6a3a1c", w * 0.008); line(g, "M" + f1(x0) + " " + f1(y0 + h * k + w * 0.008) + "H" + f1(x0 + w), "#d89a62", w * 0.005, { opacity: 0.7 }); });
    [0.27, 0.73].forEach(function (k) { var cx = x0 + w * k, cy = y0 + h * 0.52, u = w * 0.062; Pa(g, "M" + f1(cx) + " " + f1(cy - u * 1.5) + "L" + f1(cx + u) + " " + f1(cy) + "L" + f1(cx) + " " + f1(cy + u * 1.5) + "L" + f1(cx - u) + " " + f1(cy) + "Z", C.gold, { stroke: C.goldD, "stroke-width": f1(w * 0.008) }); Pa(g, "M" + f1(cx) + " " + f1(cy - u * 0.8) + "L" + f1(cx + u * 0.5) + " " + f1(cy) + "L" + f1(cx) + " " + f1(cy + u * 0.8) + "L" + f1(cx - u * 0.5) + " " + f1(cy) + "Z", C.red); });
    [0.05, 0.47, 0.89].forEach(function (k) { R(g, x0 + w * k, y0, w * 0.06, h, C.iron); [0.16, 0.5, 0.84].forEach(function (m) { Ci(g, x0 + w * (k + 0.03), y0 + h * m, w * 0.014, "#7a5a18"); Ci(g, x0 + w * (k + 0.03), y0 + h * m - w * 0.002, w * 0.011, C.goldL); }); });
    R(g, x0 - 4, y0 - 4, w + 8, h * 0.1, C.iron, { rx: 4 });
    R(g, x - w * 0.055, y0 + h * 0.1, w * 0.11, h * 0.24, C.goldD, { rx: 4 }); Ci(g, x, y0 + h * 0.2, w * 0.016, "#2a1808");
    return g;
  };
  /** a torch on an iron bracket; the flame is returned so the scene can breathe it */
  L.torch = function (S, parent, x, y, s) {
    var g = G(parent);
    X.blend(El(g, x, y - 40 * s, 230 * s, 260 * s, H.rgrad(S, [[0, "#ffb050", 0.5], [0.5, "#ff8830", 0.16], [1, "#ff8020", 0]])), "screen");
    line(g, "M" + f1(x) + " " + f1(y + 10 * s) + "L" + f1(x) + " " + f1(y + 110 * s), C.woodD, 20 * s);
    line(g, "M" + f1(x - 34 * s) + " " + f1(y + 70 * s) + "H" + f1(x + 34 * s), C.iron, 12 * s);
    R(g, x - 22 * s, y - 2 * s, 44 * s, 30 * s, C.iron, { rx: 8 * s });
    var fl = G(g);
    [[1, "#e8621c", 96], [0.68, "#ffa230", 72], [0.38, "#ffe38a", 44]].forEach(function (f) {
      var w = 30 * s * f[0], h = f[2] * s;
      Pa(fl, "M" + f1(x) + " " + f1(y - h) + "C" + f1(x + w * 0.5) + " " + f1(y - h * 0.62) + " " + f1(x + w * 1.25) + " " + f1(y - h * 0.3) + " " + f1(x + w * 0.7) + " " + f1(y - 2) +
        "Q" + f1(x) + " " + f1(y + 10 * s) + " " + f1(x - w * 0.7) + " " + f1(y - 2) + "C" + f1(x - w * 1.25) + " " + f1(y - h * 0.3) + " " + f1(x - w * 0.3) + " " + f1(y - h * 0.55) + " " + f1(x) + " " + f1(y - h) + "Z", f[1]);
    });
    return { g: g, flame: fl, x: x, y: y };
  };
  /** a bronze balance: → {beam, left, right, cx, top, half}; each pan group hangs level and is moved by the scene */
  L.balance = function (S, parent, cx, top, foot, half) {
    var g = G(parent), br = "#a8702c", brL = "#e0a85a", brD = "#5e3a14", drop = 330;
    El(g, cx, foot + 6, 210, 30, "#140a04", { opacity: 0.55, filter: S.blur(10) });
    Pa(g, "M" + (cx - 170) + " " + foot + "Q" + (cx - 150) + " " + (foot - 50) + " " + (cx - 40) + " " + (foot - 60) + "L" + (cx - 20) + " " + top + "H" + (cx + 20) + "L" + (cx + 40) + " " + (foot - 60) + "Q" + (cx + 150) + " " + (foot - 50) + " " + (cx + 170) + " " + foot + "Z",
      H.grad(S, [[0, brL], [0.45, br], [1, brD]], cx - 120, 0, cx + 120, 0));
    function pan(side) {
      var p = G(g), px = cx + side * half, py = top + drop;
      line(p, "M" + px + " " + top + "L" + (px - 150) + " " + py, brD, 6); line(p, "M" + px + " " + top + "L" + (px + 150) + " " + py, brD, 6); line(p, "M" + px + " " + top + "L" + px + " " + (py - 6), brD, 3, { opacity: 0.7 });
      var load = G(p);
      Pa(p, "M" + (px - 164) + " " + py + "Q" + px + " " + (py + 92) + " " + (px + 164) + " " + py + "Z", H.grad(S, [[0, brL], [0.5, br], [1, brD]], px - 164, 0, px + 164, 0));
      line(p, "M" + (px - 164) + " " + py + "H" + (px + 164), brL, 10);
      return { g: p, load: load, x: px, y: py };
    }
    var beam = G(g);
    line(beam, "M" + (cx - half) + " " + top + "H" + (cx + half), br, 24); line(beam, "M" + (cx - half) + " " + (top - 6) + "H" + (cx + half), brL, 6);
    Ci(beam, cx - half, top, 18, brD); Ci(beam, cx + half, top, 18, brD);
    var left = pan(-1), right = pan(1);
    Ci(g, cx, top, 38, br); Ci(g, cx, top, 17, brD); Pa(g, "M" + (cx - 14) + " " + (top - 30) + "L" + cx + " " + (top - 92) + "L" + (cx + 14) + " " + (top - 30) + "Z", brL);
    return { g: g, beam: beam, left: left, right: right, cx: cx, top: top, half: half };
  };
  /** a Greek temple front standing on (x, base), w wide: steps, fluted columns, painted frieze, roof tiles */
  L.temple = function (S, parent, x, base, w) {
    var g = G(parent), h = w * 0.56, x0 = x - w / 2, i, k, BL = "#2f7fae", RD = "#c4452f";
    for (i = 0; i < 3; i++) {
      var sx = x0 - 36 + i * 12, sw = w + 72 - i * 24, sy = base - 20 * (i + 1);
      R(g, sx, sy, sw, 22, i % 2 ? "#e2d3b2" : C.marble); R(g, sx, sy, sw, 4, "#fffdf4", { opacity: 0.9 }); R(g, sx, sy + 17, sw, 5, C.marbleD, { opacity: 0.55 });
      for (k = 1; k < 9; k++) line(g, "M" + f1(sx + sw * (k + (i % 2) * 0.5) / 9) + " " + (sy + 4) + "v14", C.marbleD, 1.6, { opacity: 0.6 });
    }
    var fy = base - 60, ct = fy - h * 0.72, n = 6, cw = w / 12.5;
    R(g, x0 + 16, ct, w - 32, fy - ct, H.grad(S, [[0, "#a8633f"], [1, "#d59a66"]], 0, ct, 0, fy));
    for (k = 0; k < 7; k++) line(g, "M" + f1(x0 + 16) + " " + f1(ct + (fy - ct) * (k + 1) / 8) + "H" + f1(x0 + w - 16), "#8a4a2c", 2, { opacity: 0.45 });
    var dw = w * 0.18, dh = fy - ct - h * 0.18;   // the bronze doors, studded
    R(g, x - dw / 2 - 8, ct + h * 0.18 - 8, dw + 16, dh + 8, C.marble); R(g, x - dw / 2, ct + h * 0.18, dw, dh, "#2f6f6a"); R(g, x - 2, ct + h * 0.18, 4, dh, "#173f3c");
    for (i = 0; i < 5; i++) [-0.36, -0.14, 0.14, 0.36].forEach(function (m) { Ci(g, x + dw * m, ct + h * 0.18 + dh * (i + 0.5) / 5, 4.4, C.goldL, { stroke: C.goldD, "stroke-width": 1.4 }); });
    for (i = 0; i < n; i++) {
      var cx = x0 + cw * 0.8 + i * (w - cw * 1.6) / (n - 1);
      Pa(g, "M" + f1(cx + cw * 0.3) + " " + f1(fy) + "L" + f1(cx + cw * 0.3) + " " + f1(ct + 16) + "H" + f1(cx + cw * 0.95) + "L" + f1(cx + cw * 1.05) + " " + f1(fy) + "Z", "#5a2a16", { opacity: 0.28 });
      Pa(g, "M" + f1(cx - cw / 2) + " " + f1(fy) + "L" + f1(cx - cw * 0.4) + " " + f1(ct + 16) + "H" + f1(cx + cw * 0.4) + "L" + f1(cx + cw / 2) + " " + f1(fy) + "Z", H.grad(S, [[0, "#fffaf0"], [0.55, C.marble], [1, "#c3ae86"]], cx - cw / 2, 0, cx + cw / 2, 0));
      [-0.36, -0.22, -0.07, 0.08, 0.22, 0.35].forEach(function (k) { line(g, "M" + f1(cx + cw * k * 0.8) + " " + f1(ct + 26) + "L" + f1(cx + cw * k) + " " + f1(fy - 12), C.marbleD, 1.7, { opacity: 0.6 }); line(g, "M" + f1(cx + cw * k * 0.8 + 2) + " " + f1(ct + 26) + "L" + f1(cx + cw * k + 2) + " " + f1(fy - 12), "#fffdf4", 1.2, { opacity: 0.8 }); });
      Pa(g, "M" + f1(cx - cw * 0.4) + " " + f1(ct + 24) + "L" + f1(cx - cw * 0.6) + " " + f1(ct + 10) + "H" + f1(cx + cw * 0.6) + "L" + f1(cx + cw * 0.4) + " " + f1(ct + 24) + "Z", "#e4d6b6");
      R(g, cx - cw * 0.66, ct, cw * 1.32, 12, C.marble, { rx: 2 }); R(g, cx - cw * 0.4, ct + 24, cw * 0.8, 3, RD, { opacity: 0.8 }); R(g, cx - cw * 0.58, fy - 10, cw * 1.16, 12, "#e2d3b2", { rx: 3 });
    }
    var fr = h * 0.13, ft = ct - fr;
    R(g, x0 - 8, ft, w + 16, fr, C.marble); R(g, x0 - 8, ct - 7, w + 16, 7, RD); R(g, x0 - 8, ft, w + 16, 5, "#fffdf4");
    var m = 13, st = (w - 4) / m;
    for (i = 0; i < m; i++) {   // triglyphs in blue, a small sprig or a rosette between them
      var tx = x0 + 2 + i * st;
      [0, 0.13, 0.26].forEach(function (k) { R(g, tx + st * k, ft + 9, st * 0.095, fr - 20, BL); });
      var ox = tx + st * 0.68, oy = ft + fr * 0.46, u = st * 0.2;
      if (i % 2) { Ci(g, ox, oy, u, RD); Ci(g, ox, oy, u * 0.55, "#ffe08a"); Ci(g, ox, oy, u * 0.2, RD); }
      else { line(g, "M" + f1(ox) + " " + f1(oy + u * 1.2) + "V" + f1(oy - u) + "M" + f1(ox - u) + " " + f1(oy - u * 0.4) + "Q" + f1(ox) + " " + f1(oy + u * 0.6) + " " + f1(ox + u) + " " + f1(oy - u * 0.4), C.stemD, 2.6); Ci(g, ox, oy - u, u * 0.38, C.flower); Ci(g, ox - u, oy - u * 0.5, u * 0.26, C.flower); Ci(g, ox + u, oy - u * 0.5, u * 0.26, C.flower); }
    }
    var py = ft, ph = h * 0.31;
    Pa(g, "M" + f1(x0 - 26) + " " + f1(py) + "L" + f1(x) + " " + f1(py - ph) + "L" + f1(x0 + w + 26) + " " + f1(py) + "Z", C.marble);
    Pa(g, "M" + f1(x0 + 40) + " " + f1(py - 9) + "L" + f1(x) + " " + f1(py - ph * 0.78) + "L" + f1(x0 + w - 40) + " " + f1(py - 9) + "Z", BL);
    // in the gable: the plant itself, green and yellow on a white disc, between two garlands
    var gx = x, gy = py - 12, gr = ph * 0.31; Ci(g, gx, gy - ph * 0.27, gr, "#fff8e8", { stroke: C.gold, "stroke-width": w * 0.008 });
    L.plant(S, g, gx, gy - ph * 0.27 + gr * 0.82, gr * 1.6, { seed: 5, fronds: true, shadow: false });
    [-1, 1].forEach(function (d) { for (var j = 0; j < 9; j++) { var lx = gx + d * w * (0.13 + j * 0.03), ly = gy - 9 - (j % 2) * 5; El(g, lx, ly, 9.5, 4, j % 2 ? "#ffe08a" : "#fffaf0", { transform: "rotate(" + (d * -24) + " " + f1(lx) + " " + f1(ly) + ")" }); } });
    // the roof edge: tiles seen from below, and three ornaments
    [-1, 1].forEach(function (d) {
      var ex = d < 0 ? x0 - 30 : x0 + w + 30; line(g, "M" + f1(ex) + " " + f1(py - 2) + "L" + f1(x) + " " + f1(py - ph - 3), RD, 12); line(g, "M" + f1(ex) + " " + f1(py - 6) + "L" + f1(x) + " " + f1(py - ph - 7), "#f08a5c", 3.5);
      for (var j = 1; j < 20; j++) Ci(g, ex + (x - ex) * j / 20, py - 4 - (ph + 1) * j / 20, 4.4, "#ffb47e");
    });
    [[x0 - 24, py - 6], [x, py - ph - 4], [x0 + w + 24, py - 6]].forEach(function (a) { [-50, -25, 0, 25, 50].forEach(function (r) { El(g, a[0], a[1] - 15, 4.6, 15, r % 50 ? C.goldL : C.gold, { transform: "rotate(" + r + " " + f1(a[0]) + " " + f1(a[1]) + ")", stroke: C.goldD, "stroke-width": 1.2 }); }); });
    return g;
  };
  /** a merchant ship with one square sail, bundles and jars on its deck; (x, y) = the waterline's middle */
  L.ship = function (S, parent, x, y, s) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" }), k;
    El(b, 0, 40, 270, 16, "#0e3f58", { opacity: 0.35, filter: S.blur(6) });
    line(b, "M0 -40V-352", C.woodD, 15); line(b, "M-3 -40V-350", C.woodL, 4); line(b, "M-158 -302H158", C.woodD, 11); line(b, "M-156 -305H156", C.woodL, 3);
    var sail = "M-146 -296H146Q176 -200 140 -104Q0 -80 -140 -104Q-104 -200 -146 -296Z", cl = X.clip(S, b, sail);
    Pa(cl, sail, "#fff3d6");
    [-86, -28, 30, 88].forEach(function (k) { Pa(cl, "M" + k + " -294Q" + (k + 26) + " -200 " + (k + 6) + " -80L" + (k + 30) + " -80Q" + (k + 52) + " -200 " + (k + 26) + " -294Z", "#e0502f"); });
    X.tex(S, cl, sail, "weave", { s: 0.18, k: 0.35 });
    Pa(cl, "M-146 -296H146V-270H-146Z", "#7a2a14", { opacity: 0.22 }); [-110, -50, 10, 70, 126].forEach(function (k) { line(cl, "M" + k + " -296Q" + (k + 26) + " -200 " + (k + 4) + " -84", "#8a5a2a", 1.6, { opacity: 0.5, "stroke-dasharray": "5 5" }); });
    El(cl, 10, -196, 50, 50, "#fff8e4", { stroke: "#e0a02c", "stroke-width": 5 }); L.plant(S, cl, 10, -154, 82, { seed: 64, fronds: false, shadow: false });
    line(b, sail, "#b98a4c", 3); for (k = -140; k <= 140; k += 28) line(b, "M" + k + " -306l4 12", "#5a3a1e", 3);
    line(b, "M0 -340L-190 -50M0 -340L190 -50M0 -340L228 -98", C.woodD, 3, { opacity: 0.8 });
    [1, 2, 3, 4, 5, 6].forEach(function (i) { var t = i / 7; line(b, "M" + f1(-190 * t) + " " + f1(-340 + 290 * t) + "l" + f1(24 * t + 6) + " 0", C.woodD, 2, { opacity: 0.8 }); });
    Pa(b, "M0 -352L62 -340L0 -322Z", "#2f8fae"); line(b, "M0 -337L50 -339", "#ffe08a", 4);
    L.bundle(S, b, -92, -62, 120, { seed: 61, shadow: false }); L.bundle(S, b, 26, -66, 130, { seed: 62, shadow: false }); L.bundle(S, b, 128, -60, 100, { seed: 63, shadow: false }); L.bundle(S, b, -30, -90, 110, { seed: 65, shadow: false });
    L.amphora(S, b, -166, -44, 58, 1); L.amphora(S, b, 178, -46, 54, 0);
    var hull = "M-236 -84Q-214 -46 -190 -48H190Q222 -52 238 -108Q252 -76 240 -44Q214 22 120 34H-130Q-206 20 -236 -84Z";
    Pa(b, hull, H.grad(S, [[0, "#c98a50"], [1, "#74421f"]], 0, -60, 0, 34)); X.tex(S, b, hull, "wood", { s: 0.3, k: 0.7, rot: 90 });
    line(b, "M-204 -34Q0 -14 214 -38", "#ffd9a0", 7); line(b, "M-212 -46Q0 -26 226 -52", "#e0502f", 6); line(b, "M-190 -16Q0 4 200 -20", C.woodD, 3, { opacity: 0.7 }); line(b, "M-176 2Q0 18 186 -2", C.woodD, 4, { opacity: 0.7 }); line(b, "M-156 18Q0 30 160 14", C.woodD, 3, { opacity: 0.6 });
    for (k = -150; k <= 170; k += 40) Ci(b, k, -27 + Math.abs(k) * -0.03, 3, "#ffe08a");
    line(b, "M-236 -84Q-262 -104 -246 -126Q-228 -132 -226 -114", "#c98a50", 11); line(b, "M238 -108Q256 -128 244 -144", "#c98a50", 11);
    [-130, -80, -30, 20, 70, 120].forEach(function (k) { line(b, "M" + k + " -6L" + (k - 44) + " 62", "#5a3216", 7); line(b, "M" + (k - 1) + " -7L" + (k - 43) + " 58", "#d8a468", 2.4); line(b, "M" + (k - 36) + " 50l-12 18", "#5a3216", 13); line(b, "M" + (k - 66) + " 68q10 -7 20 0q9 5 18 0", "#eafcff", 3, { opacity: 0.85 }); });
    line(b, "M-250 34q24 -14 46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0t46 0", "#eafcff", 5, { opacity: 0.8 });
    return { g: g, body: b };
  };
  /** a wine or oil jar with a painted band; (x, base), h tall, tone 0 terracotta / 1 cream / 2 blue */
  L.amphora = function (S, parent, x, base, h, tone, o) {
    var g = G(parent), T = [["#e08a56", "#b85a32", "#6e2c14", "#5a1e0e"], ["#fff0d0", "#e6c692", "#a47a48", "#a83a24"], ["#6fc0cc", "#2f8c9e", "#14505e", "#fff0d0"]][tone || 0], w = h * 0.52, X0 = x, y = base - h;
    if (!o || o.shadow !== false) El(g, x + w * 0.1, base, w * 0.44, h * 0.045, "#2a1606", { opacity: 0.35, filter: S.blur(5) });
    [-1, 1].forEach(function (d) { line(g, "M" + f1(x + d * w * 0.16) + " " + f1(y + h * 0.09) + "C" + f1(x + d * w * 0.5) + " " + f1(y + h * 0.06) + " " + f1(x + d * w * 0.48) + " " + f1(y + h * 0.22) + " " + f1(x + d * w * 0.38) + " " + f1(y + h * 0.33), T[2], h * 0.06); line(g, "M" + f1(x + d * w * 0.2) + " " + f1(y + h * 0.085) + "C" + f1(x + d * w * 0.47) + " " + f1(y + h * 0.07) + " " + f1(x + d * w * 0.46) + " " + f1(y + h * 0.2) + " " + f1(x + d * w * 0.38) + " " + f1(y + h * 0.3), T[1], h * 0.028); });
    var d = "M" + f1(x - w * 0.15) + " " + f1(y + h * 0.05) + "V" + f1(y + h * 0.2) + "C" + f1(x - w * 0.52) + " " + f1(y + h * 0.28) + " " + f1(x - w * 0.56) + " " + f1(y + h * 0.55) + " " + f1(x - w * 0.12) + " " + f1(base) + "H" + f1(x + w * 0.12) + "C" + f1(x + w * 0.56) + " " + f1(y + h * 0.55) + " " + f1(x + w * 0.52) + " " + f1(y + h * 0.28) + " " + f1(x + w * 0.15) + " " + f1(y + h * 0.2) + "V" + f1(y + h * 0.05) + "Z";
    Pa(g, d, H.grad(S, [[0, T[1]], [0.34, T[0]], [0.7, T[1]], [1, T[2]]], x - w / 2, 0, x + w / 2, 0));
    var cl = X.clip(S, g, d); if (h > 60) X.tex(S, cl, d, "plaster", { s: 0.3, k: 0.4 });
    [0.3, 0.52].forEach(function (k) { line(cl, "M" + f1(x - w * 0.5) + " " + f1(y + h * k - h * 0.012) + "Q" + f1(x) + " " + f1(y + h * k + h * 0.05) + " " + f1(x + w * 0.5) + " " + f1(y + h * k - h * 0.012), T[3], h * 0.018); });
    for (var i = 0, zz = ""; i <= 12; i++) { var u = i / 12, zx = x - w * 0.48 + w * 0.96 * u; zz += (i ? "L" : "M") + f1(zx) + " " + f1(y + h * (0.385 + 0.05 * Math.sin(Math.PI * u)) + (i % 2 ? h * 0.05 : 0)); }
    line(cl, zz, T[3], h * 0.016);
    line(cl, "M" + f1(x - w * 0.3) + " " + f1(y + h * 0.32) + "Q" + f1(x - w * 0.36) + " " + f1(y + h * 0.5) + " " + f1(x - w * 0.18) + " " + f1(y + h * 0.74), "#fffdf0", h * 0.03, { opacity: 0.45 });
    R(g, x - w * 0.21, y, w * 0.42, h * 0.06, T[1], { rx: h * 0.02 }); R(g, x - w * 0.19, y + h * 0.006, w * 0.38, h * 0.018, T[0], { rx: 2 });
    return g;
  };
  /** a clay cooking pot on three stones over embers; (x, base) */
  L.pot = function (S, parent, x, base, s) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + s + ")" });
    El(b, 0, 4, 190, 22, "#140a04", { opacity: 0.45, filter: S.blur(9) });
    X.blend(El(b, 0, -30, 150, 70, H.rgrad(S, [[0, "#ff9a30", 0.9], [1, "#ff6a10", 0]])), "screen");
    [[-92, 30], [0, 24], [96, 30]].forEach(function (p) { El(b, p[0], -16, p[1], 22, "#7d6a58"); });
    Pa(b, "M-104 -190Q-150 -130 -118 -74Q-90 -30 0 -30Q90 -30 118 -74Q150 -130 104 -190Z", H.grad(S, [[0, C.clayL], [0.5, C.clay], [1, C.clayD]], -130, 0, 130, 0));
    var body = "M-104 -190Q-150 -130 -118 -74Q-90 -30 0 -30Q90 -30 118 -74Q150 -130 104 -190Z", cl = X.clip(S, b, body), i, zz = "";
    X.tex(S, cl, body, "plaster", { s: 0.4, k: 0.28 });
    line(cl, "M-140 -146Q0 -112 140 -146M-140 -96Q0 -62 140 -96", "#ffe4b4", 5); for (i = 0; i <= 22; i++) zz += (i ? "L" : "M") + (-132 + i * 12) + " " + f1((i % 2 ? -100 : -128) + 22 * Math.sin(Math.PI * i / 22)); line(cl, zz, "#ffe4b4", 4.5);
    line(cl, "M-104 -168Q-126 -128 -100 -84", "#ffd9b0", 11, { opacity: 0.5 });
    [-1, 1].forEach(function (d) { line(b, "M" + d * 112 + " -172C" + d * 168 + " -170 " + d * 160 + " -118 " + d * 128 + " -120", C.clayD, 17); line(b, "M" + d * 114 + " -173C" + d * 160 + " -170 " + d * 154 + " -124 " + d * 130 + " -124", C.clayL, 6); });
    for (i = 0; i < 9; i++) { var ex = -84 + i * 21; Pa(b, "M" + (ex - 9) + " -8Q" + (ex - 12) + " -30 " + (ex + (i % 2 ? 4 : -4)) + " " + (-44 - (i % 3) * 7) + "Q" + (ex + 12) + " -28 " + (ex + 9) + " -8Z", i % 2 ? "#ffb63c" : "#ff7a24"); }
    [[-60, 2, 14], [44, -2, -12], [-6, 6, 4]].forEach(function (l) { line(b, "M" + (l[0] - 44) + " " + (l[1] + l[2] * 0.5) + "L" + (l[0] + 44) + " " + (l[1] - l[2] * 0.5), "#6a3a1c", 15); line(b, "M" + (l[0] - 40) + " " + (l[1] + l[2] * 0.5 - 4) + "L" + (l[0] + 40) + " " + (l[1] - l[2] * 0.5 - 4), "#b9804c", 4); });
    El(b, 0, -192, 112, 25, C.clayD); El(b, 0, -193, 104, 21, C.clayL); El(b, 0, -194, 90, 17, "#b9a03a"); El(b, -20, -197, 50, 7, "#e6cf6a", { opacity: 0.8 });
    line(b, "M62 -196L128 -300", "#8a5a2e", 13); line(b, "M60 -200L124 -300", "#d8a468", 4);
    [[-62, -192], [28, -188], [-16, -201], [58, -196]].forEach(function (c) { El(b, c[0], c[1], 9, 5, "#e8703a"); });
    [-40, 6, 44].forEach(function (k, i) { L.umbel(S, b, k, -196 - i * 4, 30, 70 + i); });
    var st = G(b);
    [-46, 8, 56].forEach(function (k) { line(st, "M" + k + " -232c-22 -34 24 -54 2 -92c-12 -22 6 -42 16 -52", "#fff6e2", 9, { opacity: 0.45, filter: S.blur(3) }); });
    return { g: g, steam: st };
  };
  /** a stone mortar with its pestle and two small jars; (x, base) */
  L.mortar = function (S, parent, x, base, s) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + s + ")" });
    El(b, 0, 4, 200, 22, "#140a04", { opacity: 0.45, filter: S.blur(9) });
    line(b, "M26 -130L112 -262", "#8a7a68", 34); line(b, "M24 -134L106 -260", "#b4a48e", 12);
    Pa(b, "M-100 -150Q-92 -44 -50 -22V0H50V-22Q92 -44 100 -150Z", H.grad(S, [[0, "#d8ccb6"], [0.5, "#b0a08a"], [1, "#6e6050"]], -100, 0, 100, 0));
    var mb = "M-100 -150Q-92 -44 -50 -22V0H50V-22Q92 -44 100 -150Z"; X.tex(S, b, mb, "rock", { s: 0.4, k: 0.55 });
    var mc = X.clip(S, b, mb); line(mc, "M-110 -112Q0 -88 110 -112M-104 -92Q0 -68 104 -92", "#8a6a3c", 4, { opacity: 0.8 }); for (var i = 0; i < 9; i++) { var fx = -80 + i * 20; Pa(mc, "M" + fx + " " + f1(-104 + 14 * Math.sin(Math.PI * (i + 0.5) / 9)) + "l8 -9l8 9l-8 9Z", "#d8703a", { opacity: 0.85 }); }
    line(mc, "M-84 -138Q-78 -60 -44 -30", "#fffaf0", 9, { opacity: 0.5 });
    El(b, 0, -150, 100, 24, "#a8927a"); El(b, 0, -146, 82, 17, "#7d9a34"); El(b, -18, -149, 40, 7, "#b4cc5e"); [[-40, -146], [10, -140], [34, -150], [-8, -152]].forEach(function (c) { El(b, c[0], c[1], 8, 4, "#e9bd34"); });
    line(b, "M26 -138L112 -262", "#8a7a68", 30); line(b, "M22 -140L104 -260", "#d8ccb6", 9);
    [[-150, 1], [152, 0.82]].forEach(function (j, i) {
      var jg = G(b, { transform: "translate(" + j[0] + " 0) scale(" + j[1] + ")" });
      Pa(jg, "M-26 -120H26V-98Q58 -82 52 -40Q44 0 0 0Q-44 0 -52 -40Q-58 -82 -26 -98Z", i ? "#2f94a6" : C.clay);
      var jc = X.clip(S, jg, "M-26 -120H26V-98Q58 -82 52 -40Q44 0 0 0Q-44 0 -52 -40Q-58 -82 -26 -98Z"); line(jc, "M-60 -70Q0 -56 60 -70M-60 -30Q0 -16 60 -30", "#ffe4b4", 4); for (var z = 0, zz = ""; z <= 10; z++) zz += (z ? "L" : "M") + (-55 + z * 11) + " " + f1((z % 2 ? -38 : -54) + 8 * Math.sin(Math.PI * z / 10)); line(jc, zz, "#ffe4b4", 3.5);
      R(jg, -34, -134, 68, 18, i ? "#1f5f70" : C.clayD, { rx: 6 }); R(jg, -31, -132, 62, 5, i ? "#7fd0da" : C.clayL, { rx: 2 }); El(jg, -26, -66, 7, 24, "#fff8e8", { opacity: 0.5 }); El(jg, 0, -136, 22, 8, "#e6cf6a");
    });
    return { g: g };
  };
  /** a sheep in profile (an animal, drawn simply); (x, base), facing: 1 right, -1 left */
  L.sheep = function (S, parent, x, base, s, facing) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + s * (facing || 1) + " " + s + ")" });
    El(b, 4, 2, 100, 12, "#140a04", { opacity: 0.35, filter: S.blur(6) });
    [-52, -26, 30, 54].forEach(function (k) { line(b, "M" + k + " -44V-6", "#4a3628", 12); line(b, "M" + (k - 3) + " -40V-12", "#7a5c44", 3); R(b, k - 7, -8, 14, 9, "#1f140c", { rx: 3 }); });
    var body = G(b);
    El(body, 0, -74, 82, 46, "#efe6d2");
    [[-70, -80, 28], [-46, -106, 30], [-8, -116, 32], [34, -108, 30], [66, -84, 27], [52, -52, 27], [8, -44, 30], [-42, -50, 29]].forEach(function (c) { Ci(body, c[0], c[1], c[2], "#fbf5e6"); });
    var wr = S.rng(Math.round(x) + 5), cu = "", cs = "";   // the fleece in curls, darker underneath
    for (var wi = 0; wi < 54; wi++) { var wa = wr() * 6.283, wd = Math.sqrt(wr()), wx = Math.cos(wa) * wd * 84, wy = -76 + Math.sin(wa) * wd * 50, wz = 6 + wr() * 5, arc = "M" + f1(wx - wz) + " " + f1(wy) + "a" + f1(wz) + " " + f1(wz) + " 0 0 1 " + f1(wz * 2) + " 0a" + f1(wz * 0.5) + " " + f1(wz * 0.5) + " 0 0 1 " + f1(-wz) + " 0"; if (wy > -66) cs += arc; else cu += arc; }
    line(body, cu, "#d8c8a4", 2.4, { opacity: 0.9 }); line(body, cs, "#b9a27a", 2.6, { opacity: 0.85 }); El(body, 0, -36, 70, 14, "#a88e64", { opacity: 0.3 });
    var head = G(b);
    Pa(head, "M54 -106Q84 -126 108 -100Q130 -74 133 -50Q131 -33 114 -35Q92 -43 74 -64Q56 -84 54 -106Z", "#4a3628");
    El(head, 122, -44, 9, 7, "#2c1d12"); line(head, "M70 -100Q96 -112 112 -88", "#7a5c44", 5, { opacity: 0.8 }); line(head, "M112 -38q8 2 14 -2", "#1a100a", 2.4);
    Pa(head, "M76 -100Q50 -112 34 -90Q56 -80 80 -90Z", "#35251a");
    Ci(head, 98, -84, 6.5, "#f6efde"); Ci(head, 99, -83, 3.6, "#140a04");
    Ci(head, 66, -112, 15, "#f6efde"); Ci(head, 82, -116, 12, "#f6efde");
    return { g: g, head: head, x: x, base: base, s: s };
  };
  /** a high-backed throne on two steps with a purple cloth and a laurel wreath above; (x, base) */
  L.throne = function (S, parent, x, base) {
    var g = G(parent), i;
    El(g, x, base + 8, 340, 40, "#140a04", { opacity: 0.55, filter: S.blur(12) });
    R(g, x - 330, base - 46, 660, 50, C.marbleSh); R(g, x - 270, base - 92, 540, 48, C.marble);
    Pa(g, "M" + (x - 180) + " " + (base - 92) + "V" + (base - 640) + "Q" + x + " " + (base - 770) + " " + (x + 180) + " " + (base - 640) + "V" + (base - 92) + "Z", H.grad(S, [[0, C.goldL], [0.45, C.gold], [1, C.goldD]], x - 180, 0, x + 180, 0));
    Pa(g, "M" + (x - 128) + " " + (base - 300) + "V" + (base - 596) + "Q" + x + " " + (base - 690) + " " + (x + 128) + " " + (base - 596) + "V" + (base - 300) + "Z", C.purple);
    Ci(g, x - 180, base - 646, 30, C.gold); Ci(g, x + 180, base - 646, 30, C.gold);
    R(g, x - 228, base - 318, 456, 56, C.purpleL, { rx: 16 }); R(g, x - 218, base - 266, 436, 30, C.goldD);
    [-1, 1].forEach(function (s) {
      R(g, x + s * 236 - 30, base - 404, 60, 312, C.gold, { rx: 8 }); R(g, x + s * 236 - 12, base - 396, 10, 290, C.goldL);
      R(g, x + s * 236 - 52, base - 436, 104, 38, C.goldL, { rx: 16 }); El(g, x + s * 236, base - 92, 46, 18, C.goldD);
    });
    R(g, x - 190, base - 236, 380, 144, C.goldD); R(g, x - 160, base - 216, 320, 104, C.purple, { rx: 8 });
    line(g, "M" + (x - 154) + " " + (base - 312) + "V" + (base - 618) + "Q" + x + " " + (base - 730) + " " + (x + 154) + " " + (base - 618) + "V" + (base - 312), C.goldD, 5); line(g, "M" + (x - 158) + " " + (base - 312) + "V" + (base - 620) + "Q" + x + " " + (base - 734) + " " + (x + 150) + " " + (base - 622), "#fff2b8", 3);
    [-1, 1].forEach(function (s) { for (var j = 0; j < 8; j++) { var jy = base - 590 + j * 36; if (jy < base - 330) { Ci(g, x + s * 166, jy, 9, C.goldD); Ci(g, x + s * 166, jy, 7, j % 2 ? "#d83a34" : "#2fa0b4"); Ci(g, x + s * 166 - 2, jy - 2.5, 2.2, "#ffffff"); } }
      Ci(g, x + s * 180, base - 646, 30, "none", { stroke: C.goldD, "stroke-width": 4 }); Ci(g, x + s * 180, base - 646, 13, "#d83a34", { stroke: C.goldL, "stroke-width": 4 }); El(g, x + s * 180 - 10, base - 660, 8, 5, "#fffdf0", { opacity: 0.9 });
      for (var m = 0; m < 4; m++) { var ry = base - 366 + m * 66; Ci(g, x + s * 236, ry, 15, "none", { stroke: C.goldD, "stroke-width": 4 }); Ci(g, x + s * 236, ry, 6, C.goldL); }
      line(g, "M" + (x + s * 236 - 40) + " " + (base - 424) + "q40 -14 80 0", "#fffbe0", 4); });
    var cc = X.clip(S, g, "M" + (x - 128) + " " + (base - 300) + "V" + (base - 596) + "Q" + x + " " + (base - 690) + " " + (x + 128) + " " + (base - 596) + "V" + (base - 300) + "Z");
    for (i = 0; i < 6; i++) for (var c2 = 0; c2 < 6; c2++) { var dx0 = x - 125 + c2 * 50 + (i % 2) * 25, dy0 = base - 640 + i * 62; Pa(cc, "M" + dx0 + " " + (dy0 - 13) + "L" + (dx0 + 9) + " " + dy0 + "L" + dx0 + " " + (dy0 + 13) + "L" + (dx0 - 9) + " " + dy0 + "Z", C.gold, { opacity: 0.5 }); }
    line(g, "M" + (x - 128) + " " + (base - 302) + "V" + (base - 596) + "Q" + x + " " + (base - 690) + " " + (x + 128) + " " + (base - 596) + "V" + (base - 302), C.goldL, 5);
    for (i = 0; i < 9; i++) { var fx = x - 208 + i * 52; line(g, "M" + fx + " " + (base - 264) + "v20", C.goldL, 5); Ci(g, fx, base - 240, 6, C.gold); }
    line(g, "M" + (x - 214) + " " + (base - 292) + "H" + (x + 214), C.goldL, 4, { "stroke-dasharray": "14 10" });
    [-1, 0, 1].forEach(function (k) { var kx = x + k * 100, ky = base - 164; Pa(g, "M" + kx + " " + (ky - 36) + "L" + (kx + 32) + " " + ky + "L" + kx + " " + (ky + 36) + "L" + (kx - 32) + " " + ky + "Z", "none", { stroke: C.goldL, "stroke-width": 5 }); Ci(g, kx, ky, 11, C.goldL); });
    for (i = 0; i < 3; i++) line(g, "M" + (x - 320 + i * 60) + " " + (base - 40) + "q90 18 210 " + (6 + i * 8), C.marbleD, 2, { opacity: 0.5 });
    // the laurel wreath on the back of the throne
    var cy = base - 510;
    for (i = 0; i < 22; i++) {
      var a = Math.PI * (0.62 + i / 21 * 1.76), lx = x + Math.cos(a) * 76, ly = cy + Math.sin(a) * 76;
      El(g, lx, ly, 26, 11, i % 2 ? "#7ea044" : "#a6c466", { transform: "rotate(" + f1(a * 180 / Math.PI + 90 + (i % 2 ? 24 : -24)) + " " + f1(lx) + " " + f1(ly) + ")" });
    }
    return g;
  };
  /** a cushion with gold tassels, (x, y) = the middle of its top */
  L.cushion = function (S, parent, x, y, w) {
    var g = G(parent), h = w * 0.2;
    Pa(g, "M" + f1(x - w / 2) + " " + f1(y) + "Q" + f1(x) + " " + f1(y + h * 0.35) + " " + f1(x + w / 2) + " " + f1(y) + "Q" + f1(x + w * 0.56) + " " + f1(y + h * 0.6) + " " + f1(x + w / 2) + " " + f1(y + h) +
      "Q" + f1(x) + " " + f1(y + h * 1.5) + " " + f1(x - w / 2) + " " + f1(y + h) + "Q" + f1(x - w * 0.56) + " " + f1(y + h * 0.6) + " " + f1(x - w / 2) + " " + f1(y) + "Z", C.purpleL);
    line(g, q(x - w / 2, y + h * 0.55, x, y + h * 1.05, x + w / 2, y + h * 0.55), C.goldL, w * 0.022);
    for (var i = 1; i < 12; i++) { var t = i / 12, p = qpt(x - w / 2, y + h * 0.55, x, y + h * 1.05, x + w / 2, y + h * 0.55, t), u = w * 0.017; Pa(g, "M" + f1(p[0]) + " " + f1(p[1] + h * 0.1) + "l" + f1(u) + " " + f1(u * 1.5) + "l" + f1(-u) + " " + f1(u * 1.5) + "l" + f1(-u) + " " + f1(-u * 1.5) + "Z", C.gold); Ci(g, p[0], p[1] - h * 0.22, w * 0.007, C.goldL); }
    line(g, q(x - w * 0.49, y + h * 0.08, x, y + h * 0.42, x + w * 0.49, y + h * 0.08), "#c98ae0", w * 0.012, { opacity: 0.7 });
    [-1, 1].forEach(function (s) { [-1, 0, 1].forEach(function (k) { line(g, "M" + f1(x + s * w * 0.52) + " " + f1(y + h * 0.95) + "l" + f1(k * w * 0.014) + " " + f1(h * 0.42), C.goldL, w * 0.006); }); Ci(g, x + s * w * 0.52, y + h * 0.5, w * 0.03, C.gold); line(g, "M" + f1(x + s * w * 0.52) + " " + f1(y + h * 0.5) + "v" + f1(h * 0.7), C.gold, w * 0.02); });
    return g;
  };
  // ---------- the meadow, the cloth and the painted wall (v2: joyful grounds) ----------
  /** a small flower on its stalk: 0 poppy, 1 daisy, 2 lavender, 3 yellow */
  L.bloom = function (g, x, y, s, kind) {
    line(g, "M" + f1(x) + " " + f1(y) + "q" + f1(s * 0.1) + " " + f1(-s * 0.5) + " 0 " + f1(-s), "#5e8a34", Math.max(1.4, s * 0.09)); El(g, x + s * 0.16, y - s * 0.34, s * 0.2, s * 0.08, "#7fae42", { transform: "rotate(-34 " + f1(x + s * 0.16) + " " + f1(y - s * 0.34) + ")" });
    var i, hx = x, hy = y - s;
    if (kind === 0) { [-1, 1].forEach(function (d) { El(g, hx + d * s * 0.15, hy, s * 0.22, s * 0.2, d < 0 ? "#f0482f" : "#d8321e"); }); El(g, hx, hy - s * 0.1, s * 0.24, s * 0.17, "#ff6a4a"); Ci(g, hx, hy, s * 0.075, "#2a1410"); }
    else if (kind === 1) { for (i = 0; i < 9; i++) El(g, hx, hy - s * 0.17, s * 0.062, s * 0.15, "#ffffff", { transform: "rotate(" + i * 40 + " " + f1(hx) + " " + f1(hy) + ")" }); Ci(g, hx, hy, s * 0.1, "#ffc42e"); }
    else if (kind === 2) for (i = 0; i < 6; i++) { El(g, hx - s * 0.07, hy + i * s * 0.1, s * 0.085, s * 0.06, "#8f62c8"); El(g, hx + s * 0.07, hy + i * s * 0.1 + s * 0.04, s * 0.085, s * 0.06, "#b48ae0"); }
    else { for (i = 0; i < 6; i++) El(g, hx, hy - s * 0.13, s * 0.08, s * 0.13, "#ffd23c", { transform: "rotate(" + i * 60 + " " + f1(hx) + " " + f1(hy) + ")" }); Ci(g, hx, hy, s * 0.08, "#e08a1c"); }
  };
  /** an olive tree on (x, base), h tall */
  L.olive = function (S, parent, x, base, h, seed, haze) {
    var g = G(parent), r = S.rng(seed), i, cs = [];
    El(g, x + h * 0.08, base, h * 0.42, h * 0.05, "#2a3a10", { opacity: 0.35 });
    Pa(g, "M" + f1(x - h * 0.07) + " " + f1(base) + "Q" + f1(x - h * 0.02) + " " + f1(base - h * 0.2) + " " + f1(x - h * 0.12) + " " + f1(base - h * 0.44) + "L" + f1(x - h * 0.03) + " " + f1(base - h * 0.4) + "L" + f1(x + h * 0.02) + " " + f1(base - h * 0.5) + "L" + f1(x + h * 0.05) + " " + f1(base - h * 0.38) + "L" + f1(x + h * 0.15) + " " + f1(base - h * 0.45) + "Q" + f1(x + h * 0.05) + " " + f1(base - h * 0.2) + " " + f1(x + h * 0.09) + " " + f1(base) + "Z", "#8a6444");
    line(g, "M" + f1(x + h * 0.02) + " " + f1(base - h * 0.02) + "Q" + f1(x + h * 0.02) + " " + f1(base - h * 0.2) + " " + f1(x) + " " + f1(base - h * 0.4), "#5e4028", h * 0.018);
    for (i = 0; i < 11; i++) { var a = i / 11 * 6.283; cs.push([x + Math.cos(a) * h * 0.27 * (0.8 + r() * 0.4), base - h * 0.68 + Math.sin(a) * h * 0.17, h * (0.13 + r() * 0.05)]); } cs.push([x, base - h * 0.72, h * 0.24]);
    cs.forEach(function (c) { Ci(g, c[0], c[1] + h * 0.03, c[2], "#4f7a34"); }); cs.forEach(function (c) { Ci(g, c[0], c[1] - h * 0.012, c[2] * 0.9, "#6c9a44"); });
    for (i = 0; i < 26; i++) { var lx = x + (r() - 0.5) * h * 0.74, ly = base - h * (0.52 + r() * 0.36); El(g, lx, ly, h * 0.036, h * 0.014, r() < 0.5 ? "#a6c868" : "#8cb454", { transform: "rotate(" + f1(r() * 180) + " " + f1(lx) + " " + f1(ly) + ")" }); }
    if (haze) g.style.opacity = haze;
    return g;
  };
  /** a low bush of leaves */
  L.bush = function (S, g, x, y, s, r) {
    El(g, x + s * 0.1, y + s * 0.02, s * 0.62, s * 0.12, "#2a3a10", { opacity: 0.3 });
    for (var i = 0; i < 9; i++) { var a = -Math.PI * (i + 0.5) / 9, l = s * (0.34 + r() * 0.2), ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l * 0.8; El(g, ex, ey, s * 0.2, s * 0.11, i % 3 === 0 ? "#4f7a34" : i % 3 === 1 ? "#6c9a44" : "#93bc58", { transform: "rotate(" + f1(a * 57.3) + " " + f1(ex) + " " + f1(ey) + ")" }); }
    El(g, x, y - s * 0.12, s * 0.26, s * 0.16, "#5c8a3a");
  };
  L.butterfly = function (g, x, y, s, col, rot) {
    var b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + (rot || 0) + ") scale(" + s + ")" });
    [-1, 1].forEach(function (d) { El(b, d * 13, -9, 13, 10, col, { transform: "rotate(" + d * -28 + " " + d * 13 + " -9)", stroke: "#4a2408", "stroke-width": 2 }); El(b, d * 10, 9, 9, 8, col, { transform: "rotate(" + d * 26 + " " + d * 10 + " 9)", stroke: "#4a2408", "stroke-width": 2 }); Ci(b, d * 15, -10, 3.6, "#fff6da"); });
    line(b, "M0 -14V14", "#4a2408", 4); line(b, "M0 -14q-5 -8 -10 -9M0 -14q5 -8 10 -9", "#4a2408", 1.8); return b;
  };
  /** the woven ground under a page or a coin: bright cloth with Libyan bands. o: {base, dark, a, b, c, bands: [y, ...]} */
  L.cloth = function (S, g, o) {
    var d = X.rect(-500, -500, 2100, 2950), i, j;
    Pa(g, d, H.grad(S, [[0, o.base], [0.55, o.base], [1, o.dark]], 0, 0, 0, 1920)); X.tex(S, g, d, "weave", { s: 0.13, k: 0.34 });
    (o.bands || []).forEach(function (y) {
      R(g, -500, y - 50, 2100, 100, o.dark); [[-50, 7, o.c], [-41, 4, o.a], [37, 4, o.a], [43, 7, o.c]].forEach(function (q) { R(g, -500, y + q[0], 2100, q[1], q[2]); });
      for (i = -8; i < 26; i++) {
        var x = i * 62 + 14; Pa(g, "M" + x + " " + (y - 30) + "L" + (x + 26) + " " + y + "L" + x + " " + (y + 30) + "L" + (x - 26) + " " + y + "Z", i % 2 ? o.a : o.b); Pa(g, "M" + x + " " + (y - 16) + "L" + (x + 14) + " " + y + "L" + x + " " + (y + 16) + "L" + (x - 14) + " " + y + "Z", o.dark); Pa(g, "M" + x + " " + (y - 7) + "L" + (x + 6) + " " + y + "L" + x + " " + (y + 7) + "L" + (x - 6) + " " + y + "Z", o.c);
        [-1, 1].forEach(function (s) { Pa(g, "M" + (x + 31 - 8) + " " + (y + s * 34) + "L" + (x + 31) + " " + (y + s * 20) + "L" + (x + 31 + 8) + " " + (y + s * 34) + "Z", o.c); });
      }
    });
    X.tex(S, g, d, "weave", { s: 0.13, k: 0.2, mode: "soft-light" });
  };
  /** a painted wall panel with a gold key pattern along its foot, from y0 to y1 */
  L.fresco = function (S, g, y0, y1, a, b) {
    var i, u = 44, d = "";
    R(g, -500, y0, 2100, y1 - y0, H.grad(S, [[0, b], [1, a]], 0, y0, 0, y1)); X.tex(S, g, X.rect(-500, y0, 2100, y1 - y0), "plaster", { s: 1, k: 0.26 });
    R(g, -500, y1 - 78, 2100, 78, "#fff0cc"); R(g, -500, y1 - 78, 2100, 7, C.gold); R(g, -500, y1 - 9, 2100, 9, C.gold); R(g, -500, y1 - 2, 2100, 5, "#6a3a1c", { opacity: 0.5 });
    for (i = -11; i < 36; i++) { var x = i * u + 10, y = y1 - 60; d += "M" + x + " " + (y + 40) + "V" + y + "H" + (x + u * 0.8) + "V" + (y + 29) + "H" + (x + u * 0.36) + "V" + (y + 14) + "H" + (x + u * 0.56) + "M" + x + " " + (y + 40) + "H" + (x + u); }
    Pa(g, d, "none", { stroke: a, "stroke-width": 6, "stroke-linejoin": "miter" });
  };
  /** a striped market awning on poles: from x0 to x1, its front edge at y */
  L.awning = function (S, g, x0, x1, y, foot, cols) {
    var n = Math.round((x1 - x0) / 38), w = (x1 - x0) / n, i; [x0 + 14, x1 - 14].forEach(function (x) { line(g, "M" + x + " " + (y - 14) + "V" + foot, "#7a4a24", 13); line(g, "M" + (x - 3) + " " + (y - 14) + "V" + foot, "#d09a60", 4); });
    for (i = 0; i < n; i++) { var x = x0 + i * w, inx = 26; Pa(g, "M" + f1(x0 + inx + (x - x0) * (1 - 2 * inx / (x1 - x0))) + " " + (y - 74) + "L" + f1(x0 + inx + (x + w - x0) * (1 - 2 * inx / (x1 - x0))) + " " + (y - 74) + "L" + f1(x + w) + " " + y + "a" + f1(w / 2) + " 15 0 0 1 " + f1(-w) + " 0Z", cols[i % cols.length]); }
    R(g, x0, y - 4, x1 - x0, 4, "#5a2a10", { opacity: 0.28 }); line(g, "M" + (x0 + 26) + " " + (y - 74) + "H" + (x1 - 26), "#7a4a24", 8);
  };
  /** a woven basket, (x, base), w wide; what is in it is drawn by fill(g, x, y) */
  L.basket = function (S, g, x, base, w, fill) {
    var h = w * 0.5, d = "M" + f1(x - w / 2) + " " + f1(base - h) + "L" + f1(x - w * 0.38) + " " + f1(base) + "H" + f1(x + w * 0.38) + "L" + f1(x + w / 2) + " " + f1(base - h) + "Z";
    El(g, x, base + 2, w * 0.48, w * 0.06, "#2a1606", { opacity: 0.4, filter: S.blur(6) }); El(g, x, base - h, w / 2, w * 0.1, "#8a5a24"); if (fill) fill(g, x, base - h);
    Pa(g, d, "#e0a850"); X.tex(S, g, d, "weave", { s: 0.12, k: 0.9 }); [0.24, 0.62].forEach(function (k) { line(g, "M" + f1(x - w * (0.5 - 0.12 * k)) + " " + f1(base - h * (1 - k)) + "H" + f1(x + w * (0.5 - 0.12 * k)), "#c4452f", w * 0.03); });
    line(g, "M" + f1(x - w / 2) + " " + f1(base - h) + "Q" + f1(x) + " " + f1(base - h + w * 0.13) + " " + f1(x + w / 2) + " " + f1(base - h), "#f6cf84", w * 0.045);
  };
})(window.Khaam);
