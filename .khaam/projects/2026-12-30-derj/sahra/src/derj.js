/* «دفتر فضول» – درج: pieces drawn in code (ours), on a Khaam stage, 9:16.
   Mud walls and towers with a real relief texture (src/tex.js), the stairs, the town seen from above with its wall and
   gates, the cut earth with the water channel, the basin (الجابية), the carved rock, leather, wool and palm work.
   People are the kit's faceless figures; nothing here draws a face on a person. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, Q = K.GHD, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var D = K.DERJ = {};
  D.C = { mud: "#c08a58", mudL: "#dcae78", mudXL: "#f0cd9a", mudSh: "#8f5f3a", mudD: "#5e3b24", hole: "#24160e", wood: "#7a5434", woodD: "#432a18", woodL: "#a87a4c",
          red: "#a8492c", redL: "#c96a42", water: "#3f9cc0", waterD: "#1f5f84", waterL: "#a6e0ee", ink: "#5a3a1e", org: "#e07b2a" };
  /** the texture `kind` laid over the shape d (0.5 grey = no change). {s: scale, k: strength, mode, rot} */
  D.tex = function (S, g, d, kind, o) {
    o = o || {};
    var s = o.s || 1, key = kind + s + "r" + (o.rot || 0) + (o.sy || ""); S._tx = S._tx || {};
    if (!S._tx[key]) {
      var id = S.id("tx"), p = E("pattern", { id: id, width: 512, height: 512, patternUnits: "userSpaceOnUse", patternTransform: "rotate(" + (o.rot || 0) + ") scale(" + s + " " + (o.sy || s) + ")" }, S.defs);
      E("image", { href: window.DERJ_TEX[kind], width: 513, height: 513, preserveAspectRatio: "none" }, p);
      S._tx[key] = "url(#" + id + ")";
    }
    var t = Pa(g, d, S._tx[key], { opacity: o.k === undefined ? 0.8 : o.k });
    if (o.rule) t.setAttribute("fill-rule", o.rule);
    t.style.mixBlendMode = o.mode || "overlay";
    return t;
  };
  D.rect = function (x, y, w, h) { return "M" + f1(x) + " " + f1(y) + "H" + f1(x + w) + "V" + f1(y + h) + "H" + f1(x) + "Z"; };
  D.clip = function (S, g, d) { var id = S.id("cl"), cp = E("clipPath", { id: id }, S.defs); Pa(cp, d, "#000"); return G(g, { "clip-path": "url(#" + id + ")" }); };
  D.poly = function (pts) { return "M" + pts.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L") + "Z"; };
  D.line = function (g, d, col, w, op) { return Pa(g, d, "none", { stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: op === undefined ? 1 : op }); };
  D.blend = function (el, mode) { el.style.mixBlendMode = mode; return el; };
  D.crack = function (S, g, x, y, len, seed, col) {
    var r = S.rng(seed), d = "M" + f1(x) + " " + f1(y), cx = x, cy = y;
    for (var i = 0; i < 7; i++) { cx += (r() - 0.5) * len * 0.22; cy += len / 7; d += "L" + f1(cx) + " " + f1(cy); if (i === 3) d += "l" + f1((r() - 0.5) * 60) + " " + f1(len * 0.1) + "M" + f1(cx) + " " + f1(cy); }
    D.line(g, d, "#2a180e", 3, 0.5); var h = D.line(g, d, "#ffe0b0", 1.6, 0.25); h.setAttribute("transform", "translate(2.5 1.5)");
  };
  /** an arched opening's path, as a sub-path that cuts a hole (evenodd) */
  D.arch = function (cx, base, w, h) { return H.archD(cx, base, w, h); };

  /** a mud house seen from the front, with plaster relief; no Ghadames horns: a plain, low parapet */
  D.house = function (S, g, x, base, w, h, o) {
    o = o || {};
    var hg = G(g), r = S.rng(o.seed || 1), c = o.c || D.C, top = base - h, j = function (k) { return (r() - 0.5) * k; };
    var body = "M" + f1(x) + " " + f1(base) + "L" + f1(x + 2 + j(3)) + " " + f1(top + 6) + "Q" + f1(x + 4) + " " + f1(top + j(3)) + " " + f1(x + 14) + " " + f1(top + j(4)) +
      "L" + f1(x + w * 0.35) + " " + f1(top + j(6)) + "L" + f1(x + w * 0.7) + " " + f1(top + j(6)) + "L" + f1(x + w - 12) + " " + f1(top + j(4)) + "Q" + f1(x + w - 2) + " " + f1(top) + " " + f1(x + w - 2) + " " + f1(top + 9) + "L" + f1(x + w) + " " + f1(base) + "Z";
    Pa(hg, body, H.grad(S, [[0, o.lit || c.mudL], [1, o.low || c.mud]], 0, top, 0, base));
    var side = o.side || 1, sw = w * (0.2 + r() * 0.1);
    R(hg, side > 0 ? x + w - sw : x + 1, top + 4, sw, h - 4, o.shade || "#3a1f12", { opacity: o.shadeK === undefined ? 0.26 : o.shadeK });
    Pa(hg, "M" + f1(x + 3) + " " + f1(top + 5) + "Q" + f1(x + w / 2) + " " + f1(top - 5) + " " + f1(x + w - 4) + " " + f1(top + 5), "none", { stroke: o.rim || c.mudXL, "stroke-width": 5, opacity: 0.75, "stroke-linecap": "round" });
    if (o.tex !== 0) D.tex(S, hg, body, "plaster", { s: o.ts || 0.55, k: o.tex || 0.75 });
    // palm-trunk beam ends, small windows, a door
    if (o.beams !== false && w > 90) for (var i = 0; i < Math.floor(w / 34); i++) { var bx = x + 18 + i * 34; R(hg, bx, top + h * 0.17, 9, 8, c.woodD, { rx: 3, opacity: 0.8 }); R(hg, bx + 2, top + h * 0.17 + 8, 8, 9, "#1c0e08", { opacity: 0.25 }); }
    var wins = [], nw = Math.max(1, Math.round(w / 95));
    for (var k = 0; k < nw; k++) {
      var wx = x + w * (k + 0.5) / nw + j(14), wy = top + h * (0.34 + r() * 0.16), ww = Math.max(9, w * 0.085), wh = ww * 1.35;
      wins.push(R(hg, wx - ww / 2, wy, ww, wh, o.glow && r() < (o.glowK || 0.7) ? o.glow : c.hole, { rx: 2 }));
      if (o.glow && wins[k].getAttribute("fill") === o.glow) { var gl = El(hg, wx, wy + wh / 2, ww * 2.4, ww * 2.4, H.rgrad(S, [[0, "#ffb850", 0.55], [1, "#ffb850", 0]])); D.blend(gl, "screen"); }
      else R(hg, wx - ww / 2, wy + wh, ww + 2, 3, c.mudXL, { opacity: 0.5 });
    }
    if (o.door) { var dw = Math.min(46, w * 0.3), dx = x + w * (o.doorAt || 0.5); Pa(hg, H.archD(dx, base, dw + 10, dw * 1.7 + 6), c.mudXL, { opacity: 0.6 }); Pa(hg, H.archD(dx, base, dw, dw * 1.7), c.woodD); }
    return { g: hg, wins: wins };
  };
  /** a row of houses that touch */
  D.row = function (S, g, x0, x1, base, s, seed, o) {
    var r = S.rng(seed), x = x0, i = 0, list = [];
    while (x < x1) {
      var w = (95 + r() * 95) * s, h = ((o.minH || 90) + r() * (o.varH || 90)) * s, oo = {}, k;
      for (k in o) oo[k] = o[k]; oo.seed = seed * 31 + i; oo.door = o.doors && r() < 0.4; oo.ts = 0.55 * Math.max(0.6, s);
      list.push(D.house(S, g, x, base, w, h, oo)); x += w - 3; i++;
    }
    return list;
  };
  /** the town wall, front view: uneven top with low worn crenels, texture, a base in shade → {topAt} */
  D.wall = function (S, g, x0, x1, top, base, o) {
    o = o || {};
    var r = S.rng(o.seed || 9), c = o.c || D.C, pts = [[x0, base]], x = x0, st = o.step || 46;
    while (x < x1) { var y = top + (r() - 0.5) * 6, up = (o.cren || 20) * (0.7 + r() * 0.5); pts.push([x, y], [x + 3, y - up], [x + st * 0.5, y - up - 3], [x + st * 0.56, y]); x += st; }
    pts.push([x1, base]);
    var d = D.poly(pts), rule = null;
    if (o.holes) { d += o.holes; rule = "evenodd"; }
    var w = Pa(g, d, H.grad(S, o.stops || [[0, c.mudL], [0.6, c.mud], [1, c.mudSh]], 0, top - 30, 0, base)); if (rule) w.setAttribute("fill-rule", rule);
    D.tex(S, g, d, "adobe", { s: o.ts || 0.5, k: o.adobeK === undefined ? 0.55 : o.adobeK, rule: rule });
    D.tex(S, g, d, "plaster", { s: 0.9, k: o.plasterK === undefined ? 0.8 : o.plasterK, rule: rule });
    return { d: d };
  };
  /** a round watch tower: tapered, brick courses, a crown of crenels, slits, a high door. x middle, base, w (at the base), h, light: -1 left | 1 right */
  D.tower = function (S, g, x, base, w, h, o) {
    o = o || {};
    var tg = G(g), c = o.c || D.C, t = o.taper || 0.74, tw = w * t, top = base - h, ry = w * 0.07, lit = o.light === undefined ? -1 : o.light, done = o.done === undefined ? 1 : o.done;
    var body = "M" + f1(x - w / 2) + " " + f1(base) + "C" + f1(x - w / 2 + (w - tw) * 0.28) + " " + f1(base - h * 0.45) + " " + f1(x - tw / 2) + " " + f1(top + h * 0.3) + " " + f1(x - tw / 2) + " " + f1(top) +
      "A" + f1(tw / 2) + " " + f1(ry) + " 0 0 0 " + f1(x + tw / 2) + " " + f1(top) + "C" + f1(x + tw / 2) + " " + f1(top + h * 0.3) + " " + f1(x + w / 2 - (w - tw) * 0.28) + " " + f1(base - h * 0.45) + " " + f1(x + w / 2) + " " + f1(base) +
      "A" + f1(w / 2) + " " + f1(ry) + " 0 0 1 " + f1(x - w / 2) + " " + f1(base) + "Z";
    var st = lit < 0 ? [[0, c.mudXL], [0.16, c.mudL], [0.45, c.mud], [0.78, c.mudSh], [1, c.mudD]] : [[0, c.mudD], [0.22, c.mudSh], [0.55, c.mud], [0.84, c.mudL], [1, c.mudXL]];
    El(tg, x - lit * w * 0.12, base + ry * 0.7, w * 0.66, ry * 1.1, "#1e0c08", { opacity: 0.5, filter: S.blur(w * 0.05) });
    // the back of the crown, seen inside
    if (done) El(tg, x, top, tw / 2 + 6, ry + 3, c.mudD);
    var cl = D.clip(S, tg, body); Pa(cl, body, H.grad(S, st, x - w / 2, 0, x + w / 2, 0));
    D.tex(S, cl, body, "adobe", { s: o.ts || w / 900, k: 0.85 }); D.tex(S, cl, body, "plaster", { s: o.ps || w / 420, k: 0.75 });
    var sh = El(cl, x + (lit < 0 ? 0.42 : -0.42) * w, base - h * 0.4, w * 0.3, h * 0.75, "#2a130c", { opacity: 0.35, filter: S.blur(w * 0.09) });
    // its lit cheek, warm
    El(cl, x + lit * w * 0.3, base - h * 0.55, w * 0.16, h * 0.7, c.mudXL, { opacity: 0.35, filter: S.blur(w * 0.06) });
    // the crown: a lip, crenels round it (near side)
    if (done) {
      var lipD = "M" + f1(x - tw / 2 - w * 0.03) + " " + f1(top) + "A" + f1(tw / 2 + w * 0.03) + " " + f1(ry * 1.2) + " 0 0 0 " + f1(x + tw / 2 + w * 0.03) + " " + f1(top) + "l" + f1(-w * 0.01) + " " + f1(h * 0.05) + "A" + f1(tw / 2 + w * 0.02) + " " + f1(ry * 1.2) + " 0 0 1 " + f1(x - tw / 2 - w * 0.02) + " " + f1(top + h * 0.05) + "Z";
      Pa(tg, lipD, H.grad(S, st, x - tw / 2, 0, x + tw / 2, 0)); D.tex(S, tg, lipD, "plaster", { s: o.ps || w / 420, k: 0.8 });
      Pa(cl, "M" + f1(x - tw / 2 - 9) + " " + f1(top + h * 0.05) + "A" + f1(tw / 2 + 9) + " " + f1(ry * 1.2) + " 0 0 0 " + f1(x + tw / 2 + 9) + " " + f1(top + h * 0.05) + "v" + f1(h * 0.03) + "A" + f1(tw / 2 + 9) + " " + f1(ry * 1.2) + " 0 0 1 " + f1(x - tw / 2 - 9) + " " + f1(top + h * 0.08) + "Z", "#1e0c08", { opacity: 0.4, filter: S.blur(w * 0.012) });
      var n = 7;
      for (var k = 0; k < n; k++) {
        var a = Math.PI * (0.06 + 0.88 * k / (n - 1)), cx = x - Math.cos(a) * (tw / 2 - w * 0.012), cy = top + Math.sin(a) * ry * 1.15, cw = w * 0.085 * (0.45 + 0.55 * Math.sin(a)) + 2, ch = h * 0.075;
        var tt = (cx - x + tw / 2) / tw, col = lit < 0 ? (tt < 0.3 ? c.mudXL : tt < 0.62 ? c.mudL : tt < 0.82 ? c.mud : c.mudSh) : (tt > 0.7 ? c.mudXL : tt > 0.4 ? c.mudL : tt > 0.2 ? c.mud : c.mudSh);
        var md = "M" + f1(cx - cw) + " " + f1(cy + 3) + "L" + f1(cx - cw * 0.9) + " " + f1(cy - ch * 0.7) + "Q" + f1(cx) + " " + f1(cy - ch * 1.25) + " " + f1(cx + cw * 0.9) + " " + f1(cy - ch * 0.7) + "L" + f1(cx + cw) + " " + f1(cy + 3) + "Z";
        Pa(tg, md, col); D.tex(S, tg, md, "plaster", { s: o.ps || w / 420, k: 0.7 });
      }
    }
    // slits and the high door
    (o.slits || [[-0.12, 0.3], [0.14, 0.48], [-0.05, 0.72]]).forEach(function (q) {
      var sx = x + q[0] * w, sy = top + h * q[1], sw = w * 0.04, shh = h * 0.06;
      Pa(tg, H.archD(sx, sy + shh, sw + w * 0.028, shh + h * 0.015), c.mudXL, { opacity: 0.45 }); Pa(tg, H.archD(sx, sy + shh, sw, shh), o.slit || c.hole);
    });
    if (o.rim) D.line(tg, "M" + f1(x + lit * w / 2) + " " + f1(base) + "C" + f1(x + lit * (w / 2 - (w - tw) * 0.28)) + " " + f1(base - h * 0.45) + " " + f1(x + lit * tw / 2) + " " + f1(top + h * 0.3) + " " + f1(x + lit * tw / 2) + " " + f1(top), o.rim, Math.max(2, w * 0.016), 0.85);
    return { g: tg, top: top, tw: tw };
  };
  /** a stony plain with relief: from y down to the frame's foot */
  D.plain = function (S, g, y, col0, col1, o) {
    o = o || {};
    var d = "M-700 " + y + "Q-100 " + (y - 14) + " 400 " + (y + 4) + "T1800 " + (y - 6) + "V2500H-700Z";
    Pa(g, d, H.grad(S, [[0, col0], [1, col1]], 0, y, 0, 1950));
    D.tex(S, g, d, o.kind || "earth", { s: o.s || 0.9, sy: o.sy || 0.45, k: o.k || 0.75 });
    var r = S.rng(o.seed || 3), n = o.stones === undefined ? 60 : o.stones;
    for (var i = 0; i < n; i++) {
      var t = r(), sy = y + 16 + t * t * (1960 - y), s = 3 + 15 * (sy - y) / (1960 - y) * (0.5 + r()), sx = -200 + r() * 1480;
      if (o.keep && Math.abs(sx - o.keep[0] - (o.keep[2] || 0) * (sy - y)) < o.keep[1] * (0.35 + (sy - y) / (1960 - y))) continue;
      El(g, sx + s * 0.5, sy + s * 0.35, s * 1.5, s * 0.5, "#2a120a", { opacity: 0.3 });
      Pa(g, D.poly([[sx - s, sy + s * 0.3], [sx - s * 0.7, sy - s * 0.45], [sx + s * 0.1, sy - s * 0.7], [sx + s * 0.8, sy - s * 0.3], [sx + s, sy + s * 0.3]]), o.stone || "#8a4a30");
      Pa(g, D.poly([[sx - s * 0.7, sy - s * 0.45], [sx + s * 0.1, sy - s * 0.7], [sx + s * 0.8, sy - s * 0.3], [sx, sy - s * 0.15]]), o.stoneL || "#c67a52");
    }
    return d;
  };
  /** a camel with form, a woven load and a halter; an animal, seen far enough to need no eye. Feet at y. */
  D.camel = function (S, g, x, y, s, facing, o) {
    o = o || {};
    var c0 = o.col || "#a8713f", dk = o.dark || "#6a4022", lt = o.lit || "#f2bd78", pos = G(g), b = G(pos, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + f1(s * (facing || 1)) + " " + f1(s) + ")" });
    El(b, 10, 2, 170, 13, "#1a0a08", { opacity: 0.35, filter: S.blur(5) });
    var L = function (pts, ws, col) { return Pa(b, Q.limb(pts, ws), col); };
    function hoof(hx, hy, col) { El(b, hx + 3, hy - 5, 15, 7, col); }
    var ph = o.phase || 0, k = 16 * Math.sin(ph * Math.PI * 2), k2 = -k;
    L([[-84, -170], [-88 + k2 * 0.4, -96], [-94 + k2, -8]], [30, 17, 12], dk); hoof(-94 + k2, 0, dk);
    L([[78, -165], [76 + k * 0.4, -92], [74 + k, -8]], [26, 17, 12], dk); hoof(74 + k, 0, dk);
    var body = "M-136 -196C-150 -236 -118 -262 -82 -268C-56 -274 -44 -322 -12 -332C22 -336 34 -286 62 -268C92 -256 112 -250 130 -258C150 -268 158 -304 166 -338C172 -364 190 -384 214 -386" +
      "C236 -388 262 -376 274 -362C278 -352 268 -344 252 -344C234 -344 218 -340 210 -326C200 -302 198 -262 180 -226C168 -200 140 -178 112 -166C70 -148 -40 -146 -96 -158C-122 -164 -132 -178 -136 -196Z";
    var cl = D.clip(S, b, body); Pa(cl, body, c0);
    El(cl, 0, -158, 170, 38, dk, { opacity: 0.75, filter: S.blur(12) }); El(cl, -8, -306, 60, 30, lt, { opacity: 0.5, filter: S.blur(9) });
    El(cl, -96, -236, 46, 30, lt, { opacity: 0.35, filter: S.blur(9) }); D.tex(S, cl, body, "leather", { s: 0.35, k: 0.6 });
    L([[-98, -186], [-74, -100], [-84 + k, -8]], [46, 19, 13], c0); hoof(-84 + k, 0, c0);
    L([[98, -182], [92, -96], [90 + k2, -8]], [36, 19, 13], c0); hoof(90 + k2, 0, c0);
    Pa(b, "M-134 -218C-150 -200 -152 -170 -148 -142", "none", { stroke: dk, "stroke-width": 8, "stroke-linecap": "round" }); El(b, -148, -138, 6, 13, dk);
    Pa(b, "M206 -382q-10 -10 -6 -20q12 2 16 14z", dk);
    Pa(b, "M224 -372q9 7 18 0", "none", { stroke: "#2a140c", "stroke-width": 4.5, "stroke-linecap": "round" }); Pa(b, "M226 -370l-3 5M233 -368l0 6M240 -370l4 5", "none", { stroke: "#2a140c", "stroke-width": 2.4, "stroke-linecap": "round" });
    Ci(b, 267, -360, 3.4, "#2a140c"); Pa(b, "M273 -351q-14 5 -30 1", "none", { stroke: "#5a3420", "stroke-width": 3.4, "stroke-linecap": "round" });
    if (o.load !== false) {
      // a striped wool saddle cloth, two full sacks and the rope
      var cloth = "M-78 -272Q-10 -352 62 -270L74 -192Q0 -170 -86 -194Z"; Pa(b, cloth, o.cloth || "#8e2f26");
      var cc = D.clip(S, b, cloth); for (var i = 0; i < 6; i++) D.line(cc, "M" + (-96 + i * 32) + " -160L" + (-70 + i * 26) + " -350", i % 2 ? "#e8c27a" : "#2e1a14", i % 2 ? 5 : 9, 0.85);
      D.tex(S, b, cloth, "weave", { s: 0.12, k: 0.6 });
      [[-34, -216, 46, 52], [44, -212, 40, 48]].forEach(function (q) { El(b, q[0], q[1], q[2], q[3], "#b98a54"); El(b, q[0] - 8, q[1] - 14, q[2] * 0.6, q[3] * 0.5, "#e6bd84", { opacity: 0.5, filter: S.blur(5) }); D.line(b, "M" + (q[0] - q[2] * 0.7) + " " + (q[1] - 30) + "Q" + q[0] + " " + (q[1] - 12) + " " + (q[0] + q[2] * 0.7) + " " + (q[1] - 30), "#5a3420", 4, 0.8); });
      for (var t = 0; t < 9; t++) D.line(b, "M" + (-82 + t * 19) + " " + (-192 + Math.sin(t * 0.8) * 6) + "v18", t % 2 ? "#e8c27a" : "#8e2f26", 4);
    }
    D.line(b, "M250 -346C244 -360 240 -372 238 -382M210 -330Q232 -344 258 -346", "#3a1c12", 4);
    if (o.rim) D.line(b, "M-134 -214C-142 -240 -116 -262 -82 -268C-56 -274 -44 -322 -12 -332C22 -336 34 -286 62 -268C92 -256 112 -250 130 -258C150 -268 158 -304 166 -338C172 -364 190 -384 214 -386C236 -388 262 -376 274 -362", o.rim, 5, 0.9);
    return { g: pos, rope: [x + (facing || 1) * 252 * s, y - 346 * s] };
  };
  /** a carved line in rock: the groove in shade, its far edge lit (light from the lower left or left) */
  D.carve = function (g, d, w, o) {
    o = o || {};
    var cg = G(g), a = D.line(cg, d, "#ffd9a0", w * 0.9, o.lit || 0.55); a.setAttribute("transform", "translate(" + f1(w * 0.32) + " " + f1(w * 0.22) + ")");
    var b = D.line(cg, d, "#2a1008", w, o.dark || 0.72); D.line(cg, d, "#7a3a20", w * 0.45, 0.6).setAttribute("transform", "translate(" + f1(w * 0.12) + " " + f1(w * 0.1) + ")");
    return cg;
  };
  /** a straight staff, taller than the hand */
  D.staff = function (up, down, col) { return function (g, fig) { Pa(g, "M0 " + f1(-fig.H * up) + "L0 " + f1(fig.H * down), "none", { stroke: col || "#4a2c1c", "stroke-width": Math.max(5, fig.H * 0.018), "stroke-linecap": "round" }); }; };

  /** a date palm with real feather fronds (this film's own; it takes the kit's palm options) */
  K.piece("palm", function (S, o) {
    var g = G(S.L(o.layer || "near")), r = K.rng((o.seed || 1) * 977 + 13), x = o.x, y = o.y, h = o.h || 500, tone = o.tone || 0, lean = (o.lean || 0) * Math.PI / 180;
    function col(role, sh) { return S.color({ role: role, mix: "haze", k: tone, shade: sh || 0 }); }
    var cx = x + Math.sin(lean) * h, cy = y - Math.cos(lean) * h, bow = -h * 0.07 * (lean < 0 ? -1 : 1), w0 = 5 + h * 0.039, w1 = w0 * 0.62, N = 18, L = [], M = [];
    function ax(t) { return [x + (cx - x) * t + Math.sin(Math.PI * t) * bow, y + (cy - y) * t]; }
    for (var i = 0; i <= N; i++) { var t = i / N, a = ax(t), w = w0 + (w1 - w0) * t + (i === 0 ? w0 * 0.35 : 0); L.push([a[0] - w, a[1]]); M.unshift([a[0] + w, a[1]]); }
    var tr = D.poly(L.concat(M)), lit = S.light.x < x ? -1 : 1;
    Pa(g, tr, H.grad(S, lit < 0 ? [[0, col("trunk", 0.32)], [0.45, col("trunk")], [1, col("trunk", -0.5)]] : [[0, col("trunk", -0.5)], [0.55, col("trunk")], [1, col("trunk", 0.32)]], Math.min(x, cx) - w0, 0, Math.max(x, cx) + w0, 0));
    // old leaf bases: rings of little shingles
    var rings = Math.round(h / 13), dk = "", lt = "";
    for (i = 1; i < rings; i++) { var q = i / rings, b = ax(q), ww = w0 + (w1 - w0) * q, k = ww / 1.6, off = i % 2 ? k * 0.5 : 0; for (var j = -2; j <= 2; j++) { var px = b[0] + j * k + off; if (px < b[0] - ww * 0.9 || px + k > b[0] + ww * 1.05) continue; dk += "M" + f1(px) + " " + f1(b[1]) + "l" + f1(k * 0.5) + " " + f1(k * 0.55) + "l" + f1(k * 0.5) + " " + f1(-k * 0.55); lt += "M" + f1(px + 1) + " " + f1(b[1] - 3) + "l" + f1(k * 0.5) + " " + f1(k * 0.5); } }
    D.line(g, dk, col("trunk", -0.55), 2.4, 0.7); D.line(g, lt, col("trunk", 0.45), 1.6, 0.5);
    // the crown
    var cr = G(g), R0 = (o.crown || 1) * (38 + h * 0.45), n = o.fronds || 25, list = [];
    for (i = 0; i < n; i++) { var u = (i + 0.5) / n; list.push({ a: -196 + 212 * u + (r() - 0.5) * 9, l: R0 * (0.82 + r() * 0.3), z: r() }); }
    list.push({ a: 24, l: R0 * 0.62, z: 0, dead: 1 }, { a: 158, l: R0 * 0.6, z: 0, dead: 1 });
    list.sort(function (p, q) { return (p.dead ? -1 : p.z) - (q.dead ? -1 : q.z); });
    list.forEach(function (f, fi) {
      var an = f.a * Math.PI / 180, dx = Math.cos(an), dy = Math.sin(an), up = Math.max(0, -dy), sag = (0.42 + 0.5 * Math.abs(dx)) * (f.dead ? 1.1 : 1), len = f.l;
      function P(t) { return [cx + dx * len * t * (1 - 0.08 * t), cy + dy * len * t * 0.92 + sag * len * t * t * 0.72]; }
      var LN = o.leaf || Math.max(15, Math.min(30, Math.round(len / 9))), A = "", B = "", sp = "M" + f1(cx) + " " + f1(cy);
      for (var k = 1; k <= LN; k++) {
        var t = 0.09 + 0.91 * k / LN, p = P(t), p2 = P(Math.min(1, t + 0.02)), p1 = P(t - 0.02), ta = Math.atan2(p2[1] - p1[1], p2[0] - p1[0]);
        sp += "L" + f1(p[0]) + " " + f1(p[1]);
        var ll = len * 0.3 * Math.pow(Math.sin(Math.PI * (0.13 + 0.8 * t)), 0.75), op = (58 - 34 * t) * Math.PI / 180;
        for (var sd = -1; sd <= 1; sd += 2) {
          var la = ta + sd * op + (r() - 0.5) * 0.14, ex = p[0] + Math.cos(la) * ll, ey = p[1] + Math.sin(la) * ll + ll * 0.22, seg = "M" + f1(p[0]) + " " + f1(p[1]) + "Q" + f1(p[0] + Math.cos(la) * ll * 0.55) + " " + f1(p[1] + Math.sin(la) * ll * 0.5) + " " + f1(ex) + " " + f1(ey);
          if ((sd * dx < 0) === (dx !== 0)) A += seg; else B += seg;
        }
      }
      var front = fi / list.length, sw = Math.max(1.8, len * 0.019), base = f.dead ? "trunk" : "foliage", lift = front * 0.5 + up * 0.35;
      var under = f.dead ? S.color({ role: "trunk", mix: "haze", k: Math.min(1, tone + 0.15), shade: 0.1 }) : col("foliage", -0.42 + front * 0.22), over = f.dead ? S.color({ role: "trunk", mix: "haze", k: Math.min(1, tone + 0.1), shade: 0.35 }) : K.mix(col("foliage", -0.08), col("foliageLit", 0.06), Math.min(1, lift));
      D.line(cr, B, under, sw, 1); D.line(cr, A, over, sw, 1); D.line(cr, sp, f.dead ? over : K.mix(over, col("foliageLit", 0.3), 0.6), Math.max(1.8, len * 0.014), 1);
    });
    if (o.dates !== false && h > 190) [[-0.55, 0.3], [0.08, 0.42], [0.6, 0.3]].forEach(function (d, di) {
      var ex = cx + d[0] * R0 * 0.42, ey = cy + R0 * d[1], c = o.dateCol || "#b8622a"; D.line(cr, "M" + f1(cx) + " " + f1(cy + 4) + "Q" + f1(ex) + " " + f1(cy) + " " + f1(ex) + " " + f1(ey - R0 * 0.1), col("foliageLit"), Math.max(2, R0 * 0.02), 1);
      for (var k = 0; k < 20; k++) { var q = r(), bx = ex + (r() - 0.5) * R0 * 0.17 * (1.1 - q * 0.6), by = ey - R0 * 0.12 + q * R0 * 0.24; El(cr, bx, by, R0 * 0.018, R0 * 0.026, K.mix(k % 3 ? c : K.shade(c, -0.35), S.color("haze"), tone)); }
    });
    var hub = ""; for (i = 0; i < 15; i++) { var ha = (-172 + i * 11.7) * Math.PI / 180, hl = w1 * (1.5 + r() * 0.7); hub += "M" + f1(cx) + " " + f1(cy + 5) + "L" + f1(cx + Math.cos(ha) * hl) + " " + f1(cy + 5 + Math.sin(ha) * hl); }
    El(cr, cx, cy + 3, w1 * 0.95, w1 * 0.8, col("trunk", -0.35)); D.line(cr, hub, K.mix(col("trunk", 0.15), col("foliageLit"), 0.55), Math.max(2, w1 * 0.24), 1);
    if (o.sway !== false) S.wave(cr, "rotation", 0, 1.1, 3 + r() * 1.6, r(), undefined, undefined, { svgOrigin: f1(cx) + " " + f1(cy) });
    return { g: g, crown: cr, top: [cx, cy] };
  });

  /** soft clouds in long banks, lit from the light's side (this film's own) */
  K.piece("clouds", function (S, o) {
    var g = G(S.L(o.layer || "sky")), r = K.rng((o.seed || 1) * 313 + 7), n = o.count || 3, x0 = S.span[0], W = S.span[1] - x0;
    g.style.opacity = o.alpha === undefined ? 0.7 : o.alpha;
    for (var i = 0; i < n; i++) {
      var w = (o.minW || 300) + r() * ((o.maxW || 520) - (o.minW || 300)), x = x0 + W * (i + 0.2 + r() * 0.6) / n, y = o.y + (r() - 0.5) * (o.spread || 190), c = G(g, { filter: S.blur(9) }), m = 7;
      for (var j = 0; j < m; j++) { var u = (j + 0.5) / m - 0.5, bw = w * (0.16 + 0.12 * r()), bh = w * (0.045 + 0.05 * (1 - 4 * u * u) * (0.6 + r() * 0.7)); El(c, x + u * w, y - bh * 0.35, bw, bh, S.color("cloudLit")); El(c, x + u * w + 6, y + bh * 0.3, bw * 0.96, bh * 0.75, S.color("cloudShade"), { opacity: 0.75 }); }
      El(c, x + w * 0.1, y + w * 0.05, w * 0.62, w * 0.018, S.color("cloud")); El(c, x - w * 0.2, y + w * 0.085, w * 0.4, w * 0.01, S.color("cloudLit"), { opacity: 0.7 });
    }
    if (o.driftSpeed) S.tl.fromTo(g, { x: 0 }, { x: o.driftSpeed * S.duration, duration: S.duration, ease: "none", immediateRender: false }, 0);
    return { g: g };
  });
})(window.Khaam);
