/* «دفتر فضول» – الإمبراطور الليبي: Roman pieces drawn in code (ours), on a Khaam stage, 9:16.
   The map of the Roman world (Europe, North Africa, the islands, Britain, the Danube, the Alps), a temple, the Colosseum,
   columns, a colonnade, the four-way arch of Leptis, a lighthouse, a Roman merchant ship, the eagle standard, the throne,
   a gavel, a tent, a shield, a laurel wreath, Punic-like letters and a speech bubble.
   People are the kit's faceless figures; nothing here draws a face. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, f1 = K.f1;
  var R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var M = K.ROME = {};
  var C = M.COL = {
    marble: "#efe4cf", marbleSh: "#cdbb9a", marbleD: "#a48f6c", marbleL: "#fbf5e8",
    stone: "#e2c697", stoneSh: "#b9986a", stoneD: "#8c6e48", stoneL: "#f3dfb8",
    roof: "#b8644a", roofD: "#8a4634",
    gold: "#e0b450", goldD: "#a87c26", goldL: "#f6dc8a",
    purple: "#5b2a6e", purpleD: "#3e1a4c", purpleL: "#7d4290",
    red: "#a8322a", redD: "#7a2018", redL: "#c8503e",
    bronze: "#b8873e", bronzeD: "#7e5a24",
    wood: "#7a5434", woodD: "#4f3420", woodL: "#9c7048",
    canvas: "#d9c49a", canvasD: "#a8916a", canvasL: "#ead9b4",
    ink: "#5a3a1e", org: "#e07b2a", sea: "#9fc0cf", land: "#e6cf9f", page: "#efe2c4"
  };
  function attrs(a, extra) { if (extra) for (var k in extra) a[k] = extra[k]; return a; }
  function line(g, d, col, w, extra) { return Pa(g, d, "none", attrs({ stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra)); }
  M.line = line;
  function at(g, x, y, s) { var out = G(g), inner = G(out, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + (s || 1) + ")" }); return [out, inner]; }
  function archD(cx, base, w, h) {
    var r = w / 2, top = base - h + r;
    return "M" + f1(cx - r) + " " + f1(base) + "V" + f1(top) + "A" + f1(r) + " " + f1(r) + " 0 0 1 " + f1(cx + r) + " " + f1(top) + "V" + f1(base) + "Z";
  }
  M.archD = archD;

  // ======================= THE MAP =======================
  // coasts by hand (lon, lat), simplified. MED: Gibraltar → Spain → France → Italy (round the boot) → the Adriatic → Greece.
  var MED = [[-5.6, 36.0], [-4.4, 36.7], [-2.5, 36.8], [-2.0, 36.7], [-1.0, 37.6], [-0.5, 38.3], [-0.3, 39.45], [0.9, 40.7], [2.2, 41.4], [3.3, 42.3],
    [3.0, 42.7], [3.9, 43.5], [5.4, 43.3], [5.9, 43.1], [7.25, 43.7], [7.5, 43.8], [8.9, 44.4], [9.8, 44.1], [10.3, 43.55], [10.5, 42.95], [11.2, 42.45],
    [11.8, 42.1], [12.3, 41.75], [12.6, 41.45], [13.55, 41.2], [14.25, 40.85], [14.35, 40.6], [14.75, 40.65], [15.3, 40.03], [15.65, 39.6], [16.05, 39.0],
    [15.65, 38.6], [15.65, 38.1], [15.9, 37.93], [16.55, 38.4], [16.6, 38.8], [17.15, 39.1], [16.6, 39.6], [16.55, 39.75], [17.2, 40.45], [17.9, 40.3],
    [18.0, 40.05], [18.37, 39.8], [18.5, 40.15], [17.95, 40.65], [16.85, 41.13], [15.9, 41.6], [16.2, 41.9], [15.2, 41.95], [14.2, 42.45], [13.5, 43.6],
    [12.57, 44.06], [12.3, 44.45], [12.5, 44.95], [12.35, 45.45], [13.1, 45.75], [13.75, 45.65], [13.6, 45.1], [13.9, 44.8], [14.4, 45.3], [15.2, 44.1],
    [16.4, 43.5], [18.1, 42.65], [19.0, 42.1], [19.45, 41.3], [19.4, 40.45], [20.0, 39.7], [20.7, 38.9], [21.15, 38.35], [21.7, 38.25], [21.6, 37.0], [22.5, 36.45]];
  // ATL: from the Baltic west and south round Denmark, the Low Countries, France and Iberia to Gibraltar
  var ATL = [[23, 54.8], [21, 54.9], [18.5, 54.6], [14.0, 53.9], [12.0, 54.2], [10.9, 54.4], [9.9, 55.0], [10.9, 56.3], [10.3, 56.5], [10.6, 57.7], [8.6, 57.1],
    [8.1, 56.6], [8.6, 55.5], [8.9, 54.4], [8.5, 53.6], [6.9, 53.4], [4.75, 52.95], [4.0, 51.9], [2.6, 51.1], [1.85, 50.95], [1.6, 50.2], [0.1, 49.5],
    [-1.6, 49.65], [-3.5, 48.8], [-4.8, 48.4], [-4.7, 47.8], [-2.2, 47.1], [-1.2, 46.0], [-1.25, 44.6], [-1.55, 43.5], [-2.9, 43.35], [-3.8, 43.45],
    [-5.7, 43.55], [-8.4, 43.4], [-9.3, 42.9], [-8.7, 41.15], [-9.4, 38.7], [-8.95, 37.0], [-7.0, 37.2], [-6.3, 36.5], [-5.6, 36.0]];
  var AFR_W = [[-5.8, 35.8], [-5.3, 35.9], [-4.0, 35.2], [-2.2, 35.1], [-0.65, 35.7], [1.2, 36.5], [3.05, 36.77], [5.0, 36.65], [6.3, 37.05], [7.75, 36.9]];
  var ISL = {
    sicily: [[12.43, 37.8], [13.3, 38.2], [15.65, 38.27], [15.1, 37.0], [15.3, 36.7], [14.5, 36.78], [12.6, 37.6]],
    sardinia: [[8.4, 41.0], [9.2, 41.25], [9.8, 40.9], [9.7, 40.0], [9.6, 39.15], [9.0, 39.1], [8.6, 38.9], [8.4, 39.6], [8.5, 40.6]],
    corsica: [[9.4, 43.0], [9.55, 42.1], [9.25, 41.4], [8.6, 41.75], [8.6, 42.3], [8.75, 42.6], [9.3, 42.9]],
    mallorca: [[2.4, 39.55], [3.2, 39.95], [3.45, 39.7], [3.1, 39.3], [2.7, 39.5]],
    britain: [[-5.7, 50.05], [-5.2, 49.96], [-4.15, 50.35], [-3.5, 50.6], [-2.45, 50.55], [-1.3, 50.75], [-0.1, 50.82], [1.35, 51.12], [0.9, 51.45],
      [1.3, 51.8], [1.75, 52.5], [1.3, 52.95], [0.3, 52.9], [0.2, 53.5], [0.1, 53.6], [-0.08, 54.12], [-0.6, 54.48], [-1.15, 54.62], [-1.45, 55.0],
      [-2.0, 55.77], [-3.0, 56.0], [-2.6, 56.3], [-2.1, 57.15], [-1.8, 57.5], [-3.5, 57.7], [-4.0, 58.0], [-3.05, 58.63], [-5.0, 58.6], [-5.4, 58.0],
      [-5.7, 57.3], [-5.6, 56.5], [-5.6, 55.3], [-4.9, 55.7], [-4.65, 55.45], [-5.0, 54.85], [-3.5, 54.9], [-3.6, 54.5], [-3.0, 53.9], [-3.05, 53.4],
      [-4.3, 53.4], [-4.6, 53.3], [-4.75, 52.8], [-4.1, 52.4], [-5.25, 51.75], [-4.0, 51.6], [-3.0, 51.5], [-3.5, 51.2], [-4.2, 51.2], [-5.0, 50.6]],
    ireland: [[-6.0, 52.2], [-6.2, 53.4], [-6.0, 54.6], [-7.3, 55.3], [-8.5, 54.6], [-10.0, 54.2], [-9.9, 53.4], [-10.3, 52.1], [-9.6, 51.5], [-8.0, 51.8], [-6.3, 52.1]]
  };
  var SCAND = [[4.8, 62], [5.5, 59.3], [5.6, 58.7], [6.6, 58.05], [8.0, 58.1], [9.6, 58.95], [10.6, 59.6], [11.1, 59.0], [11.6, 58.0], [12.6, 56.4],
    [12.9, 55.4], [14.3, 55.5], [16.0, 56.2], [16.6, 57.4], [16.6, 62]];
  M.DANUBE = [[8.5, 47.95], [9.9, 48.4], [11.4, 48.75], [12.1, 49.0], [13.45, 48.57], [14.3, 48.3], [15.6, 48.4], [16.37, 48.2], [16.9, 48.12], [17.1, 48.14],
    [18.0, 47.75], [18.9, 47.8], [19.05, 47.5], [18.9, 46.5], [19.0, 45.5], [20.3, 45.2], [21.5, 44.7], [22.6, 44.6]];
  M.PLACES = { rome: [12.5, 41.9], leptis: [14.29, 32.64], carnuntum: [16.9, 48.12], york: [-1.08, 53.96] };

  /** a projection: {lon0, lat0 (the top-left corner), k px per degree of latitude, x, y, latRef} → fn(lon, lat) → [x, y] */
  M.proj = function (o) { var c = Math.cos((o.latRef || 40) * Math.PI / 180); return function (lon, lat) { return [o.x + (lon - o.lon0) * o.k * c, o.y + (o.lat0 - lat) * o.k]; }; };
  function sm(P, list, closed) { return K.smooth(list.map(function (p) { return P(p[0], p[1]); }), closed, 0.3); }

  /**
   * the Roman world drawn in ink on the page, clipped to box [x0, y0, x1, y1].
   * {box, land, sea, at, dur (the coasts are inked in from at), only: ["britain", …] (islands to draw)} → {g, coasts: [paths], pt(lon, lat)}
   */
  M.map = function (S, g, P, o) {
    o = o || {};
    var b = o.box, mg = G(g), cid = S.id("rm"), cp = E("clipPath", { id: cid }, S.defs);
    R(cp, b[0], b[1], b[2] - b[0], b[3] - b[1], "#000", { rx: 12 });
    mg.setAttribute("clip-path", "url(#" + cid + ")");
    R(mg, b[0], b[1], b[2] - b[0], b[3] - b[1], o.sea || C.sea, { opacity: 0.34 });
    var land = o.land || C.land, fillA = { opacity: 0.8 };
    Pa(mg, sm(P, ATL.concat(MED.slice(1)).concat([[23, 36.8]]), true), land, fillA);
    var afr = AFR_W.concat(K.BAR.COAST).concat([[33.2, 20], [-5.8, 20]]);
    Pa(mg, sm(P, afr, true), land, fillA);
    Pa(mg, sm(P, SCAND, true), land, fillA);
    var isl = [];
    Object.keys(ISL).forEach(function (k) { isl.push(Pa(mg, sm(P, ISL[k], true), land, fillA)); });
    // the waves: a few small ink ticks on the sea
    (o.waves || []).forEach(function (w) { var p = P(w[0], w[1]); line(mg, "M" + f1(p[0]) + " " + f1(p[1]) + "q9 -10 18 0q9 10 18 0", C.ink, 2.6, { opacity: 0.4 }); });
    var coasts = [], ds = [sm(P, ATL, false), sm(P, MED, false), sm(P, AFR_W.concat(K.BAR.COAST.slice(1)), false), sm(P, SCAND.slice(1, -1), false)];
    Object.keys(ISL).forEach(function (k) { ds.push(sm(P, ISL[k], true)); });
    ds.forEach(function (d, i) {
      if (o.at === undefined) coasts.push(line(mg, d, C.ink, o.width || 3.6, { opacity: 0.9 }));
      else coasts.push(S.ink({ d: d, parent: mg, at: o.at + (i > 3 ? 0.25 : 0), dur: o.dur || 1.0, width: o.width || 3.6, color: C.ink }));
    });
    return { g: mg, coasts: coasts, pt: function (lon, lat) { return P(lon, lat); } };
  };
  /** a river in blue ink along (lon, lat) points → the path */
  M.river = function (g, P, list, w) { return line(g, sm(P, list, false), "#4a7fa8", w || 6, { opacity: 0.9 }); };
  /** small ink mountains (the Alps) at (lon, lat) points */
  M.alps = function (g, P, list, size) {
    var mg = G(g), s = size || 26;
    list.forEach(function (q, i) {
      var p = P(q[0], q[1]), h = s * (0.8 + (i % 3) * 0.18);
      Pa(mg, "M" + f1(p[0] - h * 0.9) + " " + f1(p[1]) + "L" + f1(p[0]) + " " + f1(p[1] - h) + "L" + f1(p[0] + h * 0.9) + " " + f1(p[1]) + "Z", "#cdb88a", { opacity: 0.8 });
      line(mg, "M" + f1(p[0] - h * 0.9) + " " + f1(p[1]) + "L" + f1(p[0]) + " " + f1(p[1] - h) + "L" + f1(p[0] + h * 0.9) + " " + f1(p[1]), C.ink, 3, { opacity: 0.75 });
      line(mg, "M" + f1(p[0] - h * 0.25) + " " + f1(p[1] - h * 0.72) + "L" + f1(p[0]) + " " + f1(p[1] - h) + "L" + f1(p[0] + h * 0.22) + " " + f1(p[1] - h * 0.76), "#fffaf0", 4, { opacity: 0.85 });
    });
    return mg;
  };

  // ======================= BUILDINGS =======================
  /** one column: base y, height h, width w, colours c {lit, mid, sh, dk}; o.broken = the share of the shaft left (a ruin), o.side = +1 shade on the right */
  function column(g, cx, base, h, w, c, o) {
    o = o || {};
    var cg = G(g), side = o.side || 1, top = base - h, shaftTop = o.broken ? base - 22 - (h - 42) * o.broken : top + 20;
    R(cg, cx - w * 0.64, base - 14, w * 1.28, 14, c.sh);
    R(cg, cx - w * 0.57, base - 23, w * 1.14, 10, c.mid);
    var xl = cx - w / 2, xr = cx + w / 2, tl = cx - w * 0.44, tr = cx + w * 0.44;
    if (o.broken) { tl = cx - w * (0.5 - 0.06 * o.broken); tr = cx + w * (0.5 - 0.06 * o.broken); }
    var topEdge = o.broken ? "L" + f1(tr) + " " + f1(shaftTop + 6) + "L" + f1(cx + w * 0.15) + " " + f1(shaftTop - 8) + "L" + f1(cx - w * 0.1) + " " + f1(shaftTop + 4) + "L" + f1(tl) + " " + f1(shaftTop - 4)
                           : "L" + f1(tr) + " " + f1(shaftTop) + "L" + f1(tl) + " " + f1(shaftTop);
    Pa(cg, "M" + f1(xl) + " " + f1(base - 23) + "L" + f1(xr) + " " + f1(base - 23) + topEdge + "Z", c.mid);
    var sx = side > 0 ? cx + w * 0.14 : cx - w * 0.14, ex = side > 0 ? xr : xl, et = side > 0 ? tr : tl;
    Pa(cg, "M" + f1(sx) + " " + f1(base - 23) + "L" + f1(ex) + " " + f1(base - 23) + "L" + f1(et) + " " + f1(shaftTop + 4) + "L" + f1(sx - side * w * 0.02) + " " + f1(shaftTop + 4) + "Z", c.sh, { opacity: 0.85 });
    var lx = side > 0 ? cx - w * 0.36 : cx + w * 0.36;
    R(cg, lx - w * 0.05, shaftTop + 6, w * 0.1, base - 29 - shaftTop - 6, c.lit, { opacity: 0.7 });
    for (var k = -1; k <= 1; k++) line(cg, "M" + f1(cx + k * w * 0.21) + " " + f1(base - 26) + "L" + f1(cx + k * w * 0.19) + " " + f1(shaftTop + 10), c.dk, Math.max(1.2, w * 0.035), { opacity: 0.32 });
    if (!o.broken) {
      Pa(cg, "M" + f1(cx - w * 0.5) + " " + f1(top + 22) + "Q" + f1(cx) + " " + f1(top + 30) + " " + f1(cx + w * 0.5) + " " + f1(top + 22) + "L" + f1(cx + w * 0.62) + " " + f1(top + 10) + "L" + f1(cx - w * 0.62) + " " + f1(top + 10) + "Z", c.mid);
      Ci(cg, cx - w * 0.52, top + 16, w * 0.13, c.sh); Ci(cg, cx + w * 0.52, top + 16, w * 0.13, c.sh);
      R(cg, cx - w * 0.7, top, w * 1.4, 11, c.lit);
    }
    return cg;
  }
  M.column = function (g, cx, base, h, w, o) {
    o = o || {};
    return column(g, cx, base, h, w, { lit: o.lit || C.marbleL, mid: o.col || C.marble, sh: o.sh || C.marbleSh, dk: o.dk || C.marbleD }, o);
  };
  function cols(o, base) { return { lit: o.lit || base[0], mid: o.col || base[1], sh: o.sh || base[2], dk: o.dk || base[3] }; }

  /** a temple seen from the front: x centre, y the ground, s scale (600 wide at s 1), {n columns, side, lit, col, sh, dk} → {g, inner, cols} */
  M.temple = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1], c = cols(o, [C.marbleL, C.marble, C.marbleSh, C.marbleD]), n = o.n || 6, ch = o.ch || 300;
    R(t, -330, -26, 660, 26, c.sh); R(t, -306, -50, 612, 24, c.mid); R(t, -284, -74, 568, 24, c.lit);
    R(t, -258, -74 - ch, 516, ch, c.dk, { opacity: 0.75 });
    archDoor(t, 0, -74, 110, 200, "#3a2a20");
    var list = [];
    for (var i = 0; i < n; i++) list.push(column(t, -240 + 480 * i / (n - 1), -74, ch, 44, c, { side: o.side }));
    var et = -74 - ch;
    R(t, -284, et - 56, 568, 56, c.mid); R(t, -284, et - 56, 568, 12, c.lit); R(t, -284, et - 16, 568, 8, c.sh);
    for (var d = -270; d < 280; d += 26) R(t, d, et - 30, 12, 10, c.sh, { opacity: 0.8 });
    Pa(t, "M-306 " + (et - 56) + "L0 " + (et - 210) + "L306 " + (et - 56) + "Z", c.lit);
    Pa(t, "M-262 " + (et - 68) + "L0 " + (et - 188) + "L262 " + (et - 68) + "Z", c.sh);
    line(t, "M-306 " + (et - 56) + "L0 " + (et - 210) + "L306 " + (et - 56), c.dk, 4, { opacity: 0.5 });
    Ci(t, 0, et - 116, 22, c.mid); Ci(t, 0, et - 116, 12, c.sh);
    return { g: a[0], inner: t, cols: list };
  };
  function archDoor(g, cx, base, w, h, col) { return Pa(g, archD(cx, base, w, h), col, { opacity: 0.8 }); }

  /** the Colosseum seen from the side: x centre, y the ground, s (700 wide at 1), {col, sh, dk, lit} → {g} */
  M.colosseum = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1], c = cols(o, [C.stoneL, C.stone, C.stoneSh, C.stoneD]);
    Pa(t, "M-350 0L-350 -250Q0 -292 350 -250L350 0Z", c.mid);
    Pa(t, "M-350 -250Q0 -292 350 -250L350 -232Q0 -272 -350 -232Z", c.lit);
    var tiers = [[0, 74], [-84, 66], [-160, 60]];
    tiers.forEach(function (tr, ti) {
      var base = tr[0] - 6 - ti * 2, h = tr[1];
      for (var i = 0; i < 15; i++) {
        var th = (-74 + i * (148 / 14)) * Math.PI / 180, cx = 330 * Math.sin(th), w = 34 * Math.cos(th) + 3;
        var lift = 18 * (1 - Math.cos(th)) * (ti + 1) / 3;
        Pa(t, archD(cx, base + lift * 0.0, w, h - 10), c.dk, { opacity: 0.85 });
        R(t, cx - w * 0.5 - 4, base - h - 2, 4, h, c.lit, { opacity: 0.5 });
      }
      R(t, -350, base - h - 12, 700, 8, c.sh, { opacity: 0.8 });
    });
    for (var j = 0; j < 22; j++) { var th2 = (-78 + j * (156 / 21)) * Math.PI / 180, wx = 336 * Math.sin(th2); R(t, wx - 6 * Math.cos(th2), -228 - 14 * Math.cos(th2), 12 * Math.cos(th2) + 1, 16, c.dk, { opacity: 0.7 }); }
    Pa(t, "M350 0L350 -250Q340 -262 300 -268L300 0Z", c.sh, { opacity: 0.55 });
    return { g: a[0], inner: t };
  };

  /** a colonnade (a forum's portico): from x0 to x1 on the ground y, column height h, n columns → {g, cols: [groups], beam} */
  M.colonnade = function (S, g, x0, x1, y, h, n, o) {
    o = o || {};
    var cg = G(g), c = cols(o, [C.marbleL, C.marble, C.marbleSh, C.marbleD]), w = o.w || h * 0.13;
    R(cg, x0 - 40, y - h - 6, x1 - x0 + 80, h + 6, c.dk, { opacity: o.back === undefined ? 0.45 : o.back });
    var list = [];
    for (var i = 0; i < n; i++) list.push(column(cg, x0 + (x1 - x0) * i / (n - 1), y, h, w, c, { side: o.side }));
    var beam = G(cg);
    R(beam, x0 - 50, y - h - 34, x1 - x0 + 100, 36, c.mid); R(beam, x0 - 50, y - h - 34, x1 - x0 + 100, 9, c.lit); R(beam, x0 - 50, y - h - 6, x1 - x0 + 100, 6, c.sh);
    if (o.roof) Pa(beam, "M" + (x0 - 60) + " " + (y - h - 34) + "L" + (x0 - 20) + " " + (y - h - 70) + "L" + (x1 + 20) + " " + (y - h - 70) + "L" + (x1 + 60) + " " + (y - h - 34) + "Z", C.roof);
    return { g: cg, cols: list, beam: beam };
  };

  /** the four-way arch of Leptis, a front face: x centre, y the ground, s (600 wide at 1), {inscription, lit, col, sh, dk} → {g, inner, band, glow} */
  M.arch = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1], c = cols(o, [C.stoneL, C.stone, C.stoneSh, C.stoneD]);
    R(t, -318, -30, 636, 30, c.sh); R(t, -300, -46, 600, 18, c.mid);
    // the block and its two piers
    R(t, -290, -600, 580, 556, c.mid);
    R(t, 150, -600, 140, 556, c.sh, { opacity: 0.55 });
    // the opening: deep shade, a lit far side, the vault's rim
    Pa(t, archD(0, -46, 250, 430), "#4a3526");
    Pa(t, archD(18, -46, 190, 380), "#6e5238", { opacity: 0.8 });
    Pa(t, archD(0, -46, 250, 430), "none", { stroke: c.lit, "stroke-width": 12, opacity: 0.9 });
    Pa(t, archD(0, -46, 282, 452), "none", { stroke: c.sh, "stroke-width": 8, opacity: 0.7 });
    // keystone
    Pa(t, "M-18 -500L18 -500L13 -470L-13 -470Z", c.lit);
    // the pedestals and the paired columns on each pier
    [-1, 1].forEach(function (sd) {
      R(t, sd * 228 - 52, -150, 104, 104, c.sh); R(t, sd * 228 - 56, -158, 112, 12, c.lit);
      column(t, sd * 196, -158, 330, 36, c, { side: o.side });
      column(t, sd * 262, -158, 330, 36, c, { side: o.side });
      // the broken pediment over each pair
      Pa(t, "M" + (sd * 228 - 74) + " -510L" + (sd * 228) + " -550L" + (sd * 228 + 74) + " -510Z", c.lit);
      line(t, "M" + (sd * 228 - 74) + " -510L" + (sd * 228) + " -550L" + (sd * 228 + 74) + " -510", c.dk, 3, { opacity: 0.5 });
    });
    // the frieze over the opening: garlands in relief
    R(t, -150, -560, 300, 44, c.lit, { opacity: 0.6 });
    for (var i = 0; i < 4; i++) line(t, "M" + (-140 + i * 72) + " -548q36 26 72 0", c.dk, 5, { opacity: 0.5 });
    // the entablature and the attic
    R(t, -306, -628, 612, 34, c.lit); R(t, -306, -600, 612, 8, c.sh);
    R(t, -270, -712, 540, 84, c.mid); R(t, -270, -712, 540, 10, c.lit); R(t, 140, -712, 130, 84, c.sh, { opacity: 0.5 });
    var band = G(t);
    R(band, -220, -696, 440, 52, c.sh, { opacity: 0.55 });
    if (o.inscription !== false) K.BAR.txtL(band, o.inscription || "SEPTIMIVS · SEVERVS", 0, -658, 34, c.dk, { "letter-spacing": 0 });
    var glow = H.R(t, -300, -720, 600, 690, "#fff6dc", { opacity: 0 });
    return { g: a[0], inner: t, band: band, glow: glow };
  };

  /** a lighthouse: x, y (its foot), s; the fire's glow returned for a flicker → {g, fire, glow} */
  M.lighthouse = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1], c = cols(o, [C.marbleL, C.marble, C.marbleSh, C.marbleD]);
    R(t, -100, -230, 200, 230, c.mid); R(t, 40, -230, 60, 230, c.sh, { opacity: 0.7 }); R(t, -110, -244, 220, 16, c.lit);
    for (var i = 0; i < 3; i++) Pa(t, archD(-40 + i * 40, -150 + (i % 2) * 40, 18, 40), c.dk, { opacity: 0.7 });
    Pa(t, "M-70 -244L-60 -420L60 -420L70 -244Z", c.mid); Pa(t, "M25 -244L30 -420L60 -420L70 -244Z", c.sh, { opacity: 0.7 });
    R(t, -76, -432, 152, 14, c.lit);
    Pa(t, "M-44 -432L-40 -540L40 -540L44 -432Z", c.mid); Pa(t, "M14 -432L16 -540L40 -540L44 -432Z", c.sh, { opacity: 0.7 });
    R(t, -50, -552, 100, 12, c.lit);
    var glow = Ci(t, 0, -590, 120, "#ffd27a", { opacity: 0.45, filter: S.blur(30) });
    var fire = G(t);
    Pa(fire, "M-30 -552Q-34 -600 -6 -640Q-4 -606 8 -600Q14 -628 30 -644Q40 -590 30 -552Z", "#f08a2a");
    Pa(fire, "M-16 -552Q-18 -586 0 -612Q6 -588 18 -578Q22 -566 16 -552Z", "#ffd25a");
    return { g: a[0], inner: t, fire: fire, glow: glow };
  };

  /** a Roman merchant ship, side view, bow to the right: x, y (the waterline), s (520 long at 1) → {g, bob, sail} */
  M.ship = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1], bob = G(t);
    Pa(bob, "M-250 -40Q-262 -120 -224 -150Q-206 -120 -214 -70L210 -70Q250 -76 268 -110L262 -40Q230 10 140 16L-170 16Q-230 8 -250 -40Z", C.woodD);
    Pa(bob, "M-214 -70L210 -70Q238 -74 258 -92L256 -64L-226 -54Z", C.wood);
    R(bob, -200, -46, 400, 8, C.gold, { opacity: 0.75 });
    // the swan-neck stern
    line(bob, "M-232 -146Q-250 -186 -226 -196Q-206 -200 -212 -178", C.woodD, 12);
    // mast, yard and the square sail with its stripes
    R(bob, -10, -380, 14, 312, C.woodD);
    line(bob, "M-170 -350L170 -350", C.woodD, 10);
    var sail = G(bob);
    Pa(sail, "M-160 -346Q-178 -250 -150 -150L150 -150Q178 -250 160 -346Z", "#f1e6cc");
    Pa(sail, "M-160 -346Q-178 -250 -150 -150L-112 -150Q-136 -250 -122 -346Z", C.red, { opacity: 0.85 });
    Pa(sail, "M160 -346Q178 -250 150 -150L112 -150Q136 -250 122 -346Z", C.red, { opacity: 0.85 });
    Pa(sail, "M40 -346Q60 -250 50 -150L150 -150Q178 -250 160 -346Z", "#d8c7a4", { opacity: 0.45 });
    // the little foresail on the bow
    line(bob, "M210 -80L268 -170", C.woodD, 7);
    Pa(bob, "M226 -150L266 -166L262 -108L222 -110Z", "#f1e6cc");
    // steering oar
    line(bob, "M-200 -60L-236 30", C.woodD, 9);
    return { g: a[0], inner: t, bob: bob, sail: sail };
  };

  // ======================= THINGS =======================
  /** the eagle standard: a pole with the gold eagle on top and a red banner: x, y (the pole's foot), h (the pole's length) → {g, banner} */
  M.eagle = function (g, x, y, h, o) {
    o = o || {};
    var a = at(g, x, y, 1), t = a[1], k = h / 600;
    line(t, "M0 0L0 " + f1(-h), C.woodD, Math.max(6, 11 * k));
    var e = G(t, { transform: "translate(0 " + f1(-h - 34 * k) + ") scale(" + f1(k * 1.4) + ")" });
    // the perch, a small wreath under the claws
    R(e, -26, 24, 52, 9, C.goldD, { rx: 4 }); El(e, 0, 36, 30, 8, C.goldD);
    // the wings, raised: a curved leading edge to the tip, then the long feathers back to the body (mirrored for the left)
    function wing(sd) {
      var tip = [56, -104], sh = [6, -30], end = [14, -2], d = "M" + sd * sh[0] + " " + sh[1] + "Q" + sd * 22 + " -86 " + sd * tip[0] + " " + tip[1];
      for (var i = 1; i <= 5; i++) {
        var u = i / 5.6, px = tip[0] + (end[0] - tip[0]) * u, py = tip[1] + (end[1] - tip[1]) * u;
        d += "L" + f1(sd * (px + 14)) + " " + f1(py - 4) + "L" + f1(sd * px) + " " + f1(py + 9);
      }
      d += "L" + sd * end[0] + " " + end[1] + "Z";
      Pa(e, d, C.gold);
      Pa(e, "M" + sd * 10 + " -34Q" + sd * 24 + " -70 " + sd * 46 + " -92", "none", { stroke: C.goldL, "stroke-width": 4, "stroke-linecap": "round" });
      for (var j = 1; j <= 4; j++) {
        var u2 = j / 5.6, qx = 56 + (14 - 56) * u2, qy = -104 + (-2 + 104) * u2;
        Pa(e, "M" + f1(sd * (qx - 10)) + " " + f1(qy - 6) + "L" + f1(sd * (qx + 6)) + " " + f1(qy + 2), "none", { stroke: C.goldD, "stroke-width": 2.5, "stroke-linecap": "round", opacity: 0.8 });
      }
    }
    wing(-1); wing(1);
    // the tail fan, the body, the head in profile with a hooked beak
    Pa(e, "M-10 12L-20 30L-7 26L0 32L7 26L20 30L10 12Z", C.goldD);
    Pa(e, "M0 -40C16 -40 18 -14 14 4C10 18 -10 18 -14 4C-18 -14 -16 -40 0 -40Z", C.gold);
    Pa(e, "M-6 -22C0 -14 0 -4 -6 6M4 -20C9 -12 9 -2 4 8", "none", { stroke: C.goldD, "stroke-width": 2.5, "stroke-linecap": "round", opacity: 0.7 });
    Pa(e, "M-4 -38C-6 -50 2 -60 12 -58C20 -56 22 -48 20 -42L8 -36Z", C.gold);
    Pa(e, "M18 -54C28 -54 32 -46 28 -38C26 -42 23 -44 19 -43Z", C.goldD);
    Pa(e, "M-4 -38C2 -44 10 -46 18 -44", "none", { stroke: C.goldL, "stroke-width": 3, "stroke-linecap": "round" });
    var banner = null;
    if (o.banner !== false) {
      banner = G(t);
      line(banner, "M" + f1(-70 * k) + " " + f1(-h * 0.72) + "L" + f1(70 * k) + " " + f1(-h * 0.72), C.woodD, Math.max(4, 7 * k));
      R(banner, -62 * k, -h * 0.72, 124 * k, 150 * k, o.flag || C.red);
      R(banner, -62 * k, -h * 0.72 + 150 * k - 10 * k, 124 * k, 10 * k, C.gold);
      for (var i = 0; i < 7; i++) line(banner, "M" + f1(-56 * k + i * 18.6 * k) + " " + f1(-h * 0.72 + 150 * k) + "l0 " + f1(16 * k), C.gold, Math.max(2, 4 * k));
      Pa(banner, "M" + f1(-30 * k) + " " + f1(-h * 0.72 + 50 * k) + "l" + f1(30 * k) + " " + f1(-20 * k) + "l" + f1(30 * k) + " " + f1(20 * k) + "l" + f1(-30 * k) + " " + f1(20 * k) + "Z", C.gold, { opacity: 0.9 });
    }
    return { g: a[0], inner: t, banner: banner };
  };

  /** the throne on its podium: x centre, y the floor, s → {g, seatY (the cushion's top, stage y), back} */
  M.throne = function (S, g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1];
    R(t, -260, -40, 520, 40, C.marbleSh); R(t, -230, -80, 460, 40, C.marble); R(t, -200, -116, 400, 36, C.marbleL);
    R(t, -200, -116, 400, 6, "#fffaf0", { opacity: 0.6 });
    var back = G(t);
    Pa(back, "M-110 -260L-110 -520Q-110 -580 0 -590Q110 -580 110 -520L110 -260Z", C.gold);
    Pa(back, "M-78 -280L-78 -500Q-78 -546 0 -552Q78 -546 78 -500L78 -280Z", C.purple);
    Pa(back, "M-78 -500Q-78 -546 0 -552Q78 -546 78 -500", "none", { stroke: C.goldL, "stroke-width": 6 });
    Ci(back, 0, -560, 18, C.goldL);
    R(t, -150, -280, 300, 40, C.goldD); R(t, -150, -290, 300, 14, C.gold);
    R(t, -170, -300, 40, 120, C.gold); R(t, 130, -300, 40, 120, C.gold);
    Ci(t, -150, -306, 22, C.goldL); Ci(t, 150, -306, 22, C.goldL);
    R(t, -140, -240, 26, 124, C.goldD); R(t, 114, -240, 26, 124, C.goldD);
    Pa(t, "M-132 -290Q0 -312 132 -290L132 -276Q0 -296 -132 -276Z", C.purpleL);
    var g2 = H.grad(S, [[0, "#fff6dc", 0.6], [0.5, "#fff6dc", 0], [1, "#fff6dc", 0]], -110, -590, 60, -260);
    Pa(back, "M-110 -260L-110 -520Q-110 -580 0 -590Q110 -580 110 -520L110 -260Z", g2);
    return { g: a[0], inner: t, back: back, seatY: y - 290 * s };
  };

  /** a gavel over its block: x, y (the block's top), s → {g, mallet (rotate it about [x - 40s, y - 70s])} */
  M.gavel = function (g, x, y, s) {
    var a = at(g, x, y, s), t = a[1];
    El(t, 0, 16, 70, 12, "#000", { opacity: 0.25 });
    R(t, -60, -6, 120, 22, C.woodD, { rx: 6 }); R(t, -60, -6, 120, 7, C.woodL, { rx: 4 });
    var mallet = G(t);
    line(mallet, "M-150 -140L-6 -40", C.wood, 12);
    var head = G(mallet, { transform: "rotate(-35 0 -30)" });
    R(head, -42, -50, 84, 40, C.woodD, { rx: 10 }); R(head, -42, -50, 84, 12, C.woodL, { rx: 6 });
    R(head, -46, -52, 10, 44, C.gold, { rx: 3 }); R(head, 36, -52, 10, 44, C.gold, { rx: 3 });
    return { g: a[0], inner: t, mallet: mallet };
  };

  /** a soldiers' tent, side view: x, y (the ground), s (220 wide at 1) → {g} */
  M.tent = function (g, x, y, s, o) {
    o = o || {};
    var a = at(g, x, y, s), t = a[1];
    El(t, 0, 4, 130, 10, "#000", { opacity: 0.22 });
    Pa(t, "M-120 0L-30 -150L130 -150L120 0Z", o.side || C.canvasD);
    Pa(t, "M-120 0L-30 -150L60 0Z", o.col || C.canvas);
    Pa(t, "M-30 -150L-8 -36L-30 0L-52 -36Z", "#3a2a1e", { opacity: 0.75 });
    line(t, "M-30 -150L130 -150", C.woodD, 5);
    line(t, "M-120 0L-150 6M120 0L150 6M-30 -150L-170 6", "#6a5a44", 2, { opacity: 0.6 });
    for (var i = 1; i < 4; i++) line(t, "M" + (-30 + i * 40) + " -150L" + (-14 + i * 34) + " 0", C.canvasD, 2.5, { opacity: 0.45 });
    return { g: a[0], inner: t };
  };

  /** a legionary's shield (seen from the front, slightly curved): x, y its centre, h → {g} */
  M.shield = function (g, x, y, h, o) {
    o = o || {};
    var a = at(g, x, y, h / 190), t = a[1], col = o.col || C.red, oval = o.oval;
    var d = oval ? "M0 -95C52 -95 64 -40 64 0C64 40 52 95 0 95C-52 95 -64 40 -64 0C-64 -40 -52 -95 0 -95Z"
                 : "M-56 -95Q0 -104 56 -95L60 95Q0 104 -60 95Z";
    Pa(t, d, col); Pa(t, d, "none", { stroke: C.gold, "stroke-width": 7 });
    Pa(t, oval ? "M18 -88C48 -80 56 -40 56 0C56 40 48 80 18 88Z" : "M20 -97Q40 -97 56 -95L60 95Q40 98 22 99Z", "#000", { opacity: 0.16 });
    Ci(t, 0, 0, 20, C.goldL); Ci(t, 0, 0, 12, C.goldD);
    if (!oval) {
      line(t, "M-40 -60L-14 -30L-30 -24L-4 -6M40 -60L14 -30L30 -24L4 -6", C.gold, 5);
      line(t, "M-40 60L-14 30L-30 24L-4 6M40 60L14 30L30 24L4 6", C.gold, 5);
    } else {
      line(t, "M-30 -50Q0 -66 30 -50M-30 50Q0 66 30 50", C.gold, 5);
    }
    return { g: a[0], inner: t };
  };

  /** a laurel wreath on a figure's head: the head's centre (cx, cy), radii (rx, ry), facing ±1 → {g} */
  M.laurel = function (g, cx, cy, rx, ry, facing, o) {
    o = o || {};
    var wg = G(g), f = facing || 1, n = 7;
    var bx = cx - f * rx * 0.97, by = cy - ry * 0.22, fx = cx + f * rx * 0.84, fy = cy - ry * 0.58;
    var mx = cx, my = cy - ry * 0.86;
    line(wg, "M" + f1(bx) + " " + f1(by) + "Q" + f1(mx) + " " + f1(my) + " " + f1(fx) + " " + f1(fy), o.dark || C.goldD, Math.max(2, rx * 0.12));
    for (var i = 0; i <= n; i++) {
      var u = i / n, x = (1 - u) * (1 - u) * bx + 2 * (1 - u) * u * mx + u * u * fx, y = (1 - u) * (1 - u) * by + 2 * (1 - u) * u * my + u * u * fy;
      var tx = 2 * (1 - u) * (mx - bx) + 2 * u * (fx - mx), ty = 2 * (1 - u) * (my - by) + 2 * u * (fy - my), ang = Math.atan2(ty, tx) * 180 / Math.PI;
      var L = rx * 0.34, W = rx * 0.13;
      [-1, 1].forEach(function (sd) {
        var a = ang + 180 + sd * 32;   // the leaves point back along the band
        El(wg, x + Math.cos(a * Math.PI / 180) * L * 0.5, y + Math.sin(a * Math.PI / 180) * L * 0.5, L * 0.5, W, sd > 0 ? (o.col || C.gold) : (o.lit || C.goldL),
          { transform: "rotate(" + f1(a) + " " + f1(x + Math.cos(a * Math.PI / 180) * L * 0.5) + " " + f1(y + Math.sin(a * Math.PI / 180) * L * 0.5) + ")" });
      });
    }
    // the ribbon ends at the back
    line(wg, "M" + f1(bx) + " " + f1(by) + "q" + f1(-f * rx * 0.3) + " " + f1(ry * 0.5) + " " + f1(-f * rx * 0.18) + " " + f1(ry * 0.95), o.dark || C.goldD, Math.max(2, rx * 0.1));
    return { g: wg };
  };
  /** where a kit figure's head is (stage coordinates), for a pose that does not change: {cx, cy, rx, ry} */
  M.headOf = function (fig, pose) {
    // read the head from the figure's own path (an ellipse: M p0 C .. p1 C .. p2 C .. p3 C .. p0), so a build that differs from the default still fits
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

  /** Punic-like letters written right to left: x (the right end), y (the baseline), s, ink colour → {g} */
  var PUNIC = ["M28 4L4 22L28 40M16 12V58", "M6 6H26V30H6M26 30V58", "M10 4V44H30", "M2 12L10 4L18 12L26 4L34 12M26 4V58", "M2 6L10 40L18 14L26 40L34 6",
               "M4 8L30 44M30 8L4 44", "M18 4C6 4 4 30 18 30C32 30 30 4 18 4Z", "M6 4V58M6 8H26L18 20", "M4 30L18 4L32 30M18 4V58"];
  M.punic = function (g, x, y, s, col, order) {
    var pg = G(g), k = s || 1, list = order || [3, 0, 4, 2, 7, 5];
    list.forEach(function (gi, i) {
      var gx = x - (i + 1) * 46 * k;
      line(pg, PUNIC[gi % PUNIC.length], col || C.ink, 5, { transform: "translate(" + f1(gx) + " " + f1(y - 58 * k) + ") scale(" + k + ")" });
    });
    return { g: pg };
  };

  /** a speech bubble: x, y its centre, w, h, the tail's tip (tx, ty) → {g, fill, line} */
  M.bubble = function (g, x, y, w, h, tx, ty, o) {
    o = o || {};
    var bg = G(g), r = Math.min(46, h * 0.4), x0 = x - w / 2, x1 = x + w / 2, y0 = y - h / 2, y1 = y + h / 2;
    var bx = Math.max(x0 + r + 10, Math.min(x1 - r - 70, tx < x ? x0 + w * 0.28 : x1 - w * 0.28 - 60));
    var d = "M" + f1(x0 + r) + " " + f1(y0) + "H" + f1(x1 - r) + "Q" + f1(x1) + " " + f1(y0) + " " + f1(x1) + " " + f1(y0 + r) + "V" + f1(y1 - r) + "Q" + f1(x1) + " " + f1(y1) + " " + f1(x1 - r) + " " + f1(y1) +
            "H" + f1(bx + 60) + "L" + f1(tx) + " " + f1(ty) + "L" + f1(bx) + " " + f1(y1) + "H" + f1(x0 + r) + "Q" + f1(x0) + " " + f1(y1) + " " + f1(x0) + " " + f1(y1 - r) + "V" + f1(y0 + r) + "Q" + f1(x0) + " " + f1(y0) + " " + f1(x0 + r) + " " + f1(y0) + "Z";
    Pa(bg, d, "#000", { opacity: 0.25, transform: "translate(8 10)", filter: o.blur || null });
    var fill = Pa(bg, d, o.fill || "#fff8ea");
    var ln = Pa(bg, d, "none", { stroke: o.stroke || C.ink, "stroke-width": o.width || 8, "stroke-linejoin": "round" });
    return { g: bg, fill: fill, line: ln };
  };

  /** a falling-coin: a gold disc seen at an angle (squash 0..1) → the group */
  M.coin = function (g, x, y, r, squash) {
    var cg = G(g), k = squash === undefined ? 1 : squash;
    El(cg, x, y, r, r * k, C.goldD); El(cg, x, y - r * 0.08 * k, r * 0.92, r * 0.92 * k, C.gold); El(cg, x, y - r * 0.08 * k, r * 0.62, r * 0.62 * k, "none", { stroke: C.goldD, "stroke-width": r * 0.12 });
    El(cg, x - r * 0.3, y - r * 0.3 * k, r * 0.22, r * 0.12 * k, C.goldL, { opacity: 0.8 });
    return cg;
  };
})(window.Khaam);
