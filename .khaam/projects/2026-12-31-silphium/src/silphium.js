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
    wood: "#6e4628", woodD: "#3f2616", woodL: "#9a6c42", iron: "#3c3a3c", red: "#b8322a", purple: "#5e2a5c", purpleL: "#8a4486",
    ink: "#5a3a1e", org: "#e07b2a"
  };
  function P(pts) { return "M" + pts.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L"); }
  function line(g, d, col, w, extra) { var a = { stroke: col, "stroke-width": f1(w), "stroke-linecap": "round", "stroke-linejoin": "round" }, k; for (k in extra || {}) a[k] = extra[k]; return Pa(g, d, "none", a); }
  function q(x0, y0, cx, cy, x1, y1) { return "M" + f1(x0) + " " + f1(y0) + "Q" + f1(cx) + " " + f1(cy) + " " + f1(x1) + " " + f1(y1); }
  function qpt(x0, y0, cx, cy, x1, y1, t) { var u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; }

  /** a round flower head (an umbel): rays from one point to small clusters of yellow flowers */
  function umbel(S, g, x, y, r, seed) {
    var rnd = S.rng(seed), u = G(g), i, n = 15, tips = [];
    for (i = 0; i < n; i++) {
      var a = -Math.PI + (i + 0.5) / n * Math.PI + (rnd() - 0.5) * 0.16, len = r * (0.78 + rnd() * 0.3);
      var tx = x + Math.cos(a) * len, ty = y - r * 0.12 + Math.sin(a) * len * 0.82;
      line(u, q(x, y, (x + tx) / 2, ty + r * 0.06, tx, ty), C.stemL, Math.max(1.6, r * 0.045));
      tips.push([tx, ty]);
    }
    for (i = 0; i < 5; i++) tips.push([x + (rnd() - 0.5) * r * 0.9, y - r * (0.62 + rnd() * 0.42)]);
    tips.forEach(function (t) {
      for (var k = 0; k < 7; k++) {
        var dx = (rnd() - 0.5) * r * 0.3, dy = (rnd() - 0.5) * r * 0.2;
        Ci(u, t[0] + dx, t[1] + dy, Math.max(1.8, r * (0.05 + rnd() * 0.035)), k < 2 ? C.flowerD : k < 5 ? C.flower : C.flowerL);
      }
    });
    return u;
  }
  L.umbel = umbel;
  /** one clasping leaf: a long pointed blade that leaves the stem and bows outward, with a middle rib */
  function blade(g, x, y, dx, dy, w, lit) {
    var mx = x + dx * 0.55, my = y + dy * 0.2, tx = x + dx, ty = y + dy, n = dx < 0 ? -1 : 1;
    Pa(g, "M" + f1(x) + " " + f1(y) + "Q" + f1(mx - n * w * 0.2) + " " + f1(my - w) + " " + f1(tx) + " " + f1(ty) +
      "Q" + f1(mx + n * w * 0.3) + " " + f1(my + w * 0.55) + " " + f1(x) + " " + f1(y + w * 0.95) + "Z", lit ? C.leafL : C.leaf);
    Pa(g, "M" + f1(x) + " " + f1(y + w * 0.95) + "Q" + f1(mx + n * w * 0.3) + " " + f1(my + w * 0.55) + " " + f1(tx) + " " + f1(ty) +
      "Q" + f1(mx) + " " + f1(my) + " " + f1(x) + " " + f1(y + w * 0.4) + "Z", C.leafD, { opacity: 0.75 });
    line(g, q(x, y + w * 0.4, mx, my - w * 0.05, tx, ty), C.stemL, Math.max(1.5, w * 0.08), { opacity: 0.85 });
  }
  /** a feathery base leaf: a curved midrib with small lobed leaflets along it */
  function frond(g, x, y, dx, dy, s) {
    var cx = x + dx * 0.35, cy = y + dy * 1.25, x1 = x + dx, y1 = y + dy * 0.45, i;
    line(g, q(x, y, cx, cy, x1, y1), C.stemD, s * 0.09);
    for (i = 1; i <= 7; i++) {
      var p = qpt(x, y, cx, cy, x1, y1, i / 7.4), k = s * (1 - i * 0.07);
      [-1, 1].forEach(function (side) {
        El(g, p[0] + side * k * 0.14, p[1] - k * 0.26, k * 0.17, k * 0.3, side < 0 ? C.leaf : C.leafD, { transform: "rotate(" + (side * 34 + (dx < 0 ? -18 : 18)) + " " + f1(p[0]) + " " + f1(p[1]) + ")" });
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
      Ci(g, x0, y0, w * 0.014, "#d9d6a0");
      if (s.c > 0.56) umbel(S, g, x1, y1, w * 0.07, 90 + Math.floor(s.j * 1000));
      else blade(g, x1 - w * 0.02, y1, w * 0.13, -w * 0.03 + s.o * w * 0.05, w * 0.03, s.c > 0.3);
    });
    [-0.012, 0.012, 0.036].forEach(function (k) { line(g, q(x + w * k - w * 0.03, y - h * 0.52, x + w * k + w * 0.02, y, x + w * k - w * 0.02, y + h * 0.52), C.red, w * 0.018); });
    line(g, q(x + w * 0.02, y + h * 0.3, x + w * 0.08, y + h * 0.66, x + w * 0.05, y + h * 0.9), C.red, w * 0.012);
    line(g, q(x + w * 0.02, y + h * 0.3, x - w * 0.02, y + h * 0.62, x - w * 0.06, y + h * 0.8), C.red, w * 0.012);
    return g;
  };
  /** one coin, seen from a little above */
  L.coin = function (g, x, y, rx, silver, face) {
    var a = silver ? C.silver : C.gold, l = silver ? C.silverL : C.goldL, d = silver ? C.silverD : C.goldD, ry = rx * (face ? 1 : 0.42), c = G(g);
    El(c, x, y + rx * (face ? 0.08 : 0.16), rx, ry, d);
    El(c, x, y, rx, ry, a);
    El(c, x, y, rx * 0.78, ry * 0.78, "none", { stroke: d, "stroke-width": f1(Math.max(1.2, rx * 0.07)), opacity: 0.7 });
    El(c, x - rx * 0.3, y - ry * 0.34, rx * 0.3, ry * 0.2, l, { opacity: 0.9 });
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
    Pa(g, "M" + f1(x0 + 6) + " " + f1(y0) + "V" + f1(y0 - h * 0.55) + "Q" + f1(x) + " " + f1(y0 - h * 1.02) + " " + f1(x0 + w - 6) + " " + f1(y0 - h * 0.55) + "V" + f1(y0) + "Z", C.woodD);
    line(g, q(x0 + 6, y0 - h * 0.55, x, y0 - h * 1.02, x0 + w - 6, y0 - h * 0.55), C.iron, w * 0.04);
    L.heap(S, g, x, y0 + h * 0.12, w * 0.86, false, 11, 0.9);
    R(g, x0, y0, w, h, C.wood, { rx: 6 }); X.tex(S, g, X.rect(x0, y0, w, h), "wood", { s: 0.5, k: 0.9 });
    [0.05, 0.47, 0.89].forEach(function (k) { R(g, x0 + w * k, y0, w * 0.06, h, C.iron); [0.16, 0.5, 0.84].forEach(function (m) { Ci(g, x0 + w * (k + 0.03), y0 + h * m, w * 0.011, "#a8a29a"); }); });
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
  /** a Greek temple front standing on (x, base), w wide */
  L.temple = function (S, parent, x, base, w) {
    var g = G(parent), h = w * 0.56, x0 = x - w / 2, i;
    for (i = 0; i < 3; i++) { R(g, x0 - 36 + i * 12, base - 20 * (i + 1), w + 72 - i * 24, 22, i % 2 ? C.marbleSh : C.marble); }
    var fy = base - 60, ct = fy - h * 0.72, n = 6, cw = w / 12.5;
    R(g, x0 + 16, ct, w - 32, fy - ct, "#6a4a36"); R(g, x - w * 0.09, ct + h * 0.18, w * 0.18, fy - ct - h * 0.18, "#2e1c12");
    for (i = 0; i < n; i++) {
      var cx = x0 + cw * 0.8 + i * (w - cw * 1.6) / (n - 1);
      Pa(g, "M" + f1(cx - cw / 2) + " " + f1(fy) + "L" + f1(cx - cw * 0.4) + " " + f1(ct + 16) + "H" + f1(cx + cw * 0.4) + "L" + f1(cx + cw / 2) + " " + f1(fy) + "Z", H.grad(S, [[0, "#fffaf0"], [0.55, C.marble], [1, C.marbleD]], cx - cw / 2, 0, cx + cw / 2, 0));
      [-0.18, 0.08, 0.28].forEach(function (k) { line(g, "M" + f1(cx + cw * k) + " " + f1(ct + 22) + "L" + f1(cx + cw * k * 1.15) + " " + f1(fy - 4), C.marbleD, 2.2, { opacity: 0.6 }); });
      R(g, cx - cw * 0.62, ct, cw * 1.24, 18, C.marble, { rx: 4 }); R(g, cx - cw * 0.58, fy - 10, cw * 1.16, 12, C.marbleSh);
    }
    R(g, x0 - 8, ct - h * 0.11, w + 16, h * 0.11, C.marble); R(g, x0 - 8, ct - h * 0.035, w + 16, h * 0.035, C.marbleSh);
    for (i = 0; i < 14; i++) R(g, x0 + 4 + i * (w - 8) / 14, ct - h * 0.11 + 8, (w - 8) / 38, h * 0.06, C.marbleD, { opacity: 0.7 });
    var py = ct - h * 0.11;
    Pa(g, "M" + f1(x0 - 22) + " " + f1(py) + "L" + f1(x) + " " + f1(py - h * 0.3) + "L" + f1(x0 + w + 22) + " " + f1(py) + "Z", C.marble);
    Pa(g, "M" + f1(x0 + 34) + " " + f1(py - 8) + "L" + f1(x) + " " + f1(py - h * 0.23) + "L" + f1(x0 + w - 34) + " " + f1(py - 8) + "Z", C.marbleSh);
    return g;
  };
  /** a merchant ship with one square sail, bundles on its deck; (x, y) = the waterline's middle */
  L.ship = function (S, parent, x, y, s) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    line(b, "M0 -40V-330", C.woodD, 14); line(b, "M-150 -300H150", C.woodD, 10);
    Pa(b, "M-146 -296H146Q176 -200 140 -104Q0 -80 -140 -104Q-104 -200 -146 -296Z", "#f3e6c8");
    [-86, -28, 30, 88].forEach(function (k) { Pa(b, "M" + k + " -294Q" + (k + 26) + " -200 " + (k + 6) + " -95L" + (k + 30) + " -93Q" + (k + 52) + " -200 " + (k + 26) + " -294Z", "#b8322a", { opacity: 0.85 }); });
    line(b, "M0 -330L-190 -50M0 -330L190 -50", C.woodD, 3, { opacity: 0.7 });
    L.bundle(S, b, -92, -62, 120, { seed: 61, shadow: false }); L.bundle(S, b, 26, -66, 130, { seed: 62, shadow: false }); L.bundle(S, b, 128, -60, 100, { seed: 63, shadow: false });
    Pa(b, "M-236 -84Q-214 -46 -190 -48H190Q222 -52 238 -108Q252 -76 240 -44Q214 22 120 34H-130Q-206 20 -236 -84Z", C.wood);
    line(b, "M-204 -34Q0 -14 214 -38", C.woodL, 9); line(b, "M-176 2Q0 18 186 -2", C.woodD, 6);
    [-130, -80, -30, 20, 70, 120].forEach(function (k) { line(b, "M" + k + " -6L" + (k - 44) + " 62", C.woodD, 7); });
    return { g: g, body: b };
  };
  /** a clay cooking pot on three stones over embers; (x, base) */
  L.pot = function (S, parent, x, base, s) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + s + ")" });
    El(b, 0, 4, 190, 22, "#140a04", { opacity: 0.45, filter: S.blur(9) });
    X.blend(El(b, 0, -30, 150, 70, H.rgrad(S, [[0, "#ff9a30", 0.9], [1, "#ff6a10", 0]])), "screen");
    [[-92, 30], [0, 24], [96, 30]].forEach(function (p) { El(b, p[0], -16, p[1], 22, "#7d6a58"); });
    Pa(b, "M-104 -190Q-150 -130 -118 -74Q-90 -30 0 -30Q90 -30 118 -74Q150 -130 104 -190Z", H.grad(S, [[0, C.clayL], [0.5, C.clay], [1, C.clayD]], -130, 0, 130, 0));
    El(b, 0, -192, 108, 24, C.clayD); El(b, 0, -194, 90, 17, "#8a7a30");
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
    El(b, 0, -150, 100, 24, "#8a7a68"); El(b, 0, -146, 80, 16, "#6a7a2c");
    [[-150, 1], [152, 0.82]].forEach(function (j, i) {
      var jg = G(b, { transform: "translate(" + j[0] + " 0) scale(" + j[1] + ")" });
      Pa(jg, "M-26 -120H26V-98Q58 -82 52 -40Q44 0 0 0Q-44 0 -52 -40Q-58 -82 -26 -98Z", i ? "#5f7f86" : C.clay);
      R(jg, -34, -134, 68, 18, i ? "#3f5f66" : C.clayD, { rx: 6 }); El(jg, -22, -66, 9, 22, "#fff0d8", { opacity: 0.35 });
    });
    return { g: g };
  };
  /** a sheep in profile (an animal, drawn simply); (x, base), facing: 1 right, -1 left */
  L.sheep = function (S, parent, x, base, s, facing) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + s * (facing || 1) + " " + s + ")" });
    El(b, 4, 2, 100, 12, "#140a04", { opacity: 0.35, filter: S.blur(6) });
    [-52, -26, 30, 54].forEach(function (k) { line(b, "M" + k + " -44V-4", "#3a2a20", 12); });
    var body = G(b);
    El(body, 0, -74, 82, 46, "#efe6d2");
    [[-70, -80, 28], [-46, -106, 30], [-8, -116, 32], [34, -108, 30], [66, -84, 27], [52, -52, 27], [8, -44, 30], [-42, -50, 29]].forEach(function (c) { Ci(body, c[0], c[1], c[2], "#f6efde"); });
    var head = G(b);
    Pa(head, "M54 -106Q84 -126 108 -100Q130 -74 133 -50Q131 -33 114 -35Q92 -43 74 -64Q56 -84 54 -106Z", "#4a3628");
    El(head, 122, -44, 9, 7, "#2c1d12");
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
    [-1, 1].forEach(function (s) { Ci(g, x + s * w * 0.52, y + h * 0.5, w * 0.03, C.gold); line(g, "M" + f1(x + s * w * 0.52) + " " + f1(y + h * 0.5) + "v" + f1(h * 0.7), C.gold, w * 0.02); });
    return g;
  };
})(window.Khaam);
