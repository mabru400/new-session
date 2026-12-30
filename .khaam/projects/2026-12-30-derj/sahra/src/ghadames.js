/* «دفتر فضول» – غدامس: pieces drawn in code (ours), on a Khaam stage, 9:16.
   Ghadames houses (mud walls, whitewashed tops, the pointed corner «horns»), roof terraces, a horse that paws the sand,
   a spring and its pool, the copper qadus with its small hole, a palm frond with knots, the covered alley, the white room
   with red patterns, mirrors and copper pots, new-town blocks, a thermometer and an ink stamp.
   People are the kit's faceless figures; nothing here draws a face on a person. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, f1 = K.f1;
  var R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var Q = K.GHD = {};
  var C = Q.COL = {
    lime: "#f6f0e4", limeSh: "#ddd0ba", limeD: "#c2b297", limeL: "#fffaf0",
    mud: "#c99a66", mudSh: "#a67a4c", mudD: "#7e5634", mudL: "#ddb383",
    hole: "#2e1f16", door: "#6a4428", doorD: "#432a18", doorL: "#8c6038",
    water: "#4aa3c8", waterD: "#2a6f98", waterL: "#a8def0", waterXL: "#e6f7fc",
    copper: "#c06a32", copperD: "#7f3e1a", copperL: "#eea064", copperXL: "#ffd6a6",
    red: "#b8322a", redD: "#8a2018", redL: "#d85a44",
    horse: "#9a5530", horseSh: "#713c1e", horseL: "#c47c48", mane: "#33201a", hoof: "#2a1c14",
    leaf: "#5f8a3a", leafD: "#3f6526", leafL: "#8db35a", rib: "#b9a45a", ribD: "#8a7838",
    wood: "#7a5434", woodD: "#4f3420", woodL: "#9c7048",
    concrete: "#dcd4c4", concreteSh: "#b7ad9b", concreteD: "#958a78", glass: "#5f7d90", glassL: "#9fbccb",
    ink: "#5a3a1e", org: "#e07b2a", page: "#efe2c4"
  };
  function attrs(a, extra) { if (extra) for (var k in extra) a[k] = extra[k]; return a; }
  function line(g, d, col, w, extra) { return Pa(g, d, "none", attrs({ stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra)); }
  Q.line = line;
  // Libya, for the notebook page (x = 176 + (lon - 9.4)·41.5, y = 825 + (33.2 - lat)·41.2)
  K.LIBYA_D = "M263 825 L294 839 L330 837 L375 847 L409 858 L420 884 L442 900 L471 907 L512 921 L554 940 L574 945 L595 935 L609 917 L614 890 L614 869 L636 851 L682 836 L719 842 L743 857 L775 870 L809 876 L824 890 L811 935 L816 989 L818 1286 L818 1369 L776 1369 L776 1389 L611 1307 L446 1226 L372 1261 L343 1241 L280 1223 L248 1199 L209 1179 L199 1146 L176 1113 L195 1080 L191 1039 L195 985 L197 948 L211 919 L236 898 L257 865 L263 825Z";
  function at(g, x, y, sx, sy) { var out = G(g), inner = G(out, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + (sx || 1) + " " + (sy === undefined ? (sx || 1) : sy) + ")" }); return [out, inner]; }
  /** a tapered limb along points with widths → a closed smooth path */
  function limb(pts, ws) {
    var L = [], Rr = [], n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / len, ny = dx / len, w = ws[i] / 2;
      L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]); Rr.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    }
    return K.smooth(L.concat(Rr.reverse()), true, 0.22);
  }
  Q.limb = limb;

  // ======================= HOUSES =======================
  /** the pointed corner «horn» of a Ghadames roof: a tall triangle with soft concave sides, half in shade */
  Q.merlon = function (g, x, y, w, h, side, c) {
    c = c || {};
    var mg = G(g);
    Pa(mg, "M" + f1(x - w / 2) + " " + f1(y) + "Q" + f1(x - w * 0.14) + " " + f1(y - h * 0.42) + " " + f1(x) + " " + f1(y - h) + "Q" + f1(x + w * 0.14) + " " + f1(y - h * 0.42) + " " + f1(x + w / 2) + " " + f1(y) + "Z", c.lit || C.lime);
    var s = side || 1;
    Pa(mg, "M" + f1(x) + " " + f1(y - h) + "Q" + f1(x + s * w * 0.14) + " " + f1(y - h * 0.42) + " " + f1(x + s * w / 2) + " " + f1(y) + "L" + f1(x) + " " + f1(y) + "Z", c.sh || C.limeSh, { opacity: 0.9 });
    return mg;
  };
  /**
   * a house block, front view: mud walls, a whitewashed top, a parapet with corner horns, small windows.
   * x = left, base = bottom y, w, h. o: {white: share whitewashed from the top, side: +1 shade on the right, win, door, horns, tone (0..1 haze), seed}
   */
  Q.block = function (g, x, base, w, h, o) {
    o = o || {};
    var bg = G(g), side = o.side || 1, top = base - h, white = o.white === undefined ? 0.34 : o.white;
    var lit = o.lit || C.mud, sh = o.sh || C.mudSh, wl = o.limeLit || C.lime, ws = o.limeSh || C.limeSh;
    // the mud body, the corners softened by hand
    Pa(bg, "M" + f1(x) + " " + f1(base) + "L" + f1(x + 1.5) + " " + f1(top + 8) + "Q" + f1(x + 2) + " " + f1(top) + " " + f1(x + 10) + " " + f1(top) +
      "L" + f1(x + w - 10) + " " + f1(top) + "Q" + f1(x + w - 2) + " " + f1(top) + " " + f1(x + w - 1.5) + " " + f1(top + 8) + "L" + f1(x + w) + " " + f1(base) + "Z", lit);
    // the whitewashed upper part with a soft, uneven lower edge
    if (white > 0) {
      var wy = top + h * white, wave = Math.min(10, h * 0.04);
      Pa(bg, "M" + f1(x + 1) + " " + f1(top + 6) + "Q" + f1(x + 2) + " " + f1(top) + " " + f1(x + 10) + " " + f1(top) + "L" + f1(x + w - 10) + " " + f1(top) +
        "Q" + f1(x + w - 2) + " " + f1(top) + " " + f1(x + w - 1) + " " + f1(top + 6) + "L" + f1(x + w - 1) + " " + f1(wy) +
        "Q" + f1(x + w * 0.75) + " " + f1(wy + wave) + " " + f1(x + w * 0.5) + " " + f1(wy - wave * 0.4) + "Q" + f1(x + w * 0.25) + " " + f1(wy + wave * 0.8) + " " + f1(x + 1) + " " + f1(wy) + "Z", wl);
    }
    // the shade side of the block
    var sx = side > 0 ? x + w * 0.78 : x, sw = w * 0.22;
    R(bg, sx, top + 2, sw, h - 2, "#3a2618", { opacity: 0.16 });
    // the parapet lip and the horns
    var ph = Math.max(6, Math.min(16, w * 0.07));
    R(bg, x - 3, top - ph, w + 6, ph + 2, wl, { rx: 3 });
    R(bg, side > 0 ? x + w * 0.7 : x - 3, top - ph, w * 0.3 + 3, ph + 2, ws, { rx: 3, opacity: 0.8 });
    if (o.horns !== false) {
      var mw = Math.max(14, Math.min(40, w * 0.2)), mh = mw * (o.hornK || 1.45);
      Q.merlon(bg, x + mw * 0.5, top - ph + 1, mw, mh, side, { lit: wl, sh: ws });
      Q.merlon(bg, x + w - mw * 0.5, top - ph + 1, mw, mh, side, { lit: wl, sh: ws });
      if (w > 170 && o.mid !== false) Q.merlon(bg, x + w / 2, top - ph + 1, mw * 0.7, mh * 0.7, side, { lit: wl, sh: ws });
    }
    // small windows: triangles in the white part, a few dark squares lower down
    var nw = o.win === undefined ? Math.max(1, Math.round(w / 90)) : o.win;
    for (var i = 0; i < nw; i++) {
      var cx = x + w * (i + 0.5) / nw, ty = top + h * white * 0.55, tw = Math.min(20, w * 0.09);
      if (white > 0.15) Pa(bg, "M" + f1(cx - tw / 2) + " " + f1(ty + tw * 0.5) + "L" + f1(cx) + " " + f1(ty - tw * 0.4) + "L" + f1(cx + tw / 2) + " " + f1(ty + tw * 0.5) + "Z", C.hole, { opacity: 0.75 });
      if (h > 150 && i % 2 === 0) R(bg, cx - tw * 0.45, top + h * 0.62, tw * 0.9, tw * 1.1, C.hole, { opacity: 0.55, rx: 2 });
    }
    if (o.door) {
      var dw = Math.min(70, w * 0.32), dx = x + w * (o.doorAt === undefined ? 0.5 : o.doorAt) - dw / 2, dh = Math.min(h * 0.55, dw * 1.9);
      Pa(bg, H.archD(dx + dw / 2, base, dw + 12, dh + 8), C.limeSh, { opacity: 0.9 });
      Pa(bg, H.archD(dx + dw / 2, base, dw, dh), C.door);
      R(bg, dx + dw * 0.48, base - dh + dw * 0.5, 3, dh - dw * 0.5, C.doorD, { opacity: 0.8 });
      Ci(bg, dx + dw * 0.7, base - dh * 0.45, 3.5, "#d8b060");
    }
    if (o.tone) R(bg, x - 4, top - (o.horns === false ? ph : ph + 60), w + 8, h + 60 + ph, o.haze || "#f0dcc0", { opacity: o.tone });
    return bg;
  };
  /** a row of houses that touch, seeded: → [{g, x, w, h}] */
  Q.town = function (S, g, x0, x1, base, s, seed, o) {
    o = o || {};
    var r = S.rng(seed), x = x0, out = [];
    while (x < x1) {
      var w = (o.minW || 110) * s + r() * (o.varW || 90) * s, h = (o.minH || 90) * s + r() * (o.varH || 110) * s;
      var bo = { white: 0.28 + r() * 0.2, side: o.side || 1, win: o.win, door: o.doors && r() < 0.35, tone: o.tone, haze: o.haze, mid: o.mid,
                 lit: o.lit, sh: o.sh, limeLit: o.limeLit, limeSh: o.limeSh };
      out.push({ g: Q.block(g, x, base + (r() - 0.5) * (o.jitter || 0), w, h, bo), x: x, w: w, h: h });
      x += w - 2;
    }
    return out;
  };
  /** a roof terrace seen a little from above: the flat walk from yBack to yFront, its front wall below to yBottom */
  Q.terrace = function (S, g, x0, x1, yBack, yFront, yBottom, o) {
    o = o || {};
    var tg = G(g);
    R(tg, x0, yBack, x1 - x0, yFront - yBack, H.grad(S, [[0, o.far || "#e9dcc4"], [1, o.near || "#f8f1e4"]], 0, yBack, 0, yFront));
    for (var i = 1; i < 4; i++) { var yy = yBack + (yFront - yBack) * (i * i) / 16; line(tg, "M" + x0 + " " + f1(yy) + "L" + x1 + " " + f1(yy), "#c9b89a", 1.5, { opacity: 0.35 }); }
    R(tg, x0, yFront, x1 - x0, 12, C.limeL);
    R(tg, x0, yFront + 12, x1 - x0, yBottom - yFront, H.grad(S, [[0, C.lime], [0.3, "#ece0cc"], [0.38, C.mudL], [1, C.mudSh]], 0, yFront, 0, yBottom));
    return tg;
  };
  /** a woman of Ghadames in a white wrap (the kit's faceless figure) */
  Q.woman = function (S, layer, x, y, h, facing, o) {
    o = o || {};
    return S.figure({ who: "woman", outfit: o.outfit || "abaya", head: "hijab", skin: o.skin || "wheat", x: x, y: y, h: h, facing: facing, pose: o.pose || "stand",
      layer: layer, rim: o.rim === undefined ? true : o.rim, colors: { robe: o.robe || "#f3efe6", head: o.head || "#faf7f0", shoes: o.shoes || "#8a6a4a" } });
  };

  // ======================= THE HORSE =======================
  /**
   * an Arabian horse, side view (an animal: it has an eye). x, y = the ground under its middle, s = scale (1 = 410 px to the ear tip), facing ±1.
   * → {g, legU (the near foreleg from the elbow), legL (its cannon from the knee), tail, ELBOW, KNEE, hoofAt (rest hoof, local)}
   */
  Q.horse = function (S, g, x, y, s, facing, o) {
    o = o || {};
    var a = at(g, x, y, s * (facing || 1), s), b = a[1], c = o.col || C;
    var coat = c.horse, shd = c.horseSh, lit = c.horseL;
    El(b, 0, -2, 178, 16, "#000", { opacity: 0.26, filter: S.blur(6) });
    function legSet(par, pts, ws, col, hoofX) {
      var lg = G(par);
      Pa(lg, limb(pts, ws), col);
      var hx = hoofX[0], hy = hoofX[1];
      Pa(lg, "M" + f1(hx - 11) + " " + f1(hy) + "L" + f1(hx + 15) + " " + f1(hy) + "L" + f1(hx + 10) + " " + f1(hy - 15) + "L" + f1(hx - 9) + " " + f1(hy - 15) + "Z", c.hoof);
      return lg;
    }
    // the far legs, a shade darker
    legSet(b, [[-80, -214], [-60, -160], [-98, -100], [-92, -34], [-86, -14]], [56, 38, 21, 15, 16], shd, [-84, 0]);
    legSet(b, [[70, -205], [68, -170], [64, -106], [60, -36], [62, -14]], [36, 28, 19, 14, 16], shd, [64, 0]);
    // the tail
    var tail = G(b);
    Pa(tail, limb([[-132, -262], [-158, -242], [-172, -204], [-170, -160], [-178, -118]], [18, 26, 30, 24, 8]), c.mane);
    line(tail, "M-150 -238C-166 -214 -170 -184 -168 -146", "#4a3024", 3, { opacity: 0.6 });
    // the body, neck and head in one shape
    var body = "M100 -176C124 -188 134 -214 130 -240C138 -268 154 -304 172 -328C182 -318 198 -312 214 -308C226 -304 238 -310 240 -324" +
      "C242 -336 236 -346 228 -354C210 -370 186 -388 166 -398L162 -418L150 -398C124 -378 92 -326 64 -290C34 -276 -18 -266 -58 -270" +
      "C-92 -274 -120 -282 -136 -268C-150 -252 -150 -210 -134 -184C-122 -170 -102 -170 -86 -174C-40 -166 40 -164 100 -176Z";
    var bd = Pa(b, body, coat);
    // form: the belly in shade, the shoulder and the quarters lit
    var cid = S.id("hb"), cp = E("clipPath", { id: cid }, S.defs); Pa(cp, body, "#000");
    var form = G(b, { "clip-path": "url(#" + cid + ")" });
    El(form, -10, -160, 170, 40, shd, { opacity: 0.55, filter: S.blur(10) });
    El(form, 70, -240, 44, 40, lit, { opacity: 0.35, filter: S.blur(8) });
    El(form, -96, -238, 46, 40, lit, { opacity: 0.35, filter: S.blur(8) });
    El(form, 190, -318, 26, 20, shd, { opacity: 0.45, filter: S.blur(3) });
    line(form, "M62 -286C80 -262 100 -232 112 -196", shd, 4, { opacity: 0.35 });
    line(form, "M-56 -262C-70 -232 -84 -206 -96 -186", shd, 4, { opacity: 0.35 });
    // the near legs
    legSet(b, [[-98, -220], [-76, -162], [-118, -102], [-112, -34], [-106, -14]], [60, 40, 22, 16, 17], coat, [-104, 0]);
    var legU = G(b), legL;
    Pa(legU, limb([[90, -204], [92, -170], [96, -108]], [38, 30, 21]), coat);
    legL = G(legU);
    Pa(legL, limb([[96, -112], [98, -36], [104, -14]], [20, 15, 17]), coat);
    Pa(legL, "M93 0L119 0L114 -15L95 -15Z", c.hoof);
    // the mane and forelock
    var mn = G(b);
    Pa(mn, "M156 -402C128 -386 96 -336 66 -296L58 -284C70 -310 96 -348 116 -372L108 -356C124 -372 140 -390 150 -398Z", c.mane);
    line(mn, "M154 -400C128 -384 98 -338 68 -296", c.mane, 14);
    [[136, -382, 128, -352], [118, -360, 108, -328], [100, -338, 92, -306], [84, -316, 74, -290]].forEach(function (q) { line(mn, "M" + q[0] + " " + q[1] + "Q" + (q[0] - 2) + " " + ((q[1] + q[3]) / 2) + " " + q[2] + " " + q[3], c.mane, 6, { opacity: 0.9 }); });
    line(mn, "M162 -398Q172 -390 176 -376", c.mane, 6);
    // the eye, the nostril, the mouth (an animal)
    El(b, 186, -368, 6.5, 5, "#1a100a"); Ci(b, 188, -370, 1.6, "#fff4e0");
    line(b, "M228 -336q6 2 8 8", "#3a2014", 3, { opacity: 0.8 });
    line(b, "M216 -312q10 2 18 -2", "#3a2014", 2.5, { opacity: 0.6 });
    // the rim of the light along the top line
    line(b, "M154 -400C126 -382 94 -330 64 -290C34 -276 -18 -266 -58 -270C-92 -274 -120 -282 -136 -268", "#ffd8a0", 4, { opacity: o.rim === undefined ? 0.55 : o.rim });
    return { g: a[0], inner: b, legU: legU, legL: legL, tail: tail, ELBOW: [91, -186], KNEE: [96, -110] };
  };

  // ======================= WATER =======================
  /** the spring and its pool: → {pool (scale it from its centre), jet (grow it from the ground), jetIn (wave it), drops: [{outer, inner, dx, dy}], rings: []} */
  Q.spring = function (S, g, x, y, o) {
    o = o || {};
    var rx = o.rx || 280, ry = o.ry || 52, sg = G(g);
    var pool = G(sg);
    El(pool, x, y + 6, rx + 16, ry + 10, "#a17c52", { opacity: 0.85 });
    El(pool, x, y, rx, ry, H.grad(S, [[0, "#7fcbe6"], [0.5, C.water], [1, C.waterD]], 0, y - ry, 0, y + ry));
    El(pool, x - rx * 0.1, y - ry * 0.35, rx * 0.62, ry * 0.18, C.waterXL, { opacity: 0.45 });
    var rings = [];
    for (var i = 0; i < 3; i++) rings.push(El(pool, x, y, rx * 0.2, ry * 0.2, "none", { stroke: C.waterXL, "stroke-width": 3, opacity: 0 }));
    line(pool, "M" + f1(x - rx) + " " + f1(y) + "A" + rx + " " + ry + " 0 0 0 " + f1(x + rx) + " " + f1(y), "#6a4c30", 4, { opacity: 0.4 });
    var jet = G(sg), jetIn = G(jet);
    var jd = "M" + f1(x - 56) + " " + f1(y) + "C" + f1(x - 44) + " " + f1(y - 110) + " " + f1(x - 22) + " " + f1(y - 168) + " " + f1(x) + " " + f1(y - 176) +
      "C" + f1(x + 22) + " " + f1(y - 168) + " " + f1(x + 44) + " " + f1(y - 110) + " " + f1(x + 56) + " " + f1(y) + "Z";
    Pa(jetIn, jd, H.grad(S, [[0, C.waterXL, 0.95], [0.6, C.waterL, 0.85], [1, C.water, 0.8]], 0, y - 176, 0, y));
    line(jetIn, "M" + f1(x - 18) + " " + f1(y - 6) + "C" + f1(x - 14) + " " + f1(y - 80) + " " + f1(x - 8) + " " + f1(y - 140) + " " + f1(x) + " " + f1(y - 168), "#ffffff", 5, { opacity: 0.7 });
    line(jetIn, "M" + f1(x + 26) + " " + f1(y - 6) + "C" + f1(x + 24) + " " + f1(y - 60) + " " + f1(x + 16) + " " + f1(y - 110) + " " + f1(x + 10) + " " + f1(y - 140), "#ffffff", 3, { opacity: 0.5 });
    El(jetIn, x, y - 2, 70, 14, C.waterXL, { opacity: 0.7 });
    var drops = [], r = S.rng(o.seed || 7);
    for (var k = 0; k < (o.drops || 12); k++) {
      var outer = G(sg), inner = G(outer), dr = 5 + r() * 6;
      El(inner, x, y - 160, dr, dr * 1.2, C.waterL, { opacity: 0.9 });
      drops.push({ outer: outer, inner: inner, dx: (r() - 0.5) * 2 * (rx * 0.9), up: 40 + r() * 90, dy: 140 + r() * 30 });
    }
    return { g: sg, pool: pool, jet: jet, jetIn: jetIn, drops: drops, rings: rings, x: x, y: y, rx: rx, ry: ry };
  };
  /**
   * the qadus: a copper bowl with a small hole in its bottom, hung from a beam.
   * → {g, water (the surface group: drop it with svgMove), stream, hole: [x, y], rimY}
   */
  Q.qadus = function (S, g, cx, cy, r, o) {
    o = o || {};
    var qg = G(g), ry = r * 0.2, depth = r * 0.74;
    var copper = H.grad(S, [[0, C.copperD], [0.22, C.copper], [0.42, C.copperXL], [0.58, C.copperL], [0.85, C.copper], [1, C.copperD]], cx - r, 0, cx + r, 0);
    // the ropes up to the beam
    if (o.beamY !== undefined) {
      line(qg, "M" + f1(cx - r * 0.98) + " " + f1(cy) + "L" + f1(cx - r * 0.2) + " " + f1(o.beamY), "#8a6a44", 6);
      line(qg, "M" + f1(cx + r * 0.98) + " " + f1(cy) + "L" + f1(cx + r * 0.2) + " " + f1(o.beamY), "#8a6a44", 6);
    }
    // inside: the far wall, then the water clipped to the mouth
    El(qg, cx, cy, r, ry, C.copperD);
    var cid = S.id("qd"), cp = E("clipPath", { id: cid }, S.defs); El(cp, cx, cy, r * 0.97, ry * 0.94, "#000");
    var inside = G(qg, { "clip-path": "url(#" + cid + ")" });
    El(inside, cx, cy - ry * 0.3, r * 0.94, ry * 0.8, "#5e2c12");
    var water = G(inside);
    El(water, cx, cy + ry * 0.1, r * 0.9, ry * 0.78, H.grad(S, [[0, "#9ad6ea"], [1, "#3c8cb4"]], 0, cy - ry, 0, cy + ry));
    El(water, cx - r * 0.2, cy - ry * 0.05, r * 0.4, ry * 0.18, "#ffffff", { opacity: 0.4 });
    // the outer bowl and its lip
    Pa(qg, "M" + f1(cx - r) + " " + f1(cy) + "C" + f1(cx - r) + " " + f1(cy + depth * 1.25) + " " + f1(cx + r) + " " + f1(cy + depth * 1.25) + " " + f1(cx + r) + " " + f1(cy) +
      "A" + f1(r) + " " + f1(ry) + " 0 0 1 " + f1(cx - r) + " " + f1(cy) + "Z", copper);
    Pa(qg, "M" + f1(cx - r * 0.92) + " " + f1(cy + ry * 0.6) + "C" + f1(cx - r * 0.88) + " " + f1(cy + depth * 1.05) + " " + f1(cx + r * 0.88) + " " + f1(cy + depth * 1.05) + " " + f1(cx + r * 0.92) + " " + f1(cy + ry * 0.6),
      "none", { stroke: C.copperD, "stroke-width": 3, opacity: 0.35 });
    El(qg, cx - r * 0.36, cy + depth * 0.45, r * 0.12, depth * 0.3, "#fff2dc", { opacity: 0.35, filter: S.blur(6) });
    El(qg, cx, cy, r, ry, "none", { stroke: C.copperXL, "stroke-width": 7, opacity: 0.9 });
    line(qg, "M" + f1(cx - r) + " " + f1(cy) + "A" + f1(r) + " " + f1(ry) + " 0 0 0 " + f1(cx + r) + " " + f1(cy), C.copperL, 9);
    // two ring handles
    [-1, 1].forEach(function (sd) { El(qg, cx + sd * r * 1.02, cy + 8, 16, 22, "none", { stroke: C.copperD, "stroke-width": 7 }); });
    // a hammered dot band
    for (var i = -6; i <= 6; i++) Ci(qg, cx + i * r * 0.13, cy + depth * 0.32 + Math.abs(i) * Math.abs(i) * 0.9, 3.2, C.copperD, { opacity: 0.45 });
    var hy = cy + depth * 0.93;
    El(qg, cx, hy, 7, 4, "#1c0c04");
    var stream = line(qg, "M" + f1(cx) + " " + f1(hy + 2) + "L" + f1(cx) + " " + f1(o.streamTo || hy + 300), C.waterL, 5, { opacity: 0.9 });
    return { g: qg, water: water, stream: stream, hole: [cx, hy], rimY: cy, depth: depth };
  };

  // ======================= THE PALM FROND, THE KNOT =======================
  /** a palm frond lying from (x0, y0) to (x1, y1): the rib and its leaflets → {g, pt(t) the rib at t (0..1), ang} */
  Q.frond = function (g, x0, y0, x1, y1, o) {
    o = o || {};
    var fg = G(g), dx = x1 - x0, dy = y1 - y0, len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    function pt(t) { return [x0 + dx * t, y0 + dy * t]; }
    var n = o.n || 34;
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < n; i++) {
        var t = 0.12 + 0.86 * i / n, p = pt(t), L = (o.leaf || 170) * (1 - t * 0.55), ang = 38;
        var ca = Math.cos(ang * Math.PI / 180), sa = Math.sin(ang * Math.PI / 180);
        var ex = p[0] + (ux * ca + nx * side * sa) * L, ey = p[1] + (uy * ca + ny * side * sa) * L;
        var mx = (p[0] + ex) / 2 + nx * side * 10, my = (p[1] + ey) / 2 + ny * side * 10;
        var col = (i + (side > 0 ? 1 : 0)) % 3 === 0 ? C.leafL : (i % 2 ? C.leaf : C.leafD);
        Pa(fg, "M" + f1(p[0]) + " " + f1(p[1]) + "Q" + f1(mx + nx * side * 8) + " " + f1(my + ny * side * 8) + " " + f1(ex) + " " + f1(ey) + "Q" + f1(mx - nx * side * 4) + " " + f1(my - ny * side * 4) + " " + f1(p[0] + ux * 10) + " " + f1(p[1] + uy * 10) + "Z", col);
      }
    }
    Pa(fg, limb([pt(0), pt(0.5), pt(1)], [22, 12, 4]), C.rib);
    line(fg, "M" + f1(x0) + " " + f1(y0) + "L" + f1(x0 + dx * 0.6) + " " + f1(y0 + dy * 0.6), C.ribD, 3, { opacity: 0.5 });
    return { g: fg, pt: pt, ang: Math.atan2(dy, dx) * 180 / Math.PI, n: [nx, ny] };
  };
  /** a knot tied in a leaflet, at (x, y), turned ang degrees → the group (pop it in) */
  Q.knot = function (g, x, y, s, ang) {
    // a knot of dry, pale leaf: it reads at once on the green
    var kg = G(g), inner = G(kg, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(ang || 0) + ") scale(" + (s || 1) + ")" });
    El(inner, 3, 5, 24, 18, "#000", { opacity: 0.25 });
    line(inner, "M-40 12Q-22 5 -10 0", "#4a3a1a", 12); line(inner, "M40 -12Q22 -5 10 0", "#4a3a1a", 12);
    line(inner, "M-40 12Q-22 5 -10 0", "#d9c47c", 7); line(inner, "M40 -12Q22 -5 10 0", "#d9c47c", 7);
    El(inner, 0, 0, 20, 15, "#e8d68e", { stroke: "#4a3a1a", "stroke-width": 3.5 });
    line(inner, "M-13 -5Q0 -16 11 -3Q4 9 -11 5", "#9c8434", 4);
    line(inner, "M-8 -9Q0 -13 6 -9", "#fff6cc", 3, { opacity: 0.8 });
    return kg;
  };

  // ======================= THE NEW TOWN =======================
  /** a modern block of flats: x left, base, w, h → the group */
  Q.flats = function (g, x, base, w, h, o) {
    o = o || {};
    var fg = G(g), top = base - h;
    R(fg, x, top, w, h, o.col || C.concrete);
    R(fg, x + w * 0.8, top, w * 0.2, h, C.concreteSh, { opacity: 0.6 });
    R(fg, x - 4, top - 8, w + 8, 10, C.concreteD);
    var rows = Math.max(2, Math.floor((h - 40) / 92)), cols = Math.max(2, Math.floor(w / 80));
    for (var i = 0; i < rows; i++) for (var j = 0; j < cols; j++) {
      var wx = x + 18 + j * (w - 36) / cols, wy = top + 30 + i * 92, ww = (w - 36) / cols - 20;
      R(fg, wx, wy, ww, 48, C.glass); R(fg, wx, wy, ww, 12, C.glassL, { opacity: 0.6 }); R(fg, wx + ww / 2 - 1.5, wy, 3, 48, C.concreteSh);
      R(fg, wx - 4, wy + 50, ww + 8, 6, C.concreteD, { opacity: 0.8 });
      if ((i + j) % 3 === 0) { R(fg, wx + ww - 30, wy + 58, 34, 22, "#ecebe6"); Ci(fg, wx + ww - 18, wy + 69, 7, "none", { stroke: "#9a978e", "stroke-width": 2 }); }
    }
    // a water tank and a dish on the roof
    R(fg, x + w * 0.15, top - 46, 46, 38, "#e8e4da", { rx: 4 }); R(fg, x + w * 0.15, top - 46, 46, 8, "#c8c2b4", { rx: 3 });
    var dx = x + w * 0.66;
    El(fg, dx, top - 34, 26, 20, "#f0eee8", { transform: "rotate(-24 " + f1(dx) + " " + f1(top - 34) + ")" });
    line(fg, "M" + f1(dx) + " " + f1(top - 34) + "L" + f1(dx + 6) + " " + f1(top - 8), "#9a978e", 4);
    return fg;
  };

  // ======================= THERMOMETER, STAMP =======================
  /** a thermometer: x centre, y (the bulb), h → {g, hot (the red column), cold (the blue column): scale them from the bulb} */
  Q.thermo = function (g, x, y, h, o) {
    o = o || {};
    var tg = G(g), w = o.w || 34;
    R(tg, x - w / 2 - 10, y - h - 14, w + 20, h + 40, "#f6efe0", { rx: (w + 20) / 2, opacity: 0.96 });
    R(tg, x - w / 2 - 10, y - h - 14, w + 20, h + 40, "none", { rx: (w + 20) / 2, stroke: C.ink, "stroke-width": 5 });
    for (var i = 0; i <= 5; i++) line(tg, "M" + f1(x + w / 2 + 2) + " " + f1(y - 30 - i * (h - 40) / 5) + "h14", C.ink, 3, { opacity: 0.8 });
    R(tg, x - 7, y - h, 14, h, "#e6ddc8", { rx: 7 });
    // the columns scale from the bulb; the bulbs only cross-fade (never squashed)
    var hot = G(tg), cold = G(tg), hotB = G(tg), coldB = G(tg);
    R(hot, x - 7, y - h * 0.9, 14, h * 0.9, C.red, { rx: 7 }); Ci(hotB, x, y + 2, w * 0.62, C.red);
    R(cold, x - 7, y - h * 0.9, 14, h * 0.9, "#2f7fc0", { rx: 7 }); Ci(coldB, x, y + 2, w * 0.62, "#2f7fc0");
    cold.style.opacity = 0; coldB.style.opacity = 0;
    Ci(tg, x - w * 0.18, y - w * 0.12, w * 0.16, "#ffffff", { opacity: 0.55 });
    return { g: tg, hot: hot, cold: cold, hotBulb: hotB, coldBulb: coldB, base: [x, y] };
  };
  /** an ink stamp: x, y centre, r, rot (deg), the ring words and the middle line → the group */
  Q.stamp = function (g, x, y, r, rot, ring, mid, col) {
    col = col || C.red;
    var sg = G(g), inner = G(sg, { transform: "rotate(" + f1(rot || 0) + " " + f1(x) + " " + f1(y) + ")" });
    Ci(inner, x, y, r, "none", { stroke: col, "stroke-width": 9, opacity: 0.88 });
    Ci(inner, x, y, r * 0.8, "none", { stroke: col, "stroke-width": 4, opacity: 0.85 });
    var t1 = E("text", { x: x, y: y - r * 0.12, "text-anchor": "middle", "font-family": "Display", "font-size": f1(r * 0.25), fill: col, direction: "rtl", opacity: 0.9 }, inner); t1.textContent = ring;
    var t2 = E("text", { x: x, y: y + r * 0.42, "text-anchor": "middle", "font-family": "Display", "font-size": f1(r * 0.42), fill: col, direction: "rtl", opacity: 0.9 }, inner); t2.textContent = mid;
    [-1, 1].forEach(function (s) {
      var sx = x + s * r * 0.58, sy = y + r * 0.08;
      Pa(inner, "M" + f1(sx) + " " + f1(sy - 12) + "L" + f1(sx + 4) + " " + f1(sy - 3) + "L" + f1(sx + 13) + " " + f1(sy - 2) + "L" + f1(sx + 6) + " " + f1(sy + 5) + "L" + f1(sx + 8) + " " + f1(sy + 14) +
        "L" + f1(sx) + " " + f1(sy + 9) + "L" + f1(sx - 8) + " " + f1(sy + 14) + "L" + f1(sx - 6) + " " + f1(sy + 5) + "L" + f1(sx - 13) + " " + f1(sy - 2) + "L" + f1(sx - 4) + " " + f1(sy - 3) + "Z", col, { opacity: 0.85 });
    });
    return sg;
  };
  /** a copper pot (a hanging bowl or a jug) for the room wall: x, y = its top centre, w → {g, shine} */
  Q.pot = function (S, g, x, y, w, kind) {
    var pg = G(g), h = w * (kind === "jug" ? 1.2 : 0.62);
    var cu = H.grad(S, [[0, C.copperD], [0.3, C.copper], [0.48, C.copperXL], [0.66, C.copperL], [1, C.copperD]], x - w / 2, 0, x + w / 2, 0);
    if (kind === "jug") {
      Pa(pg, "M" + f1(x - w * 0.18) + " " + f1(y) + "L" + f1(x + w * 0.18) + " " + f1(y) + "L" + f1(x + w * 0.14) + " " + f1(y + h * 0.2) +
        "C" + f1(x + w * 0.6) + " " + f1(y + h * 0.35) + " " + f1(x + w * 0.56) + " " + f1(y + h) + " " + f1(x) + " " + f1(y + h) +
        "C" + f1(x - w * 0.56) + " " + f1(y + h) + " " + f1(x - w * 0.6) + " " + f1(y + h * 0.35) + " " + f1(x - w * 0.14) + " " + f1(y + h * 0.2) + "Z", cu);
      line(pg, "M" + f1(x + w * 0.2) + " " + f1(y + h * 0.12) + "C" + f1(x + w * 0.62) + " " + f1(y + h * 0.05) + " " + f1(x + w * 0.62) + " " + f1(y + h * 0.5) + " " + f1(x + w * 0.4) + " " + f1(y + h * 0.56), C.copperD, 5);
    } else {
      Pa(pg, "M" + f1(x - w / 2) + " " + f1(y) + "C" + f1(x - w / 2) + " " + f1(y + h * 1.3) + " " + f1(x + w / 2) + " " + f1(y + h * 1.3) + " " + f1(x + w / 2) + " " + f1(y) + "Z", cu);
      El(pg, x, y, w / 2, w * 0.07, C.copperL);
    }
    var shine = El(pg, x - w * 0.16, y + h * 0.42, w * 0.07, h * 0.22, "#fff8e8", { opacity: 0 });
    return { g: pg, shine: shine };
  };
})(window.Khaam);
