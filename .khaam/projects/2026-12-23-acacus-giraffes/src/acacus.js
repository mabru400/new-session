/* «دفتر فضول» – زرافات أكاكوس: pieces drawn in code (ours) for a Khaam stage.
   The sandstone wall and its ochre paintings (rock-art figures, never copies of real panels), the Acacus towers
   and the arch, a coloured giraffe and elephant that walk, acacias, grass, and the Libya outline for the notebook.
   Figures are drawn in local units: feet on y = 0, facing left; the caller places and scales them.
   People in the paintings are rock-art silhouettes: a round head with nothing on it. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var A = K.ACA = {
    rock: "#b06b42", rockD: "#8a4b2c", rockDD: "#5e301c", rockL: "#d08e5c", rockXL: "#e7b07a",
    ochre: "#8e2e1b", ochreL: "#a8462a", paintW: "#eadcc2",
    gir: "#e2a65a", girL: "#f3d6a0", girP: "#8f4f26", girD: "#6c3a1c",
    ele: "#8f8a84", eleD: "#6d6863", eleL: "#aaa59e",
    leaf: "#5f8f3c", leafD: "#40692a", leafL: "#86b356", trunk: "#6b4a30",
    lake: "#3f8fb4", lakeD: "#25668e", lakeL: "#8fcbe2"
  };
  function sw(g, d, w, col, extra) {
    var a = { stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, k;
    for (k in extra || {}) a[k] = extra[k];
    return Pa(g, d, "none", a);
  }
  function place(parent, x, y, s, facing) {
    var outer = G(parent), mv = G(outer, { transform: "translate(" + x + " " + y + ")" });
    var inner = G(mv, { transform: "scale(" + (facing === "right" ? -s : s) + " " + s + ")" });
    return { outer: outer, mv: mv, g: inner };
  }

  // ---------- the paint look: rough edges and small eroded spots (a static filter) ----------
  K.paintFX = function (S, seed) {
    if (S._paintFX) return S._paintFX;
    var id = S.id("paint"), f = E("filter", { id: id, x: "-10%", y: "-10%", width: "120%", height: "120%" }, S.defs);
    E("feTurbulence", { type: "fractalNoise", baseFrequency: "0.04", numOctaves: "2", seed: String(seed || 7), result: "n" }, f);
    E("feDisplacementMap", { "in": "SourceGraphic", in2: "n", scale: "7", xChannelSelector: "R", yChannelSelector: "G", result: "d" }, f);
    E("feTurbulence", { type: "fractalNoise", baseFrequency: "0.55", numOctaves: "1", seed: String((seed || 7) + 3), result: "sp" }, f);
    E("feColorMatrix", { "in": "sp", type: "matrix", values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05", result: "spA" }, f);
    E("feComposite", { "in": "d", in2: "spA", operator: "in" }, f);
    S._paintFX = "url(#" + id + ")";
    return S._paintFX;
  };

  // ---------- the sandstone wall: strata, blotches, varnish streaks, cracks ----------
  K.rockWall = function (S, g, x0, y0, w, h, seed, o) {
    o = o || {};
    var r = S.rng(seed || 1), gr = H.G(g);
    R(gr, x0, y0, w, h, H.grad(S, [[0, o.top || "#b97b4e"], [0.45, o.mid || "#a9663f"], [1, o.bottom || "#8c4f2f"]], 0, y0, 0, y0 + h));
    var i, k, y, d;
    // soft blotches, light and dark
    for (i = 0; i < 70; i++) El(gr, x0 + r() * w, y0 + r() * h, 60 + r() * 220, 30 + r() * 120, r() < 0.5 ? "#d9a170" : "#6e3a22", { opacity: +(0.06 + r() * 0.1).toFixed(2), filter: S.blur(14) });
    // strata: gentle wavy bands across the wall
    for (i = 0; i < 16; i++) {
      y = y0 + (i + r() * 0.6) * (h / 16); d = "M" + (x0 - 20) + " " + y.toFixed(1);
      for (k = x0 - 20; k < x0 + w + 40; k += 160) d += "q80 " + ((r() - 0.5) * 26).toFixed(1) + " 160 0";
      sw(gr, d, 2 + r() * 5, r() < 0.55 ? "#e2ad7c" : "#5e301c", { opacity: +(0.12 + r() * 0.12).toFixed(2) });
    }
    // desert varnish: dark streaks running down from the top
    for (i = 0; i < 22; i++) {
      var vx = x0 + r() * w, vw = 14 + r() * 50, vh = 120 + r() * 520;
      var vg = E("linearGradient", { id: S.id("vn"), x1: 0, y1: 0, x2: 0, y2: 1 }, S.defs);
      E("stop", { offset: 0, "stop-color": "#3a1d10", "stop-opacity": 0.5 }, vg); E("stop", { offset: 1, "stop-color": "#3a1d10", "stop-opacity": 0 }, vg);
      R(gr, vx, y0 - 10, vw, vh, "url(#" + vg.id + ")", { opacity: +(0.25 + r() * 0.3).toFixed(2), rx: vw / 2 });
    }
    // cracks
    for (i = 0; i < 9; i++) {
      var cx = x0 + r() * w, cy = y0 + r() * h; d = "M" + cx.toFixed(1) + " " + cy.toFixed(1);
      for (k = 0; k < 6; k++) { cx += (r() - 0.5) * 70; cy += 30 + r() * 60; d += "L" + cx.toFixed(1) + " " + cy.toFixed(1); }
      sw(gr, d, 2.5, "#4a2516", { opacity: 0.5 });
      sw(gr, d, 1.5, "#e2ad7c", { opacity: 0.35, transform: "translate(2 1)" });
    }
    // small pits
    for (i = 0; i < 160; i++) Ci(gr, x0 + r() * w, y0 + r() * h, 1 + r() * 3, r() < 0.5 ? "#5a2c18" : "#e6b383", { opacity: +(0.2 + r() * 0.3).toFixed(2) });
    return gr;
  };

  // ---------- rock-art figures (ochre on stone), local units, feet at y = 0, facing left ----------
  var ART = {
    giraffe: function (g, c, w) {
      Pa(g, "M80 -205C60 -215 20 -222 -40 -228L-108 -352C-112 -366 -120 -378 -132 -386L-150 -392Q-172 -390 -190 -372L-191 -362Q-172 -358 -150 -358L-122 -348L-72 -214C-82 -194 -84 -170 -76 -152L72 -150C88 -160 90 -190 80 -205Z", c);
      sw(g, "M-140 -388L-136 -412M-152 -390L-155 -410", 7, c);
      sw(g, "M-60 -158L-64 -80L-60 0M-40 -156L-36 -78L-42 0M50 -152L58 -80L52 0M68 -155L72 -78L66 0", 12, c);
      sw(g, "M80 -200Q96 -170 92 -132", 5, c); El(g, 92, -124, 6, 12, c);
      [[-30, -200, 13], [5, -195, 15], [40, -188, 12], [-55, -255, 9], [-78, -295, 8], [-96, -330, 6], [20, -168, 10], [-15, -168, 9], [60, -175, 8]].forEach(function (p) {
        sw(g, "M" + (p[0] - p[2]) + " " + p[1] + "a" + p[2] + " " + (p[2] * 0.8) + " 0 1 0 " + (p[2] * 2) + " 0a" + p[2] + " " + (p[2] * 0.8) + " 0 1 0 " + (-p[2] * 2) + " 0", 3, w, { opacity: 0.55 });
      });
    },
    elephant: function (g, c, w) {
      Pa(g, "M118 -150C125 -215 85 -262 0 -266C-70 -268 -120 -245 -140 -205C-165 -190 -178 -160 -180 -128C-183 -85 -192 -40 -205 -10L-188 -2C-172 -40 -160 -85 -150 -118L-125 -112L-122 0L-88 0L-86 -100L-60 -98L-58 0L-26 0L-28 -100L40 -102L42 0L74 0L76 -104L88 -106L90 0L120 0Z", c);
      sw(g, "M-130 -205a38 48 0 1 0 0.1 0", 5, w, { opacity: 0.6 });
      sw(g, "M-158 -122Q-176 -92 -148 -78", 7, w, { opacity: 0.85 });
      sw(g, "M118 -165Q134 -122 126 -90", 5, c);
    },
    ostrich: function (g, c) {
      Pa(g, "M60 -160C70 -185 40 -200 0 -198C-30 -196 -50 -180 -52 -160C-50 -135 -20 -118 20 -120C45 -122 62 -140 60 -160Z", c);
      Pa(g, "M56 -178Q92 -198 98 -160Q82 -146 58 -150Z", c);
      sw(g, "M-40 -180C-50 -220 -58 -260 -58 -292", 9, c);
      El(g, -64, -298, 13, 9, c); sw(g, "M-74 -298L-92 -293", 5, c);
      sw(g, "M-5 -125L-15 -65L-24 0M18 -125L24 -62L32 0", 7, c);
    },
    hunter: function (g, c) {
      Ci(g, 0, -192, 14, c);
      sw(g, "M0 -176L2 -100M2 -100L-28 -46L-38 0M2 -100L26 -50L42 0M0 -160L-40 -142L-64 -150M0 -160L-34 -150", 11, c);
      sw(g, "M-62 -206Q-104 -150 -62 -94", 5, c); sw(g, "M-62 -206L-62 -94", 2, c);
      sw(g, "M-34 -150L-118 -152", 3, c); Pa(g, "M-118 -152l10 -7l0 14Z", c);
    },
    dancer: function (g, c) {
      Ci(g, 0, -194, 14, c);
      sw(g, "M0 -178L0 -104M0 -164L-30 -186L-38 -224M0 -164L30 -184L40 -220M0 -104L-26 -62L-12 0M0 -104L24 -64L32 -6", 11, c);
      Pa(g, "M-22 -112L22 -112L30 -82L-30 -82Z", c);
    },
    herder: function (g, c) {
      Ci(g, 0, -194, 14, c);
      sw(g, "M0 -178L0 -104M0 -104L-16 -50L-20 0M0 -104L14 -52L20 0M0 -162L-34 -132", 11, c);
      sw(g, "M-36 -212L-34 0", 5, c);
    },
    cow: function (g, c, w) {
      Pa(g, "M90 -160C95 -190 70 -200 30 -200L-70 -198C-95 -197 -105 -185 -108 -170L-140 -165C-158 -160 -160 -140 -148 -132L-115 -130C-105 -120 -95 -110 -85 -108L80 -110C92 -120 92 -140 90 -160Z", c);
      sw(g, "M-75 -110L-78 0M-52 -110L-50 0M55 -112L58 0M75 -112L80 0", 10, c);
      sw(g, "M-128 -170C-142 -200 -124 -226 -102 -234M-122 -168C-110 -200 -94 -210 -78 -210", 6, c);
      sw(g, "M90 -165Q106 -122 98 -80", 5, c);
      [[-40, -165, 22, 14], [30, -150, 26, 18], [70, -178, 12, 10]].forEach(function (p) { El(g, p[0], p[1], p[2], p[3], w, { opacity: 0.85 }); });
    },
    horse: function (g, c) {
      Pa(g, "M100 -170C110 -195 80 -205 40 -205L-60 -205C-80 -210 -95 -226 -110 -250L-140 -256L-152 -240L-122 -222C-110 -205 -100 -190 -85 -180L70 -165C88 -160 98 -165 100 -170Z", c);
      sw(g, "M-80 -182L-150 -140M-68 -180L-142 -152M70 -168L150 -128M82 -170L160 -142", 9, c);
      sw(g, "M100 -188Q132 -194 154 -176", 8, c);
      // the rider
      Ci(g, -18, -282, 13, c);
      sw(g, "M-16 -268L-10 -212M-14 -252L-62 -232M-10 -214L-24 -176", 10, c);
      sw(g, "M-62 -232L-120 -300", 4, c);
    },
    camel: function (g, c) {
      Pa(g, "M110 -200C115 -235 90 -250 60 -255C40 -300 -10 -305 -30 -260C-55 -255 -70 -245 -80 -235C-110 -230 -125 -250 -135 -282L-162 -288L-166 -272L-142 -262C-130 -228 -110 -205 -80 -195L100 -190C108 -192 110 -196 110 -200Z", c);
      sw(g, "M-60 -195L-64 -100L-58 0M-36 -195L-30 0M70 -192L76 -100L72 0M95 -192L100 0", 9, c);
      sw(g, "M110 -210Q124 -180 118 -150", 5, c);
      Ci(g, 18, -332, 12, c);
      sw(g, "M18 -318L16 -282M16 -306L-14 -290", 9, c);
    }
  };
  /** a painted figure: K.rockArt(S, parent, kind, x, y, s, {facing, color, white, filter}) → {outer, mv, g} */
  K.rockArt = function (S, parent, kind, x, y, s, o) {
    o = o || {};
    var p = place(parent, x, y, s || 1, o.facing);
    if (o.filter !== false) p.g.setAttribute("filter", o.filter || K.paintFX(S));
    p.g.setAttribute("opacity", o.opacity === undefined ? 0.88 : o.opacity);
    ART[kind](p.g, o.color || A.ochre, o.white || A.paintW);
    return p;
  };

  // ---------- a coloured giraffe (side view, facing left; legs and neck move) ----------
  K.giraffe = function (S, parent, x, y, s, o) {
    o = o || {};
    var p = place(parent, x, y, s || 1, o.facing), g = p.g, legs = [];
    El(g, 0, 4, 120, 14, "#000", { opacity: 0.22, filter: S.blur(6) });
    function leg(hx, hy, far) {
      var lg = G(g), col = far ? A.girD : A.gir;
      Pa(lg, "M" + (hx - 9) + " " + hy + "L" + (hx - 6) + " " + (hy + 70) + "L" + (hx - 4) + " " + (-10) + "L" + (hx + 4) + " " + (-10) + "L" + (hx + 6) + " " + (hy + 70) + "L" + (hx + 9) + " " + hy + "Z", col);
      El(lg, hx - 2, hy + 72, 7, 8, far ? "#5a2f15" : A.girP);
      R(lg, hx - 6, -12, 12, 12, "#3a2214", { rx: 3 });
      lg._hip = (hx) + " " + hy; legs.push(lg); return lg;
    }
    leg(-46, -150, true); leg(58, -150, true);
    var body = "M80 -205C60 -217 20 -224 -40 -228C-62 -228 -78 -214 -80 -192C-82 -172 -78 -158 -66 -150C-20 -140 30 -140 70 -148C88 -156 90 -186 80 -205Z";
    var cid = S.id("gb"), cp = E("clipPath", { id: cid }, S.defs); Pa(cp, body, "#000");
    Pa(g, body, A.gir);
    var pt = G(g, { "clip-path": "url(#" + cid + ")" }), r = S.rng(o.seed || 3);
    for (var i = 0; i < 16; i++) {
      var cx = -70 + (i % 6) * 30 + r() * 10, cy = -222 + Math.floor(i / 6) * 28 + r() * 8, rr = 11 + r() * 5;
      Pa(pt, "M" + (cx - rr) + " " + cy + "l" + (rr * 0.7) + " " + (-rr * 0.8) + "l" + (rr * 0.9) + " " + (rr * 0.1) + "l" + (rr * 0.5) + " " + (rr * 0.9) + "l" + (-rr * 0.8) + " " + (rr * 0.7) + "l" + (-rr * 1.0) + " " + (-rr * 0.2) + "Z", A.girP, { opacity: 0.95 });
    }
    Pa(g, "M-70 -156C-20 -146 30 -146 70 -152", "none", { stroke: A.girL, "stroke-width": 8, opacity: 0.6, "stroke-linecap": "round" });
    var tail = G(g); sw(tail, "M80 -198Q96 -168 92 -128", 5, A.girD); El(tail, 92, -120, 6, 12, "#3a2214");
    tail._root = "80 -198";
    leg(-66, -150, false); leg(42, -150, false);
    // the neck and head, turning about the shoulder
    var neck = G(g);
    var nk = "M-40 -226L-108 -350C-112 -364 -120 -376 -132 -384L-150 -390Q-172 -388 -190 -372L-190 -362Q-172 -356 -150 -356L-124 -346L-72 -212Z";
    var nid = S.id("gn"), np = E("clipPath", { id: nid }, S.defs); Pa(np, nk, "#000");
    Pa(neck, nk, A.gir);
    var npt = G(neck, { "clip-path": "url(#" + nid + ")" });
    [[-70, -250], [-82, -280], [-94, -306], [-62, -228], [-104, -330], [-78, -258]].forEach(function (q, j) {
      Pa(npt, "M" + q[0] + " " + q[1] + "l10 -9l11 4l2 12l-10 7l-12 -4Z", A.girP, { opacity: 0.95, transform: "translate(" + (j % 2 ? 6 : -4) + " 0)" });
    });
    sw(neck, "M-44 -226L-110 -346", 7, A.girD, { opacity: 0.8 });   // the mane
    sw(neck, "M-140 -388L-137 -410M-152 -388L-156 -408", 6, A.girD); Ci(neck, -137, -411, 4, "#3a2214"); Ci(neck, -156, -409, 4, "#3a2214");
    El(neck, -126, -384, 9, 5, A.girD, { transform: "rotate(-25 -126 -384)" });
    Ci(neck, -158, -376, 4, "#24140a"); Ci(neck, -159, -377, 1.4, "#fff3dc");
    El(neck, -184, -366, 9, 7, A.girD, { opacity: 0.8 });
    neck._root = "-58 -220";
    return { outer: p.outer, mv: p.mv, g: g, legs: legs, neck: neck, tail: tail };
  };
  /** a walk: legs swing in pairs (far front with near hind), the neck bobs; from t0 to t1 */
  K.walkLegs = function (S, a, t0, t1, period, amp) {
    period = period || 1.0; amp = amp === undefined ? 13 : amp;
    var ph = [0, 0.5, 0.5, 0];
    a.legs.forEach(function (lg, i) { S.wave(lg, "rotation", 0, amp, period, ph[i], t0, t1, { svgOrigin: lg._hip }); });
    if (a.neck) S.wave(a.neck, "rotation", 0, 2.2, period / 2, 0.1, t0, t1, { svgOrigin: a.neck._root });
  };

  // ---------- a coloured elephant (side view, facing left) ----------
  K.elephant = function (S, parent, x, y, s, o) {
    o = o || {};
    var p = place(parent, x, y, s || 1, o.facing), g = p.g, legs = [];
    El(g, 0, 4, 150, 16, "#000", { opacity: 0.22, filter: S.blur(6) });
    function leg(cx, far) {
      var lg = G(g), col = far ? A.eleD : A.ele;
      Pa(lg, "M" + (cx - 20) + " -130L" + (cx - 18) + " -6Q" + cx + " 2 " + (cx + 18) + " -6L" + (cx + 20) + " -130Z", col);
      [-10, 0, 10].forEach(function (dx) { El(lg, cx + dx, -5, 5, 3.5, "#d8d2c6", { opacity: 0.8 }); });
      lg._hip = cx + " -120"; legs.push(lg); return lg;
    }
    leg(-70, true); leg(60, true);
    var tail = G(g); sw(tail, "M118 -170Q136 -128 128 -96", 6, A.eleD); tail._root = "118 -170";
    Pa(g, "M120 -150C126 -216 86 -262 0 -266C-74 -268 -122 -244 -138 -200C-150 -170 -146 -134 -126 -118C-80 -100 60 -100 110 -116C118 -126 120 -138 120 -150Z", A.ele);
    Pa(g, "M-110 -122C-60 -108 50 -108 108 -122", "none", { stroke: A.eleD, "stroke-width": 10, opacity: 0.35, "stroke-linecap": "round" });
    sw(g, "M-20 -250C30 -258 80 -240 100 -200", 6, A.eleL, { opacity: 0.45 });
    leg(-100, false); leg(30, false);
    var head = G(g);
    var trunk = G(head);
    Pa(trunk, "M-150 -170C-176 -150 -182 -110 -186 -70C-188 -40 -196 -20 -206 -8L-190 -2C-178 -18 -170 -40 -166 -70C-162 -105 -156 -130 -132 -150Z", A.ele);
    for (var i = 0; i < 6; i++) sw(trunk, "M" + (-178 + i * 1.2) + " " + (-130 + i * 18) + "l14 2", 2.5, A.eleD, { opacity: 0.6 });
    trunk._root = "-148 -165";
    Pa(head, "M-118 -236C-150 -232 -176 -206 -176 -168C-176 -140 -160 -126 -140 -130C-128 -150 -110 -170 -100 -200Z", A.ele);
    var ear = G(head);
    Pa(ear, "M-112 -232C-80 -246 -44 -232 -40 -196C-36 -160 -60 -132 -96 -130C-110 -150 -116 -190 -112 -232Z", A.eleD);
    Pa(ear, "M-104 -222C-82 -230 -58 -218 -56 -194C-54 -168 -70 -148 -92 -146", "none", { stroke: A.ele, "stroke-width": 4, opacity: 0.6 });
    ear._root = "-108 -226";
    sw(head, "M-160 -132Q-182 -104 -158 -86", 9, "#efe6d2");
    Ci(head, -150, -184, 4.5, "#1e1a16"); Ci(head, -151, -185, 1.5, "#f0ece4");
    return { outer: p.outer, mv: p.mv, g: g, legs: legs, trunk: trunk, ear: ear, tail: tail };
  };

  // ---------- plants ----------
  /** a flat-topped acacia: K.acacia(S, parent, x, y, h, seed) → {g, canopy, trunk} */
  K.acacia = function (S, parent, x, y, h, seed, o) {
    o = o || {};
    var r = S.rng(seed || 5), g = G(parent), trunk = G(g), canopy = G(g);
    var w = h * 1.25;
    Pa(trunk, "M" + (x - 8) + " " + y + "C" + (x - 6) + " " + (y - h * 0.4) + " " + (x - 20) + " " + (y - h * 0.6) + " " + (x - w * 0.3) + " " + (y - h * 0.82) + "L" + (x - w * 0.27) + " " + (y - h * 0.86) + "C" + (x - 6) + " " + (y - h * 0.66) + " " + (x + 2) + " " + (y - h * 0.55) + " " + (x + 6) + " " + (y - h * 0.5) + "C" + (x + 14) + " " + (y - h * 0.62) + " " + (x + w * 0.22) + " " + (y - h * 0.76) + " " + (x + w * 0.3) + " " + (y - h * 0.84) + "L" + (x + w * 0.33) + " " + (y - h * 0.8) + "C" + (x + 20) + " " + (y - h * 0.62) + " " + (x + 10) + " " + (y - h * 0.4) + " " + (x + 9) + " " + y + "Z", o.trunk || A.trunk);
    var cols = o.dry ? ["#9a7a52", "#7d5f3c", "#b49466"] : [A.leafD, A.leaf, A.leafL];
    El(canopy, x, y - h * 0.86, w * 0.55, h * 0.12, cols[0]);
    for (var i = 0; i < 7; i++) El(canopy, x - w * 0.42 + i * w * 0.14 + r() * 10, y - h * 0.9 - r() * h * 0.06, w * 0.13 + r() * w * 0.05, h * 0.07 + r() * h * 0.03, cols[1]);
    for (i = 0; i < 5; i++) El(canopy, x - w * 0.3 + i * w * 0.15, y - h * 0.95 - r() * 6, w * 0.08, h * 0.035, cols[2], { opacity: 0.85 });
    return { g: g, canopy: canopy, trunk: trunk };
  };
  /** grass tufts along y between x0 and x1: → the group (each tuft sways when given S.wave) */
  K.grassRow = function (S, parent, x0, x1, y, count, hgt, seed, cols) {
    var r = S.rng(seed || 9), g = G(parent), tufts = [];
    cols = cols || ["#4f7f33", "#6f9e43", "#8dbb58"];
    for (var i = 0; i < count; i++) {
      var x = x0 + (x1 - x0) * (i + r() * 0.8) / count, h = hgt * (0.6 + r() * 0.7), t = G(g), d = "";
      for (var k = 0; k < 5; k++) {
        var bx = x + (k - 2) * 7, tx = bx + (k - 2) * (5 + r() * 6), th = h * (0.6 + r() * 0.5);
        d += "M" + (bx - 4).toFixed(1) + " " + y + "Q" + (tx - 2).toFixed(1) + " " + (y - th * 0.6).toFixed(1) + " " + tx.toFixed(1) + " " + (y - th).toFixed(1) + "Q" + (tx + 1).toFixed(1) + " " + (y - th * 0.55).toFixed(1) + " " + (bx + 4).toFixed(1) + " " + y + "Z";
      }
      Pa(t, d, cols[Math.floor(r() * cols.length)]);
      t._root = x.toFixed(1) + " " + y; tufts.push(t);
    }
    g._tufts = tufts;
    return g;
  };

  // ---------- the Acacus: sandstone towers and the arch ----------
  /** a weathered sandstone tower: K.butte(parent, x (middle), base, w, h, seed, {lit, shade, rim, light: "left"|"right"}) */
  K.butte = function (S, parent, x, base, w, h, seed, o) {
    o = o || {};
    var r = S.rng(seed || 11), g = G(parent), i, n = 7, pts = [];
    var lx = x - w / 2, rx = x + w / 2, lightLeft = o.light !== "right";
    // the outline: a talus foot, steep fluted sides with a step or two, a rounded, bumpy crown
    pts.push([lx - w * 0.22, base + 4]);
    pts.push([lx - w * 0.06, base - h * 0.08]);
    for (i = 1; i <= n; i++) {
      var t = i / n, step = (i === 3 || i === 5) ? w * 0.05 : 0;
      pts.push([lx + w * 0.04 * Math.sin(t * 5 + r() * 2) + step + (r() - 0.5) * w * 0.05 + (t > 0.8 ? w * 0.12 * (t - 0.8) / 0.2 : 0), base - h * (0.08 + 0.86 * t)]);
    }
    var crown = 3 + Math.floor(r() * 2);
    for (i = 1; i < crown; i++) pts.push([lx + w * (0.12 + 0.76 * i / crown), base - h * (1.0 + (i % 2 ? 0.05 + r() * 0.05 : -0.02 + r() * 0.03))]);
    for (i = n; i >= 1; i--) {
      var t2 = i / n, step2 = (i === 2 || i === 4) ? -w * 0.05 : 0;
      pts.push([rx - w * 0.04 * Math.sin(t2 * 4.3 + r() * 2) + step2 + (r() - 0.5) * w * 0.05 - (t2 > 0.8 ? w * 0.12 * (t2 - 0.8) / 0.2 : 0), base - h * (0.06 + 0.86 * t2)]);
    }
    pts.push([rx + w * 0.06, base - h * 0.06]);
    pts.push([rx + w * 0.24, base + 4]);
    var d = K.smooth(pts, false) + "L" + (rx + w * 0.24).toFixed(1) + " " + (base + 600) + "L" + (lx - w * 0.22).toFixed(1) + " " + (base + 600) + "Z";
    var lit = o.lit || A.rock, shade = o.shade || A.rockD;
    var fill = lightLeft ? H.grad(S, [[0, lit], [0.45, lit], [0.62, shade], [1, shade]], lx, 0, rx, 0) : H.grad(S, [[0, shade], [0.38, shade], [0.55, lit], [1, lit]], lx, 0, rx, 0);
    var shape = Pa(g, d, fill);
    var cid = S.id("bt"), cp = E("clipPath", { id: cid }, S.defs); Pa(cp, d, "#000");
    var inG = G(g, { "clip-path": "url(#" + cid + ")" });
    // vertical flutes: narrow dark crevices that run down from the crown and taper out
    for (i = 0; i < 8; i++) {
      var fx = lx + w * (0.08 + 0.84 * (i + r() * 0.6) / 8), fy = base - h * (0.6 + r() * 0.4), fl = h * (0.35 + r() * 0.5), fw = Math.max(5, w * (0.012 + r() * 0.02)), bend = (r() - 0.5) * fw * 3;
      Pa(inG, "M" + fx.toFixed(1) + " " + fy.toFixed(1) + "Q" + (fx + fw + bend).toFixed(1) + " " + (fy + fl * 0.45).toFixed(1) + " " + (fx + bend * 0.5).toFixed(1) + " " + (fy + fl).toFixed(1) +
        "Q" + (fx - fw + bend).toFixed(1) + " " + (fy + fl * 0.45).toFixed(1) + " " + fx.toFixed(1) + " " + fy.toFixed(1) + "Z", A.rockDD, { opacity: (0.2 + r() * 0.16).toFixed(2) });
    }
    // bedding: soft horizontal bands and ledges
    for (i = 0; i < 6; i++) {
      var ly = base - h * (0.1 + i * 0.15 + r() * 0.04);
      R(inG, lx - w * 0.3, ly, w * 1.6, 3 + r() * 5, i % 2 ? A.rockXL : A.rockDD, { opacity: 0.2 });
    }
    // the talus foot, darker, with a few fallen blocks
    R(inG, lx - w * 0.3, base - h * 0.1, w * 1.6, h * 0.12, H.grad(S, [[0, "#000", 0], [1, "#2a1208", 0.35]], 0, base - h * 0.1, 0, base + 10));
    for (i = 0; i < 5; i++) El(g, lx - w * 0.1 + r() * w * 1.2, base - 4 + r() * 8, 10 + r() * 22, 6 + r() * 10, i % 2 ? shade : lit, { opacity: 0.95 });
    // the rim of light along the crown on the lit side
    var rimPts = pts.slice(lightLeft ? 2 : Math.floor(pts.length / 2), lightLeft ? Math.floor(pts.length / 2) + 2 : pts.length - 2);
    Pa(g, K.smooth(rimPts, false), "none", { stroke: o.rim || "#ffe0b0", "stroke-width": 3, opacity: 0.55, "stroke-linecap": "round" });
    return { g: g, shape: shape };
  };
  /** a natural arch: a heavy rock mass with an uneven hole through it (the sky shows through), its inner wall in shade */
  K.archRock = function (S, parent, x, base, w, h, o) {
    o = o || {};
    var g = G(parent), r = S.rng(o.seed || 17);
    var outerPts = [[x - w * 0.62, base + 4], [x - w * 0.5, base - h * 0.18], [x - w * 0.47, base - h * 0.45], [x - w * 0.38, base - h * 0.72], [x - w * 0.22, base - h * 0.9],
      [x - w * 0.02, base - h * 0.97], [x + w * 0.16, base - h * 1.0], [x + w * 0.3, base - h * 0.9], [x + w * 0.42, base - h * 0.74], [x + w * 0.46, base - h * 0.5],
      [x + w * 0.5, base - h * 0.22], [x + w * 0.64, base + 4]];
    outerPts = outerPts.map(function (p, i) { return i === 0 || i === outerPts.length - 1 ? p : [p[0] + (r() - 0.5) * w * 0.04, p[1] + (r() - 0.5) * h * 0.03]; });
    var outer = K.smooth(outerPts, false) + "L" + (x + w * 0.64) + " " + (base + 600) + "L" + (x - w * 0.62) + " " + (base + 600) + "Z";
    var holePts = [[x - w * 0.34, base + 10], [x - w * 0.33, base - h * 0.24], [x - w * 0.27, base - h * 0.5], [x - w * 0.12, base - h * 0.66], [x + w * 0.06, base - h * 0.68],
      [x + w * 0.21, base - h * 0.58], [x + w * 0.28, base - h * 0.34], [x + w * 0.29, base + 10]];
    var hole = K.smooth(holePts, false) + "Z";
    var lit = o.lit || A.rock, shade = o.shade || A.rockD;
    Pa(g, outer + hole, H.grad(S, [[0, lit], [0.5, lit], [0.75, shade], [1, shade]], x - w * 0.6, 0, x + w * 0.6, 0), { "fill-rule": "evenodd" });
    var cid = S.id("ar"), cp = E("clipPath", { id: cid }, S.defs); Pa(cp, outer + hole, "#000", { "clip-rule": "evenodd" });
    var inG = G(g, { "clip-path": "url(#" + cid + ")" });
    // the thickness of the arch: a shaded inner wall along the hole's left side and its top
    var inner = K.smooth(holePts.map(function (p, i) { return [p[0] - w * 0.06 + (i > 4 ? w * 0.03 : 0), p[1] - h * 0.05]; }), false);
    Pa(inG, inner, "none", { stroke: "#3a1a0e", "stroke-width": w * 0.09, opacity: 0.4, "stroke-linejoin": "round" });
    Pa(inG, K.smooth(holePts, false), "none", { stroke: A.rockDD, "stroke-width": 10, opacity: 0.55 });
    for (var i = 0; i < 7; i++) R(inG, x - w * 0.7, base - h * (0.1 + i * 0.13 + r() * 0.03), w * 1.4, 3 + r() * 4, i % 2 ? A.rockXL : A.rockDD, { opacity: 0.2 });
    for (i = 0; i < 8; i++) {
      var fx = x - w * 0.5 + r() * w, fy = base - h * (0.5 + r() * 0.45);
      Pa(inG, "M" + fx.toFixed(1) + " " + fy.toFixed(1) + "q" + ((r() - 0.5) * 16).toFixed(1) + " " + (h * 0.15).toFixed(1) + " 0 " + (h * 0.32).toFixed(1), "none", { stroke: A.rockDD, "stroke-width": 3 + r() * 4, opacity: 0.3 });
    }
    Pa(g, K.smooth(outerPts.slice(1, 7), false), "none", { stroke: o.rim || "#ffd9a8", "stroke-width": 4, opacity: 0.6, "stroke-linecap": "round" });
    return { g: g };
  };

  // ---------- Libya, for the notebook page (made from border points: x = 170 + (lon − 9.3)·41.25, y = 820 + (33.3 − lat)·41.25) ----------
  K.LIBYA_D = "M263 825 L294 839 L330 837 L375 847 L409 858 L420 884 L442 900 L471 907 L512 921 L554 940 L574 945 L595 935 L609 917 L614 890 L614 869 L636 851 L682 836 L719 842 L743 857 L775 870 L809 876 L824 890 L811 935 L816 989 L818 1286 L818 1369 L776 1369 L776 1389 L611 1307 L446 1226 L372 1261 L343 1241 L280 1223 L248 1199 L209 1179 L199 1146 L176 1113 L195 1080 L191 1039 L195 985 L197 948 L211 919 L236 898 L257 865 L263 825Z";
  K.LIBYA_AT = { ghat: [206, 1164], acacus: [226, 1142], tripoli: [330, 837] };
})(window.Khaam);
