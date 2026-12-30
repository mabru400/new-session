/* «دفتر فضول» – عيشة قنديشة: pieces drawn in code (ours), on a Khaam stage.
   S.qandisha({x, y, h, facing, layer, mono, glow, rim, hooves, legColor, sword})
     the woman in white as the tales tell it: a white haik from head to shin, the hood's opening only dark (never a face),
     a pale hand, and under the hem two slender legs ending in cloven hooves. mono: one colour for every part (a shadow,
     an ink sketch). hooves: false hides the legs (the hem falls to the ground). legColor: the legs in their own colour
     (the orange ink of the notebook). sword: a straight line held up in the near hand (the notebook's fighter).
     Local units: feet at (0, 0), 1000 tall, facing +x. → {g, travel, pos, body, haik, head, armN, legs, glow, s, face}
     Parts move with S.svgMove(part, at, dur, from, to, ease, origin): armN about K.QAN.shoulder (r < 0 = forward and up),
     body about [0, 0] (lean), travel in stage px.
   S.reeds({layer, x0, x1, base, h, count, seed, col, colD, plume, sway}) → {g, clumps: [{g, x}]}
     tall canes with long leaves and a pale plume, in clumps that sway; K.rustle(S, clump, at) shakes one hard.
   S.sheet({layer, x0, x1, top, base, w, h, at, until, col, colD, rope, poles}) → {g, cloth, glow}
     a white sheet hung on a rope between two poles, flapping in the wind. poles: false hides the poles and the rope
     reads faint (the white thing seen at night). */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH;
  var Q = K.QAN = {
    shoulder: [62, -790],
    white: { haik: "#ece8de", haikD: "#c7c2b8", haikL: "#fbf9f3", open: "#0a0b14", hand: "#d8c6b6",
             fur: "#5a4a40", furL: "#7a6656", hoof: "#1b1514", hoofL: "#4a3d38", rim: "#c9d8ff" }
  };
  function paint(c, m) { return m || c; }

  function hoofLeg(g, x, c, m) {
    // a slender shank from under the hem, a tuft at the fetlock, a sloping pastern, a cloven hoof
    H.El(g, x - 6, -54, 15, 10, paint(c.furL, m));
    H.Pa(g, "M" + x + " -160C" + (x + 1) + " -120 " + (x + 2) + " -84 " + (x + 2) + " -54", "none",
      { stroke: paint(c.fur, m), "stroke-width": 18, "stroke-linecap": "round" });
    H.Pa(g, "M" + (x + 2) + " -54L" + (x + 14) + " -32", "none", { stroke: paint(c.fur, m), "stroke-width": 15, "stroke-linecap": "round" });
    H.Ci(g, x - 10, -40, 5, paint(c.hoof, m));                                                       // the dewclaw
    H.Pa(g, "M" + (x + 2) + " -36L" + (x + 22) + " -36L" + (x + 34) + " -4L" + (x - 2) + " -4Z", paint(c.hoofL, m));   // the far toe
    H.Pa(g, "M" + (x + 4) + " -32L" + (x + 24) + " -32L" + (x + 40) + " 0L" + (x - 2) + " 0Z", paint(c.hoof, m));     // the near toe
    if (!m) H.Pa(g, "M" + (x + 22) + " -30L" + (x + 37) + " -2", "none", { stroke: c.hoofL, "stroke-width": 3, opacity: 0.9 });
  }

  K.piece("qandisha", function (S, o) {
    var layer = o.layer || "actors", h = o.h || 900, s = h / 1000, face = o.facing === "left" ? -1 : 1;
    var c = Q.white, m = o.mono || null, hooves = o.hooves !== false;
    var g = H.G(S.L(layer)), travel = H.G(g);
    var glow = null;
    if (o.glow !== false && !m) {
      glow = H.El(travel, o.x, o.y - h * 0.55, h * 0.42, h * 0.62, "#dfe8ff", { opacity: o.glow === undefined ? 0.28 : o.glow, filter: S.blur(Math.round(h * 0.09)) });
      glow.style.mixBlendMode = "screen";
    }
    if (o.shadow !== false && !m) H.El(travel, o.x, o.y + 4, 170 * s, 16 * s, "#000", { opacity: 0.3, filter: S.blur(8) });
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (face * s).toFixed(4) + " " + s.toFixed(4) + ")" });
    var body = H.G(pos);
    // the legs first (the hem covers their tops)
    var legs = H.G(body), legF = H.G(legs), legN = H.G(legs);
    if (hooves) {
      var lc = o.legColor || m;
      hoofLeg(legF, -26, c, lc);
      hoofLeg(legN, 18, c, lc);
    }
    var hem = hooves ? -118 : -6;
    // the far side of the haik, a shade darker, behind the body
    var haik = H.G(body);
    H.Pa(haik, "M-92 -900C-112 -760 -128 -560 -136 -380C-142 -260 -150 -170 -160 " + (hem + 10) + "L-20 " + (hem + 18) + "L-30 -880Z", paint(c.haikD, m));
    // the haik: a cloth over the head that falls in one piece to the shin, wider at the hem
    var robe = "M0 -1000C56 -1000 92 -964 98 -906C102 -866 92 -838 96 -818C120 -790 136 -720 140 -600C146 -430 160 -260 176 " + hem +
      "Q20 " + (hem + 20) + " -150 " + hem + "C-140 -250 -128 -420 -122 -580C-118 -700 -112 -770 -86 -812C-74 -836 -96 -872 -94 -910C-90 -970 -52 -1000 0 -1000Z";
    H.Pa(haik, robe, paint(c.haik, m), m ? null : { stroke: o.rim || c.rim, "stroke-width": 6, "stroke-opacity": 0.65, "stroke-linejoin": "round" });
    if (!m) {
      // folds, and the edge she holds closed across the chest
      H.Pa(haik, "M-70 -760C-84 -560 -96 -380 -110 " + (hem + 6), "none", { stroke: c.haikD, "stroke-width": 10, "stroke-linecap": "round", opacity: 0.7 });
      H.Pa(haik, "M-10 -720C-14 -520 -12 -340 -14 " + (hem + 14), "none", { stroke: c.haikD, "stroke-width": 8, "stroke-linecap": "round", opacity: 0.55 });
      H.Pa(haik, "M60 -700C74 -520 92 -340 116 " + (hem + 4), "none", { stroke: c.haikD, "stroke-width": 8, "stroke-linecap": "round", opacity: 0.5 });
      H.Pa(haik, "M96 -820C40 -760 -20 -690 -60 -600", "none", { stroke: c.haikD, "stroke-width": 7, "stroke-linecap": "round", opacity: 0.6 });
      H.Pa(haik, "M66 -820C84 -760 106 -700 120 -600", "none", { stroke: c.haikD, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.7 });
      H.Pa(haik, "M-40 -980C10 -996 60 -980 84 -940", "none", { stroke: c.haikL, "stroke-width": 8, "stroke-linecap": "round", opacity: 0.9 });
    }
    // the hood's opening: only dark, never a face
    var head = H.G(body);
    H.Pa(head, "M34 -952C70 -950 92 -920 94 -882C96 -852 86 -828 66 -820C42 -826 30 -860 28 -900C28 -926 28 -944 34 -952Z", paint(c.open, m));
    if (!m) H.Pa(head, "M34 -952C70 -950 92 -920 94 -882C96 -852 86 -828 66 -820", "none", { stroke: c.haikD, "stroke-width": 6, "stroke-linecap": "round" });
    // the near arm: a fold of the haik over it, a pale hand at its end
    var armN = H.G(body), sh = Q.shoulder;
    H.Pa(armN, "M" + sh[0] + " " + sh[1] + "C" + (sh[0] + 20) + " " + (sh[1] + 100) + " " + (sh[0] + 26) + " " + (sh[1] + 180) + " " + (sh[0] + 22) + " " + (sh[1] + 250),
      "none", { stroke: paint(c.haik, m), "stroke-width": 58, "stroke-linecap": "round" });
    if (!m) H.Pa(armN, "M" + (sh[0] + 24) + " " + (sh[1] + 30) + "C" + (sh[0] + 40) + " " + (sh[1] + 120) + " " + (sh[0] + 40) + " " + (sh[1] + 190) + " " + (sh[0] + 36) + " " + (sh[1] + 240),
      "none", { stroke: c.haikD, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.6 });
    H.El(armN, sh[0] + 24, sh[1] + 284, 15, 22, paint(c.hand, m));
    if (o.sword) H.Pa(armN, "M" + (sh[0] + 24) + " " + (sh[1] + 300) + "L" + (sh[0] + 30) + " " + (sh[1] + 640), "none",
      { stroke: paint("#8a8f98", m), "stroke-width": 12, "stroke-linecap": "round" });
    return { g: g, travel: travel, pos: pos, body: body, haik: haik, head: head, armN: armN, legs: legs, legN: legN, legF: legF, glow: glow, s: s, face: face, x: o.x, y: o.y };
  });

  // ======================= reeds (القصب) =======================
  K.piece("reeds", function (S, o) {
    var g = H.G(S.L(o.layer || "mid")), r = S.rng(o.seed || 7), n = o.count || 8, base = o.base, hh = o.h || 600;
    var col = o.col || "#2a3a3c", colD = o.colD || "#1c2a2c", plume = o.plume || "#5a5c74";
    var clumps = [];
    for (var i = 0; i < n; i++) {
      var x = o.x0 + (o.x1 - o.x0) * (n === 1 ? 0.5 : i / (n - 1)) + (r() - 0.5) * 40;
      var cg = H.G(g), ns = 4 + Math.floor(r() * 4);
      for (var k = 0; k < ns; k++) {
        var bx = x + (k - ns / 2) * 14 + (r() - 0.5) * 10, ht = hh * (0.7 + r() * 0.35), bend = (r() - 0.5) * 80 + (k - ns / 2) * 12;
        var tx = bx + bend, ty = base - ht, w = 5 + r() * 4;
        H.Pa(cg, "M" + bx + " " + (base + 10) + "Q" + (bx + bend * 0.2) + " " + (base - ht * 0.5) + " " + tx + " " + ty, "none",
          { stroke: k % 2 ? col : colD, "stroke-width": w, "stroke-linecap": "round" });
        // two or three long leaves falling away from the cane
        for (var l = 0; l < 2 + Math.floor(r() * 2); l++) {
          var f = 0.35 + r() * 0.45, lx = bx + bend * f * f, ly = base - ht * f, side = r() < 0.5 ? -1 : 1, ll = 90 + r() * 110;
          H.Pa(cg, "M" + lx + " " + ly + "q" + (side * ll * 0.5) + " " + (-ll * 0.35) + " " + (side * ll) + " " + (ll * 0.15), "none",
            { stroke: k % 2 ? colD : col, "stroke-width": 4 + r() * 3, "stroke-linecap": "round" });
        }
        if (r() < 0.7) {
          var pl = H.El(cg, tx + bend * 0.04, ty - 26, 12 + r() * 6, 44 + r() * 20, plume, { opacity: 0.85,
            transform: "rotate(" + (bend * 0.25).toFixed(1) + " " + tx + " " + ty + ")" });
        }
      }
      var amp = (o.sway === undefined ? 3 : o.sway) * (0.7 + r() * 0.6);
      if (amp) S.wave(cg, "skewX", 0, amp, 2.2 + r() * 1.4, r(), 0, undefined, { svgOrigin: x.toFixed(1) + " " + base });
      clumps.push({ g: cg, x: x, base: base });
    }
    return { g: g, clumps: clumps };
  });
  /** shake one clump hard, as if someone moved behind it: a wrapper inside the clump takes the shake, so the clump's
      own sway goes on (one tween per property at a time). */
  K.rustle = function (S, clump, at, o) {
    o = o || {};
    if (!clump.shake) {
      var w = H.G(clump.g.parentNode); clump.g.parentNode.insertBefore(w, clump.g); w.appendChild(clump.g); clump.shake = w;
    }
    var org = clump.x.toFixed(1) + " " + clump.base, a = o.amp || 9, n = o.n || 4, d = o.dur || 0.12;
    for (var i = 0; i < n; i++) {
      var k = 1 - i / n;
      S.tl.fromTo(clump.shake, { rotation: i ? -a * (k + 1 / n) * ((i % 2) ? -1 : 1) : 0, svgOrigin: org },
        { rotation: a * k * (i % 2 ? -1 : 1), svgOrigin: org, duration: d, ease: "sine.inOut", immediateRender: false }, at + i * d);
    }
    S.tl.fromTo(clump.shake, { rotation: a / n * ((n % 2) ? 1 : -1), svgOrigin: org }, { rotation: 0, svgOrigin: org, duration: d, ease: "sine.out", immediateRender: false }, at + n * d);
  };

  // ======================= a sheet on the line (ملاية على الحبل) =======================
  K.piece("sheet", function (S, o) {
    var g = H.G(S.L(o.layer || "mid")), x0 = o.x0, x1 = o.x1, top = o.top, base = o.base;
    var col = o.col || "#f4f1ea", colD = o.colD || "#cfcac0", ropeC = o.rope || "#3a2e28";
    var mid = (x0 + x1) / 2, sag = 26, w = o.w || (x1 - x0) * 0.5, hh = o.h || 360, sx = mid - w / 2;
    var poles = o.poles !== false;
    if (poles) {
      [x0, x1].forEach(function (x) {
        H.El(g, x, base + 4, 30, 8, "#000", { opacity: 0.25, filter: S.blur(4) });
        H.R(g, x - 7, top - 20, 14, base - top + 20, o.pole || "#6a4a2e", { rx: 4 });
      });
    }
    H.Pa(g, "M" + x0 + " " + top + "Q" + mid + " " + (top + sag * 2) + " " + x1 + " " + top, "none",
      { stroke: ropeC, "stroke-width": poles ? 4 : 2, opacity: poles ? 1 : 0.35 });
    var ry = function (x) { var t = (x - x0) / (x1 - x0); return top + sag * 4 * t * (1 - t) * 1.0; };
    var glow = null;
    if (o.glow) {
      glow = H.El(g, mid, ry(mid) + hh * 0.5, w * 0.7, hh * 0.7, "#dfe8ff", { opacity: o.glow, filter: S.blur(50) });
      glow.style.mixBlendMode = "screen";
    }
    var flap = H.G(g), cloth = H.G(flap);
    function shape(k) {   // k: -1 … 1, how far the wind lifts the bottom
      var a = sx, b = sx + w, ya = ry(a), yb = ry(b), bot = ya + hh, lift = k * 40;
      return "M" + a + " " + ya + "Q" + (a + w / 2) + " " + (ry(a + w / 2) + 4) + " " + b + " " + yb +
        "C" + (b + 18 + lift * 0.6) + " " + (yb + hh * 0.4) + " " + (b + 30 + lift) + " " + (bot - 60 - lift * 0.5) + " " + (b + 24 + lift) + " " + (bot - lift * 0.8) +
        "C" + (b - w * 0.25 + lift) + " " + (bot + 20 - lift * 0.4) + " " + (a + w * 0.45 + lift * 0.5) + " " + (bot - 30 + lift * 0.3) + " " + (a + w * 0.2 + lift * 0.3) + " " + (bot + 10) +
        "C" + (a + w * 0.08) + " " + (bot + 18) + " " + (a - 6) + " " + (bot - 10) + " " + (a + 6) + " " + (bot - 30) +
        "C" + (a - 4) + " " + (ya + hh * 0.5) + " " + (a - 2) + " " + (ya + hh * 0.2) + " " + a + " " + ya + "Z";
    }
    var p = H.Pa(cloth, shape(0), col);
    var f1 = H.Pa(cloth, "M" + (sx + w * 0.3) + " " + (ry(sx + w * 0.3) + 10) + "C" + (sx + w * 0.34) + " " + (ry(sx) + hh * 0.4) + " " + (sx + w * 0.3) + " " + (ry(sx) + hh * 0.7) + " " + (sx + w * 0.34) + " " + (ry(sx) + hh * 0.95),
      "none", { stroke: colD, "stroke-width": 8, "stroke-linecap": "round", opacity: 0.6 });
    var f2 = H.Pa(cloth, "M" + (sx + w * 0.68) + " " + (ry(sx + w * 0.68) + 10) + "C" + (sx + w * 0.74) + " " + (ry(sx) + hh * 0.4) + " " + (sx + w * 0.72) + " " + (ry(sx) + hh * 0.7) + " " + (sx + w * 0.8) + " " + (ry(sx) + hh * 0.92),
      "none", { stroke: colD, "stroke-width": 7, "stroke-linecap": "round", opacity: 0.55 });
    // pegs
    if (poles) [sx + 10, sx + w * 0.5, sx + w - 10].forEach(function (x) { H.R(cloth, x - 4, ry(x) - 10, 8, 22, "#8a6a4a", { rx: 2 }); });
    // the flap: the outline morphs between two wind shapes, back and forth; a little skew rides on the group
    var at = o.at || 0, until = o.until === undefined ? S.duration : o.until, per = o.every || 0.55, i = 0;
    for (var t = at; t < until - 0.01; t += per, i++) {
      var k0 = i % 2 ? 1 : -0.6, k1 = i % 2 ? -0.6 : 1;
      S.tl.fromTo(p, { attr: { d: shape(k0) } }, { attr: { d: shape(k1) }, duration: Math.min(per, until - t), ease: "sine.inOut", immediateRender: i === 0 }, t);
    }
    S.wave(flap, "skewX", 0, o.skew === undefined ? 3 : o.skew, per * 2, 0.25, at, until, { svgOrigin: mid + " " + top });
    return { g: g, cloth: cloth, flap: flap, glow: glow, mid: mid, top: top, w: w, h: hh, sx: sx };
  });
})(window.Khaam);
