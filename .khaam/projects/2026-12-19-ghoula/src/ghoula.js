/* «دفتر فضول» – الغولة والعجوز الذكية: the ghoula, drawn in code (ours).
   A tall hunched creature in a ragged dark robe, long grey-green arms with pale claws, bony legs, and wild black hair
   that hangs over where a face would be: no face is ever drawn (the kit's rule).
   Local coordinates: feet at (0, 0), height 1000 units, facing +x (forward). S.ghoula({x, y, h, facing, layer, rim})
   → {g, travel, lean, body, legN, legF, armN, armF, hair: [3 groups], head, s, x, y}
   Parts move with S.svgMove(part, at, dur, from, to, ease, origin) where origin is in local units:
     lean about [0, 0] (r > 0 = leans forward), arms about their shoulders (r < 0 = forward and up),
     legs about the hip [0, -250], hair about the crown [90, -840]. travel moves the whole creature in stage px. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH;
  var GH = K.GHOULA = {
    robe: "#191324", robeD: "#0f0b17", robeL: "#2b2340", rim: "#4a4672",
    skin: "#5d6651", skinD: "#3f4638", claw: "#e6dfc8", hair: "#0a0710", hairL: "#262036",
    shoulderN: [62, -662], shoulderF: [4, -652], hip: [0, -250], crown: [90, -840]
  };

  function leg(g, c) {
    // thigh down to a knobbly knee, shin to the ankle, a long splayed foot
    H.Pa(g, "M-14 -260C-6 -200 6 -170 14 -128C16 -96 4 -60 2 -16", "none", { stroke: c, "stroke-width": 26, "stroke-linecap": "round" });
    H.Ci(g, 14, -128, 17, c);
    H.Pa(g, "M-12 -4C10 -14 40 -8 64 2C70 8 52 10 30 8C10 8 -8 8 -12 -4Z", c);
    H.Pa(g, "M56 2l18 6M48 6l16 8", "none", { stroke: GH.claw, "stroke-width": 5, "stroke-linecap": "round" });
  }
  function arm(g, c, sleeve, near) {
    // shoulder → elbow → wrist, thin and long, a ragged sleeve over the upper arm, four hooked claws
    var s = near ? GH.shoulderN : GH.shoulderF, ex = s[0] + 52, ey = s[1] + 182, wx = s[0] + 92, wy = s[1] + 338;
    H.Pa(g, "M" + s[0] + " " + s[1] + "Q" + (ex - 4) + " " + (ey - 60) + " " + ex + " " + ey + "Q" + (wx - 14) + " " + (wy - 70) + " " + wx + " " + wy,
      "none", { stroke: c, "stroke-width": near ? 30 : 27, "stroke-linecap": "round", "stroke-linejoin": "round" });
    H.Ci(g, ex, ey, near ? 18 : 16, c);
    // the hand: a knuckly palm and four long hooked claws
    H.El(g, wx + 4, wy + 18, 22, 28, c);
    [[-14, 0], [-4, 6], [8, 6], [18, 0]].forEach(function (f, i) {
      var x0 = wx + f[0], y0 = wy + 34 + f[1];
      H.Pa(g, "M" + x0 + " " + y0 + "q" + (4 + i * 2) + " 40 " + (14 + i * 4) + " 58", "none", { stroke: c, "stroke-width": 10, "stroke-linecap": "round" });
      H.Pa(g, "M" + (x0 + 14 + i * 4) + " " + (y0 + 58) + "q8 10 2 26", "none", { stroke: GH.claw, "stroke-width": 7, "stroke-linecap": "round" });
    });
    // the ragged sleeve
    H.Pa(g, "M" + (s[0] - 30) + " " + (s[1] - 20) + "C" + (s[0] + 20) + " " + (s[1] - 34) + " " + (s[0] + 56) + " " + (s[1] + 40) + " " + (ex + 22) + " " + (ey - 10) +
      "L" + (ex + 4) + " " + (ey + 14) + "L" + (ex - 10) + " " + (ey - 18) + "L" + (ex - 28) + " " + (ey + 6) + "L" + (ex - 36) + " " + (ey - 30) + "L" + (ex - 56) + " " + (ey - 10) +
      "C" + (s[0] - 30) + " " + (s[1] + 90) + " " + (s[0] - 40) + " " + (s[1] + 30) + " " + (s[0] - 30) + " " + (s[1] - 20) + "Z", sleeve, { stroke: GH.rim, "stroke-width": 4, "stroke-opacity": 0.5 });
  }
  function strand(g, x0, y0, pts, w, c) {
    var d = "M" + x0 + " " + y0 + "C" + pts.join(" ");
    H.Pa(g, d, "none", { stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" });
  }

  K.piece("ghoula", function (S, o) {
    var layer = o.layer || "actors", h = o.h || 900, s = h / 1000, face = o.facing === "left" ? -1 : 1;
    var g = H.G(S.L(layer)), travel = H.G(g);
    if (o.shadow !== false) H.El(travel, o.x, o.y + 4, 240 * s, 22 * s, "#000", { opacity: 0.3, filter: S.blur(8) });
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (face * s).toFixed(4) + " " + s.toFixed(4) + ")" });
    var lean = H.G(pos), legF = H.G(lean), legN = H.G(lean), body = H.G(lean);
    leg(H.G(legF, { transform: "translate(-46 0)" }), GH.skinD); leg(H.G(legN, { transform: "translate(22 0)" }), GH.skin);
    var armF = H.G(body);
    arm(armF, GH.skinD, GH.robeD, false);
    // hair at the back, hanging down past the shoulders
    var hairB = H.G(body);
    H.Pa(hairB, "M30 -870C-40 -860 -96 -790 -116 -680L-128 -590L-104 -632L-98 -548L-78 -610L-62 -530L-44 -600L-24 -566C-12 -680 10 -770 50 -830Z", GH.hair);
    H.Pa(hairB, "M10 -850C-40 -820 -70 -740 -84 -640", "none", { stroke: GH.hairL, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.7 });
    // the robe: a hunched back, a jagged hem above bony legs
    var robeD = "M-6 -742C-118 -716 -160 -560 -176 -380L-206 -196L-166 -168L-140 -214L-104 -160L-66 -222L-28 -156L8 -216L46 -164L84 -226L120 -170L156 -228L188 -186" +
      "C168 -380 132 -560 104 -690C96 -730 46 -754 -6 -742Z";
    H.Pa(body, robeD, GH.robe, { stroke: o.rim || GH.rim, "stroke-width": 6, "stroke-opacity": 0.75, "stroke-linejoin": "round" });
    H.Pa(body, "M-60 -620C-110 -470 -130 -340 -140 -210", "none", { stroke: GH.robeD, "stroke-width": 16, "stroke-linecap": "round", opacity: 0.8 });
    H.Pa(body, "M40 -600C50 -460 70 -340 92 -220", "none", { stroke: GH.robeD, "stroke-width": 12, "stroke-linecap": "round", opacity: 0.8 });
    H.Pa(body, "M-150 -470C-120 -560 -90 -650 -40 -716", "none", { stroke: GH.robeL, "stroke-width": 10, "stroke-linecap": "round", opacity: 0.6 });
    // a cord belt, knotted
    H.Pa(body, "M-176 -400Q-20 -380 150 -420", "none", { stroke: "#3a2a22", "stroke-width": 12, "stroke-linecap": "round" });
    H.Pa(body, "M60 -406l-10 70M70 -408l10 64", "none", { stroke: "#3a2a22", "stroke-width": 8, "stroke-linecap": "round" });
    // the head, hunched forward, wholly under the hair: no face is drawn
    var head = H.G(body);
    H.El(head, 100, -800, 60, 70, GH.hair, { transform: "rotate(18 100 -800)" });
    var hair = [H.G(body), H.G(body), H.G(body)];
    // the mass over the crown
    H.Pa(hair[0], "M10 -820C10 -900 100 -936 160 -896C200 -866 204 -800 186 -760C160 -800 120 -820 84 -812C50 -806 26 -790 10 -820Z", GH.hair);
    H.Pa(hair[0], "M40 -880C80 -910 136 -910 168 -880", "none", { stroke: GH.hairL, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.9 });
    // a curtain of long hair hanging in front, where a face would be
    H.Pa(hair[1], "M60 -880C100 -920 184 -900 204 -836C222 -774 224 -700 214 -600L198 -640L190 -566L172 -626L160 -576L146 -640L128 -604L116 -680C104 -750 76 -800 60 -880Z", GH.hair);
    [[120, -860, 150, -700, 140, -620], [160, -870, 190, -740, 182, -600], [196, -840, 212, -720, 206, -640]].forEach(function (q) {
      H.Pa(hair[1], "M" + q[0] + " " + q[1] + "Q" + q[2] + " " + q[3] + " " + q[4] + " " + q[5], "none", { stroke: GH.hairL, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.7 });
    });
    // a few frizzy strands lifting off the crown
    [[-10, -930], [40, -968], [104, -962], [-50, -880]].forEach(function (t, i) {
      strand(hair[2], 60 + i * 26, -880, [(50 + i * 20) + " " + (-920 - i * 4), (t[0] + 30) + " " + (t[1] + 20), t[0] + " " + t[1]], 10 - i, GH.hair);
    });
    var armN = H.G(body);
    arm(armN, GH.skin, GH.robe, true);
    return { g: g, travel: travel, pos: pos, lean: lean, body: body, legN: legN, legF: legF, armN: armN, armF: armF, hair: hair, hairB: hairB, head: head,
             s: s, x: o.x, y: o.y, face: face };
  });

  /** a walk or run for a ghoula made above: {cycle, amp (leg swing, degrees), bob (px up per step)}.
      Legs scissor about the hip, the body bobs each step, and the legs settle back to straight at the end. */
  K.ghoulaRun = function (S, gh, at, dur, o) {
    o = o || {};
    var c = o.cycle || 0.42, amp = o.amp === undefined ? 34 : o.amp, bob = o.bob === undefined ? 26 : o.bob;
    var n = Math.max(1, Math.floor(dur / (c / 2))), hip = GH.hip, d = c / 2, last = 0;
    for (var i = 0; i < n; i++) {
      var t = at + i * d, a = i % 2 ? amp : -amp;
      S.svgMove(gh.legN, t, d, { r: last }, { r: a }, "sine.inOut", hip);
      S.svgMove(gh.legF, t, d, { r: -last }, { r: -a }, "sine.inOut", hip);
      if (bob) {
        S.svgMove(gh.body, t, d / 2, { y: 0 }, { y: -bob }, "sine.out", [0, 0]);
        S.svgMove(gh.body, t + d / 2, d / 2, { y: -bob }, { y: 0 }, "sine.in", [0, 0]);
      }
      last = a;
    }
    S.svgMove(gh.legN, at + n * d, 0.2, { r: last }, { r: 0 }, "sine.out", hip);
    S.svgMove(gh.legF, at + n * d, 0.2, { r: -last }, { r: 0 }, "sine.out", hip);
    return at + n * d;
  };
})(window.Khaam);
