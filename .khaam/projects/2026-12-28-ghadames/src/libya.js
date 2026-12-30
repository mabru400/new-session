/* «دفتر فضول» – عزوزة القايلة: Libyan pieces drawn in code (ours), on a Khaam stage.
   Whitewashed walls, blue doors and shutters, tiles, cobbles, a floor mattress, a fig tree, Fudool the cat.
   Every piece draws into a stage layer so the camera's depth works; colours are fixed hex (one noon light). */
(function (K) {
  "use strict";
  var E = K.el;
  var C = K.LIB = {
    wall: "#f3ece0", wallSh: "#d9ccb8", wallDeep: "#bfae96", wallLit: "#fffaf1",
    inWall: "#d8c7ab", inWallSh: "#b49d7d", inFloor: "#c09a6e", inFloorSh: "#8d6c4a",
    blue: "#2d6ea6", blueD: "#1d4b77", blueL: "#5f98c9", blueXL: "#9cc3e3",
    cob: "#dcc7a2", cobD: "#bca37b", cobL: "#ecdcbd",
    tileG: "#2f8a7b", tileY: "#e0b143", tileW: "#f6f0e2", tileR: "#b5483c",
    shadow: "#4d5486", wood: "#8a5a36", woodD: "#5e3b22",
    mat: "#b4433a", matD: "#86302a", mat2: "#e8b65c", pillow: "#f2e7d2",
    fud: "#e07b2a", fudD: "#b5581a", fudL: "#f6d1a8",
    leaf: "#4f7d3a", leafD: "#365d27", leafL: "#79a352", trunk: "#7a5a3e",
    melon: "#3f8a3a", melonD: "#245c22", melonL: "#7fb85a"
  };
  function attrs(a, extra) { if (extra) for (var k in extra) a[k] = extra[k]; return a; }
  function R(g, x, y, w, h, fill, extra) { return E("rect", attrs({ x: +x.toFixed(1), y: +y.toFixed(1), width: +w.toFixed(1), height: +h.toFixed(1), fill: fill }, extra), g); }
  function Pa(g, d, fill, extra) { return E("path", attrs({ d: d, fill: fill }, extra), g); }
  function Ci(g, cx, cy, r, fill, extra) { return E("circle", attrs({ cx: cx, cy: cy, r: r, fill: fill }, extra), g); }
  function El(g, cx, cy, rx, ry, fill, extra) { return E("ellipse", attrs({ cx: cx, cy: cy, rx: rx, ry: ry, fill: fill }, extra), g); }
  function G(parent, extra) { return E("g", extra || null, parent); }
  K.LIBH = { R: R, Pa: Pa, Ci: Ci, El: El, G: G };

  // a round-topped opening: x centre, base y, width w, height h (straight part + half circle)
  function archD(cx, base, w, h) {
    var r = w / 2, top = base - h + r;
    return "M" + (cx - r) + " " + base + "V" + top + "A" + r + " " + r + " 0 0 1 " + (cx + r) + " " + top + "V" + base + "Z";
  }
  K.LIBH.archD = archD;

  /** a linear gradient helper in the stage's defs (fixed colours): stops [[o, colour, opacity]] */
  function grad(S, stops, x1, y1, x2, y2) {
    var id = S.id("lg"), g = E("linearGradient", { id: id, gradientUnits: "userSpaceOnUse", x1: x1, y1: y1, x2: x2, y2: y2 }, S.defs);
    stops.forEach(function (s) { E("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] === undefined ? 1 : s[2] }, g); });
    return "url(#" + id + ")";
  }
  function rgrad(S, stops) {
    var id = S.id("rg"), g = E("radialGradient", { id: id }, S.defs);
    stops.forEach(function (s) { E("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s[2] === undefined ? 1 : s[2] }, g); });
    return "url(#" + id + ")";
  }
  K.LIBH.grad = grad; K.LIBH.rgrad = rgrad;

  /** a strip of zellige tiles: y top, height h, from x0 to x1 */
  function tiles(S, g, x0, x1, y, h) {
    R(g, x0, y, x1 - x0, h, C.tileW);
    var n = Math.ceil((x1 - x0) / h);
    for (var i = 0; i < n; i++) {
      var x = x0 + i * h, cx = x + h / 2, cy = y + h / 2, q = h * 0.42;
      Pa(g, "M" + cx + " " + (cy - q) + "L" + (cx + q) + " " + cy + "L" + cx + " " + (cy + q) + "L" + (cx - q) + " " + cy + "Z", i % 2 ? C.tileG : C.blue);
      Ci(g, cx, cy, h * 0.12, C.tileY);
      R(g, x, y, 2, h, C.wallSh);
    }
    R(g, x0, y - 4, x1 - x0, 5, C.tileG); R(g, x0, y + h - 1, x1 - x0, 5, C.tileG);
  }
  K.LIBH.tiles = tiles;

  /** a Libyan door: blue leaf in a whitewashed frame, round top, rows of studs, a ring knocker.
      {cx, base, w, h, hinge: "left"|"right", light: true (bright gap around it), open: {at, dur, to}} → {g, leaf, gapUnder} */
  K.piece("libDoor", function (S, o) {
    var g = G(S.L(o.layer || "near")), cx = o.cx, base = o.base, w = o.w || 300, h = o.h || 560;
    Pa(g, archD(cx, base, w + 64, h + 40), o.frame || C.wallSh);
    Pa(g, archD(cx, base, w + 36, h + 22), o.frame2 || C.wallLit);
    var inside = Pa(g, archD(cx, base, w, h), o.light ? "#fff4d6" : "#1b2433");
    var id = S.id("dr"), cp = E("clipPath", { id: id }, S.defs); E("path", { d: archD(cx, base, w, h) }, cp);
    var lw = G(g, { "clip-path": "url(#" + id + ")" }), leafWrap = G(lw), leaf = G(leafWrap);
    var lx = cx - w / 2;
    R(leaf, lx, base - h, w, h, C.blue);
    R(leaf, lx, base - h, w, 14, C.blueD); R(leaf, lx + w - 12, base - h, 12, h, C.blueD); R(leaf, lx, base - h, 10, h, C.blueL, { opacity: 0.6 });
    // panels
    var pw = (w - 60) / 2;
    [[lx + 22, base - h + w / 2 + 20, pw, h * 0.34], [lx + 38 + pw, base - h + w / 2 + 20, pw, h * 0.34],
     [lx + 22, base - h * 0.42, pw, h * 0.34], [lx + 38 + pw, base - h * 0.42, pw, h * 0.34]].forEach(function (p) {
      R(leaf, p[0], p[1], p[2], p[3], C.blueD, { rx: 6 });
      R(leaf, p[0] + 6, p[1] + 6, p[2] - 12, p[3] - 12, C.blue, { rx: 4 });
    });
    // studs
    for (var sy = base - h + w / 2 - 6; sy < base - 20; sy += h * 0.115)
      for (var sx = lx + 18; sx < lx + w - 10; sx += (w - 36) / 4) Ci(leaf, sx, sy, 4.2, "#1a2b3c", { opacity: 0.55 });
    var hingeRight = (o.hinge || "left") === "right";
    var kx = hingeRight ? lx + w * 0.2 : lx + w * 0.8, ky = base - h * 0.5;
    Ci(leaf, kx, ky - 26, 8, "#c9a24c");
    E("circle", { cx: kx, cy: ky, r: 22, fill: "none", stroke: "#c9a24c", "stroke-width": 6 }, leaf);
    Ci(leaf, kx, ky + 22, 6, "#a8842e");
    var out = { g: g, leaf: leaf, leafWrap: leafWrap, inside: inside, cx: cx, base: base, w: w, h: h };
    if (o.light) {
      var under = R(g, lx - 6, base - 8, w + 12, 10, "#fff2c8", { filter: S.blur(3) });
      out.gapUnder = under;
    }
    if (o.open) S.svgMove(leafWrap, o.open.at, o.open.dur || 0.8, { sx: 1, sy: 1 }, { sx: o.open.to === undefined ? 0.2 : o.open.to, sy: 1 },
      o.open.ease || "power2.inOut", [hingeRight ? lx + w : lx, base]);
    return out;
  });

  /** a small window with a blue wooden grille: cx, y (bottom), w, h */
  K.piece("libWindow", function (S, o) {
    var g = G(S.L(o.layer || "near")), cx = o.cx, b = o.y, w = o.w || 120, h = o.h || 150;
    Pa(g, archD(cx, b + 10, w + 30, h + 26), C.wallSh);
    Pa(g, archD(cx, b, w, h), o.dark === false ? "#fff3d0" : "#24303f");
    for (var i = 1; i < 4; i++) R(g, cx - w / 2 + i * w / 4 - 3, b - h, 6, h, C.blue);
    R(g, cx - w / 2, b - h * 0.45, w, 6, C.blue);
    R(g, cx - w / 2 - 18, b, w + 36, 12, C.wallLit); R(g, cx - w / 2 - 18, b + 10, w + 36, 5, C.wallDeep);
    if (o.shutters) {   // open shutters on both sides
      R(g, cx - w / 2 - 14 - w * 0.48, b - h + 18, w * 0.48, h - 18, C.blue, { rx: 3 });
      R(g, cx + w / 2 + 14, b - h + 18, w * 0.48, h - 18, C.blue, { rx: 3 });
      for (var j = 0; j < 6; j++) {
        R(g, cx - w / 2 - 8 - w * 0.48, b - h + 30 + j * (h - 40) / 6, w * 0.48 - 12, 4, C.blueD);
        R(g, cx + w / 2 + 20, b - h + 30 + j * (h - 40) / 6, w * 0.48 - 12, 4, C.blueD);
      }
    }
    return { g: g };
  });

  /** a whitewashed house front along a lane: x (left), base, w, h, door: {at: share, w, h}, windows: [share…] */
  K.piece("libHouse", function (S, o) {
    var layer = o.layer || "near", g = G(S.L(layer)), x = o.x, base = o.base, w = o.w, h = o.h, tone = o.tone || 0;
    var wall = tone ? K.mix(C.wall, o.haze || "#cfdde8", tone) : C.wall;
    var sh = tone ? K.mix(C.wallSh, o.haze || "#cfdde8", tone) : C.wallSh;
    R(g, x, base - h, w, h, grad(S, [[0, wall], [0.75, wall], [1, sh]], 0, base - h, 0, base));
    // soft rounded parapet and a lime edge
    Pa(g, "M" + x + " " + (base - h) + "q" + (w * 0.5) + " -16 " + w + " 0Z", wall);
    R(g, x, base - h + 6, w, 4, sh, { opacity: 0.7 });
    if (!o.flat) {
      R(g, x + w - 10, base - h, 10, h, sh, { opacity: 0.55 });   // the corner in shade
      if (tone < 0.5 && o.tiles !== false) tiles(S, g, x, x + w, base - 70, 46);
      if (o.spout) { R(g, x + w * o.spout - 6, base - h + 30, 44, 10, C.wood); }
    }
    var out = { g: g, doors: [], windows: [] };
    if (o.door) {
      var dcx = x + w * (o.door.at === undefined ? 0.5 : o.door.at);
      out.doors.push(S.libDoor({ layer: layer, cx: dcx, base: base, w: o.door.w || 170, h: o.door.h || 300 }));
      if (tone) out.doors[0].g.style.opacity = 1 - tone * 0.5;
    }
    (o.windows || []).forEach(function (wv) {
      var wo = typeof wv === "object" ? wv : { at: wv };
      out.windows.push(S.libWindow({ layer: layer, cx: x + w * wo.at, y: base - h * (wo.y || 0.55), w: wo.w || 90, h: wo.h || 120, shutters: wo.shutters }));
    });
    return out;
  });

  /** cobbled ground: y top, to the bottom of the frame */
  K.piece("cobbles", function (S, o) {
    var g = G(S.L(o.layer || "ground")), y = o.y, x0 = S.span[0] - 300, x1 = S.span[1] + 300, r = S.rng(o.seed || 7);
    R(g, x0, y, x1 - x0, S.H - y + 600, grad(S, [[0, C.cobD], [0.25, C.cob], [1, C.cobL]], 0, y, 0, S.H));
    var row = 0;
    for (var yy = y + 10; yy < S.H + 400; yy += 18 + row * 5, row++) {
      var sz = 26 + row * 9, off = (row % 2) * sz * 0.5;
      for (var xx = x0 + off; xx < x1; xx += sz * 1.05) {
        var jx = (r() - 0.5) * 6, jy = (r() - 0.5) * 4;
        El(g, xx + jx, yy + jy + sz * 0.18, sz * 0.46, sz * 0.2, r() > 0.5 ? C.cobD : "#c9b28b", { opacity: 0.45 });
      }
    }
    if (o.edge !== false) R(g, x0, y - 3, x1 - x0, 8, C.wallDeep, { opacity: 0.5 });
    return { g: g };
  });

  /** a Libyan floor mattress (مطرح) with a pillow: x (left), y (floor), w → {top} */
  K.piece("mattress", function (S, o) {
    var g = G(S.L(o.layer || "ground")), x = o.x, y = o.y, w = o.w || 460, th = o.th || 34;
    El(g, x + w / 2, y + 4, w * 0.54, 14, "#000", { opacity: 0.18, filter: S.blur(6) });
    R(g, x, y - th, w, th, o.color || C.mat, { rx: 14 });
    R(g, x + 6, y - th + 6, w - 12, 5, o.color2 || C.mat2, { rx: 2, opacity: 0.85 });
    R(g, x + 6, y - 12, w - 12, 4, o.color2 || C.mat2, { rx: 2, opacity: 0.7 });
    for (var i = 0; i < Math.floor(w / 60); i++) Pa(g, "M" + (x + 30 + i * 60) + " " + (y - th / 2 - 8) + "l8 8l-8 8l-8 -8Z", o.color2 || C.mat2, { opacity: 0.8 });
    if (o.pillow !== false) {
      var px = o.pillowLeft === false ? x + w - 70 : x + 70;
      El(g, px, y - th - 14, 62, 20, C.pillow);
      Pa(g, "M" + (px - 54) + " " + (y - th - 14) + "q54 -10 108 0", "none", { stroke: "#d8c8aa", "stroke-width": 3 });
    }
    return { g: g, top: y - th };
  });

  /** Fudool asleep: a curled ginger cat seen from the side. x, y (floor), s (scale), breathe: [t0, t1] */
  K.piece("catSleep", function (S, o) {
    var g = G(S.L(o.layer || "actors")), outer = G(g), body = G(outer, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (o.s || 1) + ")" });
    El(body, 0, 2, 92, 12, "#000", { opacity: 0.18, filter: S.blur(5) });
    var breath = G(body);
    Pa(breath, "M-80 0C-92 -50 -40 -86 10 -80C60 -76 92 -48 86 -8C84 0 -80 0 -80 0Z", C.fud);
    Pa(breath, "M-40 -6C-30 -30 10 -36 40 -22C30 -4 -10 -2 -40 -6Z", C.fudL, { opacity: 0.85 });
    [-30, 0, 30].forEach(function (sx) { Pa(breath, "M" + sx + " -78q6 14 0 26", "none", { stroke: C.fudD, "stroke-width": 7, "stroke-linecap": "round" }); });
    // head tucked on the right
    var head = G(breath);
    El(head, 70, -30, 40, 34, C.fud);
    Pa(head, "M44 -50L52 -86L74 -58Z", C.fud); Pa(head, "M80 -60L100 -88L104 -50Z", C.fud);
    Pa(head, "M52 -56L56 -76L68 -60Z", "#f2a7a0");
    Pa(head, "M58 -30q10 6 20 0", "none", { stroke: "#2b1a0f", "stroke-width": 4, "stroke-linecap": "round" });
    Pa(head, "M86 -32q8 5 14 0", "none", { stroke: "#2b1a0f", "stroke-width": 4, "stroke-linecap": "round" });
    Pa(head, "M92 -20l6 4l-8 2Z", "#d9706a");
    // tail around the front
    Pa(breath, "M-78 -6C-96 10 -40 22 30 12", "none", { stroke: C.fud, "stroke-width": 20, "stroke-linecap": "round" });
    Pa(breath, "M18 14C26 13 32 11 36 9", "none", { stroke: C.fudD, "stroke-width": 20, "stroke-linecap": "round" });
    if (o.breathe) S.wave(breath, "scaleY", 1, 0.035, 2.2, 0, o.breathe[0], o.breathe[1], { svgOrigin: "0 0" });
    return { g: g, outer: outer, head: head, breath: breath };
  });

  /** Fudool sitting up, front view (the channel's mascot), x, y (floor), s */
  K.piece("catSit", function (S, o) {
    var g = G(S.L(o.layer || "actors")), outer = G(g), b = G(outer, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (o.s || 1) + ")" });
    El(b, 0, 0, 80, 12, "#000", { opacity: 0.2, filter: S.blur(5) });
    var tail = G(b); Pa(tail, "M40 -10C110 -10 120 -80 90 -110", "none", { stroke: C.fud, "stroke-width": 18, "stroke-linecap": "round" });
    Pa(b, "M-60 0C-70 -80 -40 -130 0 -130C40 -130 70 -80 60 0Z", C.fud);
    Pa(b, "M-30 0C-34 -50 -18 -86 0 -86C18 -86 34 -50 30 0Z", C.fudL);
    El(b, -26, -4, 18, 10, C.fud); El(b, 26, -4, 18, 10, C.fud);
    var head = G(b);
    El(head, 0, -160, 62, 54, C.fud);
    var earL = G(head), earR = G(head);
    Pa(earL, "M-56 -170L-50 -232L-14 -200Z", C.fud); Pa(earL, "M-46 -184L-44 -218L-24 -200Z", "#f2a7a0");
    Pa(earR, "M56 -170L50 -232L14 -200Z", C.fud); Pa(earR, "M46 -184L44 -218L24 -200Z", "#f2a7a0");
    [-14, 0, 14].forEach(function (sx) { Pa(head, "M" + sx + " -210l" + (sx * 0.15) + " 20", "none", { stroke: C.fudD, "stroke-width": 5, "stroke-linecap": "round" }); });
    var eyes = G(head);
    El(eyes, -22, -162, 9, 12, "#2b1a0f"); El(eyes, 22, -162, 9, 12, "#2b1a0f");
    Ci(eyes, -19, -166, 3.4, "#fff6e6"); Ci(eyes, 25, -166, 3.4, "#fff6e6");
    Pa(head, "M-7 -142L7 -142L0 -134Z", "#d9706a");
    Pa(head, "M0 -134c-3 8 -10 9 -14 5M0 -134c3 8 10 9 14 5", "none", { stroke: "#7a3d1c", "stroke-width": 3.5, "stroke-linecap": "round" });
    Pa(head, "M-30 -140L-74 -146M-30 -134L-72 -128M30 -140L74 -146M30 -134L72 -128", "none", { stroke: "#fff3df", "stroke-width": 2.4, "stroke-linecap": "round" });
    return { g: g, outer: outer, head: head, eyes: eyes, earL: earL, earR: earR, tail: tail, x: o.x, y: o.y, s: o.s || 1 };
  });

  /** a fig tree with a wide shade: x, y (ground), h */
  K.piece("figTree", function (S, o) {
    var g = G(S.L(o.layer || "near")), x = o.x, y = o.y, h = o.h || 620, r = S.rng(o.seed || 21);
    El(g, x, y + 10, h * 0.62, 34, "#3c3a5a", { opacity: 0.22, filter: S.blur(10) });
    Pa(g, "M" + (x - 26) + " " + y + "C" + (x - 20) + " " + (y - h * 0.3) + " " + (x - 50) + " " + (y - h * 0.5) + " " + (x - 30) + " " + (y - h * 0.62) +
      "L" + (x + 4) + " " + (y - h * 0.6) + "C" + (x + 10) + " " + (y - h * 0.4) + " " + (x + 30) + " " + (y - h * 0.25) + " " + (x + 26) + " " + y + "Z", C.trunk);
    Pa(g, "M" + x + " " + (y - h * 0.45) + "C" + (x + 60) + " " + (y - h * 0.55) + " " + (x + 120) + " " + (y - h * 0.6) + " " + (x + 160) + " " + (y - h * 0.72), "none", { stroke: C.trunk, "stroke-width": 16, "stroke-linecap": "round" });
    var crown = G(g);
    for (var i = 0; i < 26; i++) {
      var a = r() * Math.PI * 2, d = Math.sqrt(r()), cx = x + Math.cos(a) * h * 0.42 * d + 30, cy = y - h * 0.74 + Math.sin(a) * h * 0.22 * d;
      var s = 60 + r() * 50, c = r() < 0.3 ? C.leafD : r() < 0.7 ? C.leaf : C.leafL;
      Pa(crown, "M" + cx + " " + (cy - s * 0.6) + "C" + (cx + s * 0.7) + " " + (cy - s * 0.5) + " " + (cx + s * 0.6) + " " + (cy + s * 0.4) + " " + cx + " " + (cy + s * 0.5) +
        "C" + (cx - s * 0.6) + " " + (cy + s * 0.4) + " " + (cx - s * 0.7) + " " + (cy - s * 0.5) + " " + cx + " " + (cy - s * 0.6) + "Z", c);
    }
    if (o.sway !== false) S.wave(crown, "rotation", 0, 0.8, 3.4, 0.2, o.t0 || 0, o.t1, { svgOrigin: x + " " + (y - h * 0.5) });
    return { g: g, crown: crown };
  });

  // ---------- held things ----------
  /** a walking stick with a crook at the top: drawn upright around the grip */
  K.held = K.held || {};
  K.drawStick = function (len, color) {
    return function (g, fig) {
      var H = fig.H, L = len || 0.5, c = color || C.wood;
      E("path", { d: "M0 " + (-H * 0.05) + "L0 " + (H * L), fill: "none", stroke: c, "stroke-width": Math.max(5, H * 0.016), "stroke-linecap": "round" }, g);
      E("path", { d: "M0 " + (-H * 0.05) + "c0 -" + (H * 0.05) + " " + (H * 0.07) + " -" + (H * 0.05) + " " + (H * 0.07) + " -" + (H * 0.005), fill: "none", stroke: c, "stroke-width": Math.max(5, H * 0.016), "stroke-linecap": "round" }, g);
    };
  };
  K.drawMelon = function (g, fig) {
    var H = fig.H, rx = H * 0.1, ry = H * 0.078;
    E("ellipse", { cx: 0, cy: ry * 0.55, rx: rx, ry: ry, fill: C.melon }, g);
    for (var i = -2; i <= 2; i++) E("path", { d: "M" + (i * rx * 0.36) + " " + (ry * 0.55 - ry * 0.95) + "q" + (i * rx * 0.12) + " " + ry + " 0 " + (ry * 1.9), fill: "none", stroke: C.melonD, "stroke-width": H * 0.012 }, g);
    E("ellipse", { cx: -rx * 0.35, cy: ry * 0.1, rx: rx * 0.28, ry: ry * 0.18, fill: C.melonL, opacity: 0.55 }, g);
  };
})(window.Khaam);
