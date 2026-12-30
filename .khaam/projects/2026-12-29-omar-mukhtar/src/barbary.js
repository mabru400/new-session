/* «دفتر فضول» – طرابلس في نشيد المارينز: pieces drawn in code (ours), on a Khaam stage, 16:9.
   Sailing ships (frigate, merchant, xebec, ketch, gunboat), Tripoli's castle and an Ottoman minaret, flags,
   cannons, barrels, a chest of coins, a camel, the Mameluke sword, the notebook spread and the coast map.
   People stay faceless: the little sailors are silhouettes with no features. */
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH, f1 = K.f1;
  var R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var B = K.BAR = {};
  var C = B.COL = {
    hull: "#3a2a20", hullD: "#241a14", hullL: "#5a4130", band: "#c9a15a", bandD: "#9c7a3e", port: "#120d0a",
    brown: "#6b4a30", brownD: "#4a3220", brownL: "#8c6440", deck: "#a07a52", mast: "#5a3e28", yard: "#3e2a1a",
    sail: "#efe4ca", sailSh: "#cbb791", sailL: "#fcf7ea", rope: "#2b2018", copper: "#a86e44",
    xeb: "#2f5b4c", xebD: "#1f3f34", xebR: "#a8382e",
    castle: "#d39c6e", castleSh: "#aa744d", castleL: "#e9bc8c", castleD: "#7f5235", castleW: "#5a3826",
    lime: "#f1eadb", limeSh: "#d2c4aa",
    usBlue: "#26376a", usRed: "#b43b3b", white: "#f4efe6", ukBlue: "#1f3266",
    gold: "#d8b056", goldD: "#a67f2e", brass: "#c79c48", steel: "#d4d7dc", steelD: "#8c919b", ivory: "#efe6cf",
    iron: "#2a2826", wood: "#7a5434", woodD: "#4f3420",
    ink: "#5a3a1e", inkL: "#8a6440", org: "#e07b2a", page: "#efe2c4", pageSh: "#dccba6", rule: "#b9c6cf", margin: "#d49a8a",
    camel: "#c49a64", camelD: "#9a7244", camelL: "#ddb985"
  };
  B.G = G;
  function attrs(a, extra) { if (extra) for (var k in extra) a[k] = extra[k]; return a; }
  function line(g, d, col, w, extra) { return Pa(g, d, "none", attrs({ stroke: col, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra)); }
  B.line = line;
  function txt(g, s, x, y, size, fill, extra) {
    var a = { x: x, y: y, "text-anchor": "middle", "font-family": "Display", "font-size": size, fill: fill, direction: "rtl" }, k;
    for (k in extra || {}) a[k] = extra[k];
    var t = E("text", a, g); t.textContent = s; return t;
  }
  B.txt = txt;
  function txtL(g, s, x, y, size, fill, extra) {   // Latin text (Markazi carries Latin): left to right
    var a = { x: x, y: y, "text-anchor": "middle", "font-family": "Text", "font-size": size, fill: fill, direction: "ltr" }, k;
    for (k in extra || {}) a[k] = extra[k];
    var t = E("text", a, g); t.textContent = s; return t;
  }
  B.txtL = txtL;

  // ======================= FLAGS =======================
  /** a flag cloth with a little wave. kind: us | uk | red | white | ott. x, y = the top corner at the staff; dir = 1 flies right, -1 left */
  B.flag = function (S, g, kind, x, y, w, h, dir) {
    dir = dir || 1;
    var fg = G(g), cloth = G(fg, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + dir + " 1)" });
    var id = S.id("fl"), cp = E("clipPath", { id: id }, S.defs);
    var d = "M0 0C" + f1(w * 0.3) + " " + f1(-h * 0.08) + " " + f1(w * 0.6) + " " + f1(h * 0.1) + " " + f1(w) + " 0L" + f1(w) + " " + f1(h) +
            "C" + f1(w * 0.6) + " " + f1(h * 1.1) + " " + f1(w * 0.3) + " " + f1(h * 0.92) + " 0 " + f1(h) + "Z";
    Pa(cp, d, "#000");
    var body = G(cloth, { "clip-path": "url(#" + id + ")" });
    if (kind === "us") {
      R(body, -2, -10, w + 4, h + 20, C.white);
      for (var i = 0; i < 15; i += 2) R(body, -2, -4 + i * (h + 8) / 15, w + 4, (h + 8) / 15, C.usRed);
      R(body, -2, -8, w * 0.42, h * 0.56, C.usBlue);
      for (var a = 0; a < 3; a++) for (var b = 0; b < 5; b++) Ci(body, w * 0.05 + b * w * 0.075, h * 0.08 + a * h * 0.15, Math.max(0.9, h * 0.025), C.white);
    } else if (kind === "uk") {
      R(body, -2, -10, w + 4, h + 20, C.ukBlue);
      line(body, "M0 0L" + w + " " + h + "M" + w + " 0L0 " + h, C.white, h * 0.2);
      line(body, "M0 0L" + w + " " + h + "M" + w + " 0L0 " + h, C.usRed, h * 0.07);
      R(body, -2, h * 0.36, w + 4, h * 0.28, C.white); R(body, w * 0.42, -10, w * 0.16, h + 20, C.white);
      R(body, -2, h * 0.42, w + 4, h * 0.16, C.usRed); R(body, w * 0.46, -10, w * 0.08, h + 20, C.usRed);
    } else if (kind === "white") {
      R(body, -2, -10, w + 4, h + 20, "#f7f3ea");
    } else {
      R(body, -2, -10, w + 4, h + 20, kind === "ott" ? "#b8312c" : "#b5372f");
    }
    Pa(cloth, d, "none", { stroke: "#000", "stroke-opacity": 0.18, "stroke-width": 1.2 });
    Pa(cloth, "M0 " + f1(h * 0.5) + "C" + f1(w * 0.3) + " " + f1(h * 0.4) + " " + f1(w * 0.6) + " " + f1(h * 0.62) + " " + f1(w) + " " + f1(h * 0.5), "none", { stroke: "#000", "stroke-opacity": 0.12, "stroke-width": h * 0.3 });
    return { g: fg, cloth: cloth };
  };

  // ======================= SHIPS =======================
  // local coords: the bow toward +x, the waterline at y = 0, up is negative
  function sheer(L, x) { var u = x / (L / 2); return -L * 0.12 - L * 0.035 * u * u; }   // the deck line, higher at both ends
  function squareSail(S, g, mx, y1, y2, w1, w2, bulge, shade) {
    var d = "M" + f1(mx - w1 / 2) + " " + f1(y1) + "L" + f1(mx + w1 / 2) + " " + f1(y1) +
            "Q" + f1(mx + w2 / 2 + bulge) + " " + f1((y1 + y2) / 2) + " " + f1(mx + w2 / 2) + " " + f1(y2) +
            "Q" + f1(mx) + " " + f1(y2 + bulge * 0.9) + " " + f1(mx - w2 / 2) + " " + f1(y2) +
            "Q" + f1(mx - w2 / 2 - bulge * 0.3) + " " + f1((y1 + y2) / 2) + " " + f1(mx - w1 / 2) + " " + f1(y1) + "Z";
    var s = Pa(g, d, H.grad(S, [[0, C.sailL], [0.55, C.sail], [1, shade || C.sailSh]], mx - w1 / 2, 0, mx + w1 / 2, 0));
    line(g, "M" + f1(mx - w1 / 2 - 6) + " " + f1(y1) + "L" + f1(mx + w1 / 2 + 6) + " " + f1(y1), C.yard, 4);
    line(g, "M" + f1(mx) + " " + f1(y1 + 4) + "L" + f1(mx) + " " + f1(y2 - 2), C.sailSh, 1.5, { opacity: 0.7 });
    return s;
  }
  function lateen(S, g, mx, foot, top, len, rake) {
    // a long yard slung across the mast, the sail hanging under it to a corner near the deck
    var a = [mx + len * 0.48, foot - 26], b = [mx - len * 0.52 + rake, top], c = [mx - len * 0.22, foot - 8];
    var d = "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]) +
            "Q" + f1((b[0] + c[0]) / 2 + 26) + " " + f1((b[1] + c[1]) / 2) + " " + f1(c[0]) + " " + f1(c[1]) +
            "Q" + f1((a[0] + c[0]) / 2) + " " + f1((a[1] + c[1]) / 2 + 22) + " " + f1(a[0]) + " " + f1(a[1]) + "Z";
    var s = Pa(g, d, H.grad(S, [[0, C.sailL], [0.6, C.sail], [1, C.sailSh]], b[0], b[1], c[0], c[1]));
    line(g, "M" + f1(a[0] + 10) + " " + f1(a[1] + 6) + "L" + f1(b[0] - 8) + " " + f1(b[1] - 5), C.yard, 4);
    return s;
  }
  function sailor(g, x, y, h, col) {   // a tiny faceless silhouette on a deck
    Pa(g, "M" + f1(x - h * 0.16) + " " + f1(y) + "L" + f1(x - h * 0.14) + " " + f1(y - h * 0.62) + "Q" + f1(x) + " " + f1(y - h * 0.74) + " " + f1(x + h * 0.14) + " " + f1(y - h * 0.62) + "L" + f1(x + h * 0.16) + " " + f1(y) + "Z", col || "#1c1814");
    Ci(g, x, y - h * 0.84, h * 0.13, col || "#1c1814");
  }
  B.sailor = sailor;
  var SHIPS = {
    frigate: { L: 640, masts: [[180, -470, 0.92], [-8, -520, 1], [-196, -410, 0.76]], kind: "square", ports: 13, col: C.hull, band: C.band },
    merchant: { L: 420, masts: [[80, -350, 0.9], [-100, -330, 0.85]], kind: "square", ports: 0, col: C.brown, band: "#c9b48a", tiers: 2 },
    xebec: { L: 360, masts: [[118, -240, 0.9], [0, -270, 1], [-122, -210, 0.8]], kind: "lateen", col: C.xeb, band: C.xebR },
    ketch: { L: 230, masts: [[26, -210, 1], [-76, -146, 0.7]], kind: "lateen", col: C.brown, band: "#d6c39a" },
    gunboat: { L: 160, masts: [[14, -136, 1]], kind: "lateen", col: "#5b3f2a", band: C.xebR, oars: 5 }
  };
  /**
   * B.ship(S, {kind, x, y, s, facing, layer, parent, flag, flagMast, sails: "full" | "none", bob, roll, phase, t0, t1,
   *            masts: [1,1,1] (0 = cut away), crew, barrels, guns: true, lean, mute})
   * → {pos (bare: move it), place, bob, tilt (bare: list it with svgMove), flip, masts: [g], sails: [g], deck(x)}
   */
  B.ship = function (S, o) {
    var spec = SHIPS[o.kind || "frigate"], L = spec.L, s = o.s || 1;
    var pos = G(o.parent || S.L(o.layer || "actors"));
    var place = G(pos, { transform: "translate(" + f1(o.x || 0) + " " + f1(o.y || 0) + ") scale(" + s + ")" });
    var bob = G(place), tilt = G(bob), flip = G(tilt, o.facing === "left" ? { transform: "scale(-1 1)" } : null);
    var out = { pos: pos, place: place, bob: bob, tilt: tilt, flip: flip, masts: [], sails: [], L: L, s: s,
                deck: function (x) { return sheer(L, x); } };
    var back = G(flip), body = G(flip), front = G(flip);
    var hx = L / 2, top0 = sheer(L, -hx), topB = sheer(L, hx), mid = sheer(L, 0), keel = L * 0.035;
    // the bowsprit and the jibs go behind the hull
    if (spec.kind === "square") {
      line(back, "M" + f1(hx - 20) + " " + f1(topB + 4) + "L" + f1(hx + L * 0.24) + " " + f1(topB - L * 0.1), C.mast, 7);
      if (o.sails !== "none") {
        var fm = spec.masts[0];
        if (!o.masts || o.masts[0]) {
          Pa(back, "M" + f1(hx + L * 0.23) + " " + f1(topB - L * 0.1) + "L" + f1(fm[0] + 6) + " " + f1(fm[1] + 70) + "Q" + f1(hx * 0.9) + " " + f1(topB - L * 0.12) + " " + f1(hx + 10) + " " + f1(topB - 8) + "Z", C.sail);
          Pa(back, "M" + f1(hx + L * 0.12) + " " + f1(topB - L * 0.05) + "L" + f1(fm[0] + 6) + " " + f1(fm[1] + 170) + "L" + f1(hx - 6) + " " + f1(topB - 4) + "Z", C.sailSh, { opacity: 0.95 });
        }
      }
    }
    // masts and sails
    var rig = G(back);
    spec.masts.forEach(function (m, i) {
      var mg = G(rig); out.masts.push(mg);
      if (o.masts && !o.masts[i]) { line(mg, "M" + m[0] + " " + f1(sheer(L, m[0])) + "L" + m[0] + " " + f1(sheer(L, m[0]) - 30), C.mast, 9); return; }
      var mx = m[0], T = m[1] * (o.mastScale || 1), D = sheer(L, mx), k = m[2];
      if (spec.kind === "square") {
        line(mg, "M" + mx + " " + f1(D) + "L" + mx + " " + f1(T), C.mast, 9 * k);
        // shrouds
        line(mg, "M" + f1(mx - 34) + " " + f1(D + 2) + "L" + mx + " " + f1(T + (D - T) * 0.35) + "L" + f1(mx + 34) + " " + f1(D + 2), C.rope, 1.6, { opacity: 0.7 });
        line(mg, "M" + f1(mx) + " " + f1(T + 6) + "L" + f1(mx + (i === 0 ? L * 0.62 : L * 0.3)) + " " + f1(i === 0 ? topB - L * 0.1 : sheer(L, mx + L * 0.3)), C.rope, 1.4, { opacity: 0.55 });
        if (o.sails !== "none") {
          var span = D - T, tiers = spec.tiers || 3, sg = G(mg); out.sails.push(sg);
          var y1 = T + 26, cuts = tiers === 3 ? [0, 0.3, 0.6, 0.9] : [0, 0.45, 0.9];
          for (var t = 0; t < tiers; t++) {
            var ya = T + 26 + span * cuts[t], yb = T + 26 + span * cuts[t + 1] - 34;
            var wa = (100 + 70 * t) * k * (L / 640) * 1.25, wb = (130 + 70 * t) * k * (L / 640) * 1.25;
            squareSail(S, sg, mx, ya, Math.min(yb, D - 40), wa, wb, 12 * k, t === tiers - 1 ? C.sailSh : null);
          }
          if (i === spec.masts.length - 1 && L >= 600) {   // the spanker
            Pa(sg, "M" + f1(mx - 4) + " " + f1(T + span * 0.36) + "L" + f1(mx - 140) + " " + f1(T + span * 0.3) + "L" + f1(mx - 172) + " " + f1(D - 30) + "L" + f1(mx - 4) + " " + f1(D - 26) + "Z", C.sailSh);
            line(sg, "M" + f1(mx) + " " + f1(D - 26) + "L" + f1(mx - 190) + " " + f1(D - 30), C.yard, 4);
          }
        } else out.sails.push(G(mg));
        if (i === 1 || spec.masts.length === 1) line(mg, "M" + mx + " " + f1(T) + "L" + mx + " " + f1(T - 26), C.mast, 4);
      } else {
        var rake = 14;
        line(mg, "M" + mx + " " + f1(D) + "L" + f1(mx + rake * 0.3) + " " + f1(T * 0.72), C.mast, 7 * k);
        if (o.sails !== "none") { var lg = G(mg); out.sails.push(lg); lateen(S, lg, mx, D, T, Math.abs(T) * 1.25, rake); }
        else out.sails.push(G(mg));
      }
    });
    // the hull
    var hd = "M" + f1(-hx) + " " + f1(top0) + "Q0 " + f1(mid + L * 0.03) + " " + f1(hx - 18) + " " + f1(topB) +
             "Q" + f1(hx + 14) + " " + f1(topB * 0.6) + " " + f1(hx - 2) + " " + f1(topB * 0.2) + "Q" + f1(hx - 14) + " " + f1(keel * 0.6) + " " + f1(hx - 40) + " " + f1(keel) +
             "L" + f1(-hx + 34) + " " + f1(keel) + "Q" + f1(-hx - 4) + " " + f1(keel * 0.2) + " " + f1(-hx - 12) + " " + f1(top0 * 0.55) + "Z";
    var id = S.id("hull"), cp = E("clipPath", { id: id }, S.defs); Pa(cp, hd, "#000");
    Pa(body, hd, H.grad(S, [[0, K.shade ? spec.col : spec.col], [1, C.hullD]], 0, top0, 0, keel));
    var inside = G(body, { "clip-path": "url(#" + id + ")" });
    R(inside, -hx - 40, -6, L + 80, keel + 20, C.copper, { opacity: 0.9 });   // the copper bottom (seen when she lists or sits on the reef)
    if (spec.ports) {
      var by = mid * 0.62;
      R(inside, -hx - 40, by - L * 0.028, L + 80, L * 0.052, spec.band);
      R(inside, -hx - 40, by - L * 0.028, L + 80, 3, C.bandD);
      for (var p = 0; p < spec.ports; p++) {
        var px = -hx + 60 + p * (L - 120) / (spec.ports - 1);
        R(inside, px - L * 0.012, by - L * 0.018, L * 0.024, L * 0.03, C.port);
        if (o.guns !== false) R(inside, px - 3, by - L * 0.005, L * 0.03, 5, "#151311");
      }
    } else {
      R(inside, -hx - 40, mid * 0.5, L + 80, Math.max(4, L * 0.02), spec.band);
    }
    R(inside, -hx - 40, mid * 0.26, L + 80, 2.5, "#000", { opacity: 0.25 });
    // the rail and the stern windows
    line(body, "M" + f1(-hx) + " " + f1(top0) + "Q0 " + f1(mid + L * 0.03) + " " + f1(hx - 18) + " " + f1(topB), C.hullL, 4);
    if (L >= 400) for (var w = 0; w < 3; w++) R(body, -hx + 8 + w * 16, top0 + 12, 10, 12, "#f1d48c", { opacity: 0.85 });
    if (spec.kind === "lateen") {   // a beak bow and a raked stern rail
      line(body, "M" + f1(hx - 16) + " " + f1(topB) + "L" + f1(hx + L * 0.12) + " " + f1(topB - L * 0.04), spec.col, 6);
      line(body, "M" + f1(-hx) + " " + f1(top0) + "L" + f1(-hx - L * 0.06) + " " + f1(top0 - L * 0.05), spec.col, 5);
    }
    // oars
    if (spec.oars) {
      var og = G(body); out.oars = og;
      for (var q = 0; q < spec.oars; q++) {
        var ox = -hx + 30 + q * (L - 70) / (spec.oars - 1);
        line(og, "M" + f1(ox) + " " + f1(mid * 0.4) + "L" + f1(ox - 26) + " " + f1(L * 0.14), "#3a2a1c", 3);
      }
    }
    // crew on deck
    (o.crew || []).forEach(function (c) { sailor(front, c[0], sheer(L, c[0]) + 2, c[1] || L * 0.06, c[2]); });
    (o.barrels || []).forEach(function (bx) { B.barrel(front, bx, sheer(L, bx) + 2, L * 0.05); });
    // the ensign at the stern
    if (o.flag) {
      var sx = -hx - 4, sy = top0;
      line(front, "M" + f1(sx) + " " + f1(sy) + "L" + f1(sx - L * 0.05) + " " + f1(sy - L * 0.16), C.mast, 3);
      out.flag = B.flag(S, front, o.flag, sx - L * 0.05, sy - L * 0.16, L * 0.13, L * 0.085, -1);
    }
    if (o.pennant) {
      var pm = spec.masts[o.pennantMast || 0], pt = pm[1] * (o.mastScale || 1);
      Pa(front, "M" + pm[0] + " " + f1(pt) + "L" + f1(pm[0] - L * 0.14) + " " + f1(pt + 8) + "L" + pm[0] + " " + f1(pt + 16) + "Z", o.pennant);
    }
    out.back = back; out.body = body; out.front = front;
    // the sea's bob, only while the place is on screen (t0..t1 in the stage's own time)
    if (o.bob !== false) {
      var ph = o.phase || 0, t0 = o.t0 || 0, t1 = o.t1 === undefined ? S.duration : o.t1;
      S.wave(bob, "y", 0, o.bobAmp === undefined ? 3 : o.bobAmp, o.bobPeriod || 2.8, ph, t0, t1);
      S.wave(bob, "rotation", 0, o.roll === undefined ? 0.7 : o.roll, 3.6, ph + 0.3, t0, t1, { svgOrigin: "0 0" });
    }
    return out;
  };

  /** a barrel of powder: x centre, y base, h height */
  B.barrel = function (g, x, y, h) {
    var w = h * 0.72;
    Pa(g, "M" + f1(x - w / 2) + " " + f1(y) + "Q" + f1(x - w * 0.62) + " " + f1(y - h / 2) + " " + f1(x - w / 2) + " " + f1(y - h) + "L" + f1(x + w / 2) + " " + f1(y - h) + "Q" + f1(x + w * 0.62) + " " + f1(y - h / 2) + " " + f1(x + w / 2) + " " + f1(y) + "Z", C.wood);
    R(g, x - w * 0.56, y - h * 0.3, w * 1.12, h * 0.08, C.iron); R(g, x - w * 0.56, y - h * 0.76, w * 1.12, h * 0.08, C.iron);
  };
  /** a cannon on its carriage, facing +x (dir -1 = left): x, y base, s */
  B.cannon = function (g, x, y, s, dir) {
    var cg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + f1((dir || 1) * s) + " " + f1(s) + ")" });
    R(cg, -40, -30, 80, 22, C.woodD, { rx: 3 });
    Ci(cg, -26, -6, 11, C.wood); Ci(cg, 26, -6, 11, C.wood);
    Pa(cg, "M-46 -50L64 -44Q70 -40 64 -36L-46 -30Q-56 -40 -46 -50Z", C.iron);
    Ci(cg, -50, -40, 9, C.iron);
    R(cg, 62, -46, 6, 12, "#1a1817");
    return cg;
  };
  /** a chest of coins: x centre, y base, w */
  B.chest = function (S, g, x, y, w, open) {
    var h = w * 0.55, cg = G(g);
    R(cg, x - w / 2, y - h, w, h, C.wood, { rx: 6 });
    R(cg, x - w / 2, y - h * 0.58, w, h * 0.1, C.brass);
    R(cg, x - w * 0.08, y - h * 0.7, w * 0.16, h * 0.3, C.brass, { rx: 3 });
    if (open) {
      for (var i = 0; i < 18; i++) El(cg, x - w * 0.42 + (i % 6) * w * 0.17, y - h - 6 - Math.floor(i / 6) * 9 + (i % 2) * 3, w * 0.075, w * 0.03, i % 3 ? C.gold : "#f0d27c");
      Pa(cg, "M" + f1(x - w / 2) + " " + f1(y - h) + "L" + f1(x - w * 0.46) + " " + f1(y - h - w * 0.42) + "L" + f1(x + w * 0.46) + " " + f1(y - h - w * 0.42) + "L" + f1(x + w / 2) + " " + f1(y - h) + "Z", C.woodD);
    } else R(cg, x - w / 2 - 4, y - h - w * 0.14, w + 8, w * 0.16, C.woodD, { rx: 8 });
    return cg;
  };
  /** one gold coin (for flying coins) */
  B.coin = function (g, x, y, r) { var c = G(g); Ci(c, x, y, r, C.gold); Ci(c, x, y, r * 0.7, "none", { stroke: C.goldD, "stroke-width": r * 0.14 }); return c; };

  // ======================= TRIPOLI =======================
  /** an Ottoman pencil minaret: x, base y, h */
  B.minaret = function (g, x, y, h, col, colSh) {
    col = col || C.lime; colSh = colSh || C.limeSh;
    var w = h * 0.085, mg = G(g);
    R(mg, x - w * 0.9, y - h * 0.18, w * 1.8, h * 0.18, col);
    R(mg, x - w / 2, y - h * 0.8, w, h * 0.62, col); R(mg, x + w * 0.12, y - h * 0.8, w * 0.38, h * 0.62, colSh);
    R(mg, x - w * 0.9, y - h * 0.62, w * 1.8, h * 0.035, colSh);   // the balcony
    R(mg, x - w * 0.8, y - h * 0.66, w * 1.6, h * 0.04, col);
    Pa(mg, "M" + f1(x - w * 0.62) + " " + f1(y - h * 0.8) + "L" + f1(x) + " " + f1(y - h) + "L" + f1(x + w * 0.62) + " " + f1(y - h * 0.8) + "Z", "#5d7f8c");
    line(mg, "M" + x + " " + f1(y - h) + "L" + x + " " + f1(y - h - h * 0.06), C.gold, 2.5);
    return mg;
  };
  /** a low dome on a cube: x centre, base y, w */
  B.domeHouse = function (g, x, y, w, col, colSh) {
    col = col || C.lime; colSh = colSh || C.limeSh;
    R(g, x - w / 2, y - w * 0.6, w, w * 0.6, col); R(g, x + w * 0.2, y - w * 0.6, w * 0.3, w * 0.6, colSh);
    Pa(g, "M" + f1(x - w * 0.4) + " " + f1(y - w * 0.6) + "Q" + f1(x - w * 0.4) + " " + f1(y - w * 1.05) + " " + x + " " + f1(y - w * 1.05) + "Q" + f1(x + w * 0.4) + " " + f1(y - w * 1.05) + " " + f1(x + w * 0.4) + " " + f1(y - w * 0.6) + "Z", col);
    Pa(g, "M" + x + " " + f1(y - w * 1.05) + "Q" + f1(x + w * 0.4) + " " + f1(y - w * 1.05) + " " + f1(x + w * 0.4) + " " + f1(y - w * 0.6) + "L" + f1(x + w * 0.12) + " " + f1(y - w * 0.6) + "Q" + f1(x + w * 0.2) + " " + f1(y - w * 0.96) + " " + x + " " + f1(y - w * 1.05) + "Z", colSh);
  };
  /** a whitewashed flat-roofed house: x left, base y, w, h, windows */
  B.house = function (g, x, y, w, h, col, colSh, dark) {
    col = col || C.lime; colSh = colSh || C.limeSh;
    R(g, x, y - h, w, h, col); R(g, x + w * 0.78, y - h, w * 0.22, h, colSh);
    R(g, x - 3, y - h - 6, w + 6, 7, colSh);
    var n = Math.max(1, Math.floor(w / 46));
    for (var i = 0; i < n; i++) R(g, x + (i + 0.5) * w / n - 6, y - h * 0.68, 12, 16, dark || "#3c5f86", { rx: 2 });
  };
  /**
   * the castle on the shore (Tripoli's Red Castle, drawn by us): x centre, y = its foot at the water, s
   * {lights: [times] lit windows at night (a list), night: true (darker)} → {g, windows}
   */
  B.castle = function (S, g, x, y, s, o) {
    o = o || {};
    var cg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + s + ")" });
    var col = o.night ? "#7a5e52" : C.castle, sh = o.night ? "#56423c" : C.castleSh, lt = o.night ? "#8d6f60" : C.castleL, dk = o.night ? "#3f2f2a" : C.castleD;
    var win = o.night ? "#ffd27a" : C.castleW, wins = [];
    // buildings inside, behind the walls
    B.house(cg, -380, -260, 150, 110, o.night ? "#9a948a" : C.lime, o.night ? "#77716a" : C.limeSh, o.night ? "#2a2c3a" : null);
    B.house(cg, -200, -300, 210, 170, col, sh, o.night ? "#2a2420" : C.castleW);
    B.domeHouse(cg, 110, -300, 120, o.night ? "#9a948a" : C.lime, o.night ? "#77716a" : C.limeSh);
    B.house(cg, 200, -280, 160, 130, lt, sh, o.night ? "#2a2420" : C.castleW);
    // the main wall with merlons
    Pa(cg, "M-520 0L-500 -130L-460 -300L460 -300L520 -150L540 0Z", col);
    Pa(cg, "M300 -300L460 -300L520 -150L540 0L330 0Z", sh, { opacity: 0.7 });
    for (var m = -455; m < 455; m += 38) R(cg, m, -322, 22, 24, m > 300 ? sh : col);
    // the talus at the water
    Pa(cg, "M-560 30L-520 -40L540 -40L590 30Z", dk);
    // the round bastion (left) and the tall tower (right)
    Pa(cg, "M-600 20L-590 -300Q-540 -330 -470 -300L-460 20Z", lt);
    Pa(cg, "M-520 20L-520 -310Q-490 -316 -470 -300L-460 20Z", col);
    for (var b = -598; b < -470; b += 32) R(cg, b, -328, 20, 22, lt);
    R(cg, 330, -440, 150, 440, col); R(cg, 430, -440, 50, 440, sh);
    for (var t = 334; t < 480; t += 34) R(cg, t, -462, 20, 24, col);
    // windows (small, dark by day; lit at night)
    [[-380, -200], [-300, -200], [-120, -200], [-40, -200], [60, -200], [180, -180], [380, -380], [380, -300], [-555, -240], [-100, -380], [-20, -380], [240, -240]].forEach(function (p, i) {
      var wv = R(cg, p[0], p[1], 16, 24, win, { rx: 3 });
      if (o.night) { wv.style.opacity = 0.9; wins.push(wv); }
    });
    // a sea gate
    Pa(cg, H.archD(40, 0, 90, 120), dk);
    return { g: cg, windows: wins };
  };
  /** the town behind the castle: whitewashed houses, palms (kit), a minaret, a dome. x0..x1, base y, s */
  B.town = function (S, g, x0, x1, y, s, o) {
    o = o || {};
    var r = S.rng(o.seed || 7), tg = G(g), col = o.night ? "#8f8a82" : C.lime, sh = o.night ? "#6d6862" : C.limeSh;
    for (var x = x0; x < x1;) {
      var w = (60 + r() * 70) * s, h = (50 + r() * 80) * s;
      B.house(tg, x, y + r() * 8 * s, w, h, col, sh, o.night ? "#2a2c3a" : "#4a6c92");
      x += w * (0.7 + r() * 0.2);
    }
    if (o.minaret) B.minaret(tg, o.minaret, y + 4, 300 * s, col, sh);
    if (o.dome) B.domeHouse(tg, o.dome, y + 6, 110 * s, col, sh);
    return tg;
  };


  // ======================= FIRE =======================
  /** a tall flame (no logs or stones: a ship's deck burning): x, y = its foot, s, seed → {g} (fade g in yourself) */
  B.flame = function (S, parent, x, y, s, seed) {
    var g = G(parent), r = S.rng(seed || 5);
    var F = [["#c2402e", 70, 190, 0.9], ["#ff8f3a", 52, 150, 0.95], ["#ffc45a", 34, 104, 1], ["#fff1c8", 16, 56, 1]];
    F.forEach(function (f, i) {
      var w = f[1] * s, h = f[2] * s, fw = G(g);
      Pa(fw, "M" + f1(x - w / 2) + " " + f1(y) + "C" + f1(x - w * 0.7) + " " + f1(y - h * 0.45) + " " + f1(x - w * 0.1) + " " + f1(y - h * 0.62) + " " + f1(x + w * 0.04) + " " + f1(y - h) +
        "C" + f1(x + w * 0.2) + " " + f1(y - h * 0.6) + " " + f1(x + w * 0.72) + " " + f1(y - h * 0.4) + " " + f1(x + w / 2) + " " + f1(y) + "Z", f[0], { opacity: f[3] });
      var so = f1(x) + " " + f1(y);
      S.wave(fw, "scaleY", 1, 0.14 + 0.04 * i, 0.3 + 0.07 * i, r(), 0, undefined, { svgOrigin: so });
      S.wave(fw, "skewX", 0, 7 - i, 0.47 + 0.11 * i, r(), 0, undefined, { svgOrigin: so });
    });
    return { g: g };
  };
  /** a column of dark smoke puffs rising from x, y between t0 and t1 */
  B.smokeCol = function (S, parent, x, y, s, t0, t1, col) {
    var g = G(parent), r = S.rng(Math.round(x));
    for (var t = t0; t < t1; t += 0.5) {
      var c = Ci(g, x + (r() - 0.5) * 30 * s, y, (40 + r() * 30) * s, col || "#2a2630", { opacity: 0 });
      var life = 3.2;
      S.tl.fromTo(c, { opacity: 0.0, x: 0, y: 0, scale: 0.5, svgOrigin: f1(x) + " " + f1(y) }, { opacity: 0.75, x: (r() - 0.3) * 60 * s, y: -120 * s, scale: 1, svgOrigin: f1(x) + " " + f1(y), duration: 0.8, ease: "power1.out", immediateRender: false }, t);
      S.tl.fromTo(c, { opacity: 0.75, x: 0, y: -120 * s, scale: 1 }, { opacity: 0, x: (r() - 0.2) * 220 * s, y: -480 * s, scale: 2.2, duration: Math.min(life, t1 + 2 - t), ease: "power1.in", immediateRender: false }, t + 0.8);
    }
    return g;
  };
  /** an explosion at x, y at time `at`: the flash, the fireball, flying debris → {g} */
  B.blast = function (S, parent, x, y, s, at) {
    var g = G(parent), r = S.rng(7);
    var ball = Ci(g, x, y, 220 * s, H.rgrad(S, [[0, "#fff6d8"], [0.35, "#ffc45a"], [0.7, "#ff7a2a", 0.8], [1, "#c2402e", 0]]), { opacity: 0 });
    S.tl.fromTo(ball, { opacity: 0, scale: 0.1, svgOrigin: x + " " + y }, { opacity: 1, scale: 1, svgOrigin: x + " " + y, duration: 0.35, ease: "power3.out", immediateRender: false }, at);
    S.tl.fromTo(ball, { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.5, svgOrigin: x + " " + y, duration: 1.6, ease: "power1.in", immediateRender: false }, at + 0.35);
    for (var i = 0; i < 16; i++) {
      var a = -Math.PI * (0.1 + 0.8 * r()), d = (260 + r() * 360) * s;
      var bit = R(g, x - 5, y - 3, 10 + r() * 16, 6 + r() * 6, i % 3 ? "#2a1a12" : "#ffb35a", { opacity: 0 });
      S.tl.fromTo(bit, { opacity: 1, x: 0, y: 0, rotation: 0, svgOrigin: x + " " + y }, { opacity: 0, x: Math.cos(a) * d, y: Math.sin(a) * d + 120 * s, rotation: (r() - 0.5) * 720, svgOrigin: x + " " + y, duration: 1.3 + r() * 0.6, ease: "power2.out", immediateRender: false }, at + 0.05);
    }
    return { g: g, ball: ball };
  };

  // ======================= THE DESERT =======================
  /** a camel in profile, walking or standing; legs swing when walking. {x, y (feet), s, facing, at, dur, cycle, load} */
  B.camel = function (S, parent, o) {
    var s = o.s || 1, pos = G(parent), pl = G(pos, { transform: "translate(" + f1(o.x) + " " + f1(o.y) + ") scale(" + f1((o.facing === "left" ? -1 : 1) * s) + " " + f1(s) + ")" });
    var bob = G(pl), body = G(bob);
    var legs = [], col = o.col || C.camel, dk = o.dark || C.camelD;
    function leg(x, far) {
      var lg = G(body); legs.push({ g: lg, x: x, far: far });
      Pa(lg, "M" + (x - 9) + " -150L" + (x - 6) + " -62L" + (x - 8) + " -4L" + (x + 10) + " -4L" + (x + 8) + " -62L" + (x + 10) + " -150Z", far ? dk : col);
      El(lg, x + 2, -3, 14, 5, far ? dk : col);
      return lg;
    }
    leg(-70, true); leg(62, true);
    Pa(body, "M-118 -150Q-128 -190 -96 -210Q-60 -238 -30 -270Q0 -296 30 -262Q56 -228 86 -214Q118 -196 112 -150Q90 -124 0 -128Q-90 -124 -118 -150Z", col);
    Pa(body, "M-118 -150Q-90 -126 0 -130Q90 -126 112 -150Q96 -140 0 -142Q-96 -140 -118 -150Z", dk, { opacity: 0.6 });
    Pa(body, "M-120 -170Q-140 -160 -144 -130", "none", { stroke: dk, "stroke-width": 8, "stroke-linecap": "round" });   // the tail
    var neck = G(body);
    Pa(neck, "M92 -200Q140 -196 150 -240Q156 -280 176 -300Q200 -312 222 -300L232 -286Q214 -290 200 -278Q184 -262 178 -226Q168 -178 108 -160Z", col);
    El(neck, 222, -296, 22, 13, col);
    El(neck, 212, -306, 5, 4, dk);   // an ear, never an eye
    leg(-50, false); leg(80, false);
    if (o.load) { R(body, -66, -286, 120, 44, o.load, { rx: 10 }); R(body, -70, -250, 128, 10, "#5b3a22"); }
    if (o.walk) {
      var w = o.walk, cyc = w.cycle || 1.1, t0 = w.at || 0, t1 = t0 + (w.dur || S.duration);
      legs.forEach(function (l, i) { S.wave(l.g, "rotation", 0, 16, cyc, (i % 2) * 0.5 + (l.far ? 0.25 : 0), t0, t1, { svgOrigin: l.x + " -150" }); });
      S.wave(bob, "y", 0, 4, cyc / 2, 0, t0, t1);
      S.wave(neck, "rotation", 0, 3, cyc, 0.1, t0, t1, { svgOrigin: "100 -190" });
    }
    return { pos: pos, body: body };
  };

  /** the Mameluke sword: a curved blade, an ivory grip, a brass cross. x = the hilt, y, len, angle */
  B.sword = function (S, g, x, y, len, ang) {
    var sg = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + (ang || 0) + ")" });
    var L = len;
    Pa(sg, "M0 -10C" + f1(L * 0.4) + " -14 " + f1(L * 0.78) + " -" + f1(L * 0.06) + " " + f1(L) + " -" + f1(L * 0.16) + "C" + f1(L * 0.8) + " -" + f1(L * 0.03) + " " + f1(L * 0.42) + " 6 0 8Z",
       H.grad(S, [[0, "#f6f8fb"], [0.5, C.steel], [1, C.steelD]], 0, -14, 0, 10));
    line(sg, "M10 -2C" + f1(L * 0.4) + " -4 " + f1(L * 0.75) + " -" + f1(L * 0.05) + " " + f1(L * 0.96) + " -" + f1(L * 0.145), "#ffffff", 2, { opacity: 0.7 });
    Pa(sg, "M-8 -46L8 -46L10 -16L28 -12L28 12L10 16L8 46L-8 46L-10 16L-26 12L-26 -12L-10 -16Z", C.brass);
    Ci(sg, 0, 0, 12, C.gold);
    Pa(sg, "M-20 -10L-150 -14Q-176 -10 -180 0Q-176 10 -150 14L-20 10Z", C.ivory);
    for (var i = 0; i < 6; i++) Ci(sg, -40 - i * 20, 0, 3.4, C.brass);
    Pa(sg, "M-176 -14Q-204 -16 -206 0Q-204 16 -176 14Z", C.brass);
    return sg;
  };

  // ======================= THE NOTEBOOK =======================
  /** the channel's notebook open on dark wood, as a two-page spread. {x0, y0, x1, y1, rot} → {page (both pages), L, R} */
  B.notebook = function (S, o) {
    o = o || {};
    var g = S.L(o.layer || "far"), x0 = o.x0 || 200, y0 = o.y0 || 70, x1 = o.x1 || 1720, y1 = o.y1 || 930, mid = (x0 + x1) / 2;
    R(g, -400, -300, 2720, 1700, H.grad(S, [[0, "#2a1b12"], [0.5, "#4a3020"], [1, "#2a1b12"]], 0, 0, 1920, 0));
    for (var i = 0; i < 24; i++) R(g, -400, -280 + i * 64, 2720, 3, "#5e3e28", { opacity: 0.35 });
    var page = G(S.L(o.pageLayer || "near"), o.rot ? { transform: "rotate(" + o.rot + " " + mid + " " + ((y0 + y1) / 2) + ")" } : null);
    R(page, x0 + 18, y0 + 30, x1 - x0, y1 - y0, "#000", { opacity: 0.35, filter: S.blur(20) });
    R(page, x0 - 14, y0 - 10, x1 - x0 + 28, y1 - y0 + 24, "#6b3a22", { rx: 18 });   // the leather cover
    Pa(page, "M" + x0 + " " + (y0 + 14) + "Q" + f1(mid - 260) + " " + (y0 - 6) + " " + f1(mid - 6) + " " + (y0 + 8) + "L" + f1(mid - 6) + " " + y1 + "Q" + f1(mid - 260) + " " + (y1 - 14) + " " + x0 + " " + (y1 - 4) + "Z", C.page);
    Pa(page, "M" + x1 + " " + (y0 + 14) + "Q" + f1(mid + 260) + " " + (y0 - 6) + " " + f1(mid + 6) + " " + (y0 + 8) + "L" + f1(mid + 6) + " " + y1 + "Q" + f1(mid + 260) + " " + (y1 - 14) + " " + x1 + " " + (y1 - 4) + "Z", C.page);
    for (var y = y0 + 110; y < y1 - 20; y += 56) { R(page, x0 + 30, y, mid - x0 - 60, 2, C.rule, { opacity: 0.75 }); R(page, mid + 30, y, x1 - mid - 60, 2, C.rule, { opacity: 0.75 }); }
    R(page, mid - 70, y0 + 16, 2.5, y1 - y0 - 24, C.margin, { opacity: 0.7 }); R(page, x1 - 70, y0 + 16, 2.5, y1 - y0 - 24, C.margin, { opacity: 0.7 });
    R(page, mid - 24, y0 + 6, 48, y1 - y0, H.grad(S, [[0, "#000", 0], [0.5, "#000", 0.22], [1, "#000", 0]], mid - 24, 0, mid + 24, 0));
    return { page: page, x0: x0, y0: y0, x1: x1, y1: y1, mid: mid };
  };

  // the coast of North Africa (lon, lat), Tunisia to Sinai, simplified by hand
  var COAST = [[8.4, 36.95], [9.85, 37.3], [10.3, 37.0], [11.05, 37.08], [10.6, 36.4], [10.64, 35.83], [11.06, 35.5], [10.76, 34.74],
    [10.1, 33.88], [10.85, 33.8], [11.12, 33.5], [11.56, 33.17], [12.08, 32.93], [13.19, 32.89], [14.26, 32.65], [15.2, 32.38],
    [15.4, 31.9], [16.59, 31.2], [17.6, 30.9], [18.57, 30.5], [19.58, 30.42], [20.05, 31.0], [20.07, 32.12], [20.58, 32.53],
    [21.2, 32.82], [21.97, 32.92], [22.64, 32.77], [23.1, 32.6], [23.97, 32.08], [25.09, 31.76], [25.16, 31.57], [25.9, 31.6],
    [27.24, 31.35], [28.95, 30.83], [29.92, 31.2], [30.4, 31.47], [31.2, 31.6], [31.8, 31.52], [32.3, 31.27], [33.2, 31.1]];
  var SICILY = [[12.43, 37.8], [13.3, 38.2], [15.65, 38.27], [15.1, 37.0], [15.3, 36.7], [14.5, 36.78], [12.6, 37.6]];
  var ITALY = [[15.4, 40.6], [15.7, 39.9], [15.65, 38.6], [15.9, 37.95], [16.6, 38.4], [17.15, 39.0], [16.6, 39.6], [16.9, 40.4], [17.9, 40.3], [18.5, 40.1], [18.4, 40.6], [17.0, 41.2], [16.0, 41.5]];
  B.COAST = COAST;
  B.CITIES = { tripoli: [13.19, 32.89, "طرابلس"], derna: [22.64, 32.77, "درنة"], alex: [29.92, 31.2, "الإسكندرية"], tunis: [10.18, 36.8, "تونس"],
               malta: [14.42, 35.9, "مالطا"], benghazi: [20.07, 32.12, "بنغازي"] };
  /** a projection for a map box: {lon0, lat0 (top-left), k px per degree, x, y} → fn(lon, lat) → [x, y] */
  B.proj = function (o) { var c = Math.cos(33 * Math.PI / 180); return function (lon, lat) { return [o.x + (lon - o.lon0) * o.k * c, o.y + (o.lat0 - lat) * o.k]; }; };
  function smoothPts(pts) { return K.smooth ? K.smooth(pts, false, 0.35) : "M" + pts.map(function (p) { return f1(p[0]) + " " + f1(p[1]); }).join("L"); }
  /**
   * the map drawn in ink on the page: {proj, bottom (y the land fills to), land, sea, italy: true, still: true | at, dur}
   * → {coast (path el), land, pt(name) → [x, y]}
   */
  B.map = function (S, g, o) {
    var P = o.proj, mg = G(g);
    if (o.clip) {
      var cid = S.id("mc"), cpm = E("clipPath", { id: cid }, S.defs);
      R(cpm, o.clip[0], o.clip[1], o.clip[2] - o.clip[0], o.clip[3] - o.clip[1], "#000");
      mg.setAttribute("clip-path", "url(#" + cid + ")");
    }
    var pts = COAST.map(function (p) { return P(p[0], p[1]); }), d = smoothPts(pts);
    var bottom = o.bottom || 760, x0 = pts[0][0], x1 = pts[pts.length - 1][0];
    var land = Pa(mg, d + "L" + f1(x1) + " " + bottom + "L" + f1(x0) + " " + bottom + "Z", o.land || "#e6cf9f", { opacity: 0.75 });
    var seaPts = d + "L" + f1(x1) + " " + f1(Math.min.apply(null, pts.map(function (p) { return p[1]; })) - 260) + "L" + f1(x0) + " " + f1(Math.min.apply(null, pts.map(function (p) { return p[1]; })) - 260) + "Z";
    Pa(mg, seaPts, o.sea || "#9fc0cf", { opacity: 0.32 });
    var sic = SICILY.map(function (p) { return P(p[0], p[1]); }), it = ITALY.map(function (p) { return P(p[0], p[1]); });
    Pa(mg, K.smooth(sic, true, 0.35), o.land || "#e6cf9f", { opacity: 0.75, stroke: C.ink, "stroke-width": 3 });
    if (o.italy !== false) Pa(mg, K.smooth(it, false, 0.35), "none", { stroke: C.ink, "stroke-width": 3, opacity: 0.85 });
    var m = P(14.42, 35.9); El(mg, m[0], m[1], 6, 4, C.ink);
    var coast;
    if (o.still !== false && o.at === undefined) coast = line(mg, d, C.ink, 4.2);
    else coast = S.ink({ d: d, parent: mg, at: o.at || 0, dur: o.dur || 1.4, width: 4.2, color: C.ink });
    return { g: mg, coast: coast, land: land, pt: function (n) { var c = B.CITIES[n]; return P(c[0], c[1]); } };
  };
  /** a city dot with its name (ink): returns {g}. side: "up" | "down" */
  B.city = function (g, p, name, side, size, col) {
    var cg = G(g); size = size || 34;
    Ci(cg, p[0], p[1], 8, col || C.ink); Ci(cg, p[0], p[1], 14, "none", { stroke: col || C.ink, "stroke-width": 2.5, opacity: 0.6 });
    txt(cg, name, p[0], side === "down" ? p[1] + size + 14 : p[1] - 22, size, col || C.ink);
    return { g: cg };
  };
})(window.Khaam);
