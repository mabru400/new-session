/* «دفتر فضول» – أبو رجل مسلوخة: two men drawn in code (ours), on a Khaam stage.
   look "dark": the bogeyman as people tell it: a tall man in a dark galabiya, a hood over the head (no face, only the
   hood's dark), long grey hands, and one bare leg drawn plain and raw-pink with darker lines (no blood, no gore).
   look "guard": عم سعيد the night guard: a brown galabiya, a white turban over a faceless head, one shin wrapped in a
   white bandage, a stick in one hand and a lantern in the other.
   mono: "<colour>" fills every part with one colour (a shadow on a wall, an ink sketch).
   Local coordinates: feet at (0, 0), height 1000 units, facing +x. S.rajul({x, y, h, facing, layer, look, mono, shadow})
   → {g, travel, pos, lean, body, legN, legF, armN, armF, head, lantern, glow, s, x, y}
   Parts move with S.svgMove(part, at, dur, from, to, ease, origin), origin in local units:
     lean about [0, 0] (r > 0 = forward), arms about their shoulders AB.shoulderN / AB.shoulderF (r < 0 = forward and up),
     legs about the hip AB.hip (r > 0 = the foot goes back). travel moves the whole man in stage px. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH;
  var AB = K.ABU = {
    shoulderN: [46, -748], shoulderF: [-24, -742], hip: [0, -470],
    dark: { robe: "#1c1724", robeD: "#120e18", rim: "#4a4672", hood: "#0c0a12", hoodL: "#2a2436", hand: "#3a3442",
            legF: "#2a2333", raw: "#c4746c", rawD: "#8e3e3a", rawL: "#e2a598", foot: "#2a2333" },
    guard: { robe: "#7a5a3c", robeD: "#5c4229", rim: "#ffcf86", turban: "#efe9dc", turbanD: "#cfc6b4", skin: "#b07a52",
             skinD: "#8e5e3c", bandage: "#f1ece0", bandageD: "#c9c0ae", stick: "#6a4a2a", shoe: "#3a2a20" }
  };

  function paint(c, mono) { return mono || c; }

  function leg(g, o) {
    // hip → knee → ankle, long and thin; a plain foot
    var c = o.c, w = o.w || 32;
    H.Pa(g, "M0 -470C2 -380 8 -300 10 -230C12 -150 6 -80 6 -22", "none", { stroke: c, "stroke-width": w, "stroke-linecap": "round" });
    H.Pa(g, "M-14 -8C6 -24 44 -20 70 -6C78 2 60 6 30 6C8 6 -12 6 -14 -8Z", o.foot || c);
    if (o.raw) {          // the «مسلوخة» leg: raw-pink, a few darker lines along it (muscle), a lighter edge
      H.Pa(g, "M-4 -250C0 -170 2 -100 0 -40", "none", { stroke: o.raw.d, "stroke-width": 4, "stroke-linecap": "round", opacity: 0.8 });
      H.Pa(g, "M14 -240C18 -170 16 -100 12 -50", "none", { stroke: o.raw.d, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.7 });
      H.Pa(g, "M6 -200C10 -150 10 -110 8 -70", "none", { stroke: o.raw.l, "stroke-width": 3, "stroke-linecap": "round", opacity: 0.8 });
    }
    if (o.bandage) {      // a white bandage wrapped round the shin
      var b = o.bandage;
      H.Pa(g, "M10 -232C12 -170 8 -100 6 -48", "none", { stroke: b.c, "stroke-width": w + 10, "stroke-linecap": "round" });
      for (var y = -222; y < -56; y += 26) H.Pa(g, "M" + (-10) + " " + (y + 10) + "L" + 28 + " " + y, "none", { stroke: b.d, "stroke-width": 3, "stroke-linecap": "round" });
      H.Pa(g, "M24 -120q22 8 30 26", "none", { stroke: b.c, "stroke-width": 6, "stroke-linecap": "round" });   // a loose end
    }
  }
  function arm(g, near, o) {
    // a wide sleeve from the shoulder down the side; the hand at its end
    var s = near ? AB.shoulderN : AB.shoulderF, wx = s[0] + 26, wy = s[1] + 336;
    H.Pa(g, "M" + s[0] + " " + s[1] + "C" + (s[0] + 14) + " " + (s[1] + 120) + " " + (wx - 6) + " " + (wy - 120) + " " + wx + " " + (wy - 30),
      "none", { stroke: o.sleeve, "stroke-width": near ? 62 : 56, "stroke-linecap": "round" });
    H.Pa(g, "M" + (wx - 34) + " " + (wy - 52) + "L" + (wx + 34) + " " + (wy - 46) + "L" + (wx + 30) + " " + (wy - 14) + "L" + (wx - 30) + " " + (wy - 20) + "Z", o.sleeveD);
    if (o.long) {         // long thin fingers, hanging
      H.El(g, wx, wy, 18, 24, o.hand);
      [-10, 0, 10].forEach(function (f, i) {
        H.Pa(g, "M" + (wx + f) + " " + (wy + 16) + "q" + (2 + i * 2) + " 44 " + (8 + i * 3) + " 70", "none", { stroke: o.hand, "stroke-width": 8, "stroke-linecap": "round" });
      });
    } else {
      H.El(g, wx, wy + 2, 20, 24, o.hand);
    }
    return [wx, wy];
  }

  K.piece("rajul", function (S, o) {
    var layer = o.layer || "actors", h = o.h || 900, s = h / 1000, face = o.facing === "left" ? -1 : 1;
    var look = o.look === "guard" ? "guard" : "dark", P = AB[look], m = o.mono || null;
    var g = H.G(S.L(layer)), travel = H.G(g);
    if (o.shadow !== false && !m) H.El(travel, o.x, o.y + 4, 200 * s, 20 * s, "#000", { opacity: 0.3, filter: S.blur(8) });
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (face * s).toFixed(4) + " " + s.toFixed(4) + ")" });
    var lean = H.G(pos), legF = H.G(lean), legN = H.G(lean), body = H.G(lean);
    var guard = look === "guard";
    leg(H.G(legF, { transform: "translate(-34 0)" }), { c: paint(guard ? P.skinD : P.legF, m), w: 28, foot: paint(guard ? P.shoe : P.foot, m) });
    leg(H.G(legN, { transform: "translate(18 0)" }), guard
      ? { c: paint(P.skin, m), w: 30, foot: paint(P.shoe, m), bandage: m ? null : { c: P.bandage, d: P.bandageD } }
      : { c: paint(P.raw, m), w: 32, foot: paint(P.raw, m), raw: m ? null : { d: P.rawD, l: P.rawL } });
    // the far arm (behind the body); for the guard it holds the stick
    var armF = H.G(body), handF = arm(armF, false, { sleeve: paint(P.robeD, m), sleeveD: paint(P.robeD, m), hand: paint(guard ? P.skinD : P.hand, m), long: !guard });
    if (guard) H.Pa(armF, "M" + (handF[0] + 4) + " " + (handF[1] - 40) + "L" + (handF[0] + 30) + " " + (handF[1] + 470), "none", { stroke: paint(P.stick, m), "stroke-width": 14, "stroke-linecap": "round" });
    // the galabiya: shoulders to a hem at mid-shin, a little wider at the bottom
    var robe = "M-70 -790C-110 -770 -118 -700 -120 -620C-124 -480 -140 -330 -150 -226Q0 -210 150 -226C140 -330 124 -480 120 -620C118 -700 104 -770 70 -790Z";
    H.Pa(body, robe, paint(P.robe, m), m ? null : { stroke: o.rim || P.rim, "stroke-width": 6, "stroke-opacity": guard ? 0.35 : 0.7, "stroke-linejoin": "round" });
    if (!m) {
      H.Pa(body, "M-40 -700C-60 -520 -76 -380 -90 -236", "none", { stroke: P.robeD, "stroke-width": 12, "stroke-linecap": "round", opacity: 0.7 });
      H.Pa(body, "M30 -690C44 -520 60 -380 76 -236", "none", { stroke: P.robeD, "stroke-width": 10, "stroke-linecap": "round", opacity: 0.6 });
      H.Pa(body, "M6 -780L4 -640", "none", { stroke: P.robeD, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.8 });   // the neck slit
    }
    // the head: a hood over it (dark), or a turban over a faceless head (guard). Never a feature on it.
    var head = H.G(body);
    if (guard) {
      H.El(head, 18, -838, 50, 58, paint(P.skin, m));
      H.Pa(head, "M-38 -862C-40 -920 70 -936 80 -870C60 -884 -10 -886 -38 -862Z", paint(P.turban, m));
      H.Pa(head, "M-42 -858C-36 -912 74 -924 82 -866C84 -850 -44 -846 -42 -858Z", paint(P.turban, m));
      if (!m) {
        H.Pa(head, "M-30 -880Q20 -900 74 -884M-34 -866Q20 -884 78 -870", "none", { stroke: P.turbanD, "stroke-width": 4, "stroke-linecap": "round" });
        H.Pa(head, "M-38 -858C-60 -830 -64 -780 -50 -740", "none", { stroke: P.turban, "stroke-width": 16, "stroke-linecap": "round" });   // the shawl end at the back
      }
    } else {
      // the hood: a cloth over the crown that falls to the shoulders; its opening is only dark
      H.Pa(head, "M-80 -760C-96 -860 -40 -940 40 -936C110 -932 136 -870 126 -790C118 -760 96 -748 80 -744L70 -800C60 -840 20 -860 -6 -846C-30 -832 -40 -800 -44 -760Z", paint(P.hood, m));
      H.Pa(head, "M-6 -846C20 -860 60 -840 70 -800L80 -744C40 -756 0 -770 -20 -780C-30 -800 -24 -834 -6 -846Z", paint("#050407", m));
      if (!m) H.Pa(head, "M-60 -820C-50 -890 0 -924 50 -920", "none", { stroke: P.hoodL, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.8 });
    }
    // the near arm; for the guard it holds the lantern
    var armN = H.G(body), handN = arm(armN, true, { sleeve: paint(P.robe, m), sleeveD: paint(P.robeD, m), hand: paint(guard ? P.skin : P.hand, m), long: !guard });
    var lantern = null, glow = null;
    if (guard && !m) {
      lantern = H.G(armN);
      var lx = handN[0] + 6, ly = handN[1] + 70;
      H.Pa(lantern, "M" + lx + " " + (ly - 62) + "V" + (ly - 40), "none", { stroke: paint("#3a2a20", m), "stroke-width": 4 });
      H.Pa(lantern, "M" + (lx - 26) + " " + (ly - 40) + "Q" + lx + " " + (ly - 58) + " " + (lx + 26) + " " + (ly - 40) + "Z", paint("#4a3a2a", m));
      H.R(lantern, lx - 22, ly - 40, 44, 62, paint("#ffe7a8", m), { rx: 6 });
      H.R(lantern, lx - 26, ly + 20, 52, 10, paint("#4a3a2a", m), { rx: 3 });
      {
        H.Pa(lantern, "M" + (lx - 6) + " " + (ly + 12) + "Q" + lx + " " + (ly - 24) + " " + (lx + 6) + " " + (ly + 12) + "Z", "#fff8e6");
        glow = H.Ci(lantern, lx, ly - 8, 150, "#ffc070", { opacity: 0.5, filter: S.blur(40) });
        glow.style.mixBlendMode = "screen";
      }
    }
    return { g: g, travel: travel, pos: pos, lean: lean, body: body, legN: legN, legF: legF, armN: armN, armF: armF, head: head,
             lantern: lantern, glow: glow, s: s, x: o.x, y: o.y, face: face };
  });

  /** a dragging walk for a man made above: the good (far) leg steps, the bad (near) leg trails and is pulled along,
      the body dips on every drag. {cycle, amp (the good leg's swing), drag (how far the bad leg trails), bob}.
      Move travel yourself (one svgMove over the whole walk). Returns the end time. */
  K.rajulDrag = function (S, r, at, dur, o) {
    o = o || {};
    var c = o.cycle || 1.2, amp = o.amp === undefined ? 18 : o.amp, drag = o.drag === undefined ? 14 : o.drag, bob = o.bob === undefined ? 14 : o.bob;
    var n = Math.max(1, Math.floor(dur / c)), hip = AB.hip, d = c / 2;
    S.svgMove(r.legN, at, 0.01, { r: drag }, { r: drag }, "none", hip);
    for (var i = 0; i < n; i++) {
      var t = at + i * c;
      S.svgMove(r.legF, t, d, { r: i ? amp : 0 }, { r: -amp }, "sine.inOut", hip);                 // the step
      S.svgMove(r.legF, t + d, d, { r: -amp }, { r: amp }, "sine.inOut", hip);                    // the body passes over
      S.svgMove(r.legN, t + d, d * 0.8, { r: drag }, { r: drag * 0.3 }, "sine.in", hip);           // the drag
      S.svgMove(r.legN, t + d + d * 0.8, d * 0.2, { r: drag * 0.3 }, { r: drag }, "sine.out", hip);
      if (bob) {
        S.svgMove(r.body, t, d, { y: 0 }, { y: -bob * 0.4 }, "sine.out", [0, 0]);
        S.svgMove(r.body, t + d, d, { y: -bob * 0.4 }, { y: bob }, "sine.inOut", [0, 0]);
        S.svgMove(r.body, t + c - 0.001, 0.001, { y: bob }, { y: 0 }, "none", [0, 0]);
      }
    }
    var end = at + n * c;
    S.svgMove(r.legF, end, 0.25, { r: amp }, { r: 0 }, "sine.out", hip);
    S.svgMove(r.legN, end, 0.25, { r: drag }, { r: 0 }, "sine.out", hip);
    return end;
  };
})(window.Khaam);
