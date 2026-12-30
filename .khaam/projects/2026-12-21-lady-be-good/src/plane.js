/* «دفتر فضول» – الطيارة في الصحرا (Lady Be Good): pieces drawn in code (ours), on a Khaam stage.
   S.b24({x, y, s, facing, layer, tone, broken, gear, props, mono, name, rim})
     a B-24D bomber seen from the side, nose to +x: a deep slab-sided body, the glazed nose, the stepped cockpit, the
     high wing seen edge-on with two engines under it, the twin oval fins at the tail, the star on the rear body.
     Local units: 1000 long (tail -500 .. nose +500), the body's centre line at y 0, belly at +64.
     tone: "fresh" (olive drab over grey) or "bleached" (fifteen years of sun). broken: the body cracked behind the
     wing, the tail half pushed back and down (the wreck). gear: wheels down. props: "spin" (discs) or "stop" (blades).
     mono: every part one colour (a silhouette at night, an ink sketch).
     → {g, travel, pos, body, front, rear, props: [{disc, blades}], s}   travel moves in stage px (svgMove).
   S.b24top({x, y, s, rot, layer, tone, broken, mono}) → {g, travel}   the same plane from above (span 1640, length 1000).
   S.surveyPlane({x, y, s, facing, layer, mono}) → {g, travel, props}   a small twin-engine survey plane, silver and red.
   S.chute({x, y, s, layer, col, rim}) → {g, travel, canopy, man}     a parachute, open, a small faceless man under it. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH;
  var PL = K.PLANE = {
    fresh: { top: "#5f5d3c", topD: "#4a482e", topL: "#77744c", belly: "#8d8f88", bellyD: "#6f716b", glass: "#9fb4c4", glassD: "#3c5062",
             frame: "#3a3a28", prop: "#1d1d1d", tyre: "#1b1b1b", star: "#2c3e78", white: "#f2efe6", nacelle: "#56543a" },
    bleached: { top: "#8f8462", topD: "#776d50", topL: "#a99d78", belly: "#b4ad98", bellyD: "#958e7a", glass: "#7d8a8a", glassD: "#3a3f3c",
                frame: "#5e5640", prop: "#3a342a", tyre: "#2a2622", star: "#5e6a86", white: "#d8d0bc", nacelle: "#83785a" }
  };
  function col(c, m) { return m || c; }

  function bodyPath() {
    return "M-482 -10C-400 -30 -262 -58 -150 -62L148 -62L176 -86L252 -88L318 -60L420 -50C470 -46 498 -24 498 0" +
      "C498 26 470 50 420 58L330 64L-250 62C-330 56 -420 30 -482 12Z";
  }

  function drawSide(g, c, m, o) {
    // o.face: -1 when the plane faces left
    var props = [];
    // the far fin and the far engines first (darker), then the body, then the near parts
    H.El(g, -462, -52, 34, 82, col(c.topD, m));
    // far engines: a little up and back
    H.Pa(g, "M150 -84C190 -94 268 -92 296 -80L300 -58C270 -50 190 -52 150 -60Z", col(c.topD, m));
    // the tailplane
    H.Pa(g, "M-498 -18L-400 -22L-392 -8L-498 -4Z", col(c.topD, m));
    // the body
    H.Pa(g, bodyPath(), col(c.top, m), o.rim && !m ? { stroke: o.rim, "stroke-width": 4, "stroke-opacity": 0.6 } : null);
    if (!m) {
      // the grey underside: the lower part of the body
      H.Pa(g, "M-470 8C-400 18 -330 30 -250 34L330 34L440 30C470 24 492 14 498 4C496 30 470 50 420 58L330 64L-250 62C-330 56 -420 30 -482 12Z", c.belly);
      H.Pa(g, "M-250 62L330 64L420 58C440 54 456 48 468 40L-300 52Z", c.bellyD, { opacity: 0.6 });
      // panel lines and the light along the top
      H.Pa(g, "M-430 -24C-330 -48 -230 -60 -150 -60L148 -60", "none", { stroke: c.topL, "stroke-width": 5, opacity: 0.55, "stroke-linecap": "round" });
      [-360, -250, -120, 20, 120, 300].forEach(function (x) {
        H.Pa(g, "M" + x + " -58V50", "none", { stroke: c.topD, "stroke-width": 2, opacity: 0.45 });
      });
      // the glazed nose
      H.Pa(g, "M430 -48C474 -44 498 -22 498 0C498 22 478 40 440 50L420 -48Z", c.glass);
      H.Pa(g, "M440 -46L440 48M462 -38L462 38M482 -24L482 24M420 -10L498 -6", "none", { stroke: c.frame, "stroke-width": 3, opacity: 0.8 });
      H.Pa(g, "M446 -40C470 -34 486 -20 490 -6", "none", { stroke: c.white, "stroke-width": 4, opacity: 0.5, "stroke-linecap": "round" });
      // the cockpit glass
      H.Pa(g, "M184 -82L248 -84L300 -62L184 -62Z", c.glassD);
      H.Pa(g, "M210 -83V-62M246 -84V-62M272 -74V-62", "none", { stroke: c.frame, "stroke-width": 3 });
      H.Pa(g, "M192 -78L240 -80", "none", { stroke: c.glass, "stroke-width": 4, opacity: 0.6, "stroke-linecap": "round" });
      // the top turret behind the cockpit
      H.Pa(g, "M92 -62C94 -84 132 -86 136 -62Z", c.glassD);
      H.Pa(g, "M114 -84V-62", "none", { stroke: c.frame, "stroke-width": 2 });
      // the tail turret
      H.Pa(g, "M-482 -10C-500 -8 -506 8 -482 12Z", c.glassD);
      // waist window
      H.R(g, -300, -30, 46, 24, c.glassD, { rx: 4 });
      // the star on the rear body
      H.Ci(g, -200, 4, 30, c.star);
      H.R(g, -246, -6, 92, 20, c.star);
      H.Pa(g, "M-200 -24L-193 -6L-174 -6L-189 5L-183 23L-200 12L-217 23L-211 5L-226 -6L-207 -6Z", c.white);
      // the name on the nose and its number
      if (o.name !== false) {
        // facing left the whole plane is mirrored: the letters are mirrored back so they read
        var fl = o.face < 0, tr = fl ? { transform: "scale(-1 1)" } : {};
        var t = E("text", Object.assign({ x: fl ? -372 : 372, y: -14, "text-anchor": "middle", "font-family": "Arial, sans-serif", "font-weight": 700,
          "font-size": 14, "font-style": "italic", fill: c.white, opacity: 0.85 }, tr), g);
        t.textContent = "LADY BE GOOD";
        var n = E("text", Object.assign({ x: fl ? -382 : 382, y: 22, "text-anchor": "middle", "font-family": "Arial, sans-serif", "font-weight": 700,
          "font-size": 26, fill: c.white, opacity: 0.8 }, tr), g);
        n.textContent = "64";
      }
    }
    // the wing, edge-on at the shoulder, and the near engines under its leading edge
    H.Pa(g, "M-70 -58L168 -68C204 -68 216 -54 196 -46L-70 -46Z", col(c.topD, m));
    H.Pa(g, "M-60 -60L168 -68", "none", { stroke: col(c.topL, m), "stroke-width": 3, opacity: m ? 0 : 0.6 });
    H.Pa(g, "M118 -70C160 -82 262 -80 292 -66L298 -38C262 -28 164 -30 118 -44Z", col(c.nacelle, m));
    if (!m) {
      H.Pa(g, "M128 -46C180 -36 250 -36 292 -44", "none", { stroke: c.topD, "stroke-width": 4, opacity: 0.7 });
      H.El(g, 296, -52, 10, 16, c.frame);
    }
    // the near fin, last: the big oval of the twin tail
    H.El(g, -470, -46, 38, 88, col(c.top, m));
    if (!m) {
      H.Pa(g, "M-490 -110C-488 -40 -486 10 -478 40", "none", { stroke: c.topD, "stroke-width": 3, opacity: 0.6 });
      H.Pa(g, "M-470 -128C-448 -118 -438 -90 -434 -60", "none", { stroke: c.topL, "stroke-width": 4, opacity: 0.6, "stroke-linecap": "round" });
    }
    // the wheels
    if (o.gear) {
      H.R(g, 30, 40, 14, 70, col(c.frame, m));
      H.Ci(g, 37, 112, 30, col(c.tyre, m)); if (!m) H.Ci(g, 37, 112, 11, c.bellyD);
      H.R(g, 400, 44, 10, 56, col(c.frame, m));
      H.Ci(g, 405, 104, 22, col(c.tyre, m)); if (!m) H.Ci(g, 405, 104, 8, c.bellyD);
    }
    // propellers: the near one and, a little higher, the far one
    [[304, -52, 1], [304, -68, 0.6]].forEach(function (p) {
      var pg = H.G(g), disc = H.G(pg), blades = H.G(pg);
      H.El(disc, p[0], p[1], 9, 88, col(c.prop, m), { opacity: 0.32 * p[2] });
      H.El(disc, p[0], p[1], 5, 88, col(c.prop, m), { opacity: 0.18 * p[2] });
      // three blades, stopped: one up and forward, two down (seen from the side, a little foreshortened)
      [[-12, 84], [168, 80], [100, 46]].forEach(function (b) {
        var a = b[0] * Math.PI / 180, L = b[1], ux = Math.sin(a), uy = -Math.cos(a), nx = -uy, ny = ux;
        var tip = [p[0] + ux * L, p[1] + uy * L], mid = [p[0] + ux * L * 0.55, p[1] + uy * L * 0.55];
        H.Pa(blades, "M" + (p[0] + nx * 5).toFixed(1) + " " + (p[1] + ny * 5).toFixed(1) +
          "Q" + (mid[0] + nx * 10).toFixed(1) + " " + (mid[1] + ny * 10).toFixed(1) + " " + tip[0].toFixed(1) + " " + tip[1].toFixed(1) +
          "Q" + (mid[0] - nx * 7).toFixed(1) + " " + (mid[1] - ny * 7).toFixed(1) + " " + (p[0] - nx * 5).toFixed(1) + " " + (p[1] - ny * 5).toFixed(1) + "Z",
          col(c.prop, m), { opacity: p[2] });
      });
      H.El(blades, p[0], p[1], 7, 10, col(c.frame, m), { opacity: p[2] });
      var spin = o.props !== "stop";
      disc.style.opacity = spin ? 1 : 0; blades.style.opacity = spin ? 0 : 1;
      props.push({ disc: disc, blades: blades });
    });
    return props;
  }

  K.piece("b24", function (S, o) {
    var layer = o.layer || "actors", s = o.s || 0.6, face = o.facing === "left" ? -1 : 1;
    var c = PL[o.tone || "fresh"], m = o.mono || null;
    o.face = face;
    var g = H.G(S.L(layer)), travel = H.G(g);
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (face * s).toFixed(4) + " " + s.toFixed(4) + ")" });
    var body = H.G(pos), front = body, rear = null, props;
    if (o.broken) {
      // two halves: the crack behind the wing; the tail half sits back, lower and turned
      var idF = S.id("bkF"), idR = S.id("bkR");
      E("path", { d: "M-96 -200H700V200H-100L-100 90L-84 30L-104 0L-80 -40L-96 -90Z" }, E("clipPath", { id: idF }, S.defs));
      E("path", { d: "M-700 -200H-96L-96 -90L-80 -40L-104 0L-84 30L-100 90L-100 200H-700Z" }, E("clipPath", { id: idR }, S.defs));
      front = H.G(body, { "clip-path": "url(#" + idF + ")" });
      var rearW = H.G(body, { transform: "translate(-34 10) rotate(-5 -100 60)" });
      rear = H.G(rearW, { "clip-path": "url(#" + idR + ")" });
      drawSide(rear, c, m, o);
      props = drawSide(front, c, m, o);
      // the torn edges, dark
      H.Pa(body, "M-96 -64L-80 -40L-104 0L-84 30L-99 64", "none", { stroke: "#1e1a14", "stroke-width": 6, opacity: m ? 0 : 0.8, "stroke-linejoin": "round" });
    } else {
      props = drawSide(body, c, m, o);
    }
    return { g: g, travel: travel, pos: pos, body: body, front: front, rear: rear, props: props, s: s };
  });

  K.piece("b24top", function (S, o) {
    var layer = o.layer || "actors", s = o.s || 0.3, c = PL[o.tone || "bleached"], m = o.mono || null;
    var g = H.G(S.L(layer)), travel = H.G(g);
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") rotate(" + (o.rot || 0) + ") scale(" + s.toFixed(4) + ")" });
    // nose up (-y). the wing: long and thin, the four engines ahead of it
    H.Pa(pos, "M-820 -40L-60 -90L60 -90L820 -40L820 0L60 40L-60 40L-820 0Z", col(c.top, m));
    [-470, -250, 250, 470].forEach(function (x) { H.R(pos, x - 26, -170, 52, 160, col(c.nacelle, m), { rx: 22 }); });
    if (!m) [-470, -250, 250, 470].forEach(function (x) { H.Ci(pos, x, -172, 10, c.frame); });
    var tail = H.G(pos, o.broken ? { transform: "translate(30 46) rotate(9 0 120)" } : null);
    H.Pa(tail, "M-46 120L46 120L30 470L-30 470Z", col(c.top, m));
    H.Pa(tail, "M-220 410L220 410L220 470L-220 470Z", col(c.topD, m));
    H.R(tail, -238, 370, 26, 130, col(c.top, m), { rx: 12 }); H.R(tail, 212, 370, 26, 130, col(c.top, m), { rx: 12 });
    H.Pa(pos, "M-46 120L-50 -330C-50 -470 50 -470 50 -330L46 120Z", col(c.top, m));
    if (!m) {
      H.Pa(pos, "M-20 -440C-10 -460 10 -460 20 -440L18 -400L-18 -400Z", c.glass);
      H.Pa(pos, "M-800 -36L800 -36", "none", { stroke: c.topL, "stroke-width": 6, opacity: 0.5 });
    }
    return { g: g, travel: travel, pos: pos, tail: tail };
  });

  K.piece("surveyPlane", function (S, o) {
    var layer = o.layer || "actors", s = o.s || 0.3, face = o.facing === "left" ? -1 : 1, m = o.mono || null;
    var g = H.G(S.L(layer)), travel = H.G(g);
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + (face * s).toFixed(4) + " " + s.toFixed(4) + ")" });
    var silver = col("#d9dde0", m), silverD = col("#a7adb3", m), red = col("#c2402e", m), glass = col("#34495c", m);
    H.Pa(pos, "M-380 -70L-330 -150L-280 -150L-250 -40Z", silverD);                 // the fin
    H.Pa(pos, "M-400 -20C-300 -50 -100 -60 160 -56C260 -54 330 -30 340 0C330 30 260 44 160 46C-100 48 -300 30 -400 6Z", silver);
    H.Pa(pos, "M-400 -2C-200 -6 0 -6 330 -4", "none", { stroke: red, "stroke-width": 14 });
    H.Pa(pos, "M200 -50L270 -40L300 -20L200 -22Z", glass);
    [-120, -40, 40, 120].forEach(function (x) { H.R(pos, x, -34, 30, 20, glass, { rx: 6 }); });
    H.Pa(pos, "M-60 20L140 20L120 40L-60 40Z", silverD);                            // the wing, low
    H.Pa(pos, "M40 -10C80 -22 150 -22 180 -10L180 26C150 34 80 34 40 26Z", silverD); // the engine
    var props = H.G(pos);
    H.El(props, 186, 8, 6, 70, col("#222", m), { opacity: 0.3 });
    return { g: g, travel: travel, pos: pos, props: props };
  });

  K.piece("chute", function (S, o) {
    var layer = o.layer || "actors", s = o.s || 0.4, cc = o.col || "#e8e2d0", man = o.man || "#2a2a22";
    var g = H.G(S.L(layer)), travel = H.G(g);
    var pos = H.G(travel, { transform: "translate(" + o.x + " " + o.y + ") scale(" + s.toFixed(4) + ")" });
    var canopy = H.G(pos);
    // the canopy: a dome of gores, a little flattened; local (0, 0) = the man's harness
    H.Pa(canopy, "M-220 -520C-210 -640 -110 -700 0 -700C110 -700 210 -640 220 -520C150 -540 70 -546 0 -546C-70 -546 -150 -540 -220 -520Z", cc,
      o.rim ? { stroke: o.rim, "stroke-width": 6, "stroke-opacity": 0.7 } : null);
    [-150, -75, 0, 75, 150].forEach(function (x) {
      H.Pa(canopy, "M" + x + " -545C" + (x * 0.9) + " -620 " + (x * 0.6) + " -680 " + (x * 0.4) + " -698", "none", { stroke: "#000", "stroke-width": 4, opacity: 0.18 });
    });
    // the lines down to the harness
    [-220, -110, 0, 110, 220].forEach(function (x) {
      H.Pa(pos, "M" + x + " -" + (x === 0 ? 546 : 530) + "L" + (x * 0.06) + " -96", "none", { stroke: cc, "stroke-width": 3, opacity: 0.7 });
    });
    // the man: a small faceless figure in a flight suit, legs together, hanging
    var mg = H.G(pos);
    H.Ci(mg, 0, -128, 26, man);                                       // head (no face)
    H.Pa(mg, "M-30 -100C-34 -60 -30 -10 -24 30L24 30C30 -10 34 -60 30 -100Z", man);
    H.Pa(mg, "M-24 26L-20 120L-4 120L-2 30ZM2 30L4 120L20 120L24 26Z", man);
    H.Pa(mg, "M-30 -96L-14 -98L-10 -40M30 -96L14 -98L10 -40", "none", { stroke: man, "stroke-width": 12, "stroke-linecap": "round" });
    return { g: g, travel: travel, pos: pos, canopy: canopy, man: mg };
  });
})(window.Khaam);
