/* «دفتر فضول» – عمر المختار: pieces drawn in code (ours), on a Khaam stage, 9:16.
   A ten-dinar note of our own design (a faceless bust in an oval), the elder in a white turban and wrap (the kit's
   faceless figure with a turban and a white beard as shapes, nothing on the face), an old rifle, a wooden writing
   board (لوح), round glasses lying on the sand, a saddle, a rider seen far off, a street sign, an old television.
   No person here has a face. The glasses are never drawn on a face. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, f1 = K.f1;
  var R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var M = K.OMR = { _n: 0 };
  var C = M.COL = {
    jard: "#efe7d4", jardSh: "#cfc2a6", robe: "#f4efe4", turban: "#f6f2ea", turbanSh: "#d6ccba", beard: "#f1eee8", beardSh: "#cfc9bf",
    wood: "#7a4e2c", woodD: "#4e301a", woodL: "#a26a3c", steel: "#4a4c50", steelL: "#8a8e94", brass: "#b8923e",
    note: "#cfe2cf", noteD: "#2f6a55", noteM: "#6aa088", noteL: "#e8f2e4", noteInk: "#1f4e3e",
    khaki: "#a2946a", khakiD: "#7c6e48", sand: "#e2c494", sandD: "#c09a68", leather: "#7a4a28", leatherD: "#4e2c16",
    signBlue: "#2a5f9e", signBlueD: "#1c4170", tv: "#5a3a24", tvD: "#3a2414", screen: "#1c2a2e",
    ink: "#5a3a1e", org: "#e07b2a"
  };
  function attrs(a, extra) { if (extra) for (var k in extra) a[k] = extra[k]; return a; }
  function line(g, d, col, w, extra) { return Pa(g, d, "none", attrs({ stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra)); }
  M.line = line;
  function txt(g, s, x, y, size, fill, extra) {
    var a = attrs({ x: x, y: y, "text-anchor": "middle", "font-family": "Display", "font-size": size, fill: fill, direction: "rtl" }, extra);
    var t = E("text", a, g); t.textContent = s; return t;
  }
  M.txt = txt;

  /** where a kit figure's head is (stage coordinates), for a pose that does not change: {cx, cy, rx, ry} */
  M.headOf = function (fig, pose) {
    var d = fig.paths && fig.paths.head && fig.paths.head.getAttribute("d"), j = K.figureJoints("man", pose || "stand", fig.H);
    if (d) {
      var n = d.match(/-?[0-9.]+/g).map(Number), pt = function (i) { return [n[i * 2], n[i * 2 + 1]]; };
      var q = [pt(0), pt(3), pt(6), pt(9)], lx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, ly = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      var rx = Math.hypot(q[0][0] - lx, q[0][1] - ly), ry = Math.hypot(q[1][0] - lx, q[1][1] - ly);
      return { cx: fig.x + fig.facing * lx, cy: fig.y + ly, rx: rx, ry: ry, j: j };
    }
    var hc = j.local.headC;
    return { cx: fig.x + fig.facing * hc[0], cy: fig.y + hc[1], rx: j.headR[0], ry: j.headR[1], j: j };
  };

  /** a white turban wound over the head and a white beard, as shapes only (nothing on the face): the head (cx, cy, rx, ry), facing ±1 */
  M.turban = function (g, cx, cy, rx, ry, f, o) {
    o = o || {};
    var tg = G(g);
    // the beard: hair along the jaw and the chin, a soft shape below the cheek (no line on the face itself)
    if (o.beard !== false) {
      var bd = "M" + f1(cx - f * rx * 0.25) + " " + f1(cy + ry * 0.22) + "C" + f1(cx - f * rx * 0.2) + " " + f1(cy + ry * 0.95) + " " + f1(cx + f * rx * 0.25) + " " + f1(cy + ry * 1.42) +
        " " + f1(cx + f * rx * 0.7) + " " + f1(cy + ry * 1.36) + "C" + f1(cx + f * rx * 1.02) + " " + f1(cy + ry * 1.2) + " " + f1(cx + f * rx * 1.08) + " " + f1(cy + ry * 0.8) +
        " " + f1(cx + f * rx * 0.98) + " " + f1(cy + ry * 0.5) + "C" + f1(cx + f * rx * 0.7) + " " + f1(cy + ry * 0.68) + " " + f1(cx + f * rx * 0.2) + " " + f1(cy + ry * 0.5) + " " + f1(cx - f * rx * 0.25) + " " + f1(cy + ry * 0.22) + "Z";
      Pa(tg, bd, o.beard || C.beard);
      Pa(tg, "M" + f1(cx - f * rx * 0.18) + " " + f1(cy + ry * 0.6) + "C" + f1(cx - f * rx * 0.05) + " " + f1(cy + ry * 1.1) + " " + f1(cx + f * rx * 0.3) + " " + f1(cy + ry * 1.35) + " " + f1(cx + f * rx * 0.62) + " " + f1(cy + ry * 1.34),
        "none", { stroke: C.beardSh, "stroke-width": Math.max(2, rx * 0.12), "stroke-linecap": "round", opacity: 0.8 });
    }
    // the turban: a round wound cloth, wider than the head, its lower edge dipping over the brow and lower at the back;
    // diagonal winds cross it (clipped inside); a short end of cloth at the nape
    var top = cy - ry * 1.42, W = rx * 1.3, fy = cy - ry * 0.02, by = cy + ry * 0.12;
    var X = function (k) { return f1(cx + f * rx * k); }, Y = function (k) { return f1(cy + ry * k); };
    var tail = "M" + X(-0.95) + " " + Y(-0.05) + "C" + X(-1.2) + " " + Y(0.3) + " " + X(-1.12) + " " + Y(0.62) + " " + X(-1.22) + " " + Y(0.92) +
      "L" + X(-0.86) + " " + Y(0.86) + "C" + X(-0.8) + " " + Y(0.5) + " " + X(-0.78) + " " + Y(0.25) + " " + X(-0.6) + " " + Y(0.08) + "Z";
    if (o.tail !== false) Pa(tg, tail, o.shade || C.turbanSh);
    var td = "M" + X(-1.3) + " " + f1(by) +
      "C" + X(-1.52) + " " + Y(-0.6) + " " + X(-1.0) + " " + f1(top) + " " + X(0.05) + " " + f1(top) +
      "C" + X(1.05) + " " + f1(top) + " " + X(1.5) + " " + Y(-0.62) + " " + X(1.28) + " " + f1(fy - ry * 0.06) +
      "C" + X(1.0) + " " + f1(fy + ry * 0.16) + " " + X(0.55) + " " + f1(fy - ry * 0.04) + " " + X(0.2) + " " + f1(fy + ry * 0.02) +
      "C" + X(-0.3) + " " + f1(fy + ry * 0.08) + " " + X(-0.9) + " " + f1(by + ry * 0.04) + " " + X(-1.3) + " " + f1(by) + "Z";
    var cid = "omr-tb-" + (++M._n), cp = E("clipPath", { id: cid }, tg); Pa(cp, td, "#000");
    Pa(tg, td, o.col || C.turban);
    var inner = G(tg, { "clip-path": "url(#" + cid + ")" });
    var sh = o.shade || C.turbanSh;
    // the shade on the back and under the crown
    El(inner, cx - f * rx * 1.0, cy - ry * 0.45, rx * 0.75, ry * 1.1, sh, { opacity: 0.5 });
    // the winds: rising from the back of the head to the front, each a soft band of shade under a fold
    [[-0.1, -0.72], [-0.45, -1.05], [-0.8, -1.34]].forEach(function (k) {
      Pa(inner, "M" + X(-1.6) + " " + Y(k[0] + 0.12) + "Q" + X(0) + " " + Y((k[0] + k[1]) / 2 - 0.16) + " " + X(1.6) + " " + Y(k[1]),
        "none", { stroke: sh, "stroke-width": Math.max(2, ry * 0.15), "stroke-linecap": "round", opacity: 0.85 });
    });
    // one wind crossing the other way over the front
    Pa(inner, "M" + X(0.15) + " " + Y(-1.5) + "Q" + X(0.75) + " " + Y(-0.75) + " " + X(1.35) + " " + Y(-0.25),
      "none", { stroke: sh, "stroke-width": Math.max(2, ry * 0.12), "stroke-linecap": "round", opacity: 0.6 });
    Pa(tg, td, "none", { stroke: o.edge || "#8a7c66", "stroke-width": Math.max(1.5, rx * 0.05), opacity: 0.55 });
    return tg;
  };

  /** Omar al-Mukhtar: the kit's faceless figure in a white robe and a cream wrap, with his turban → {f, head, extra} (keep the pose still) */
  M.elder = function (S, layer, x, y, h, facing, pose, o) {
    o = o || {};
    var f = S.figure({ who: "man", outfit: "bisht", head: "kufi", skin: o.skin || "tan", x: x, y: y, h: h, facing: facing, pose: pose || "stand", layer: layer,
      rim: o.rim === undefined ? true : o.rim, light: o.light, colors: { robe: C.robe, cloak: o.cloak || C.jard, trim: o.cloak || C.jardSh, head: C.turban, shoes: "#6a4a2a" } });
    var hd = M.headOf(f, pose || "stand"), extra = G(S.L(layer));
    M.turban(extra, hd.cx, hd.cy, hd.rx, hd.ry, f.facing, { beard: o.beard });
    return { f: f, head: hd, extra: extra };
  };

  /** an old long rifle, lying along +x from (0,0) (the butt) → drawn into g at (x, y), turned ang degrees, length len → the group */
  M.rifle = function (g, x, y, len, ang) {
    var rg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(ang || 0) + ") scale(" + f1(len / 600) + ")" });
    // the stock and the fore-end
    Pa(rg, "M0 -14L10 -30L150 -26L190 -14L420 -12L420 6L190 8L150 18L60 30L6 26Z", C.wood);
    Pa(rg, "M10 -30L150 -26L190 -14L420 -12L420 -6L190 -8L150 -18L14 -22Z", C.woodL, { opacity: 0.7 });
    Pa(rg, "M0 -14L6 26L-6 24L-10 -12Z", C.woodD);
    // the barrel and its bands
    R(rg, 170, -18, 430, 9, C.steel, { rx: 3 }); R(rg, 170, -18, 430, 3, C.steelL, { opacity: 0.8 });
    [260, 360].forEach(function (bx) { R(rg, bx, -20, 10, 30, C.brass, { rx: 2 }); });
    // the lock and the trigger guard
    R(rg, 150, -22, 44, 16, C.steel, { rx: 3 });
    Pa(rg, "M160 6Q176 34 196 8", "none", { stroke: C.steel, "stroke-width": 4 });
    return rg;
  };

  /** the wooden writing board (لوح) with a rounded handle at the top, ink lines on it: x, y centre, s, rot → the group */
  M.board = function (g, x, y, s, rot) {
    var bg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(rot || 0) + ") scale(" + f1(s) + ")" });
    Pa(bg, "M-60 -110H60V120Q60 136 44 136H-44Q-60 136 -60 120Z", "#c89a62");
    Pa(bg, "M-26 -110Q-26 -150 0 -150Q26 -150 26 -110Z", "#c89a62");
    Ci(bg, 0, -128, 8, "#7a5434");
    R(bg, -60, -110, 120, 8, "#a87c48", { opacity: 0.8 });
    for (var i = 0; i < 7; i++) {
      var yy = -80 + i * 30, w = 80 - (i % 3) * 14;
      line(bg, "M" + (w / 2) + " " + yy + "q-" + (w * 0.25) + " -6 -" + (w * 0.5) + " 0t-" + (w * 0.5) + " 0", "#3a2414", 3.2, { opacity: 0.75 });
    }
    line(bg, "M-60 -110H60V120Q60 136 44 136H-44Q-60 136 -60 120Z", "#7a5434", 2.5, { opacity: 0.6 });
    return bg;
  };

  /** round wire glasses lying on the sand, seen from above: x, y centre, s (1 = 200 px across), rot → {g, glint} */
  M.glasses = function (S, g, x, y, s, rot) {
    var gg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(rot || 0) + ") scale(" + f1(s) + ")" });
    El(gg, 4, 14, 104, 34, "#000", { opacity: 0.22, filter: S.blur(8) });
    // the folded arms
    line(gg, "M-92 -6Q-104 30 -70 44L40 40", "#3a3026", 4);
    line(gg, "M92 -6Q104 26 80 40L-30 46", "#3a3026", 4, { opacity: 0.85 });
    // the lenses: a little sky in them
    [-50, 50].forEach(function (cx, i) {
      Ci(gg, cx, 0, 40, i ? "#bcd2dc" : "#c8dce2", { opacity: 0.55 });
      Pa(gg, "M" + (cx - 26) + " -18Q" + (cx - 10) + " -32 " + (cx + 8) + " -30", "none", { stroke: "#ffffff", "stroke-width": 5, "stroke-linecap": "round", opacity: 0.8 });
      Ci(gg, cx, 0, 40, "none", { stroke: "#2a241e", "stroke-width": 5 });
      Ci(gg, cx, 0, 40, "none", { stroke: "#9a8e7e", "stroke-width": 1.5, opacity: 0.8, transform: "translate(-1 -1.5)" });
    });
    // a crack across the right lens
    line(gg, "M30 -28L46 -4L40 8L60 30", "#ffffff", 2, { opacity: 0.85 });
    // the bridge
    line(gg, "M-12 -6Q0 -18 12 -6", "#2a241e", 4.5);
    var glint = G(gg); Ci(glint, -64, -16, 10, "#ffffff", { opacity: 0.9, filter: S.blur(3) });
    return { g: gg, glint: glint };
  };

  /** a riding saddle lying on its side in the sand, with a stirrup and the reins: x, y (where it rests), s → the group */
  M.saddle = function (S, g, x, y, s) {
    var sg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + f1(s) + ")" });
    El(sg, 0, 8, 190, 26, "#000", { opacity: 0.25, filter: S.blur(9) });
    Pa(sg, "M-170 0Q-180 -70 -120 -96Q-60 -70 0 -68Q70 -70 120 -110Q182 -84 170 0Z", C.leather);
    Pa(sg, "M-150 -12Q-150 -60 -112 -78Q-56 -56 0 -54Q66 -56 112 -90Q156 -66 150 -12Z", "#9a6036", { opacity: 0.75 });
    R(sg, -120, -6, 240, 10, C.leatherD, { rx: 4 });
    // a cloth under it, red and cream (ours)
    Pa(sg, "M-196 6L-170 -30H170L196 6Z", "#a8392e");
    for (var i = -160; i < 170; i += 40) R(sg, i, -24, 16, 26, "#e8d6b0", { opacity: 0.8 });
    // the stirrup on its strap, and the reins in a loop on the sand
    line(sg, "M40 -40Q60 20 80 56", C.leatherD, 7);
    Pa(sg, "M62 52Q80 88 100 52Q96 66 80 72Q66 66 62 52Z", "none", { stroke: C.steel, "stroke-width": 7 });
    line(sg, "M-120 -60Q-230 10 -160 60Q-60 96 40 70", C.leatherD, 5, { opacity: 0.9 });
    return sg;
  };

  /** a rider at a gallop, far off (horse and man as one dark shape against the sky): x, y (the ground), s, facing ±1
      → {g (move it), bob (wave its y), legU, ELBOW (wave the near foreleg about it)} */
  M.rider = function (S, g, x, y, s, facing, o) {
    o = o || {};
    var dk = o.col || "#2a1c16", cols = { horse: dk, horseSh: "#1a120e", horseL: "#4a3424", mane: "#120c08", hoof: "#120c08" };
    var Q = K.GHD, wrap = G(g), bob = G(wrap);
    var hr = Q.horse(S, bob, x, y, s, facing, { col: cols, rim: 0.25 });
    // the rider: a body leaning over the neck, a turban, the wrap flying behind, a rifle across the back
    var f = facing || 1, rg = G(hr.inner);
    Pa(rg, "M-10 -268C-14 -330 10 -380 46 -402C70 -398 86 -380 84 -360C70 -330 52 -300 40 -266Z", dk);
    Ci(rg, 70, -424, 26, dk);
    Pa(rg, "M44 -440C48 -470 96 -470 100 -436C88 -428 58 -428 44 -440Z", "#3a2a20");
    Pa(rg, "M-6 -350C-60 -356 -110 -330 -150 -300C-110 -318 -60 -320 -10 -312Z", "#3a2a22", { opacity: 0.95 });
    line(rg, "M-30 -330L120 -410", "#1a120e", 7);
    line(rg, "M60 -320L150 -330", dk, 16);   // the arm to the reins
    return { g: wrap, bob: bob, legU: hr.legU, legL: hr.legL, ELBOW: hr.ELBOW, KNEE: hr.KNEE, tail: hr.tail, x: x, y: y, s: s, f: f };
  };

  /** a street sign on a whitewashed wall: x, y centre, w, the name and a small line under it → the group */
  M.sign = function (S, g, x, y, w, name, sub) {
    var h = w * 0.36, sg = G(g);
    R(sg, x - w / 2 + 8, y - h / 2 + 12, w, h, "#000", { opacity: 0.25, rx: 12, filter: S.blur(8) });
    R(sg, x - w / 2, y - h / 2, w, h, C.signBlue, { rx: 12 });
    R(sg, x - w / 2 + 12, y - h / 2 + 12, w - 24, h - 24, "none", { rx: 8, stroke: "#f6f2e8", "stroke-width": 6 });
    txt(sg, name, x, y + h * 0.06, w * 0.11, "#f6f2e8");
    if (sub) txt(sg, sub, x, y + h * 0.36, w * 0.075, "#d8e6f4");
    [-1, 1].forEach(function (k) { Ci(sg, x + k * (w / 2 - 26), y - h / 2 + 26, 5, "#9ab4cc"); Ci(sg, x + k * (w / 2 - 26), y + h / 2 - 26, 5, "#9ab4cc"); });
    return sg;
  };

  /** an old television on a low wooden table: x (centre), y (the floor), w → {g, screen (draw into it, clipped), glow, cx, cy, sw, sh} */
  M.tv = function (S, g, x, y, w) {
    var tg = G(g), th = w * 0.78, tx = x - w / 2, ty = y - 170 - th;
    // the table
    R(tg, x - w * 0.62, y - 170, w * 1.24, 26, C.wood, { rx: 4 });
    R(tg, x - w * 0.56, y - 144, 18, 144, C.woodD); R(tg, x + w * 0.56 - 18, y - 144, 18, 144, C.woodD);
    // the set: a wooden box with a deep screen and two knobs
    R(tg, tx, ty, w, th, C.tv, { rx: 26 });
    R(tg, tx + 8, ty + 8, w - 16, 14, "#7a5236", { rx: 8, opacity: 0.7 });
    var sw = w * 0.7, sh = th * 0.74, sx = tx + w * 0.06, sy = ty + th * 0.13;
    R(tg, sx - 10, sy - 10, sw + 20, sh + 20, C.tvD, { rx: 34 });
    var id = S.id("scr"), cp = E("clipPath", { id: id }, S.defs); R(cp, sx, sy, sw, sh, "#000", { rx: 30 });
    R(tg, sx, sy, sw, sh, C.screen, { rx: 30 });
    var screen = G(tg, { "clip-path": "url(#" + id + ")" });
    var sheen = R(tg, sx, sy, sw, sh, "url(#" + (function () {
      var gid = S.id("sh"), lg = E("linearGradient", { id: gid, x1: 0, y1: 0, x2: 1, y2: 1 }, S.defs);
      E("stop", { offset: 0, "stop-color": "#ffffff", "stop-opacity": 0.16 }, lg); E("stop", { offset: 0.5, "stop-color": "#ffffff", "stop-opacity": 0 }, lg);
      return gid; })() + ")", { rx: 30 });
    var kx = tx + w * 0.88;
    Ci(tg, kx, ty + th * 0.3, w * 0.045, "#2a1a10"); Ci(tg, kx, ty + th * 0.52, w * 0.045, "#2a1a10");
    for (var i = 0; i < 5; i++) R(tg, kx - w * 0.04, ty + th * 0.68 + i * 12, w * 0.08, 4, "#2a1a10", { opacity: 0.7 });
    // the two antennae
    line(tg, "M" + (x - 20) + " " + ty + "L" + (x - 120) + " " + (ty - 180), "#3a3a3a", 4);
    line(tg, "M" + (x + 20) + " " + ty + "L" + (x + 110) + " " + (ty - 170), "#3a3a3a", 4);
    El(tg, x, ty, 40, 14, "#2a1a10");
    return { g: tg, screen: screen, sheen: sheen, cx: sx + sw / 2, cy: sy + sh / 2, sw: sw, sh: sh, sx: sx, sy: sy };
  };

  /** an officer's peaked cap over a head (cx, cy, rx, ry), facing ±1: a crown, a band, a brim to the front (headwear only) */
  M.cap = function (g, cx, cy, rx, ry, f, o) {
    o = o || {};
    var cg = G(g), col = o.col || "#5e5a3e", dark = o.dark || "#3a3826";
    Pa(cg, "M" + f1(cx - f * rx * 1.08) + " " + f1(cy - ry * 0.3) + "C" + f1(cx - f * rx * 1.2) + " " + f1(cy - ry * 1.3) + " " + f1(cx + f * rx * 1.1) + " " + f1(cy - ry * 1.5) + " " + f1(cx + f * rx * 1.25) + " " + f1(cy - ry * 0.9) +
      "L" + f1(cx + f * rx * 1.05) + " " + f1(cy - ry * 0.3) + "Z", col);
    R(cg, Math.min(cx - f * rx * 1.08, cx + f * rx * 1.05), cy - ry * 0.46, rx * 2.13, ry * 0.2, dark);
    Pa(cg, "M" + f1(cx + f * rx * 0.5) + " " + f1(cy - ry * 0.28) + "Q" + f1(cx + f * rx * 1.2) + " " + f1(cy - ry * 0.36) + " " + f1(cx + f * rx * 1.6) + " " + f1(cy - ry * 0.12) +
      "Q" + f1(cx + f * rx * 1.1) + " " + f1(cy - ry * 0.18) + " " + f1(cx + f * rx * 0.5) + " " + f1(cy - ry * 0.18) + "Z", "#1e1c14");
    Ci(cg, cx + f * rx * 0.75, cy - ry * 0.62, Math.max(3, rx * 0.12), "#c8a24a");
    return cg;
  };

  /** the long shadow of a soldier with a rifle on his shoulder, lying on the ground toward -x from his feet (x, y):
      length L, width w → the group (dark, soft) */
  M.shadowMan = function (S, g, x, y, L, w) {
    var sg = G(g, { opacity: 0.55, filter: S.blur(5) });
    // legs, body, head, cap brim, the rifle: a figure flattened along the ground
    Pa(sg, "M" + x + " " + (y - w * 0.12) + "L" + (x - L * 0.42) + " " + (y - w * 0.3) + "L" + (x - L * 0.42) + " " + (y + w * 0.3) + "L" + x + " " + (y + w * 0.14) + "Z", "#120c08");
    Pa(sg, "M" + (x - L * 0.4) + " " + (y - w * 0.42) + "C" + (x - L * 0.6) + " " + (y - w * 0.5) + " " + (x - L * 0.78) + " " + (y - w * 0.36) + " " + (x - L * 0.82) + " " + y +
      "C" + (x - L * 0.78) + " " + (y + w * 0.36) + " " + (x - L * 0.6) + " " + (y + w * 0.5) + " " + (x - L * 0.4) + " " + (y + w * 0.42) + "Z", "#120c08");
    El(sg, x - L * 0.9, y, L * 0.09, w * 0.24, "#120c08");
    Pa(sg, "M" + (x - L * 0.97) + " " + (y - w * 0.3) + "L" + (x - L * 1.02) + " " + (y - w * 0.36) + "L" + (x - L * 1.0) + " " + (y + w * 0.1) + "Z", "#120c08");
    Pa(sg, "M" + (x - L * 0.5) + " " + (y - w * 0.36) + "L" + (x - L * 1.12) + " " + (y - w * 0.62) + "L" + (x - L * 1.12) + " " + (y - w * 0.56) + "L" + (x - L * 0.5) + " " + (y - w * 0.28) + "Z", "#120c08");
    return sg;
  };

  /** the ten-dinar note, our own design (not a copy of a real note): x, y centre, w → {g, oval: {cx, cy, rx, ry}} */
  M.note = function (S, g, x, y, w) {
    var h = w * 0.5, ng = G(g), x0 = x - w / 2, y0 = y - h / 2;
    R(ng, x0 + 14, y0 + 22, w, h, "#000", { opacity: 0.35, rx: 10, filter: S.blur(16) });
    R(ng, x0, y0, w, h, C.note, { rx: 10 });
    // the paper's tint: lighter in the middle
    El(ng, x - w * 0.05, y, w * 0.42, h * 0.42, C.noteL, { opacity: 0.8, filter: S.blur(30) });
    // guilloche: fine waves round the border
    var gl = G(ng, { opacity: 0.7 });
    for (var k = 0; k < 6; k++) {
      var off = 16 + k * 5, d = "";
      for (var t = 0; t <= 80; t++) {
        var u = t / 80, px = x0 + off + (w - 2 * off) * u, py = y0 + off + Math.sin(u * 40 * Math.PI + k) * 3;
        d += (t ? "L" : "M") + f1(px) + " " + f1(py);
      }
      line(gl, d, C.noteM, 1.4);
      line(gl, d, C.noteM, 1.4, { transform: "translate(0 " + f1(h - 2 * off) + ")" });
    }
    R(ng, x0 + 46, y0 + 46, w - 92, h - 92, "none", { stroke: C.noteD, "stroke-width": 3, rx: 8, opacity: 0.8 });
    // a rosette on the left
    var rx0 = x0 + w * 0.22, ry0 = y + h * 0.04, ros = G(ng, { opacity: 0.6 });
    for (var p = 0; p < 18; p++) El(ros, rx0, ry0, 70, 22, "none", { stroke: C.noteM, "stroke-width": 1.6, transform: "rotate(" + (p * 10) + " " + f1(rx0) + " " + f1(ry0) + ")" });
    // the value
    txt(ng, "١٠", x0 + w - 110, y0 + 150, 110, C.noteD, { "font-family": "Display" });
    txt(ng, "10", x0 + 104, y0 + h - 70, 86, C.noteD, { "font-family": "Text", direction: "ltr", "font-weight": 700 });
    txt(ng, "عشرة دنانير", x0 + w * 0.3, y0 + 150, 64, C.noteInk);
    // the oval with the bust (faceless, engraved in green): the turban, the wrap, the beard
    var ox = x + w * 0.16, oy = y + h * 0.02, orx = h * 0.3, ory = h * 0.38;
    El(ng, ox, oy, orx + 10, ory + 10, "none", { stroke: C.noteD, "stroke-width": 4 });
    El(ng, ox, oy, orx, ory, "#dcebdc");
    var id = S.id("ov"), cp = E("clipPath", { id: id }, S.defs); El(cp, ox, oy, orx, ory, "#000");
    var bust = G(ng, { "clip-path": "url(#" + id + ")" });
    for (var hl = -10; hl < 30; hl++) line(bust, "M" + f1(ox - orx) + " " + f1(oy - ory + hl * 12) + "L" + f1(ox + orx) + " " + f1(oy - ory + hl * 12 - 30), C.noteM, 1.2, { opacity: 0.45 });
    // shoulders in the wrap
    Pa(bust, "M" + f1(ox - orx * 1.1) + " " + f1(oy + ory) + "C" + f1(ox - orx * 0.9) + " " + f1(oy + ory * 0.3) + " " + f1(ox - orx * 0.5) + " " + f1(oy + ory * 0.2) + " " + f1(ox) + " " + f1(oy + ory * 0.22) +
      "C" + f1(ox + orx * 0.5) + " " + f1(oy + ory * 0.2) + " " + f1(ox + orx * 0.9) + " " + f1(oy + ory * 0.3) + " " + f1(ox + orx * 1.1) + " " + f1(oy + ory) + "Z", C.noteM);
    line(bust, "M" + f1(ox - orx * 0.2) + " " + f1(oy + ory * 0.24) + "Q" + f1(ox + orx * 0.1) + " " + f1(oy + ory * 0.6) + " " + f1(ox + orx * 0.5) + " " + f1(oy + ory), C.noteD, 3, { opacity: 0.7 });
    // the head, three quarters: blank, then the beard and the turban over it
    var hx = ox + orx * 0.02, hy = oy - ory * 0.22, hrx = orx * 0.36, hry = ory * 0.34;
    Pa(bust, "M" + f1(hx - hrx * 0.35) + " " + f1(hy + hry * 0.6) + "L" + f1(hx - hrx * 0.4) + " " + f1(oy + ory * 0.3) + "L" + f1(hx + hrx * 0.45) + " " + f1(oy + ory * 0.3) + "L" + f1(hx + hrx * 0.4) + " " + f1(hy + hry * 0.6) + "Z", C.noteM);
    El(bust, hx, hy, hrx, hry, C.noteM);
    M.turban(bust, hx, hy, hrx, hry, 1, { col: "#eef6ec", beard: "#e4f0e2", shade: "#a8ccb4", edge: C.noteD });
    return { g: ng, oval: { cx: ox, cy: oy, rx: orx, ry: ory }, x0: x0, y0: y0, w: w, h: h };
  };
})(window.Khaam);
