/* «دفتر فضول» – استقلال ليبيا: pieces drawn in code (ours), on a Khaam stage.
   The independence flag (waving, its parts revealable), a steam warship of 1911, the palace in Benghazi with its
   balcony and microphone, the assembly hall and the voting cards, a tear-off calendar, fireworks, small hand flags,
   and the Libya outline. People stay faceless; the king is not drawn. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, f1 = K.f1;
  var R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var I = K.IND = {};
  var C = I.COL = {
    red: "#d8262f", redD: "#a51b22", black: "#1d1b1b", green: "#2b9a4a", greenD: "#1f7537", white: "#ffffff",
    pole: "#e8e1d2", poleD: "#a89f8e", gold: "#d8b056",
    steel: "#4d535c", steelD: "#30343a", steelL: "#737a84", smoke: "#3a3630",
    wall: "#f0e8d8", wallSh: "#cfc1a8", wallD: "#a8987c", glass: "#4f6378", trim: "#faf6ec"
  };

  // the Libya outline in the 1080-wide frame (x 176-824, y 825-1389); lon/lat → x = 176 + (lon - 9.4) * 41.5, y = 825 + (33.2 - lat) * 41.2
  K.LIBYA_D = "M263 825 L294 839 L330 837 L375 847 L409 858 L420 884 L442 900 L471 907 L512 921 L554 940 L574 945 L595 935 L609 917 L614 890 L614 869 L636 851 L682 836 L719 842 L743 857 L775 870 L809 876 L824 890 L811 935 L816 989 L818 1286 L818 1369 L776 1369 L776 1389 L611 1307 L446 1226 L372 1261 L343 1241 L280 1223 L248 1199 L209 1179 L199 1146 L176 1113 L195 1080 L191 1039 L195 985 L197 948 L211 919 L236 898 L257 865 L263 825Z";
  // the three provinces (stylised): Cyrenaica east of the Gulf of Sirte, Fezzan the south-west, Tripolitania the north-west
  I.BORDER_EW = "M566 943 L566 1285";     // Tripolitania + Fezzan | Cyrenaica
  I.BORDER_NS = "M195 990 L566 990";      // Tripolitania | Fezzan
  I.REGION = { trip: [0, 0, 566, 990], fez: [0, 990, 566, 1100], cyr: [566, 0, 600, 2000] };

  function starD(cx, cy, r, rot) {
    var d = "", ri = r * 0.382;
    for (var i = 0; i < 10; i++) {
      var a = (rot || -90) * Math.PI / 180 + i * Math.PI / 5, rr = i % 2 ? ri : r;
      d += (i ? "L" : "M") + f1(cx + rr * Math.cos(a)) + " " + f1(cy + rr * Math.sin(a));
    }
    return d + "Z";
  }
  I.starD = starD;
  /** the crescent of the flag, opening to the fly: centre of its outer circle cx, cy; h = the flag's height */
  function crescentD(cx, cy, h) {
    var r1 = h * 0.125, r2 = h * 0.1, d = h * 0.035;
    var x = (r1 * r1 - r2 * r2 + d * d) / (2 * d), y = Math.sqrt(r1 * r1 - x * x);
    var tx = cx + x, ty = cy - y, by = cy + y;
    return "M" + f1(tx) + " " + f1(ty) + "A" + f1(r1) + " " + f1(r1) + " 0 1 0 " + f1(tx) + " " + f1(by) +
      "A" + f1(r2) + " " + f1(r2) + " 0 1 1 " + f1(tx) + " " + f1(ty) + "Z";
  }
  I.crescentD = crescentD;

  /** the flag drawn flat into g at (x, y), width w (h = w / 2) → its parts */
  I.flatFlag = function (g, x, y, w) {
    var h = w / 2, p = {};
    p.red = R(g, x, y, w, h / 4 + 0.5, C.red);
    p.black = R(g, x, y + h / 4, w, h / 2, C.black);
    p.green = R(g, x, y + h * 0.75 - 0.5, w, h / 4 + 0.5, C.green);
    p.crescent = Pa(g, crescentD(x + w / 2 - h * 0.03, y + h / 2, h), C.white);
    p.star = Pa(g, starD(x + w / 2 + h * 0.085, y + h / 2, h * 0.058, -90), C.white);
    return p;
  };

  /**
   * the flag on its pole, waving: {x, y = the hoist's top, w, strips, amp, period, waves, t0, t1, pole: height or 0, tl}
   * The cloth is cut in vertical strips that rise and fall one after another (pinned at the pole), each with its own shade.
   * → {g, parts: {red, black, green, crescent, star} (inside the one drawing every strip shows), h}
   */
  /** S.wave with exact first and last pieces (the kit eases them sine.out / sine.in, which bends neighbours apart):
   *  value(t) = mid + amp · sin(2π((t − t0)/period + phase)) over [t0, t1], a chain of finite tweens */
  I.wave = function (S, target, prop, mid, amp, period, phase, t0, t1, extra) {
    var tl = S.tl; t0 = t0 || 0; t1 = t1 === undefined ? S.duration : t1;
    phase = (((phase || 0) % 1) + 1) % 1;
    function th(t) { return 2 * Math.PI * ((t - t0) / period + phase); }
    function val(t) { return mid + amp * Math.sin(th(t)); }
    function vars(v, d, e) { var o = { duration: d, ease: e }; o[prop] = v; if (extra) for (var k in extra) o[k] = extra[k]; return o; }
    function piece(ta, tb) {
      var a = th(ta), b = th(tb), sa = Math.sin(a), d = Math.sin(b) - sa;
      return function (p) { return Math.abs(d) < 1e-9 ? p : (Math.sin(a + (b - a) * p) - sa) / d; };
    }
    var s = vars(val(t0), 0, "none"); delete s.duration; delete s.ease;
    if (t0 === 0) gsap.set(target, s);
    tl.set(target, s, t0);
    var x = (((0.25 - phase) % 0.5) + 0.5) % 0.5, t = t0 + x * period;
    if (t - t0 > 0.004) tl.to(target, vars(val(t), t - t0, piece(t0, t)), t0);
    while (t < t1 - 0.004) {
      var tn = t + period / 2;
      if (tn > t1) { tl.to(target, vars(val(t1), t1 - t, piece(t, t1)), t); break; }
      tl.to(target, vars(val(tn), period / 2, "sine.inOut"), t);
      t = tn;
    }
  };

  I.flag = function (S, parent, o) {
    var w = o.w, h = w / 2, x = o.x, y = o.y, N = o.strips || 64, amp = o.amp === undefined ? h * 0.07 : o.amp;
    var P = o.period || 1.5, waves = o.waves || 1.2, t0 = o.t0 || 0, t1 = o.t1 === undefined ? S.duration : o.t1;
    var g = G(parent), id = S.id("flag"), src = E("g", { id: id }, S.defs);
    var base = o.base ? R(src, 0, 0, w, h, o.base) : null;
    var parts = I.flatFlag(src, 0, 0, w);
    parts.base = base;
    // the light on the folds, drawn in the cloth itself so every strip carries the same shade (no seams):
    // opacity(X, t) = 0.11 + 0.1 · cos(2π((t − t0)/P − X · waves / w)), a repeating band moving with the wave
    var lam = w / waves, gid = S.id("fshade");
    var lg = E("linearGradient", { id: gid, gradientUnits: "userSpaceOnUse", spreadMethod: "repeat", x1: 0, y1: 0, x2: f1(lam), y2: 0 }, S.defs);
    for (var q = 0; q <= 8; q++) E("stop", { offset: (q / 8).toFixed(3), "stop-color": "#000", "stop-opacity": (0.11 + 0.1 * Math.cos(2 * Math.PI * q / 8)).toFixed(3) }, lg);
    parts.shade = E("rect", { x: 0, y: 0, width: f1(w), height: f1(h), fill: "url(#" + gid + ")" }, src);
    var D = lam * (t1 - t0) / P;
    S.tl.fromTo(lg, { attr: { x1: 0, x2: lam } }, { attr: { x1: D, x2: D + lam }, duration: t1 - t0, ease: "none", immediateRender: false }, t0);
    if (o.pole !== 0) {
      var ph = o.pole || h * 3.2;
      R(g, x - 16, y - 24, 14, ph + 24, C.pole); R(g, x - 6, y - 24, 4, ph + 24, C.poleD, { opacity: 0.6 });
      Ci(g, x - 9, y - 30, 13, C.gold);
    }
    var cloth = G(g), TAU = Math.PI * 2, pid = S.id("fpat");
    var pat = E("pattern", { id: pid, patternUnits: "userSpaceOnUse", x: f1(x), y: f1(y), width: f1(w), height: f1(h) }, S.defs);
    E("use", { href: "#" + id }, pat);
    // the wave at each strip edge j as a phasor: A sin(θ + φ) = Im(Z e^{iθ}); a strip moves by its edges' mean
    // and leans (skewY) by their difference, so neighbouring strips meet edge to edge with no step
    function edge(j) { var kk = j / N, A = amp * Math.pow(kk, 0.85), ph = -kk * waves * TAU; return [A * Math.cos(ph), A * Math.sin(ph)]; }
    function mag(z) { return Math.sqrt(z[0] * z[0] + z[1] * z[1]); }
    function cyc(z) { return Math.atan2(z[1], z[0]) / TAU; }
    for (var i = 0; i < N; i++) {
      var sx = w * i / N, sw = w / N, k = (i + 0.5) / N;
      var zl = edge(i), zr = edge(i + 1);
      var zc = [(zl[0] + zr[0]) / 2, (zl[1] + zr[1]) / 2], zs = [(zr[0] - zl[0]) / sw, (zr[1] - zl[1]) / sw];
      // one rectangle per strip, filled with the whole flag as a pattern: a clipped group would blend each of the
      // drawing's shapes at the soft clip edge (the black stripe showed through the crescent as thin lines)
      var yg = G(cloth), wrap = G(yg);
      var l = i ? x + sx - 0.6 : x, r = i < N - 1 ? x + sx + sw + 0.6 : x + w;
      E("rect", { x: l.toFixed(2), y: f1(y), width: (r - l).toFixed(2), height: f1(h), fill: "url(#" + pid + ")" }, wrap);
      I.wave(S, yg, "y", 0, mag(zc), P, cyc(zc), t0, t1);
      I.wave(S, wrap, "skewY", 0, mag(zs) * 180 / Math.PI, P, cyc(zs), t0, t1, { svgOrigin: f1(x + sx + sw / 2) + " " + f1(y) });
    }
    return { g: g, cloth: cloth, parts: parts, src: src, h: h, w: w };
  };

  /** a small hand flag on a stick (flat, it sways as a whole): x, y = the stick's foot, w → {g (sway it), top: [x, y]} */
  I.handFlag = function (parent, x, y, w) {
    var g = G(parent), h = w / 2, stick = w * 1.6;
    R(g, x - 3, y - stick, 6, stick, "#e9dcc0");
    I.flatFlag(g, x + 3, y - stick, w);
    return { g: g, top: [x, y - stick] };
  };

  /** a steam warship of 1911, side view, bow to the left: x, y = waterline centre, s → {g, funnels: [[x, y]...]} */
  I.steamer = function (S, parent, x, y, s, o) {
    o = o || {};
    var wrap = G(parent), bob = G(wrap), g = G(bob, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    var hull = o.dark ? "#3c3a38" : C.steel, hullD = o.dark ? "#262523" : C.steelD, hullL = o.dark ? "#55524e" : C.steelL;
    // masts and rigging behind
    R(g, -232, -300, 7, 250, hullD); R(g, 178, -280, 7, 230, hullD);
    Pa(g, "M-229 -296L-330 -30M-229 -296L178 -276M181 -276L300 -26", "none", { stroke: hullD, "stroke-width": 2, opacity: 0.7 });
    // funnels
    var fun = [[-70, -96], [10, -96]];
    fun.forEach(function (f) { R(g, f[0], -196, 40, 110, hull); R(g, f[0], -196, 40, 14, hullD); R(g, f[0] + 28, -182, 12, 96, hullD, { opacity: 0.5 }); });
    // superstructure and bridge
    R(g, -190, -96, 300, 50, hullL); R(g, -210, -132, 96, 40, hull); R(g, -218, -140, 112, 10, hullD);
    for (var i = 0; i < 6; i++) R(g, -170 + i * 44, -84, 18, 12, "#20242a");
    // turrets and guns
    [[-250, -58, -1], [230, -58, 1]].forEach(function (t) {
      Pa(g, "M" + (t[0] - 34) + " -46Q" + (t[0] - 30) + " " + (t[1] - 22) + " " + t[0] + " " + (t[1] - 22) + "Q" + (t[0] + 30) + " " + (t[1] - 22) + " " + (t[0] + 34) + " -46Z", hull);
      R(g, t[2] < 0 ? t[0] - 104 : t[0] + 10, t[1] - 14, 94, 9, hullD);
    });
    // the hull: a ram bow, a long low side, the stern
    Pa(g, "M-330 -6L-318 -46L-300 -50L300 -46L316 -30L304 6Z", hull);
    Pa(g, "M-318 -46L-300 -50L300 -46L304 -40L-310 -40Z", hullL, { opacity: 0.7 });
    Pa(g, "M-330 -6L304 6L300 14L-322 10Z", hullD);
    for (i = 0; i < 9; i++) Ci(g, -240 + i * 56, -26, 4.5, "#1a1d21");
    return { g: wrap, bob: bob, inner: g, funnels: fun.map(function (f) { return [x + (f[0] + 20) * s, y - 196 * s]; }) };
  };

  /** the palace on Benghazi's sea front (ours: two storeys, an arcade, a central bay with a balcony, a roof flagpole)
      x = centre, y = foot, s → {g, balcony: [x, y], mic: g, roof: [x, y]} */
  I.palace = function (S, parent, x, y, s) {
    var wrap = G(parent), g = G(wrap, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    // side wings
    R(g, -620, -420, 1240, 420, C.wall);
    R(g, 420, -420, 200, 420, C.wallSh, { opacity: 0.7 });
    R(g, -640, -440, 1280, 26, C.trim); R(g, -640, -414, 1280, 8, C.wallD, { opacity: 0.5 });
    // the cornice line between the floors
    R(g, -630, -222, 1260, 16, C.trim); R(g, -630, -206, 1260, 6, C.wallD, { opacity: 0.4 });
    // ground floor: the arcade
    for (var i = 0; i < 10; i++) {
      var ax = -560 + i * 124; if (Math.abs(ax + 40) < 120) continue;
      Pa(g, H.archD(ax + 40, 0, 84, 170), "#6a5e50");
      Pa(g, H.archD(ax + 40, 0, 64, 150), "#3d352e");
    }
    // upper floor windows with shutters
    for (i = 0; i < 10; i++) {
      var wx = -560 + i * 124; if (Math.abs(wx + 40) < 120) continue;
      R(g, wx + 14, -380, 52, 120, C.glass, { rx: 4 }); R(g, wx + 4, -380, 10, 120, "#7d8f6a"); R(g, wx + 66, -380, 10, 120, "#7d8f6a");
      Pa(g, "M" + (wx + 6) + " -388L" + (wx + 40) + " -410L" + (wx + 74) + " -388Z", C.trim);
    }
    // the central bay, taller, with the balcony
    R(g, -150, -560, 300, 560, C.wall); R(g, 100, -560, 50, 560, C.wallSh, { opacity: 0.6 });
    Pa(g, "M-170 -560L0 -640L170 -560Z", C.trim); Pa(g, "M-140 -568L0 -626L140 -568Z", C.wallSh);
    R(g, -170, -566, 340, 14, C.trim);
    Pa(g, H.archD(0, -230, 150, 250), "#2f2a26");   // the tall balcony door
    Pa(g, H.archD(0, -230, 124, 228), "#4a443e");
    Pa(g, H.archD(0, 0, 140, 210), "#3d352e");      // the main gate
    // the balcony: a slab and a balustrade
    R(g, -170, -236, 340, 18, C.trim); R(g, -170, -218, 340, 10, C.wallD, { opacity: 0.6 });
    for (i = 0; i < 13; i++) R(g, -160 + i * 26, -296, 10, 60, C.trim, { rx: 4 });
    R(g, -172, -306, 344, 14, C.trim);
    // a microphone on a stand at the balustrade's middle
    var mic = G(g);
    R(mic, -3, -380, 6, 76, "#2a2826"); El(mic, 0, -394, 16, 22, "#3a3836"); R(mic, -12, -400, 24, 4, "#8a8680");
    // the roof flagpole
    R(g, -6, -820, 12, 190, C.pole);
    Ci(g, 0, -826, 10, C.gold);
    return { g: wrap, inner: g, balcony: [x, y - 236 * s], mic: [x, y - 394 * s], roof: [x, y - 812 * s] };
  };

  /** the assembly hall seen from the back rows: the wall, a round emblem of the world (ours, a plain globe), curved desks */
  I.hall = function (S, parent, o) {
    o = o || {};
    var g = G(parent);
    R(g, -400, -400, 1900, 2800, H.grad(S, [[0, "#1d2a3e"], [0.45, "#2c3e58"], [1, "#151d2a"]], 0, 0, 0, 1920));
    // the tall wall behind the podium, gold panels
    R(g, 240, 620, 600, 900, "#c9a45c"); R(g, 260, 640, 560, 860, "#b38d48");
    for (var i = 0; i < 7; i++) R(g, 270 + i * 80, 650, 4, 840, "#9c7a3c", { opacity: 0.6 });
    // the globe emblem
    var gl = G(g);
    Ci(gl, 540, 900, 150, "#e8dcc0"); Ci(gl, 540, 900, 150, "none", { stroke: "#7a5f2e", "stroke-width": 6 });
    [60, 110].forEach(function (r) { El(gl, 540, 900, r, 150, "none", { stroke: "#7a5f2e", "stroke-width": 3 }); });
    R(gl, 538, 750, 4, 300, "#7a5f2e"); [-100, -50, 0, 50, 100].forEach(function (dy) { var hw = Math.sqrt(150 * 150 - dy * dy); R(gl, 540 - hw, 900 + dy - 1.5, hw * 2, 3, "#7a5f2e"); });
    // two olive-like branches (simple leaves), ours
    [-1, 1].forEach(function (sd) {
      for (var k = 0; k < 9; k++) {
        var phi = 100 + k * 16, a = phi * Math.PI / 180, cx = 540 + sd * -1 * -Math.cos(a) * 185 * -1, cy = 900 + Math.sin(a) * 185;
        cx = sd < 0 ? 540 + Math.cos(a) * 185 : 540 - Math.cos(a) * 185;
        var rot = sd < 0 ? phi + 90 : 90 - phi;
        El(gl, cx, cy, 22, 9, "#7a5f2e", { transform: "rotate(" + rot + " " + f1(cx) + " " + f1(cy) + ")" });
      }
    });
    // the podium
    R(g, 380, 1380, 320, 140, "#5a3e28"); R(g, 380, 1380, 320, 16, "#7a5a3c");
    // curved rows of desks, near ones bigger
    for (var row = 0; row < 5; row++) {
      var yy = 1500 + row * 110, bend = 60 + row * 30, th = 34 + row * 10;
      Pa(g, "M-200 " + (yy + bend) + "Q540 " + (yy - bend) + " 1280 " + (yy + bend) + "L1280 " + (yy + bend + th) + "Q540 " + (yy - bend + th) + " -200 " + (yy + bend + th) + "Z", row % 2 ? "#5b3f2a" : "#6b4a32");
      for (var j = 0; j < 9; j++) { var lx = -60 + j * 150, t = (lx - 540) / 740, ly = yy + bend * (t * t * 2 - 1) * 0.5 + bend * 0.5 - 6; Ci(g, lx, ly, 4 + row, "#ffe7a8", { opacity: 0.8 }); }
    }
    return { g: g, globe: gl };
  };

  /** a raised arm holding a voting card, from below the frame: x, y = the card's centre when raised, s → {g (move it up)} */
  I.card = function (parent, x, y, s, sleeve) {
    var g = G(parent), b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    Pa(b, "M-26 60L-20 520L30 520L26 60Z", sleeve || "#2c2f3a");
    El(b, 0, 64, 26, 30, "#c99872");
    R(b, -70, -80, 140, 110, "#f7f2e6", { rx: 6 }); R(b, -70, -80, 140, 110, "none", { stroke: "#b7ab92", "stroke-width": 3, rx: 6 });
    R(b, -46, -50, 92, 8, "#9fb0c2"); R(b, -46, -30, 70, 8, "#9fb0c2");
    return { g: g };
  };

  /** a tear-off calendar on the wall: x, y = top centre, s; pages: [[big, small], …] the first on top → {g, pages: [g…]} */
  I.calendar = function (S, parent, x, y, s, pages) {
    var wrap = G(parent), g = G(wrap, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    R(g, -228, -14, 470, 640, "#000", { opacity: 0.3, filter: S.blur(14) });
    R(g, -230, 0, 460, 620, "#6b4a30", { rx: 12 });
    R(g, -210, 20, 420, 110, "#b8322a", { rx: 8 });
    Ci(g, -120, 76, 12, "#2a1b12"); Ci(g, 120, 76, 12, "#2a1b12");
    var out = [];
    for (var i = pages.length - 1; i >= 0; i--) {
      var pw = G(g), p = G(pw);
      R(p, -200, 140, 400, 460, i === pages.length - 1 ? "#f3e8d0" : "#f7eedb", { rx: 6 });
      R(p, -200, 140, 400, 6, "#d6c7a6");
      var big = E("text", { x: 0, y: 440, "text-anchor": "middle", "font-family": "Display", "font-size": 230, fill: "#2b1a0f", direction: "rtl" }, p); big.textContent = pages[i][0];
      var sm = E("text", { x: 0, y: 540, "text-anchor": "middle", "font-family": "Display", "font-size": 64, fill: "#b8322a", direction: "rtl" }, p); sm.textContent = pages[i][1];
      out.unshift({ g: pw, inner: p });
    }
    return { g: wrap, pages: out, top: [x, y + 140 * s] };
  };

  /** a firework: a trail rises from below, then bursts at (x, y): rays and sparks grow and fade. → {g} */
  I.firework = function (S, parent, x, y, r, col, at, o) {
    o = o || {};
    var tl = S.tl, g = G(parent), n = o.rays || 18, rng = S.rng(Math.round(x * 7 + y));
    var trail = R(g, x - 3, y, 6, 90, col, { opacity: 0, rx: 3 });
    var rise = o.rise === undefined ? 0.6 : o.rise, from = o.from || 1950;
    if (rise > 0) {
      tl.fromTo(trail, { opacity: 0, y: from - y }, { opacity: 0.9, y: from - y, duration: 0.01, immediateRender: false }, at - rise);
      tl.fromTo(trail, { opacity: 0.9, y: from - y }, { opacity: 0.6, y: 0, duration: rise, ease: "power2.out", immediateRender: false }, at - rise + 0.01);
      tl.fromTo(trail, { opacity: 0.6 }, { opacity: 0, duration: 0.1, immediateRender: false }, at);
    }
    var burst = G(g);
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2 + rng() * 0.2, len = r * (0.75 + rng() * 0.3);
      Pa(burst, "M" + f1(x + Math.cos(a) * len * 0.25) + " " + f1(y + Math.sin(a) * len * 0.25) + "L" + f1(x + Math.cos(a) * len) + " " + f1(y + Math.sin(a) * len), "none",
        { stroke: col, "stroke-width": 5, "stroke-linecap": "round" });
      Ci(burst, x + Math.cos(a) * len * 1.08, y + Math.sin(a) * len * 1.08 + 6, 5, i % 3 ? col : "#fff6dc");
    }
    Ci(burst, x, y, r * 0.16, "#fff6dc", { opacity: 0.8 });
    burst.style.opacity = 0;
    tl.fromTo(burst, { opacity: 0 }, { opacity: 1, duration: 0.05, immediateRender: false }, at);
    K.svgMove(tl, burst, at, 1.2, { sx: 0.2, sy: 0.2 }, { sx: 1, sy: 1 }, "power3.out", [x, y]);
    tl.fromTo(burst, { opacity: 1 }, { opacity: 0, duration: 0.9, ease: "power1.in", immediateRender: false }, at + 0.45);
    // the light it throws on the sky
    var glow = Ci(g, x, y, r * 1.6, col, { opacity: 0, filter: S.blur(60) });
    g.insertBefore(glow, g.firstChild);
    tl.fromTo(glow, { opacity: 0 }, { opacity: 0.3, duration: 0.15, immediateRender: false }, at);
    tl.fromTo(glow, { opacity: 0.3 }, { opacity: 0, duration: 1.1, ease: "power1.in", immediateRender: false }, at + 0.15);
    return { g: g };
  };

  /** a night city skyline along the shore (ours): flat-roofed blocks, a few domes and minarets, lit windows → {g} */
  I.skyline = function (S, parent, y, o) {
    o = o || {};
    var g = G(parent), r = S.rng(o.seed || 33), col = o.col || "#27273a", lit = o.lit || "#ffd88a";
    for (var x = -260; x < 1340;) {
      var w = 70 + r() * 110, h = 120 + r() * 260;
      R(g, x, y - h, w, h + 400, col);
      for (var wy = y - h + 24; wy < y - 20; wy += 40) for (var wx = x + 14; wx < x + w - 20; wx += 32) if (r() < 0.45) R(g, wx, wy, 12, 18, lit, { opacity: 0.55 + r() * 0.4 });
      if (r() < 0.18) { El(g, x + w / 2, y - h, w * 0.32, w * 0.3, col); }
      if (r() < 0.1) { R(g, x + w * 0.4, y - h - 170, 22, 170, col); El(g, x + w * 0.4 + 11, y - h - 176, 16, 18, col); }
      x += w + 8 + r() * 20;
    }
    return { g: g };
  };
})(window.Khaam);
