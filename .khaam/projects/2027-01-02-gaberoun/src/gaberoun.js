/* «دفتر فضول» – قبرعون: pieces drawn in code (ours), on a Khaam stage, 9:16.
   The salt lake between the dunes with its white crust, reeds and palms; brine shrimp («الدود»); the net on a pole; mats in
   the sun, the wooden mortar, the cakes, dates; palm-frond fences, mud ruins, the new houses. People are the kit's faceless
   figures; nothing here draws a face on a person. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, X = K.DERJ, Q = K.GHD, L = K.SLF, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var Z = K.GAB = {};
  var C = Z.C = { red: "#e0452e", redL: "#ff8a66", redXL: "#ffc0a0", redD: "#a3261c", salt: "#fffdf4", sand: "#f7d28c", sandL: "#ffe9b6", sandD: "#d9974e", sandSh: "#b8713a",
                  wood: "#8a5a30", woodL: "#c8935a", woodD: "#55321a", reed: "#4f8f3c", reedL: "#a6cf58", reedD: "#2f6a34", ink: "#5a3a1e" };
  var line = Z.line = function (g, d, col, w, op) { return Pa(g, d, "none", { stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op === undefined ? 1 : op }); };

  // ---------------------------------------------------------------- sand
  /** one big dune: a lit face, a slip face in shade behind a curved crest, wind ripples. {x0, x1, px (peak), base, h, lit, low, sh, side: 1 = the shade on the right} */
  Z.dune = function (S, parent, o) {
    var g = G(parent), x0 = o.x0, x1 = o.x1, px = o.px, b = o.base, py = b - o.h, s = o.side || 1, r = S.rng(o.seed || 3), i;
    // the windward side swells and rounds off at the crest, the slip face falls away in a hollow
    function up(t) { return "C" + f1(x0 + (px - x0) * 0.34) + " " + f1(b - o.h * 0.04 + t) + " " + f1(px - (px - x0) * 0.46) + " " + f1(py + o.h * 0.02 + t) + " " + f1(px) + " " + f1(py + t); }
    function down(t) { return "C" + f1(px + (x1 - px) * 0.16) + " " + f1(py + o.h * 0.02 + t) + " " + f1(px + (x1 - px) * 0.4) + " " + f1(b - o.h * 0.02 + t) + " " + f1(x1) + " " + f1(b + t); }
    var d = "M" + f1(x0) + " " + f1(b) + up(0) + down(0) + "V" + f1(b + 60) + "H" + f1(x0) + "Z";
    Pa(g, d, H.grad(S, [[0, o.lit || C.sandL], [0.6, o.mid || C.sand], [1, o.low || C.sandD]], 0, py, 0, b + 30));
    var cl = X.clip(S, g, d), sf;
    if (s > 0) sf = "M" + f1(px) + " " + f1(py) + down(0) + "V" + f1(b + 60) + "H" + f1(px - (px - x0) * 0.12) + "C" + f1(px + (x1 - px) * 0.18) + " " + f1(b - o.h * 0.22) + " " + f1(px - (px - x0) * 0.1) + " " + f1(b - o.h * 0.5) + " " + f1(px) + " " + f1(py) + "Z";
    else sf = "M" + f1(x0) + " " + f1(b + 60) + "V" + f1(b) + up(0) + "C" + f1(px + (x1 - px) * 0.1) + " " + f1(b - o.h * 0.5) + " " + f1(px - (px - x0) * 0.18) + " " + f1(b - o.h * 0.22) + " " + f1(px + (x1 - px) * 0.12) + " " + f1(b + 60) + "Z";
    Pa(cl, sf, H.grad(S, [[0, o.sh || C.sandSh], [1, o.shLow || o.mid || C.sandD]], 0, py, 0, b + 40), { opacity: o.shK === undefined ? 0.85 : o.shK });
    var n = o.ripples === undefined ? 15 : o.ripples, a = "", c = "";
    for (i = 1; i <= n; i++) {
      var t = i / (n + 1), yy = py + o.h * (0.12 + 0.95 * t), xa = s > 0 ? x0 : px, xb = s > 0 ? px : x1, w = (xb - xa), k0 = xa + w * (s > 0 ? (0.95 - 0.9 * t) : 0.02) + r() * 30, k1 = k0 + w * (0.25 + 0.5 * t) * (0.7 + r() * 0.5);
      var q = "M" + f1(k0) + " " + f1(yy) + "q" + f1((k1 - k0) * 0.25) + " " + f1(-7 - r() * 6) + " " + f1((k1 - k0) * 0.5) + " 0t" + f1((k1 - k0) * 0.5) + " " + f1(-3 + r() * 6);
      if (i % 2) a += q; else c += q;
    }
    line(cl, a, o.sh || C.sandSh, 2.6, 0.3); line(cl, c, "#fffbe8", 2.6, 0.55);
    X.tex(S, g, d, "sand", { s: 0.5, k: o.texK === undefined ? 0.45 : o.texK });
    line(g, "M" + f1(x0) + " " + f1(b) + up(0) + (s > 0 ? "" : down(0)), "#fffaf0", o.rimW || 4, 0.65);
    return g;
  };
  /** the whole sky and the dune sea behind the lake. {y: the horizon, seed, sun: [x, y]} */
  Z.desert = function (S, o) {
    var y = o.y, sx = o.sun ? o.sun[0] : 190, sy = o.sun ? o.sun[1] : y - 330, m = o.mirror ? function (x) { return 1080 - x; } : function (x) { return x; };
    S.sky({ glowX: sx, glowW: 1100, glowH: 760 }); S.sun({ x: sx, y: sy, r: o.sunR || 52 });
    S.clouds({ y: y - 420, count: 4, seed: o.seed || 7, minW: 220, maxW: 430, driftSpeed: -9, alpha: 0.92 });
    var fg = S.L("far"), mg = S.L("mid"), list = [[-260, 420, 90, 26, 190, 0], [240, 900, 620, 20, 250, 0], [700, 1400, 1010, 24, 200, 0]];
    var hz = [[-340, 560, 210, 60, 290, 1], [330, 1250, 800, 66, 350, 1], [-500, 250, -90, 84, 240, 1]];
    function put(g, q, far) {
      var a = m(q[0]), b = m(q[1]), p = m(q[2]), flip = o.mirror;
      Z.dune(S, g, { x0: Math.min(a, b), x1: Math.max(a, b), px: p, base: y + q[3], h: q[4] * (o.k || 1), side: flip ? -1 : 1, seed: q[4] + (o.seed || 1),
        lit: far ? "#ffeec6" : "#ffe6ab", mid: far ? "#f8d79c" : "#f7cb80", low: far ? "#f0c184" : "#eab062", sh: far ? "#e2a568" : "#cf8a48", shK: far ? 0.7 : 0.85, rimW: far ? 3 : 4 });
    }
    list.forEach(function (q) { put(fg, q, true); }); hz.forEach(function (q) { put(mg, q, false); });
  };
  /** the sand in front: wind ripples in perspective, small tracks */
  Z.sand = function (S, g, y, o) {
    o = o || {};
    X.plain(S, g, y, o.top || "#ffe7b0", o.bottom || "#eeb668", { kind: "sand", s: 0.9, sy: 0.4, k: 0.5, seed: o.seed || 4, stones: o.stones || 0, stone: "#c9965a", stoneL: "#fff0cc" });
    var r = S.rng((o.seed || 4) + 50), a = "", b = "", i;
    for (i = 0; i < (o.n || 90); i++) {
      var k = Math.pow(r(), 1.2), yy = y + 14 + k * (1940 - y), xx = -80 + r() * 1180, w = 50 + 150 * k;
      var d = "M" + f1(xx) + " " + f1(yy) + "q" + f1(w * 0.25) + " " + f1(-5 - 8 * k) + " " + f1(w * 0.5) + " 0t" + f1(w * 0.5) + " " + f1((r() - 0.5) * 6);
      a += d; b += "M" + f1(xx + 2) + " " + f1(yy + 5 + 3 * k) + d.slice(d.indexOf("q"));
    }
    line(g, a, "#c98a46", 3, 0.35); line(g, b, "#fffaf0", 3, 0.6);
  };
  /** a line of footprints from (x, y), n steps, each [dx, dy] with the scale growing */
  Z.steps = function (g, x, y, n, dx, dy, s, ds) {
    for (var i = 0; i < n; i++) { var k = s + ds * i, a = x + dx * i + (i % 2 ? 9 : -9) * k, b = y + dy * i; El(g, a, b, 9 * k, 4.4 * k, "#a8672c", { opacity: 0.55 }); El(g, a + 1, b + 2.4 * k, 9 * k, 3 * k, "#fff6dc", { opacity: 0.55 }); El(g, a, b, 8 * k, 3.4 * k, "#b87838", { opacity: 0.6 }); }
  };

  // ---------------------------------------------------------------- the lake
  /** the salt lake. {y0: the far shore, shore: the near shore's path points [[x, y] …] from left to right, far, mid, near: colours}
      → {g, d, fill, under (a group for what swims), at(y): the colour's place} */
  Z.lake = function (S, g, o) {
    var y0 = o.y0, pts = o.shore, lg = G(g), i, r = S.rng(o.seed || 21);
    var yb = Math.max.apply(null, pts.map(function (p) { return p[1]; }));
    function curve(p) { var d = "", j; for (j = 1; j < p.length; j++) { var a = p[j - 1], b = p[j], mx = (a[0] + b[0]) / 2; d += "C" + f1(mx) + " " + f1(a[1]) + " " + f1(mx) + " " + f1(b[1]) + " " + f1(b[0]) + " " + f1(b[1]); } return d; }
    var near = "M" + pts[0][0] + " " + pts[0][1] + curve(pts), d = near + "V" + (y0 - 2) + "Q700 " + (y0 - 10) + " 400 " + y0 + "T" + pts[0][0] + " " + (y0 + 2) + "Z";
    var fill = H.grad(S, o.stops || [[0, "#b9f0e2"], [0.1, "#6fd8d4"], [0.42, "#2fb0c4"], [0.78, "#35bcc4"], [1, "#8fe6d4"]], 0, y0, 0, yb);
    // the crust of salt round it
    line(lg, near, "#c98f4c", 74, 0.35); line(lg, near, "#fff1cf", 62, 0.95); line(lg, near, C.salt, 40, 1);
    line(lg, "M-600 " + (y0 + 1) + "Q-100 " + (y0 + 3) + " 400 " + y0 + "T1700 " + (y0 - 6), C.salt, 13, 0.95);
    Pa(lg, d, fill);
    var cl = X.clip(S, lg, d), under = G(cl), wv = G(cl), a = "", b = "", c = "";
    line(under, near, "#e9fbe4", 70, 0.55).setAttribute("filter", S.blur(14)); line(under, near, "#fff3cc", 24, 0.5).setAttribute("filter", S.blur(7));
    // the dunes' gold in the water, near the far shore
    (o.gold || [[240, 240], [800, 300]]).forEach(function (q) { El(under, q[0], y0 + 34, q[1], 40, "#ffdf9c", { opacity: 0.6, filter: S.blur(12) }); });
    for (i = 0; i < (o.waves || 170); i++) {
      var k = Math.pow(r(), 1.3), y = y0 + 10 + k * (yb - y0 - 14), x = -260 + r() * 1600, w = 16 + 74 * k, q = "M" + f1(x) + " " + f1(y) + "q" + f1(w * 0.25) + " " + f1(-3 - 6 * k) + " " + f1(w * 0.5) + " 0t" + f1(w * 0.5) + " 0";
      if (i % 3 === 0) b += q; else if (k < 0.45) a += q; else c += q;
    }
    line(wv, b, "#14809c", 3.2, 0.34); line(wv, a, "#f4fffb", 2.4, 0.75); line(wv, c, "#f4fffb", 4, 0.62);
    // crystals on the crust
    var cr = ""; for (i = 0; i < 150; i++) { var j = Math.floor(r() * (pts.length - 1)), t = r(), u = t * t * (3 - 2 * t), px = pts[j][0] + (pts[j + 1][0] - pts[j][0]) * t, py = pts[j][1] + (pts[j + 1][1] - pts[j][1]) * u + 2 + r() * 34, sz = 2.5 + r() * 5; cr += "M" + f1(px) + " " + f1(py - sz) + "l" + f1(sz) + " " + f1(sz) + "l" + f1(-sz) + " " + f1(sz * 0.8) + "l" + f1(-sz) + " " + f1(-sz * 0.8) + "Z"; }
    Pa(lg, cr, "#ffffff", { stroke: "#a9c9c4", "stroke-width": 1.2 });
    return { g: lg, d: d, fill: fill, under: under, waves: wv, cl: cl, y0: y0, yb: yb };
  };
  /** the reds of the shrimp under the surface: a soft cloud and its small bodies */
  Z.swarm = function (S, lake, x, y, rx, ry, n, seed, k) {
    var g = G(lake.under), r = S.rng(seed), i;
El(g, x, y, rx * 1.05, ry * 1.1, "#ffdcc4", { opacity: 0.62 * (k || 1), filter: S.blur(ry * 0.34) }); El(g, x, y, rx * 0.72, ry * 0.66, "#ff9a78", { opacity: 0.55 * (k || 1), filter: S.blur(ry * 0.26) }); n = Math.round(n * 1.9);
    for (i = 0; i < n; i++) { var a = r() * 6.283, q = Math.sqrt(r()); Z.tiny(g, x + Math.cos(a) * rx * q * 0.95, y + Math.sin(a) * ry * q * 0.9, 9 + r() * 9, r() * 360, r() < 0.5 ? "#d8371f" : "#ff8a62"); }
    return g;
  };
  /** palms standing on the far shore with their picture in the water. list: [x, base, h, lean] */
  Z.palms = function (S, lake, list, layer) {
    var rg = lake ? G(lake.under, { opacity: 0.42, transform: "translate(0 " + f1((lake.y0 + 3) * 1.62) + ") scale(1 -0.62)" }) : null, br = "", i;
    list.forEach(function (p, i) {
      S.palm({ layer: layer || "ground", x: p[0], y: p[1], h: p[2], lean: p[3] || 0, seed: p[4] || i + 3, tone: p[5] || 0, leaf: p[6] });
      if (rg) rg.appendChild(S.palm({ layer: layer || "ground", x: p[0], y: lake.y0 + 3, h: p[2], lean: p[3] || 0, seed: p[4] || i + 3, tone: p[5] || 0, leaf: p[6] }).g);
    });
    if (rg) { var r = S.rng(77); for (i = 0; i < 70; i++) { var q = list[i % list.length], yy = lake.y0 + 12 + r() * q[2] * 0.72; br += "M" + f1(q[0] + (r() - 0.5) * q[2] * 0.9) + " " + f1(yy) + "q20 -5 40 0t" + f1(30 + r() * 40) + " 0"; } line(G(lake.under), br, "#8fe6dc", 4, 0.55); }
  };
  /** a belt of reeds and bushes from x0 to x1 standing on y(x) */
  Z.reeds = function (S, g, x0, x1, y, h, n, seed, o) {
    o = o || {};
    var r = S.rng(seed), i, bands = [["", C.reedD, 1], ["", C.reed, 1], ["", C.reedL, 0.95]], yf = typeof y === "function" ? y : function () { return y; };
    for (i = 0; i < n; i++) {
      var x = x0 + (x1 - x0) * (i + r()) / n, l = h * (0.55 + r() * 0.6), b = yf(x) + r() * (o.deep || 10), lean = (r() - 0.45) * l * 0.55;
      bands[i % 3][0] += "M" + f1(x) + " " + f1(b) + "Q" + f1(x + lean * 0.2) + " " + f1(b - l * 0.6) + " " + f1(x + lean) + " " + f1(b - l);
    }
    bands.forEach(function (q) { line(g, q[0], q[1], o.w || Math.max(2.4, h * 0.05), q[2]); });
    if (o.plumes) for (i = 0; i < n / 7; i++) { var px = x0 + (x1 - x0) * r(), pb = yf(px), pl = h * (0.95 + r() * 0.35), le = (r() - 0.4) * 30; line(g, "M" + f1(px) + " " + f1(pb) + "Q" + f1(px + 4) + " " + f1(pb - pl * 0.6) + " " + f1(px + le) + " " + f1(pb - pl), "#b89a50", 3); El(g, px + le * 1.1, pb - pl - 8, 5, 17, "#f2dca0", { transform: "rotate(" + f1(le * 0.8) + " " + f1(px + le * 1.1) + " " + f1(pb - pl - 8) + ")" }); }
  };
  /** standing in the water: what is under the line wl is covered by the lake again, rings run out. call it after the figure */
  Z.wade = function (S, lake, x, foot, h, o) {
    o = o || {};
    var g = G(S.L(o.layer || "actors")), wl = foot - h * (o.depth || 0.14), w = h * (o.w || 0.2), cp = X.clip(S, g, X.rect(-700, wl, 2500, 900));
    El(cp, x, foot, w * 1.5, (foot - wl) * 1.06 + 10, lake.fill, { filter: S.blur(Math.max(4, h * 0.018)) }); El(cp, x, foot - (foot - wl) * 0.4, w * 1.05, (foot - wl) * 0.8, lake.fill);
    if (o.robe) { El(cp, x, wl + (foot - wl) * 0.5, w * 0.62, (foot - wl) * 0.7, o.robe, { opacity: 0.62, filter: S.blur(Math.max(3, h * 0.012)) }); var br = ""; for (var j = 0; j < 4; j++) br += "M" + f1(x - w * (0.6 - j * 0.08)) + " " + f1(wl + 10 + j * h * 0.032) + "q" + f1(w * 0.3) + " -5 " + f1(w * 0.6) + " 0t" + f1(w * 0.5) + " 0"; line(cp, br, "#eafffa", Math.max(2, h * 0.008), 0.6); }
    [[1, 0.9], [1.55, 0.6], [2.15, 0.35]].forEach(function (q) { var e = El(g, x, wl + h * 0.012 * q[0], w * q[0], h * 0.026 * q[0], "none"); e.setAttribute("stroke", "#ffffff"); e.setAttribute("stroke-width", Math.max(2, h * 0.009)); e.setAttribute("opacity", q[1]); e.setAttribute("fill", "none"); });
    return g;
  };

  // ---------------------------------------------------------------- «الدود»: the brine shrimp
  /** one tiny shrimp, a curl with its tail (for heaps, nets and mats) */
  Z.tiny = function (g, x, y, l, rot, col, w) { return line(g, "M" + f1(x) + " " + f1(y) + (function () { var a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); function p(u, v) { return f1(u * c - v * s) + " " + f1(u * s + v * c); } return "q" + p(l * 0.35, -l * 0.34) + " " + p(l * 0.62, -l * 0.06) + "t" + p(l * 0.42, l * 0.24); })(), col, w || l * 0.24); };
  /** many of them filling a shape: pts(r) gives a place; drawn in tone layers so the heap has depth */
  Z.mass = function (S, parent, place, n, size, seed, tones) {
    var r = S.rng(seed), t = tones || ["#8f1f16", "#c2341f", "#e5503a", "#ff8260", "#ffb896"], m = t.length, per = Math.ceil(n / m), g = G(parent), i, j;
    for (j = 0; j < m; j++) {
      var d = "", k = size * (1.1 - j * 0.09);
      for (i = 0; i < per; i++) { var p = place(r), a = r() * 6.283, c = Math.cos(a), s = Math.sin(a), l = k * (0.7 + r() * 0.6); d += "M" + f1(p[0]) + " " + f1(p[1]) + "q" + f1(l * (0.35 * c + 0.34 * s)) + " " + f1(l * (0.35 * s - 0.34 * c)) + " " + f1(l * (0.62 * c + 0.06 * s)) + " " + f1(l * (0.62 * s - 0.06 * c)) + "t" + f1(l * (0.42 * c - 0.24 * s)) + " " + f1(l * (0.42 * s + 0.24 * c)); }
      line(g, d, t[j], size * 0.25, j === m - 1 ? 0.9 : 1);
    }
    var ey = ""; for (i = 0; i < n * 0.16; i++) { var q = place(r); ey += "M" + f1(q[0]) + " " + f1(q[1]) + "h0.1"; } line(g, ey, "#3a0c08", size * 0.13, 0.85);
    return g;
  };
  /** the shrimp seen big: x, y = its middle, s = its length in px. It swims on its back; here it is seen from above, head up */
  Z.shrimp = function (S, parent, x, y, s, rot, o) {
    o = o || {};
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + (rot || 0) + ") scale(" + f1(s / 1000) + ")" }), i, a = o.a || "#f0603f", lit = "#ffb48c", dk = "#a8281a";
    function wl(d, c, w, op) { return line(b, d, c, w, op); }
    // the leafy legs, eleven pairs, in two beats
    for (i = 10; i >= 0; i--) {
      var t = i / 10, yy = -300 + i * 40, ln = 210 * Math.sin(Math.PI * (0.22 + 0.66 * (1 - Math.abs(t - 0.42)))) * (1 - 0.35 * t), dr = 30 + 46 * t;
      [-1, 1].forEach(function (k) {
        var bx = k * 42, ex = k * (42 + ln), ey = yy + dr;
        Pa(b, "M" + bx + " " + (yy - 17) + "C" + f1(k * (42 + ln * 0.4)) + " " + f1(yy - 34) + " " + f1(ex) + " " + f1(ey - 38) + " " + f1(ex + k * 12) + " " + f1(ey) + "C" + f1(ex - k * 20) + " " + f1(ey + 24) + " " + f1(k * (42 + ln * 0.42)) + " " + f1(yy + 30) + " " + bx + " " + (yy + 17) + "Z", i % 2 ? "#ffa07c" : "#ff8a66", { opacity: 0.86, stroke: dk, "stroke-width": 4 });
        var fr = ""; for (var j = 0; j < 9; j++) { var u = 0.3 + 0.7 * j / 8, fx = k * (42 + ln * u), fy = yy + dr * u + 12 - 8 * u; fr += "M" + f1(fx) + " " + f1(fy) + "l" + f1(k * (10 + 12 * u)) + " " + f1(34 - 8 * u); } wl(fr, "#ffd9bc", 3.6, 0.95);
        wl("M" + bx + " " + yy + "Q" + f1(k * (42 + ln * 0.5)) + " " + f1(yy - 10) + " " + f1(ex) + " " + f1(ey), dk, 5, 0.6);
      });
    }
    // the tail, its rings and the fork
    Pa(b, "M-34 120Q-22 300 -15 440L15 440Q22 300 34 120Z", a, { stroke: dk, "stroke-width": 5 });
    for (i = 0; i < 8; i++) wl("M" + f1(-30 + i * 1.9) + " " + (164 + i * 36) + "Q0 " + (174 + i * 36) + " " + f1(30 - i * 1.9) + " " + (164 + i * 36), dk, 4, 0.7);
    [-1, 1].forEach(function (k) { Pa(b, "M" + k * 2 + " 436L" + k * 15 + " 438Q" + k * 36 + " 480 " + k * 38 + " 516Q" + k * 12 + " 490 " + k * 2 + " 436Z", "#ff9a76", { stroke: dk, "stroke-width": 4 }); var f = ""; for (i = 0; i < 6; i++) f += "M" + k * (26 + i * 2) + " " + (470 + i * 9) + "l" + k * (16 - i) + " " + (20 + i * 3); wl(f, "#ffd9bc", 3, 0.9); });
    // the body, its gut, its rings
    Pa(b, "M-46 -310C-64 -210 -60 20 -36 132H36C60 20 64 -210 46 -310C34 -340 -34 -340 -46 -310Z", H.grad(S, [[0, "#ff9a76"], [0.5, a], [1, "#d8452e"]], 0, -330, 0, 130), { stroke: dk, "stroke-width": 6 });
    wl("M0 -330C-8 -200 8 0 0 430", "#8a1f14", 15, 0.55); wl("M-24 -290C-36 -190 -34 0 -20 110", "#ffe0cc", 9, 0.75);
    for (i = 0; i < 11; i++) wl("M" + (-50 + Math.abs(i - 4) * 1.5) + " " + (-290 + i * 39) + "Q0 " + (-276 + i * 39) + " " + (50 - Math.abs(i - 4) * 1.5) + " " + (-290 + i * 39), dk, 4, 0.55);
    // the brood pouch of a female
    Pa(b, "M-44 128Q-62 196 0 212Q62 196 44 128Q0 112 -44 128Z", "#ffd28a", { stroke: dk, "stroke-width": 5 }); [[-22, 160], [0, 152], [22, 162], [-10, 184], [13, 186]].forEach(function (q) { Ci(b, q[0], q[1], 9, "#e8923a"); Ci(b, q[0] - 3, q[1] - 3, 3, "#fff2cc"); });
    // the head: two eyes on stalks, a middle eye, feelers
    [-1, 1].forEach(function (k) {
      wl("M" + k * 30 + " -372Q" + k * 84 + " -396 " + k * 118 + " -412", dk, 17); wl("M" + k * 30 + " -374Q" + k * 84 + " -398 " + k * 116 + " -414", "#ff9a76", 9);
      wl("M" + k * 16 + " -402C" + k * 40 + " -470 " + k * 90 + " -500 " + k * 128 + " -494", dk, 6, 0.9); wl("M" + k * 30 + " -350C" + k * 96 + " -344 " + k * 108 + " -300 " + k * 84 + " -272", "#e0452e", 14);
      Ci(b, k * 128, -418, 23, "#2a0e0a"); Ci(b, k * 121, -426, 7, "#ffffff", { opacity: 0.95 });
    });
    Pa(b, "M-44 -336C-54 -392 -26 -416 0 -416C26 -416 54 -392 44 -336C30 -318 -30 -318 -44 -336Z", "#ff8a66", { stroke: dk, "stroke-width": 6 }); Ci(b, 0, -384, 8, "#2a0e0a"); wl("M-26 -392Q-34 -370 -30 -346", "#fff0e0", 7, 0.8);
    return { g: g, b: b };
  };

  // ---------------------------------------------------------------- the net on its pole
  /** the net's bag hanging from a hoop: (x, y) = the hoop's middle, w wide, h deep; full 0–1 of shrimp */
  Z.bag = function (S, parent, x, y, w, h, full, seed, o) {
    o = o || {};
    var g = G(parent), ry = w * (o.tilt || 0.17), d = "M" + f1(x - w / 2) + " " + f1(y) + "C" + f1(x - w * 0.52) + " " + f1(y + h * 0.5) + " " + f1(x - w * 0.36) + " " + f1(y + h * 0.97) + " " + f1(x) + " " + f1(y + h) + "C" + f1(x + w * 0.36) + " " + f1(y + h * 0.97) + " " + f1(x + w * 0.52) + " " + f1(y + h * 0.5) + " " + f1(x + w / 2) + " " + f1(y) + "A" + f1(w / 2) + " " + f1(ry) + " 0 0 1 " + f1(x - w / 2) + " " + f1(y) + "Z";
    El(g, x, y, w / 2, ry, "#8a6a40", { opacity: 0.55 });
    var cl = X.clip(S, g, d + "M" + f1(x - w / 2) + " " + f1(y) + "A" + f1(w / 2) + " " + f1(ry) + " 0 0 0 " + f1(x + w / 2) + " " + f1(y) + "A" + f1(w / 2) + " " + f1(ry) + " 0 0 0 " + f1(x - w / 2) + " " + f1(y)), top = y + h * (1 - full);
    Pa(cl, d, H.grad(S, [[0, "#e9d7ae"], [1, "#c9a468"]], 0, y, 0, y + h), { opacity: 0.6 });
    if (full) {
      R(cl, x - w, top, w * 2, h, H.grad(S, [[0, "#e5503a"], [0.5, "#c2341f"], [1, "#7a1a12"]], 0, top, 0, y + h)); El(cl, x, top, w * 0.52, h * 0.1, "#ee6244");
      Z.mass(S, cl, function (r) { var u = r(), v = r(); return [x + (u - 0.5) * w * 1.02, top - h * 0.07 + v * (y + h - top)]; }, o.n || Math.round(w * 1.1), o.size || Math.max(7, w * 0.07), seed || 5);
      El(cl, x - w * 0.5, y + h * 0.6, w * 0.24, h * 0.7, "#ffe2c0", { opacity: 0.25, filter: S.blur(w * 0.05) }); El(cl, x + w * 0.5, y + h * 0.66, w * 0.26, h * 0.7, "#3a0a06", { opacity: 0.4, filter: S.blur(w * 0.06) });
    }
    // the knots
    var n = o.mesh || 9, a = "", i, j, sw = o.sw || Math.max(1.6, w * 0.014);
    for (i = -n; i <= n; i++) { a += "M" + f1(x + i * w / n) + " " + f1(y - ry) + "Q" + f1(x + i * w / n * 0.8 + w * 0.3) + " " + f1(y + h * 0.5) + " " + f1(x + (i * w / n) * 0.5 + w * 0.34) + " " + f1(y + h * 1.05); a += "M" + f1(x + i * w / n) + " " + f1(y - ry) + "Q" + f1(x + i * w / n * 0.8 - w * 0.3) + " " + f1(y + h * 0.5) + " " + f1(x + (i * w / n) * 0.5 - w * 0.34) + " " + f1(y + h * 1.05); }
    line(cl, a, "#6a4a26", sw * 1.5, 0.45); line(cl, a, "#fff3d2", sw, 0.95);
    line(g, d.slice(0, d.lastIndexOf("A")), "#8a6434", sw * 2.2, 0.9); line(g, d.slice(0, d.lastIndexOf("A")), "#f6e2b2", sw * 1.1, 0.95);
    var e = El(g, x, y, w / 2, ry, "none"); e.setAttribute("stroke", C.woodD); e.setAttribute("stroke-width", sw * 5.2); e = El(g, x, y - sw * 0.6, w / 2, ry, "none"); e.setAttribute("stroke", C.woodL); e.setAttribute("stroke-width", sw * 2.6);
    return { g: g, d: d };
  };
  /** the pole from (x0, y0) to (x1, y1), w thick */
  Z.pole = function (S, parent, x0, y0, x1, y1, w) {
    var g = G(parent), d = "M" + f1(x0) + " " + f1(y0) + "L" + f1(x1) + " " + f1(y1); line(g, d, C.woodD, w * 1.3); line(g, d, C.wood, w); line(g, "M" + f1(x0) + " " + f1(y0 - w * 0.22) + "L" + f1(x1) + " " + f1(y1 - w * 0.22), C.woodL, w * 0.34);
    var n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / (w * 7)));
    for (var i = 1; i < n; i++) { var t = i / n, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t; El(g, px, py, w * 0.2, w * 0.55, C.woodD, { opacity: 0.55 }); }
    return g;
  };
  /** the net as a thing held: the pole along +x from the hands; rot = the angle it is held at (so the bag hangs straight down) */
  Z.netHeld = function (S, rot, o) {
    o = o || {};
    return function (g, fig) {
      var u = fig.H, len = (o.len || 0.62) * u, back = (o.back || 0.34) * u, w = (o.w || 0.3) * u;
      Z.pole(S, g, -back, 0, len, 0, Math.max(5, u * 0.02));
      var bg = G(g, { transform: o.flat ? "translate(" + f1(len) + " 0) rotate(" + (-rot) + ") translate(" + f1(w * 0.47) + " 0)" : "translate(" + f1(len + w * 0.42) + " 0) rotate(" + (-rot) + ")" });
      if (o.flat) { var e = El(bg, 0, 0, w / 2, w * 0.14, "none"); e.setAttribute("stroke", C.woodD); e.setAttribute("stroke-width", u * 0.018); e = El(bg, 0, -1, w / 2, w * 0.14, "none"); e.setAttribute("stroke", C.woodL); e.setAttribute("stroke-width", u * 0.009); }
      else Z.bag(S, bg, 0, 0, w, (o.h || 0.3) * u, o.full === undefined ? 0.75 : o.full, o.seed || 8, { size: u * 0.026, mesh: o.mesh || 6 });
    };
  };
  /** water running off a full net */
  Z.drip = function (S, g, x, y, w, h, n, seed) { var r = S.rng(seed), d = "", i, drops = G(g); for (i = 0; i < n; i++) { var px = x + (r() - 0.5) * w, a = y + r() * h * 0.5, l = h * (0.15 + r() * 0.35); d += "M" + f1(px) + " " + f1(a) + "v" + f1(l); if (i % 2) El(drops, px, a + l + 12 + r() * 20, 3.4 + r() * 2.5, 6 + r() * 4, "#e9fffb", { stroke: "#2f9ab4", "stroke-width": 1.4 }); } line(g, d, "#d8fbf6", 3.6, 0.85); return drops; };

  // ---------------------------------------------------------------- food and work
  /** a woven palm mat lying on the sand: corners p = [[x, y] × 4] from the back left, clockwise; spread: shrimp drying on it (0 fresh – 1 dry) */
  Z.mat = function (S, parent, p, o) {
    o = o || {};
    var g = G(parent), d = X.poly(p), i, r = S.rng(o.seed || 5);
    function at(u, v) { var a = [p[0][0] + (p[1][0] - p[0][0]) * u, p[0][1] + (p[1][1] - p[0][1]) * u], b = [p[3][0] + (p[2][0] - p[3][0]) * u, p[3][1] + (p[2][1] - p[3][1]) * u]; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }
    Pa(g, d, "#5a3010", { opacity: 0.4, filter: S.blur(7), transform: "translate(5 9)" });
    Pa(g, d, "#edc878"); X.tex(S, g, d, "weave", { s: 0.13, k: 0.85 });
    [[0.045, "#c4452f"], [0.955, "#c4452f"]].forEach(function (q) { var a = at(0, q[0]), b = at(1, q[0]); line(g, "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]), q[1], 5, 0.95); });
    [[0.03, "#2f8c7e"], [0.97, "#2f8c7e"]].forEach(function (q) { var a = at(q[0], 0), b = at(q[0], 1); line(g, "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]), q[1], 6, 0.95); });
    line(g, d, "#8a5a24", 3.5, 0.9);
    if (o.spread !== undefined) {
      var dry = o.spread, tones = dry < 0.5 ? null : ["#5a1a10", "#8a2c18", "#b04a2c", "#cf7048", "#eda87c"], a = [], n = 30, q; for (i = 0; i < n; i++) { var an = i / n * 6.283, k = 0.98 + 0.03 * Math.sin(i * 1.9 + (o.seed || 5)), c = Math.cos(an), s = Math.sin(an), e = 0.4 * k / Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), 0.25); a.push(at(0.5 + c * e, 0.5 + s * e)); }
      var sd = K.smooth ? K.smooth(a, true, 0.5) : X.poly(a); Pa(g, sd, "#4a1208", { opacity: 0.35, transform: "translate(2 5)" }); Pa(g, sd, dry < 0.5 ? "#c8381f" : "#8a2c18"); var cl = X.clip(S, g, sd);
      Z.mass(S, cl, function (r2) { return at(0.04 + r2() * 0.92, 0.04 + r2() * 0.92); }, o.n || 320, o.size || 11, (o.seed || 5) + 9, tones);
    }
    return { g: g, at: at };
  };
  /** the wooden mortar, tall, with the red paste in it; (x, base), h */
  Z.mortar = function (S, parent, x, base, h, empty) {
    var g = G(parent), w = h * 0.62, top = base - h, d = "M" + f1(x - w / 2) + " " + f1(top) + "C" + f1(x - w * 0.5) + " " + f1(top + h * 0.4) + " " + f1(x - w * 0.3) + " " + f1(top + h * 0.56) + " " + f1(x - w * 0.19) + " " + f1(top + h * 0.66) + "L" + f1(x - w * 0.22) + " " + f1(top + h * 0.76) + "L" + f1(x - w * 0.42) + " " + f1(base - h * 0.06) + "V" + f1(base) + "H" + f1(x + w * 0.42) + "V" + f1(base - h * 0.06) + "L" + f1(x + w * 0.22) + " " + f1(top + h * 0.76) + "L" + f1(x + w * 0.19) + " " + f1(top + h * 0.66) + "C" + f1(x + w * 0.3) + " " + f1(top + h * 0.56) + " " + f1(x + w * 0.5) + " " + f1(top + h * 0.4) + " " + f1(x + w / 2) + " " + f1(top) + "Z";
    if (!empty) El(g, x, base + 3, w * 0.66, h * 0.06, "#4a2208", { opacity: 0.45, filter: S.blur(8) });
    Pa(g, d, H.grad(S, [[0, "#e0a468"], [0.35, "#b87a44"], [0.75, "#8a5430"], [1, "#5c361c"]], x - w / 2, 0, x + w / 2, 0)); X.tex(S, g, d, "wood", { s: 0.5, k: 0.8 });
    var cl = X.clip(S, g, d), i, zz = ""; for (i = 0; i <= 16; i++) zz += (i ? "L" : "M") + f1(x - w / 2 + w * i / 16) + " " + f1(top + h * ((i % 2 ? 0.28 : 0.2) + 0.05 * Math.sin(Math.PI * i / 16))); line(cl, zz, "#fff0cc", h * 0.014); [0.15, 0.33].forEach(function (k) { line(cl, "M" + f1(x - w / 2) + " " + f1(top + h * k) + "Q" + x + " " + f1(top + h * (k + 0.09)) + " " + f1(x + w / 2) + " " + f1(top + h * k), "#5c361c", h * 0.014, 0.9); });
    El(g, x, top, w / 2, w * 0.15, "#6a3e20"); El(g, x, top, w / 2 - 3, w * 0.14, "#e0a468"); El(g, x, top + 3, w * 0.42, w * 0.11, "#6a3e20"); if (empty) return { g: g, top: [x, top], w: w }; El(g, x, top + w * 0.045, w * 0.38, w * 0.085, "#a8331e"); var mc = G(g); Z.mass(S, mc, function (r) { var a = r() * 6.283, q = Math.sqrt(r()); return [x - 4 + Math.cos(a) * w * 0.33 * q, top + w * 0.04 + Math.sin(a) * w * 0.06 * q]; }, 60, w * 0.05, 31, ["#7a1e12", "#b8402a", "#e07048"]);
    return { g: g, top: [x, top + w * 0.03], w: w };
  };
  /** the long pestle as a thing held, along +x: back and len from the hand in heights, thick ends */
  Z.pestle = function (S, back, len) {
    return function (g, fig) {
      var u = fig.H, a = -back * u, b = len * u, w = u * 0.034, e = u * 0.13;
      Z.pole(S, g, a, 0, b, 0, w);
      [[a, 1], [b, -1]].forEach(function (q) { var d = "M" + f1(q[0]) + " " + f1(-w * 0.95) + "Q" + f1(q[0] - q[1] * w * 0.5) + " 0 " + f1(q[0]) + " " + f1(w * 0.95) + "L" + f1(q[0] + q[1] * e) + " " + f1(w * 0.5) + "V" + f1(-w * 0.5) + "Z"; Pa(g, d, C.wood, { stroke: C.woodD, "stroke-width": 3, "stroke-linejoin": "round" }); line(g, "M" + f1(q[0] + q[1] * 4) + " " + f1(-w * 0.45) + "L" + f1(q[0] + q[1] * e) + " " + f1(-w * 0.25), C.woodL, w * 0.3); });
      El(g, b - 2, 0, w * 0.5, w * 0.9, "#c2341f", { opacity: 0.9 });
    };
  };
  /** a round cake of pounded shrimp, lying flat: (x, y) its middle, r; tone 0–1 drier */
  Z.cake = function (S, parent, x, y, r, o) {
    o = o || {};
    var g = G(parent), k = o.flat || 0.5, th = r * 0.34, q = S.rng(o.seed || 4), c0 = o.dates ? "#8a3a20" : "#a8402a", c1 = o.dates ? "#c46a3e" : "#dc7048", i;
    El(g, x + r * 0.1, y + th + r * 0.14, r * 1.04, r * k * 0.95, "#3a1206", { opacity: 0.4, filter: S.blur(r * 0.07) });
    Pa(g, "M" + f1(x - r) + " " + f1(y) + "V" + f1(y + th) + "A" + f1(r) + " " + f1(r * k) + " 0 0 0 " + f1(x + r) + " " + f1(y + th) + "V" + f1(y) + "Z", H.grad(S, [[0, c0], [0.4, K.mix ? K.mix(c0, c1, 0.5) : c0], [1, "#5a1c0e"]], x - r, 0, x + r, 0));
    var td = "M" + f1(x - r) + " " + f1(y) + "A" + f1(r) + " " + f1(r * k) + " 0 1 0 " + f1(x + r) + " " + f1(y) + "A" + f1(r) + " " + f1(r * k) + " 0 1 0 " + f1(x - r) + " " + f1(y) + "Z"; Pa(g, td, H.grad(S, [[0, "#f09a6c"], [0.55, c1], [1, c0]], x - r, y - r * k, x + r * 0.7, y + r * k)); X.tex(S, g, td, "earth", { s: 0.3, k: 0.55 });
    var cl = X.clip(S, g, td); Z.mass(S, cl, function (rr) { var a = rr() * 6.283, z = Math.sqrt(rr()); return [x + Math.cos(a) * r * z, y + Math.sin(a) * r * k * z]; }, Math.round(r * 0.9), r * 0.13, (o.seed || 4) * 7, [c0, "#7a2414", "#f0a07c"]).setAttribute("opacity", "0.6");
    for (i = 0; i < 6; i++) { var an = i / 6 * 6.283 + 0.4; El(g, x + Math.cos(an) * r * 0.56, y + Math.sin(an) * r * k * 0.56, r * 0.13, r * k * 0.13, "#6a2010", { opacity: 0.5 }); El(g, x + Math.cos(an) * r * 0.56 + 1, y + Math.sin(an) * r * k * 0.56 + r * 0.05, r * 0.12, r * k * 0.07, "#ffcfa4", { opacity: 0.55 }); }
    if (o.dates) [[-0.5, -0.2, 20], [0.08, -0.52, -15], [0.52, -0.12, 60], [0.22, 0.34, 10], [-0.3, 0.44, -40], [-0.04, -0.04, 75], [0.6, 0.36, -20], [-0.68, 0.22, 50]].forEach(function (z, j) { var dx = x + z[0] * r, dy = y + z[1] * r * k, m = G(g, { transform: "translate(" + f1(dx) + " " + f1(dy) + ") scale(1 " + k * 1.25 + ") rotate(" + (z[2] + (o.seed || 0) * 17) + ")" }); Pa(m, "M" + f1(-r * 0.15) + " 0C" + f1(-r * 0.13) + " " + f1(-r * 0.1) + " " + f1(r * 0.06) + " " + f1(-r * 0.11) + " " + f1(r * 0.14) + " " + f1(-r * 0.03) + "C" + f1(r * 0.16) + " " + f1(r * 0.06) + " " + f1(-r * 0.1) + " " + f1(r * 0.12) + " " + f1(-r * 0.15) + " 0Z", j % 2 ? "#6a2c12" : "#7c3a18", { stroke: "#4a1c0a", "stroke-width": 2 }); line(m, "M" + f1(-r * 0.08) + " " + f1(-r * 0.035) + "Q" + f1(r * 0.01) + " " + f1(-r * 0.07) + " " + f1(r * 0.08) + " " + f1(-r * 0.035), "#c8844a", r * 0.022, 0.9); });
    line(g, "M" + f1(x - r * 0.96) + " " + f1(y - r * k * 0.2) + "A" + f1(r) + " " + f1(r * k) + " 0 0 1 " + f1(x + r * 0.5) + " " + f1(y - r * k * 0.84), "#ffdcb8", Math.max(2, r * 0.04), 0.7);
    return g;
  };
  /** a date: (x, y), s long */
  Z.date = function (S, g, x, y, s, rot, col) { var b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + rot + ")" }); El(b, 2, 5, s * 0.52, s * 0.28, "#2a0c04", { opacity: 0.3 }); El(b, 0, 0, s * 0.5, s * 0.27, col || "#8a3c16"); El(b, 0, -s * 0.04, s * 0.42, s * 0.18, "#b8602a", { opacity: 0.8 }); El(b, -s * 0.1, -s * 0.1, s * 0.22, s * 0.05, "#ffd8a0", { opacity: 0.85 }); Pa(b, "M" + f1(s * 0.44) + " " + f1(-s * 0.09) + "l" + f1(s * 0.11) + " " + f1(s * 0.03) + "v" + f1(s * 0.11) + "l" + f1(-s * 0.11) + " " + f1(s * 0.03) + "Z", "#e8c078"); line(b, "M" + f1(-s * 0.3) + " " + f1(s * 0.06) + "q" + f1(s * 0.25) + " " + f1(s * 0.07) + " " + f1(s * 0.5) + " 0", "#5a2208", Math.max(1.4, s * 0.03), 0.6); return b; };
  /** a pile of dates */
  Z.dates = function (S, g, x, base, w, n, seed) { var r = S.rng(seed), list = [], i, s = w * 0.2; for (i = 0; i < n; i++) { var u = r(), a = (r() - 0.5) * (1 - u * 0.8); list.push([x + a * w, base - u * w * 0.3, r() * 180 - 90, r()]); } list.sort(function (a, b) { return b[1] - a[1] > 0 ? -1 : 1; }); list.forEach(function (q) { Z.date(S, g, q[0], q[1], s * (0.85 + q[3] * 0.3), q[2], q[3] < 0.4 ? "#6a2a10" : "#8a3c16"); }); };

  // ---------------------------------------------------------------- places
  /** a fence or wall of palm fronds tied to posts, from x0 to x1 on y */
  Z.fence = function (S, parent, x0, x1, y, h, seed, o) {
    o = o || {};
    var g = G(parent), r = S.rng(seed), n = Math.round((x1 - x0) / (o.step || 13)), i, a = "", b = "", c = "", d = X.rect(x0, y - h * 0.9, x1 - x0, h * 0.9);
    Pa(g, d, o.back || "#b98a48"); for (i = 0; i <= n; i++) { var x = x0 + (x1 - x0) * i / n + (r() - 0.5) * 5, l = h * (0.9 + r() * 0.18), q = "M" + f1(x) + " " + f1(y) + "L" + f1(x + (r() - 0.5) * 8) + " " + f1(y - l); if (i % 3 === 0) a += q; else if (i % 3 === 1) b += q; else c += q; for (var j = 0; j < 3; j++) { var t = 0.72 + j * 0.1; c += "M" + f1(x) + " " + f1(y - l * t) + "l" + f1((r() < 0.5 ? -1 : 1) * 15) + " " + f1(-20 - r() * 10); } }
    line(g, a, "#7a5428", 7); line(g, c, "#d9ad60", 4.6); line(g, b, "#f6d891", 6);
    [0.3, 0.68].forEach(function (k) { line(g, "M" + x0 + " " + f1(y - h * k) + "H" + x1, "#6a4420", 9); line(g, "M" + x0 + " " + f1(y - h * k - 2) + "H" + x1, "#c8935a", 4); for (i = 0; i < (x1 - x0) / 62; i++) line(g, "M" + f1(x0 + 20 + i * 62) + " " + f1(y - h * k - 9) + "l10 18", "#fff0cc", 4, 0.9); });
    return g;
  };
  /** a hut of palm fronds with a rounded roof; (x, base) its middle */
  Z.hut = function (S, parent, x, base, w, h, seed) {
    var g = G(parent), d = "M" + f1(x - w / 2) + " " + f1(base) + "V" + f1(base - h * 0.5) + "Q" + f1(x - w * 0.42) + " " + f1(base - h) + " " + f1(x) + " " + f1(base - h) + "Q" + f1(x + w * 0.42) + " " + f1(base - h) + " " + f1(x + w / 2) + " " + f1(base - h * 0.5) + "V" + f1(base) + "Z", r = S.rng(seed), i, a = "", b = "", c = "";
    El(g, x + w * 0.1, base + 3, w * 0.6, h * 0.05, "#6a3410", { opacity: 0.35, filter: S.blur(7) }); Pa(g, d, "#c8984e"); var cl = X.clip(S, g, d);
    for (i = 0; i < w / 5; i++) { var px = x - w / 2 + i * 5, q = "M" + f1(px) + " " + f1(base) + "Q" + f1(px + (r() - 0.5) * 9) + " " + f1(base - h * 0.5) + " " + f1(x + (px - x) * 0.72) + " " + f1(base - h * 1.02); if (i % 3 === 0) a += q; else if (i % 3 === 1) b += q; else c += q; }
    line(cl, a, "#8a5e2a", 3.6); line(cl, c, "#dcb064", 3.6); line(cl, b, "#f8de9c", 3.2);
    El(cl, x + w * 0.42, base - h * 0.4, w * 0.24, h * 0.7, "#5a2c0c", { opacity: 0.4, filter: S.blur(w * 0.06) });
    [0.28, 0.52, 0.76].forEach(function (k) { line(cl, "M" + f1(x - w / 2) + " " + f1(base - h * k) + "Q" + x + " " + f1(base - h * k - 9) + " " + f1(x + w / 2) + " " + f1(base - h * k), "#6a4420", 6); line(cl, "M" + f1(x - w / 2) + " " + f1(base - h * k - 2) + "Q" + x + " " + f1(base - h * k - 11) + " " + f1(x + w / 2) + " " + f1(base - h * k - 2), "#e8c078", 2.6); });
    Pa(g, H.archD(x - w * 0.06, base, w * 0.28, h * 0.5), "#4a2a14"); line(g, H.archD(x - w * 0.06, base, w * 0.28, h * 0.5), "#e8c078", 5, 0.9);
    var tip = ""; for (i = 0; i < 20; i++) { var tx = x + (i / 19 - 0.5) * w * 0.7; tip += "M" + f1(tx) + " " + f1(base - h * (1 - 0.35 * Math.pow((tx - x) / (w * 0.5), 2))) + "l" + f1((tx - x) * 0.16 + (r() - 0.5) * 12) + " " + f1(-14 - r() * 12); } line(g, tip, "#dcb064", 3.6);
    return g;
  };
  /** wind-blown sand heaped from x0 to x1 with its foot on y: it melts into the ground below */
  Z.drift = function (S, parent, x0, x1, y, h) {
    var w = x1 - x0, c = "M" + f1(x0) + " " + f1(y) + "C" + f1(x0 + w * 0.2) + " " + f1(y - h * 0.1) + " " + f1(x0 + w * 0.28) + " " + f1(y - h) + " " + f1(x0 + w * 0.46) + " " + f1(y - h) + "C" + f1(x0 + w * 0.64) + " " + f1(y - h) + " " + f1(x0 + w * 0.76) + " " + f1(y - h * 0.12) + " " + f1(x1) + " " + f1(y);
    Pa(parent, c + "Q" + f1(x0 + w * 0.5) + " " + f1(y + h * 0.5) + " " + f1(x0) + " " + f1(y) + "Z", H.grad(S, [[0, "#ffedc0"], [0.55, "#ffdf9c"], [1, "#f6cc86", 0]], 0, y - h, 0, y + h * 0.28)); line(parent, c, "#fffaf0", 4, 0.8);
  };
  /** a fallen mud house: a broken line of wall, the sky through its door, rubble and drifted sand at its foot */
  Z.ruin = function (S, parent, x, base, w, h, seed, o) {
    o = o || {};
    var g = G(parent), r = S.rng(seed), i, n = 8, top = []; for (i = 0; i <= n; i++) top.push([x + w * i / n + (i && i < n ? (r() - 0.5) * w * 0.05 : 0), base - h * Math.min(1, Math.max(0.42, 0.7 + 0.26 * Math.sin(seed * 2.1 + i * 1.05) + (r() - 0.5) * 0.16))]);
    var tp = K.smooth(top, false, 0.35), tc = tp.slice(tp.indexOf("C"));
    var d = "M" + f1(x) + " " + f1(base) + "L" + f1(top[0][0]) + " " + f1(top[0][1]) + tc + "L" + f1(x + w) + " " + f1(base) + "Z", holes = "", dx = x + w * (o.doorAt || 0.34), dw = w * 0.17; if (o.door !== false) holes += H.archD(dx, base + 2, dw, h * 0.44); holes += H.archD(x + w * 0.72, base - h * 0.28, w * 0.07, h * 0.1);
    El(g, x + w * 0.54, base + 4, w * 0.6, h * 0.05, "#6a3410", { opacity: 0.35, filter: S.blur(8) });
    var bd = Pa(g, d + holes, H.grad(S, [[0, "#f8d8a0"], [0.6, "#e2ac6c"], [1, "#c98a50"]], 0, base - h, 0, base)); bd.setAttribute("fill-rule", "evenodd"); X.tex(S, g, d + holes, "adobe", { s: 0.5, k: 0.7, rule: "evenodd" }); X.tex(S, g, d + holes, "plaster", { s: 0.7, k: 0.7, rule: "evenodd" });
    if (o.door !== false) { var cd = X.clip(S, g, H.archD(dx, base + 2, dw, h * 0.44)); R(cd, dx - dw * 0.5, base - h * 0.5, dw * 0.24, h * 0.52, "#a8683a"); R(cd, dx - dw * 0.5, base - h * 0.06, dw, h * 0.08, "#ffe2a4"); line(g, H.archD(dx, base + 2, dw, h * 0.44).replace("Z", ""), "#fff3d2", 4, 0.7); }
    line(g, tp, "#fff3d2", 5, 0.85); [[0.2, 0.7], [0.55, 0.78], [0.86, 0.6]].forEach(function (q, j) { X.crack(S, g, x + w * q[0], base - h * q[1] * 0.7, h * 0.3, seed + j); });
    for (i = 0; i < 4; i++) { var bx = x + w * (0.14 + 0.24 * i), by = base - h * (0.5 + r() * 0.05); line(g, "M" + f1(bx) + " " + f1(by) + "l" + f1(24 + r() * 16) + " " + f1(6 + r() * 12), "#6a4420", 9); line(g, "M" + f1(bx) + " " + f1(by - 2) + "l" + f1(24) + " " + f1(6), "#b88850", 3); }
    for (i = 0; i < 20; i++) { var rx = x + r() * w * 1.05, rr = 7 + r() * 17, ry = base + 4 + r() * 14; Pa(g, X.poly([[rx - rr, ry], [rx - rr * 0.6, ry - rr * 0.8], [rx + rr * 0.3, ry - rr], [rx + rr, ry - rr * 0.3], [rx + rr * 0.8, ry + 3]]), r() < 0.5 ? "#dca468" : "#c48848"); line(g, "M" + f1(rx - rr * 0.6) + " " + f1(ry - rr * 0.8) + "L" + f1(rx + rr * 0.3) + " " + f1(ry - rr), "#fff0cc", 2.6, 0.8); }
    Z.drift(S, g, x - w * 0.14, x + w * 0.5, base + 22, h * 0.24); Z.drift(S, g, x + w * 0.62, x + w * 1.16, base + 20, h * 0.16); return g;
  };
  /** a new one-floor house of the nineteen-eighties: white walls, a flat roof with its edge, coloured iron door, a yard wall */
  Z.newHouse = function (S, parent, x, base, w, h, col, seed) {
    var g = G(parent), top = base - h, i; El(g, x + w * 0.55, base + 3, w * 0.62, h * 0.08, "#6a3410", { opacity: 0.35, filter: S.blur(7) });
    var d = X.rect(x, top, w, h); Pa(g, d, H.grad(S, [[0, "#fffdf6"], [0.7, "#fbeed4"], [1, "#ecd4aa"]], x, 0, x + w, 0)); X.tex(S, g, d, "plaster", { s: 0.5, k: 0.5 }); R(g, x + w * 0.8, top, w * 0.2, h, "#b98a5a", { opacity: 0.28 });
    R(g, x - w * 0.03, top - h * 0.09, w * 1.06, h * 0.1, "#fff8e8"); R(g, x - w * 0.03, top, w * 1.06, h * 0.025, "#a87848", { opacity: 0.5 }); R(g, x - w * 0.03, top - h * 0.1, w * 1.06, h * 0.02, col);
    // the water tank and the aerial
    R(g, x + w * 0.66, top - h * 0.29, w * 0.17, h * 0.19, "#e8eef0", { rx: 5, stroke: "#8aa0a8", "stroke-width": 2 }); R(g, x + w * 0.66, top - h * 0.26, w * 0.17, h * 0.03, "#9fb6be"); line(g, "M" + f1(x + w * 0.2) + " " + f1(top - h * 0.09) + "v" + f1(-h * 0.34) + "m" + f1(-w * 0.07) + " " + f1(h * 0.04) + "h" + f1(w * 0.14) + "m" + f1(-w * 0.12) + " " + f1(h * 0.05) + "h" + f1(w * 0.1), "#5a5a5a", 3.4);
    var dw = w * 0.2, dx = x + w * 0.4; R(g, dx - 5, base - h * 0.66 - 5, dw + 10, h * 0.66 + 5, "#fff8e8"); R(g, dx, base - h * 0.66, dw, h * 0.66, col); for (i = 0; i < 2; i++) { R(g, dx + dw * (0.1 + 0.46 * i), base - h * 0.6, dw * 0.34, h * 0.24, "#ffffff", { opacity: 0.25 }); R(g, dx + dw * (0.1 + 0.46 * i), base - h * 0.3, dw * 0.34, h * 0.24, "#ffffff", { opacity: 0.25 }); } line(g, "M" + f1(dx + dw / 2) + " " + f1(base - h * 0.64) + "V" + f1(base), "#1a3a4a", 2.5, 0.6);
    [[0.1, 0.2], [0.7, 0.18]].forEach(function (q) { var wx = x + w * q[0], wy = top + h * 0.26, ww = w * q[1], wh = h * 0.3; R(g, wx - 5, wy - 5, ww + 10, wh + 10, "#fff8e8"); R(g, wx, wy, ww, wh, "#6fb4cc"); Pa(g, X.poly([[wx, wy + wh], [wx + ww * 0.6, wy], [wx + ww * 0.9, wy], [wx + ww * 0.3, wy + wh]]), "#e6f8fc", { opacity: 0.7 }); var b = ""; for (i = 1; i < 4; i++) b += "M" + f1(wx + ww * i / 4) + " " + f1(wy) + "v" + f1(wh); b += "M" + f1(wx) + " " + f1(wy + wh / 2) + "h" + f1(ww); line(g, b, col, 3.4); });
    return g;
  };
  /** a small pick-up of those years with the family's things on it, seen from the side; (x, base), s, facing */
  Z.pickup = function (S, parent, x, base, s, facing) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(base) + ") scale(" + f1(s * (facing || 1)) + " " + f1(s) + ")" }), i;
    El(b, 0, 0, 250, 15, "#5a2c0c", { opacity: 0.4, filter: S.blur(8) });
    // the load: mats, a chest, pots, a rolled rug, palm baskets
    R(b, -212, -196, 92, 74, "#2f8c7e", { rx: 6 }); R(b, -212, -196, 92, 13, "#7fd0c0", { rx: 5 }); line(b, "M-196 -160H-136M-196 -144H-136", "#fff0cc", 4); [[-96, "#c4452f"], [-62, "#f0a83a"]].forEach(function (q, j) { R(b, -110, -150 - j * 32, 104, 31, q[1], { rx: 15 }); Ci(b, -6, -134 - j * 32, 15, "#fff0cc"); Ci(b, -6, -134 - j * 32, 8, q[1]); line(b, "M-80 " + (-150 - j * 32) + "v30M-44 " + (-150 - j * 32) + "v30", "#fff0cc", 4); });
    El(b, -166, -218, 34, 24, "#c8783f"); R(b, -178, -250, 24, 16, "#a85a2c", { rx: 4 }); El(b, -178, -224, 8, 12, "#ffd0a0", { opacity: 0.7 }); line(b, "M-214 -132C-180 -236 -60 -250 0 -140", "#fff0cc", 4, 0.9);
    Pa(b, "M-236 -126H6V-44H-236Z", H.grad(S, [[0, "#ffffff"], [1, "#d6dde0"]], 0, -126, 0, -44), { stroke: "#7a8a90", "stroke-width": 3 }); R(b, -236, -96, 242, 11, "#2f7fae"); R(b, -230, -122, 230, 5, "#ffffff");
    Pa(b, "M4 -44V-152Q6 -190 44 -190H98Q122 -190 138 -156L154 -122L220 -108Q236 -104 236 -84V-44Z", H.grad(S, [[0, "#ffffff"], [1, "#d6dde0"]], 0, -190, 0, -44), { stroke: "#7a8a90", "stroke-width": 3 });
    Pa(b, "M22 -126V-154Q24 -174 46 -174H92Q108 -174 120 -152L134 -126Z", "#7fc0d6"); Pa(b, "M34 -126L62 -174H84L54 -126Z", "#e6f8fc", { opacity: 0.8 }); line(b, "M76 -174V-50M4 -96H228", "#8a9aa0", 3, 0.8); R(b, 4, -96, 232, 11, "#2f7fae"); R(b, 84, -112, 20, 6, "#5a6a70", { rx: 3 }); R(b, 216, -94, 18, 20, "#ffe08a", { rx: 5 }); R(b, 206, -56, 36, 13, "#8a9aa0", { rx: 4 });
    [-160, 150].forEach(function (wx) { Ci(b, wx, -36, 41, "#3a2a20"); Ci(b, wx, -36, 37, "#4a3c34"); Ci(b, wx, -36, 20, "#e6ecee"); Ci(b, wx, -36, 7, "#8a9aa0"); for (i = 0; i < 6; i++) Ci(b, wx + Math.cos(i * 1.047) * 13, -36 + Math.sin(i * 1.047) * 13, 2.6, "#8a9aa0"); });
    return g;
  };
  /** a fingertip with its nail, seen from above, pointing up; (x, y) = the tip, w wide, l long */
  Z.finger = function (S, parent, x, y, w, l, rot, skin) {
    var g = G(parent, { transform: "rotate(" + (rot || 0) + " " + x + " " + y + ")" }), c = skin || ["#f2c090", "#d99a66", "#b87444"], d = "M" + f1(x - w / 2) + " " + f1(y + l) + "C" + f1(x - w * 0.52) + " " + f1(y + l * 0.6) + " " + f1(x - w * 0.55) + " " + f1(y + w * 0.5) + " " + f1(x - w * 0.4) + " " + f1(y + w * 0.2) + "C" + f1(x - w * 0.24) + " " + f1(y - w * 0.06) + " " + f1(x + w * 0.24) + " " + f1(y - w * 0.06) + " " + f1(x + w * 0.4) + " " + f1(y + w * 0.2) + "C" + f1(x + w * 0.55) + " " + f1(y + w * 0.5) + " " + f1(x + w * 0.52) + " " + f1(y + l * 0.6) + " " + f1(x + w / 2) + " " + f1(y + l) + "Z";
    Pa(g, d, "#3a1206", { opacity: 0.35, filter: S.blur(16), transform: "translate(14 20)" }); Pa(g, d, H.grad(S, [[0, c[0]], [0.5, c[0]], [0.8, c[1]], [1, c[2]]], x - w / 2, 0, x + w / 2, 0), { stroke: "#8a4a24", "stroke-width": 5 });
    var nd = "M" + f1(x - w * 0.29) + " " + f1(y + w * 0.66) + "C" + f1(x - w * 0.33) + " " + f1(y + w * 0.3) + " " + f1(x - w * 0.24) + " " + f1(y + w * 0.05) + " " + f1(x) + " " + f1(y + w * 0.03) + "C" + f1(x + w * 0.24) + " " + f1(y + w * 0.05) + " " + f1(x + w * 0.33) + " " + f1(y + w * 0.3) + " " + f1(x + w * 0.29) + " " + f1(y + w * 0.66) + "Q" + f1(x) + " " + f1(y + w * 0.88) + " " + f1(x - w * 0.29) + " " + f1(y + w * 0.66) + "Z";
    Pa(g, nd, c[2], { opacity: 0.5, transform: "translate(0 5)" }); Pa(g, nd, H.grad(S, [[0, "#fffaf2"], [0.2, "#ffd9c4"], [1, "#f6b79a"]], 0, y, 0, y + w * 0.8), { stroke: "#b86a4a", "stroke-width": 3.5 }); var cl = X.clip(S, g, nd); El(cl, x, y + w * 0.78, w * 0.2, w * 0.15, "#fff0e6", { opacity: 0.9 }); Pa(cl, "M" + f1(x - w * 0.22) + " " + f1(y + w * 0.6) + "Q" + f1(x - w * 0.25) + " " + f1(y + w * 0.24) + " " + f1(x - w * 0.1) + " " + f1(y + w * 0.12), "none", { stroke: "#ffffff", "stroke-width": w * 0.06, "stroke-linecap": "round", opacity: 0.85 });
    [1.28, 1.36, 1.46].forEach(function (k, i) { line(g, "M" + f1(x - w * (0.28 - i * 0.05)) + " " + f1(y + w * k) + "Q" + f1(x) + " " + f1(y + w * (k + 0.07)) + " " + f1(x + w * (0.28 - i * 0.05)) + " " + f1(y + w * k), "#9a5a30", 4.5, 0.6); });
    return g;
  };
})(window.Khaam);
