/* «دفتر فضول» – درج: مهرجان التمور. Pieces drawn in code (ours) on the same stage as src/derj.js: dates one by one,
   woven baskets heaped with them, a hanging bunch (عرجون), striped awnings, bunting with small lamps, a cloth banner. */
(function (K) {
  "use strict";
  var D = K.DERJ, H = K.LIBH, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  D.DATES = { gold: ["#b8741a", "#d8942a", "#eeb548"], red: ["#8a2716", "#ab3a20", "#c9583a"], dark: ["#3c190b", "#5a2812", "#7a3c1c"], amber: ["#94480f", "#b8641c", "#d6852e"] };
  /** one date, its long axis at angle a; s = its length */
  D.date = function (g, x, y, a, s, col) {
    var d = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(a) + ")" });
    El(d, s * 0.06, s * 0.13, s * 0.56, s * 0.31, "#1a0a04", { opacity: 0.42 });
    El(d, 0, 0, s * 0.54, s * 0.29, col); El(d, -s * 0.1, -s * 0.11, s * 0.28, s * 0.065, "#fff0cc", { opacity: 0.5 });
  };
  /** a heap of dates on a round rim: w, h = half width and height of the mound, ry = half depth of the rim */
  D.heap = function (S, g, cx, cy, w, h, ry, kind, s, seed) {
    var r = S.rng(seed || 1), c = D.DATES[kind], hg = G(g), st = s * 0.44, y, i;
    Pa(hg, "M" + f1(cx - w) + " " + cy + "C" + f1(cx - w * 0.8) + " " + f1(cy - h * 0.8) + " " + f1(cx - w * 0.4) + " " + f1(cy - h) + " " + cx + " " + f1(cy - h) + "C" + f1(cx + w * 0.4) + " " + f1(cy - h) + " " + f1(cx + w * 0.8) + " " + f1(cy - h * 0.8) + " " + f1(cx + w) + " " + cy + "A" + w + " " + ry + " 0 0 1 " + f1(cx - w) + " " + cy + "Z", K.shade(c[0], -0.22));
    for (y = cy - h + s * 0.2; y < cy + ry - s * 0.15; y += st) {
      var t = y < cy ? Math.pow(Math.max(0, 1 - (cy - y) / h), 0.5) : Math.sqrt(Math.max(0, 1 - Math.pow((y - cy) / ry, 2))), hw = Math.max(s * 0.2, w * t - s * 0.16), n = Math.max(1, Math.round(2 * hw / (s * 0.66)));
      for (i = 0; i < n; i++) { var u = n === 1 ? 0 : i / (n - 1) * 2 - 1; D.date(hg, cx + u * hw + (r() - 0.5) * s * 0.3, y + (r() - 0.5) * s * 0.24, -50 + r() * 100, s * (0.9 + r() * 0.2), c[Math.floor(r() * 3)]); }
    }
    return hg;
  };
  /** a woven palm basket heaped with dates. (cx, cy) = the middle of its rim, w = half its width, h = its height */
  D.basket = function (S, g, cx, cy, w, h, kind, o) {
    o = o || {};
    var bg = G(g), ry = w * 0.24, b = w * 0.74, d;
    El(bg, cx + 10, cy + h + 4, w * 1.05, ry * 0.8, "#1c0a06", { opacity: 0.45, filter: S.blur(9) });
    El(bg, cx, cy, w, ry, "#4a2a12");
    D.heap(S, bg, cx, cy, w * 0.95, o.heap || w * 0.5, ry * 0.85, kind, o.s || w * 0.25, o.seed || 1);
    d = "M" + f1(cx - w) + " " + cy + "A" + f1(w) + " " + f1(ry) + " 0 0 0 " + f1(cx + w) + " " + cy + "C" + f1(cx + w) + " " + f1(cy + h * 0.5) + " " + f1(cx + b * 1.08) + " " + f1(cy + h * 0.8) + " " + f1(cx + b) + " " + f1(cy + h) + "A" + f1(b) + " " + f1(ry * 0.6) + " 0 0 1 " + f1(cx - b) + " " + f1(cy + h) + "C" + f1(cx - b * 1.08) + " " + f1(cy + h * 0.8) + " " + f1(cx - w) + " " + f1(cy + h * 0.5) + " " + f1(cx - w) + " " + cy + "Z";
    Pa(bg, d, H.grad(S, [[0, "#e6b868"], [0.4, "#cf9a4a"], [1, "#7c4e22"]], cx - w, 0, cx + w, 0));
    var cl = D.clip(S, bg, d), n = 13, i, k, col = o.band || "#a02c26";
    function ring(t, sw, c, op) { var yy = cy + h * t, ww = w * (1 - 0.2 * t); Pa(cl, "M" + f1(cx - ww - 6) + " " + f1(yy) + "A" + f1(ww + 6) + " " + f1(ry * 0.95) + " 0 0 0 " + f1(cx + ww + 6) + " " + f1(yy), "none", { stroke: c, "stroke-width": f1(sw), opacity: op === undefined ? 1 : op }); }
    ring(0.36, h * 0.2, col); ring(0.36, h * 0.07, "#f0dcae"); ring(0.6, h * 0.06, "#2a5a58");
    for (i = 0; i < 9; i++) ring(-0.02 + i * 0.12, 2, "#5a3414", 0.6);
    for (i = 0; i <= n * 2; i++) { k = i / n - 1; var xx = cx + w * Math.sin(k * 1.45); D.line(cl, "M" + f1(xx) + " " + f1(cy - 4) + "L" + f1(cx + (xx - cx) * 0.76) + " " + f1(cy + h + ry), "#5a3414", 2, 0.4); }
    D.tex(S, bg, d, "weave", { s: 0.24, k: 0.7 });
    Pa(bg, "M" + f1(cx - w) + " " + cy + "A" + f1(w) + " " + f1(ry) + " 0 0 0 " + f1(cx + w) + " " + cy, "none", { stroke: "#f0cd88", "stroke-width": f1(Math.max(5, w * 0.075)), "stroke-linecap": "round" });
    Pa(bg, "M" + f1(cx - w) + " " + (cy + 3) + "A" + f1(w) + " " + f1(ry) + " 0 0 0 " + f1(cx + w) + " " + (cy + 3), "none", { stroke: "#5a3414", "stroke-width": f1(Math.max(5, w * 0.06)), "stroke-dasharray": "2.5 9", opacity: 0.6 });
    return bg;
  };
  /** a hanging bunch of dates: from (x, y) down, h long */
  D.bunch = function (S, g, x, y, h, kind, seed) {
    var bg = G(g), r = S.rng(seed || 1), c = D.DATES[kind], s = h * 0.13, i, k;
    D.line(bg, "M" + x + " " + y + "v" + f1(h * 0.2), "#d8a040", h * 0.045, 1);
    for (i = 0; i < 11; i++) {
      var u = i / 10 * 2 - 1, ex = x + u * h * 0.3 + (r() - 0.5) * 6, ey = y + h * (0.98 - 0.26 * u * u);
      D.line(bg, "M" + x + " " + f1(y + h * 0.18) + "Q" + f1(x + u * h * 0.24) + " " + f1(y + h * 0.3) + " " + f1(ex) + " " + f1(ey), "#d8a040", 2.4, 1);
      for (k = 0; k < 6; k++) { var t = 0.34 + k * 0.13, q = 1 - t, px = q * q * x + 2 * q * t * (x + u * h * 0.24) + t * t * ex, py = q * q * (y + h * 0.18) + 2 * q * t * (y + h * 0.3) + t * t * ey; D.date(bg, px + (r() - 0.5) * s * 0.7, py, 90 + (r() - 0.5) * 70, s, c[Math.floor(r() * 3)]); }
    }
    return bg;
  };
  /** a round woven tray seen from the front, for the craft stall */
  D.tray = function (S, g, cx, cy, rad, cols) {
    var tg = G(g), i, n = cols.length;
    Ci(tg, cx + 6, cy + 9, rad, "#1c0a06", { opacity: 0.4, filter: S.blur(6) });
    for (i = 0; i < n; i++) Ci(tg, cx, cy, rad * (1 - i / n), cols[i]);
    for (i = 0; i < n; i++) { var e = Ci(tg, cx, cy, rad * (1 - (i + 0.5) / n), "none", { stroke: "#3a1c0a", "stroke-width": f1(rad / n * 0.9), opacity: 0.28 }); e.setAttribute("stroke-dasharray", "2 " + f1(rad * 0.13)); }
    Ci(tg, cx, cy, rad, "none", { stroke: "#5a3414", "stroke-width": 3, opacity: 0.7 });
    return tg;
  };
  /** a striped awning seen from the front: its back edge at y, its front edge h lower with scallops */
  D.awning = function (S, g, x, y, w, h, cols) {
    var ag = G(g), n = 9, i, x1 = x - 20, w1 = w + 40, x0 = x + 18, w0 = w - 36, dr = w1 / n, all = "";
    for (i = 0; i < n; i++) {
      var a = x0 + w0 * i / n, b = x0 + w0 * (i + 1) / n, p = x1 + dr * i, q = p + dr;
      var d = "M" + f1(a) + " " + y + "L" + f1(b) + " " + y + "L" + f1(q) + " " + f1(y + h) + "Q" + f1(q) + " " + f1(y + h + dr * 0.62) + " " + f1((p + q) / 2) + " " + f1(y + h + dr * 0.62) + "Q" + f1(p) + " " + f1(y + h + dr * 0.62) + " " + f1(p) + " " + f1(y + h) + "Z";
      Pa(ag, d, cols[i % 2]); all += d;
    }
    Pa(ag, all, H.grad(S, [[0, "#fff0c8", 0.3], [0.62, "#fff0c8", 0], [0.72, "#2a0e08", 0.34], [1, "#2a0e08", 0.12]], 0, y, 0, y + h + dr * 0.6));
    D.tex(S, ag, all, "leather", { s: 0.4, k: 0.55 });
    D.line(ag, "M" + f1(x0) + " " + (y + 2) + "H" + f1(x0 + w0), "#fff2d0", 4, 0.7); D.line(ag, "M" + f1(x1) + " " + f1(y + h) + "H" + f1(x1 + w1), "#3a140c", 3, 0.4);
    return ag;
  };
  /** bunting: triangles and small warm lamps on a sagging cord from p to q */
  D.bunting = function (S, g, p, q, sag, n, cols, size, o) {
    o = o || {};
    var bg = G(g), mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 + sag * 2, i;
    function at(t) { var u = 1 - t; return [u * u * p[0] + 2 * u * t * mx + t * t * q[0], u * u * p[1] + 2 * u * t * my + t * t * q[1]]; }
    D.line(bg, "M" + p[0] + " " + p[1] + "Q" + mx + " " + my + " " + q[0] + " " + q[1], "#4a2416", 4, 0.9);
    for (i = 0; i < n; i++) {
      var a = at((i + 0.5) / n - 0.36 / n), b = at((i + 0.5) / n + 0.36 / n), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], fg = G(bg), c = cols[i % cols.length];
      Pa(fg, "M" + f1(a[0]) + " " + f1(a[1]) + "L" + f1(b[0]) + " " + f1(b[1]) + "L" + f1(m[0]) + " " + f1(m[1] + size) + "Z", c);
      Pa(fg, "M" + f1(m[0]) + " " + f1(m[1]) + "L" + f1(b[0]) + " " + f1(b[1]) + "L" + f1(m[0]) + " " + f1(m[1] + size) + "Z", "#2a0e08", { opacity: 0.2 });
      S.wave(fg, "rotation", 0, 5, 1.5 + (i % 4) * 0.17, (i * 0.37) % 1, o.from, o.to, { svgOrigin: f1(m[0]) + " " + f1(m[1]) });
      if (i) { var l = at(i / n); D.blend(El(bg, l[0], l[1] + 9, 30, 30, H.rgrad(S, [[0, "#ffd070", 0.75], [1, "#ffb040", 0]])), "screen"); Ci(bg, l[0], l[1] + 9, 7, "#fff0b8"); }
    }
    return bg;
  };
})(window.Khaam);
