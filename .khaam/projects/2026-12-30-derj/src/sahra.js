/* «دفتر فضول» – درج: سهرة مهرجان درج السياحي. Pieces drawn in code (ours): the old-town front with its whitewash, triangles and
   horned towers, the round open stage, the band and its instruments, the crowd seen from behind. Studied from a public
   recording of the festival for what is there only; no frame, face, sign or sound of it is used. People are faceless. */
(function (K) {
  "use strict";
  var D = K.DERJ, H = K.LIBH, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G;
  var W = { hi: "#fff3dc", mid: "#ecd6b6", lo: "#c39e78", hole: "#1c0f12", wood: "#6a4028", woodD: "#3c2016" };
  D.WH = W;
  function txt(g, s, x, y, size, fill) { var t = K.el("text", { x: f1(x), y: f1(y), "text-anchor": "middle", "font-family": "Display", "font-size": size, fill: fill, direction: "rtl" }, g); t.textContent = s; return t; }
  /** a hand-smoothed white patch round (cx, top..base), w wide */
  function blob(cx, top, base, w, r, j) {
    var a = cx - w / 2, b = cx + w / 2; function q(k) { return (r() - 0.5) * k * j; }
    return "M" + f1(a + q(6)) + " " + f1(base) + "C" + f1(a - 6 * j + q(8)) + " " + f1(base - (base - top) * 0.4) + " " + f1(a + q(8)) + " " + f1(top + 30 * j) + " " + f1(a + 10 * j) + " " + f1(top + 8 * j) +
      "Q" + f1(cx) + " " + f1(top - 10 * j + q(6)) + " " + f1(b - 10 * j) + " " + f1(top + 8 * j) + "C" + f1(b + q(8)) + " " + f1(top + 30 * j) + " " + f1(b + 6 * j + q(8)) + " " + f1(base - (base - top) * 0.4) + " " + f1(b + q(6)) + " " + f1(base) + "Z";
  }
  /** a small window: whitewash round it, the dark opening, wooden bars */
  D.win = function (S, g, cx, cy, w, h, k, seed) {
    var r = S.rng(seed || 1), d = blob(cx, cy - h / 2 - 15 * k, cy + h / 2 + 16 * k, w + 32 * k, r, k) ;
    Pa(g, d, "#2a120c", { opacity: 0.3, transform: "translate(" + f1(3 * k) + " " + f1(5 * k) + ")" });
    Pa(g, d, H.grad(S, [[0, W.hi], [1, W.mid]], 0, cy - h, 0, cy + h)); D.tex(S, g, d, "plaster", { s: 0.5 * k, k: 0.6 });
    R(g, cx - w / 2, cy - h / 2, w, h, W.hole, { rx: 3 * k }); R(g, cx - w / 2, cy - h / 2, w, 5 * k, "#000", { opacity: 0.5 });
    for (var i = 1; i < 4; i++) D.line(g, "M" + f1(cx - w / 2 + w * i / 4) + " " + f1(cy - h / 2 + 2) + "V" + f1(cy + h / 2 - 2), W.wood, 3 * k, 0.9);
    D.line(g, "M" + f1(cx - w / 2 + 2) + " " + f1(cy) + "H" + f1(cx + w / 2 - 2), W.wood, 3 * k, 0.9);
  };
  /** a door: whitewash round it (three peaks over it when horn), palm-wood planks */
  D.door = function (S, g, cx, base, w, h, k, o) {
    o = o || {};
    var r = S.rng(o.seed || 5), top = base - h, b = 22 * k, d = blob(cx, top - b, base, w + b * 2.2, r, k), i;
    if (o.horn) [-1, 0, 1].forEach(function (q) { var x = cx + q * (w * 0.42 + b * 0.4), y = top - b + 4 * k, hh = (q ? 30 : 38) * k; d += "M" + f1(x - 17 * k) + " " + f1(y + 8 * k) + "Q" + f1(x - 9 * k) + " " + f1(y - hh * 0.5) + " " + f1(x) + " " + f1(y - hh) + "Q" + f1(x + 9 * k) + " " + f1(y - hh * 0.5) + " " + f1(x + 17 * k) + " " + f1(y + 8 * k) + "Z"; });
    Pa(g, d, "#2a120c", { opacity: 0.3, transform: "translate(" + f1(4 * k) + " " + f1(5 * k) + ")" });
    Pa(g, d, H.grad(S, [[0, W.hi], [1, W.mid]], 0, top - b, 0, base)); D.tex(S, g, d, "plaster", { s: 0.6 * k, k: 0.6 });
    var dd = D.rect(cx - w / 2, top, w, h); Pa(g, dd, o.open ? W.hole : H.grad(S, [[0, W.woodD], [0.25, W.wood], [1, "#7e4e30"]], 0, top, 0, base));
    if (!o.open) { D.tex(S, g, dd, "wood", { s: 0.4 * k, k: 0.8 }); for (i = 1; i < 5; i++) D.line(g, "M" + f1(cx - w / 2 + w * i / 5) + " " + f1(top + 3) + "V" + base, W.woodD, 2.4 * k, 0.8); [0.24, 0.72].forEach(function (t) { R(g, cx - w / 2, top + h * t, w, 9 * k, W.woodD, { opacity: 0.8 }); }); Ci(g, cx - w * 0.36, top + h * 0.5, 4.5 * k, "#d8a85c"); }
    R(g, cx - w / 2, top, w, 10 * k, "#000", { opacity: 0.4 });
  };
  /** the front of the old town: a mud wall, its white parapet with a row of triangles */
  D.front = function (S, g, x0, x1, top, base, k, o) {
    o = o || {};
    var r = S.rng(o.seed || 3), i, x, band = 62 * k, d = D.rect(x0, top + 6 * k, x1 - x0, base - top);
    Pa(g, d, H.grad(S, [[0, "#a86c48"], [0.45, "#cf9160"], [1, "#e2ab76"]], 0, top, 0, base));
    D.tex(S, g, d, "earth", { s: 0.55 * k, k: 0.55 }); D.tex(S, g, d, "plaster", { s: 0.75 * k, k: 0.95 });
    R(g, x0, base - 70 * k, x1 - x0, 70 * k, H.grad(S, [[0, "#2a120c", 0], [1, "#2a120c", 0.42]], 0, base - 70 * k, 0, base));
    var p = "M" + x0 + " " + f1(top), q = "", n = Math.round((x1 - x0) / (58 * k)), st = (x1 - x0) / n;
    for (i = 1; i <= n; i++) p += "Q" + f1(x0 + st * (i - 0.5)) + " " + f1(top - (3 + r() * 6) * k) + " " + f1(x0 + st * i) + " " + f1(top + (r() - 0.5) * 4 * k);
    p += "V" + f1(top + band);
    for (i = n; i >= 1; i--) p += "Q" + f1(x0 + st * (i - 0.5)) + " " + f1(top + band + (r() - 0.35) * 16 * k) + " " + f1(x0 + st * (i - 1)) + " " + f1(top + band + (r() - 0.5) * 5 * k);
    p += "Z";
    Pa(g, p, "#2a120c", { opacity: 0.32, transform: "translate(0 " + f1(8 * k) + ")" });
    Pa(g, p, H.grad(S, [[0, W.hi], [1, W.mid]], 0, top, 0, top + band)); D.tex(S, g, p, "plaster", { s: 0.6 * k, k: 0.65 });
    for (i = 0; i < n; i++) { x = x0 + st * (i + 0.5); var y = top + band * 0.68, a = 11 * k, hh = 24 * k; Pa(g, "M" + f1(x - a) + " " + f1(y) + "L" + f1(x) + " " + f1(y - hh) + "L" + f1(x + a) + " " + f1(y) + "Z", "#3a1c16"); D.line(g, "M" + f1(x - a) + " " + f1(y + 2 * k) + "H" + f1(x + a), "#fff8ea", 2.4 * k, 0.7); }
    return { d: d, band: top + band };
  };
  /** a square tower of the old town: mud, two small windows, a white cap with four horns */
  D.horned = function (S, g, cx, base, w, h, k, o) {
    o = o || {};
    var top = base - h, tw = w * 0.86, cap = 40 * k, lit = o.light === undefined ? 1 : o.light;
    var d = D.poly([[cx - w / 2, base], [cx - tw / 2, top], [cx + tw / 2, top], [cx + w / 2, base]]);
    Pa(g, d, H.grad(S, lit > 0 ? [[0, "#8a5438"], [0.35, "#c08254"], [1, "#e6b07c"]] : [[0, "#e6b07c"], [0.65, "#c08254"], [1, "#8a5438"]], cx - w / 2, 0, cx + w / 2, 0));
    D.tex(S, g, d, "earth", { s: 0.55 * k, k: 0.55 }); D.tex(S, g, d, "plaster", { s: 0.7 * k, k: 0.95 });
    var c = "M" + f1(cx - tw / 2 - 7 * k) + " " + f1(top + cap) + "L" + f1(cx - tw / 2 - 6 * k) + " " + f1(top) + "Q" + f1(cx) + " " + f1(top - 5 * k) + " " + f1(cx + tw / 2 + 6 * k) + " " + f1(top) + "L" + f1(cx + tw / 2 + 7 * k) + " " + f1(top + cap) + "Q" + f1(cx) + " " + f1(top + cap + 9 * k) + " " + f1(cx - tw / 2 - 7 * k) + " " + f1(top + cap) + "Z";
    [-1, 1].forEach(function (s) { var x = cx + s * (tw / 2 - 9 * k); c += "M" + f1(x - 17 * k) + " " + f1(top + 6 * k) + "Q" + f1(x - 12 * k) + " " + f1(top - 24 * k) + " " + f1(x + s * 5 * k) + " " + f1(top - 52 * k) + "Q" + f1(x + 12 * k) + " " + f1(top - 24 * k) + " " + f1(x + 17 * k) + " " + f1(top + 6 * k) + "Z"; });
    c += "M" + f1(cx - 13 * k) + " " + f1(top + 4 * k) + "L" + f1(cx) + " " + f1(top - 27 * k) + "L" + f1(cx + 13 * k) + " " + f1(top + 4 * k) + "Z";
    Pa(g, c, "#2a120c", { opacity: 0.32, transform: "translate(0 " + f1(7 * k) + ")" }); Pa(g, c, H.grad(S, [[0, W.hi], [1, W.mid]], 0, top - 50 * k, 0, top + cap)); D.tex(S, g, c, "plaster", { s: 0.5 * k, k: 0.6 });
    [-1, 0, 1].forEach(function (s) { var x = cx + s * tw * 0.27, y = top + cap * 0.72; Pa(g, "M" + f1(x - 8 * k) + " " + f1(y) + "L" + f1(x) + " " + f1(y - 18 * k) + "L" + f1(x + 8 * k) + " " + f1(y) + "Z", "#3a1c16"); });
    (o.wins || [0.32, 0.55]).forEach(function (t, i) { D.win(S, g, cx, top + h * t, w * 0.2, w * 0.24, k * 0.72, 40 + i); });
  };
  /** small warm lamps on a sagging cord */
  D.lamps = function (S, g, p, q, sag, n, k) {
    var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2 + sag * 2, i, t, u, x, y, gl = H.rgrad(S, [[0, "#ffd890", 0.9], [0.3, "#ffb850", 0.4], [1, "#ff9a30", 0]]);
    D.line(g, "M" + p[0] + " " + p[1] + "Q" + mx + " " + my + " " + q[0] + " " + q[1], "#120c14", 3.5 * k, 0.9);
    for (i = 1; i < n; i++) { t = i / n; u = 1 - t; x = u * u * p[0] + 2 * u * t * mx + t * t * q[0]; y = u * u * p[1] + 2 * u * t * my + t * t * q[1] + 11 * k; var c = D.blend(El(g, x, y, 40 * k, 40 * k, gl), "screen"); S.wave(c, "opacity", 0.75, 1, 1.6 + (i % 5) * 0.23, (i * 0.37) % 1); El(g, x, y, 7 * k, 9 * k, "#fff4c8"); }
  };
  /** the cloth with the festival's name, tied at both ends */
  D.nameCloth = function (S, g, s, box, cx, y, w, h, size, tie) {
    var x = cx - w / 2, sg = 18, k = size / 100, d = "M" + x + " " + y + "Q" + cx + " " + (y + sg) + " " + (x + w) + " " + y + "L" + (x + w - 7) + " " + (y + h) + "Q" + cx + " " + (y + h + sg + 3) + " " + (x + 7) + " " + (y + h) + "Z";
    D.line(g, "M" + (x + 5) + " " + (y + 8) + "L" + tie[0] + " " + tie[1] + "M" + (x + w - 5) + " " + (y + 8) + "L" + tie[2] + " " + tie[3] + "M" + (x + 9) + " " + (y + h - 8) + "L" + tie[0] + " " + (tie[1] + h * 0.8) + "M" + (x + w - 9) + " " + (y + h - 8) + "L" + tie[2] + " " + (tie[3] + h * 0.8), "#1a1014", 4, 0.9);
    Pa(g, d, "#0c0610", { opacity: 0.5, filter: S.blur(12), transform: "translate(6 16)" });
    Pa(g, d, H.grad(S, [[0, "#f3e2c2"], [0.5, "#fff4de"], [1, "#f3e0bd"]], x, 0, x + w, 0)); D.tex(S, g, d, "paper", { s: 0.7, k: 0.8 });
    D.line(g, "M" + (x + 20) + " " + (y + 18) + "Q" + cx + " " + (y + sg + 17) + " " + (x + w - 20) + " " + (y + 18) + "M" + (x + 25) + " " + (y + h - 16) + "Q" + cx + " " + (y + h + sg - 14) + " " + (x + w - 25) + " " + (y + h - 16), "#b03a28", 6, 0.95);
    txt(g, s, cx - ((box[0] + box[1]) / 2 - box[4] / 2) * k, y + h / 2 + sg / 2 + 1 - (box[2] + box[3]) / 2 * k, size, "#8e2f22");
  };

  // ======================= THE BAND =======================
  /** the dark embroidered waistcoat (فرملة) over a white shirt and long robe */
  D.vest = function (S, fig, col, gold) {
    var id = "#" + fig.paths.torso.getAttribute("id"), h = fig.H, us = fig.inner.querySelectorAll('use[href="' + id + '"]'), n = us.length;
    us[n - 1].setAttribute("fill", H.grad(S, [[0, K.shade(col, -0.25)], [0.6, col], [1, K.shade(col, 0.3)]], -0.08 * h, 0, 0.09 * h, 0));
    var L = fig.at(fig.pose0).local, g = G(null), nb = L.neckBase, hp = L.hip, u = [hp[0] - nb[0], hp[1] - nb[1]];
    // the open front: the white shirt shows down to the belt, gold braid along its edge
    var hold = fig.hold(function () {}, {}); fig.inner.insertBefore(g, hold.g);
    // the kit draws the robe's fold over everything: put it under what he holds
    var fo = fig.inner.querySelector('use[href="#' + fig.paths.foldN.getAttribute("id") + '"]'), pk = fig.inner.querySelector('use[href="#' + fig.paths.placket.getAttribute("id") + '"]');
    if (fo) fig.inner.insertBefore(fo, g); if (pk) pk.parentNode.removeChild(pk);
    function p(t, off) { return f1(nb[0] + u[0] * t + off * h) + " " + f1(nb[1] + u[1] * t); }
    Pa(g, "M" + p(0.02, 0.014) + "L" + p(0.05, 0.05) + "L" + p(0.5, 0.064) + "L" + p(0.92, 0.056) + "L" + p(0.92, 0.036) + "L" + p(0.45, 0.034) + "Z", "#f6f0e4");
    D.line(g, "M" + p(0.02, 0.012) + "L" + p(0.45, 0.032) + "L" + p(0.92, 0.034), gold || "#d8a648", Math.max(1.6, h * 0.0085), 1);
    [0.2, 0.36, 0.52, 0.68].forEach(function (t) { D.line(g, "M" + p(t, 0.008 + t * 0.024) + "L" + p(t + 0.015, -0.012 + t * 0.024), gold || "#d8a648", Math.max(1.2, h * 0.005), 0.9); });
    return { g: g, before: hold.g };
  };
  /** put a drawing in his lap: in his own space (px, feet at 0, +x = the way he faces), under his near arm */
  D.lap = function (fig, vest, draw) { var g = G(null); fig.inner.insertBefore(g, vest.before); draw(g, fig.H, fig.at(fig.pose0)); return g; };
  function rotG(g, x, y, a) { return G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") rotate(" + f1(a) + ")" }); }
  D.oud = function (S) { return function (par, h, A) {
    var n = A.local.handN, f = A.local.handF, a = Math.atan2(f[1] - n[1], f[0] - n[0]) * 180 / Math.PI, g = rotG(par, n[0], n[1], a), i;
    // +x = along the neck. the bent peg box, the neck, the pear body
    Pa(g, D.poly([[0.21 * h, -0.012 * h], [0.225 * h, -0.02 * h], [0.17 * h, -0.085 * h], [0.15 * h, -0.078 * h]].map(function (p) { return [p[0] + 0.02 * h, p[1]]; })), "#4a2416");
    for (i = 0; i < 4; i++) D.line(g, "M" + f1((0.222 - i * 0.012) * h) + " " + f1((-0.03 - i * 0.013) * h) + "l" + f1(0.022 * h) + " " + f1(-0.006 * h), "#2a120c", 0.007 * h, 1);
    Pa(g, D.poly([[0.08 * h, -0.019 * h], [0.245 * h, -0.013 * h], [0.245 * h, 0.013 * h], [0.08 * h, 0.019 * h]]), "#3a1a12");
    var body = "M" + f1(0.105 * h) + " " + f1(-0.02 * h) + "C" + f1(0.05 * h) + " " + f1(-0.05 * h) + " " + f1(0.0 * h) + " " + f1(-0.1 * h) + " " + f1(-0.075 * h) + " " + f1(-0.1 * h) + "C" + f1(-0.145 * h) + " " + f1(-0.1 * h) + " " + f1(-0.168 * h) + " " + f1(-0.05 * h) + " " + f1(-0.168 * h) + " 0C" + f1(-0.168 * h) + " " + f1(0.05 * h) + " " + f1(-0.145 * h) + " " + f1(0.1 * h) + " " + f1(-0.075 * h) + " " + f1(0.1 * h) + "C0 " + f1(0.1 * h) + " " + f1(0.05 * h) + " " + f1(0.05 * h) + " " + f1(0.105 * h) + " " + f1(0.02 * h) + "Z";
    Pa(g, body, "#2a120c", { opacity: 0.4, transform: "translate(" + f1(0.006 * h) + " " + f1(0.014 * h) + ")" });
    Pa(g, body, H.grad(S, [[0, "#f0be74"], [0.55, "#d8944a"], [1, "#a8622c"]], 0, -0.1 * h, 0, 0.1 * h), { stroke: "#5a2a16", "stroke-width": f1(0.011 * h) }); D.tex(S, g, body, "wood", { s: h / 1100, k: 0.6, rot: 90 });
    [[-0.02, 0, 0.032], [-0.058, -0.05, 0.014], [-0.058, 0.05, 0.014]].forEach(function (q) { Ci(g, q[0] * h, q[1] * h, q[2] * h, "#34160e"); Ci(g, q[0] * h, q[1] * h, q[2] * h * 0.72, "none", { stroke: "#e0a860", "stroke-width": f1(q[2] * h * 0.16), "stroke-dasharray": f1(q[2] * h * 0.3) + " " + f1(q[2] * h * 0.22) }); });
    R(g, -0.128 * h, -0.03 * h, 0.012 * h, 0.06 * h, "#34160e", { rx: 2 });
    for (i = -2; i <= 2; i++) D.line(g, "M" + f1(-0.122 * h) + " " + f1(i * 0.0062 * h) + "L" + f1(0.24 * h) + " " + f1(i * 0.0036 * h), "#fff0d0", Math.max(0.8, 0.0022 * h), 0.85);
  }; };
  D.accordion = function (S) { return function (par, h, A) {
    var n = A.local.handN, f = A.local.handF, cx = (n[0] + f[0]) / 2, cy = (n[1] + f[1]) / 2 - 0.02 * h, g = rotG(par, cx, cy, -4), w = 0.115 * h, hh = 0.1 * h, i, m = 9;
    R(g, -w - 0.03 * h, -hh + 0.014 * h, 2 * w + 0.07 * h, 2 * hh, "#1c0a0a", { opacity: 0.4, rx: 6 });
    for (i = 0; i < m; i++) { var x = -w * 0.62 + i * w * 1.24 / m, ww = w * 1.24 / m; Pa(g, D.poly([[x, -hh * 0.9], [x + ww / 2, -hh * 0.97], [x + ww, -hh * 0.9], [x + ww, hh * 0.9], [x + ww / 2, hh * 0.97], [x, hh * 0.9]]), i % 2 ? "#2a1216" : "#e8d2ae"); R(g, x + ww * 0.55, -hh * 0.92, ww * 0.45, hh * 1.84, "#120608", { opacity: 0.35 }); }
    [[-1, "#a82c24"], [1, "#a82c24"]].forEach(function (q) { var x0 = q[0] < 0 ? -w - 0.035 * h : w * 0.6, bw = 0.035 * h + w * 0.4; R(g, x0, -hh, bw, 2 * hh, H.grad(S, [[0, "#d85a3c"], [0.4, q[1]], [1, "#5a1412"]], 0, -hh, 0, hh), { rx: f1(0.014 * h), stroke: "#3a0c0c", "stroke-width": f1(0.006 * h) }); R(g, x0 + bw * 0.12, -hh * 0.9, bw * 0.76, 0.007 * h, "#f2c878", { rx: 1 }); });
    // the white keys on the front end, the buttons on the back end
    for (i = 0; i < 9; i++) { R(g, w + 0.004 * h, -hh * 0.78 + i * hh * 0.173, 0.03 * h, hh * 0.15, "#fff6e4", { rx: 1 }); if (i % 3 !== 2) R(g, w + 0.004 * h, -hh * 0.78 + (i + 0.78) * hh * 0.173, 0.017 * h, hh * 0.09, "#1a1014"); }
    for (i = 0; i < 12; i++) Ci(g, -w - 0.02 * h + (i % 2) * 0.016 * h, -hh * 0.7 + Math.floor(i / 2) * hh * 0.27, 0.0048 * h, "#fff0d0");
  }; };
  /** a big round frame drum, its skin to us, standing on his knee */
  D.drum = function (S) { return function (par, h, A) {
    var n = A.local.handN, c = [n[0] + 0.012 * h, n[1] + 0.02 * h], r = 0.128 * h, g = G(par);
    Ci(g, c[0] + 4, c[1] + 0.02 * h, r * 1.03, "#1c0a0a", { opacity: 0.4 });
    Ci(g, c[0], c[1], r, H.grad(S, [[0, "#c47a40"], [1, "#6a3018"]], 0, c[1] - r, 0, c[1] + r)); Ci(g, c[0], c[1], r, "none", { stroke: "#3a160c", "stroke-width": f1(0.006 * h) });
    var d = "M" + f1(c[0] - r * 0.88) + " " + f1(c[1]) + "a" + f1(r * 0.88) + " " + f1(r * 0.88) + " 0 1 0 " + f1(r * 1.76) + " 0a" + f1(r * 0.88) + " " + f1(r * 0.88) + " 0 1 0 " + f1(-r * 1.76) + " 0Z";
    Pa(g, d, H.rgrad(S, [[0, "#fff8e6"], [0.7, "#f2dfba"], [1, "#cfae7e"]])); D.tex(S, g, d, "leather", { s: h / 1400, k: 0.6 });
    Ci(g, c[0], c[1], r * 0.62, "none", { stroke: "#a8402c", "stroke-width": f1(0.007 * h), opacity: 0.75, "stroke-dasharray": f1(0.018 * h) + " " + f1(0.012 * h) });
  }; };
  /** the goblet drum (دربوكة) across his lap, its head forward */
  D.darbuka = function (S) { return function (par, h, A) {
    var n = A.local.handN, g = rotG(par, n[0] - 0.012 * h, n[1] + 0.058 * h, -7), a = 0.062 * h, i;
    var d = "M0 " + f1(-a) + "C" + f1(-0.05 * h) + " " + f1(-a) + " " + f1(-0.075 * h) + " " + f1(-a * 0.5) + " " + f1(-0.105 * h) + " " + f1(-a * 0.42) + "C" + f1(-0.14 * h) + " " + f1(-a * 0.4) + " " + f1(-0.165 * h) + " " + f1(-a * 0.6) + " " + f1(-0.185 * h) + " " + f1(-a * 0.78) + "L" + f1(-0.185 * h) + " " + f1(a * 0.78) + "C" + f1(-0.165 * h) + " " + f1(a * 0.6) + " " + f1(-0.14 * h) + " " + f1(a * 0.4) + " " + f1(-0.105 * h) + " " + f1(a * 0.42) + "C" + f1(-0.075 * h) + " " + f1(a * 0.5) + " " + f1(-0.05 * h) + " " + f1(a) + " 0 " + f1(a) + "Z";
    Pa(g, d, "#1c0a0a", { opacity: 0.4, transform: "translate(3 " + f1(0.016 * h) + ")" });
    Pa(g, d, H.grad(S, [[0, "#e0945a"], [0.45, "#a8562e"], [1, "#4e2012"]], 0, -a, 0, a), { stroke: "#3a160c", "stroke-width": f1(0.005 * h) });
    [-0.022, -0.036].forEach(function (x) { D.line(g, "M" + f1(x * h) + " " + f1(-a * 0.98) + "Q" + f1((x + 0.012) * h) + " 0 " + f1(x * h) + " " + f1(a * 0.98), "#f0cf90", 0.006 * h, 0.9); });
    El(g, 0, 0, 0.018 * h, a * 1.04, "#fff2d8", { stroke: "#6a3018", "stroke-width": f1(0.006 * h) });
  }; };
  /** the microphone: held under the chin, clear of the face */
  D.mic = function (S, fig) {
    var A = fig.at(fig.pose0), hc = A.local.headC, h = fig.H;
    return fig.hold(function (g) { D.line(g, "M0 " + f1(0.03 * h) + "V" + f1(-0.034 * h), "#17151c", 0.016 * h, 1); Ci(g, 0, -0.044 * h, 0.0165 * h, "#8c8a94", { stroke: "#17151c", "stroke-width": f1(0.004 * h) }); D.line(g, "M" + f1(-0.012 * h) + " " + f1(-0.044 * h) + "H" + f1(0.012 * h), "#f0ecf4", 0.0035 * h, 0.7); }, { hand: "near", grip: [0, 0], rot: -24 });
  };
  /** an electric organ on its folding stand, seen from the front */
  D.organ = function (S, g, cx, y, w, k, foot) {
    var i, n = 21, hh = 26 * k;
    D.line(g, "M" + f1(cx - w * 0.3) + " " + f1(foot) + "L" + f1(cx + w * 0.3) + " " + f1(y + hh) + "M" + f1(cx + w * 0.3) + " " + f1(foot) + "L" + f1(cx - w * 0.3) + " " + f1(y + hh), "#17131a", 7 * k, 1);
    R(g, cx - w / 2, y, w, hh, H.grad(S, [[0, "#4a4450"], [1, "#19151d"]], 0, y, 0, y + hh), { rx: 4 * k });
    R(g, cx - w * 0.46, y + hh * 0.4, w * 0.92, hh * 0.5, "#fff4e0"); for (i = 1; i < n; i++) { D.line(g, "M" + f1(cx - w * 0.46 + w * 0.92 * i / n) + " " + f1(y + hh * 0.42) + "V" + f1(y + hh * 0.88), "#3a3038", 1.2 * k, 0.8); if (i % 7 !== 3 && i % 7 !== 0) R(g, cx - w * 0.46 + w * 0.92 * i / n - 2 * k, y + hh * 0.4, 4 * k, hh * 0.28, "#17131a"); }
  };
  D.POSE = (function () {
    var leg = { legN: { t: 88, k: 92, af: 2 }, legF: { t: 82, k: 84, af: 2 }, seat: true };
    function P(lean, head, n, f) { return { lean: lean, head: head, legN: leg.legN, legF: leg.legF, seat: true, armN: n, armF: f }; }
    return {
      oud: P(-2, 10, { a: 14, e: 68, w: 0 }, { a: 62, e: 46, w: 0 }), accordion: P(-4, 4, { a: -4, e: 84, w: 0 }, { a: 50, e: 38, w: 0 }),
      drum: P(-2, 6, { a: 34, e: 62, w: 0 }, { a: 58, e: 60, w: 10 }), darbuka: P(0, 6, { a: 30, e: 52, w: -6 }, { a: 38, e: 50, w: 4 }),
      sing: P(-4, -6, { a: 34, e: 112, w: 0 }, { a: 62, e: 34, w: -20 }), clap: P(-3, 0, { a: 30, e: 88, w: 14 }, { a: 46, e: 66, w: 26 })
    };
  })();
  /** one of the band: {x, y, h, facing, plays, vest, head, light} */
  D.player = function (S, o) {
    var P = D.POSE[o.plays], A = K.figureJoints("man", P, o.h), s = o.facing === "left" ? -1 : 1, L = S.L(o.layer || "actors");
    D.stool(S, L, o.x + s * A.local.buttock[0] + s * 0.012 * o.h, o.y, 0.2 * o.h, A.seatH - 0.004 * o.h, s);
    var f = S.figure({ who: "man", outfit: "thobe", head: o.head || "hair", skin: o.skin || "tan", x: o.x, y: o.y, h: o.h, facing: o.facing, pose: P, layer: o.layer || "actors", rim: true, shadow: 0, light: o.light, colors: { robe: "#f4eee0", head: o.headCol, shoes: "#7a4a2c" } });
    var v = D.vest(S, f, o.vest || "#4a2620", o.gold), k = { oud: D.oud, accordion: D.accordion, drum: D.drum, darbuka: D.darbuka }[o.plays];
    if (k) D.lap(f, v, k(S)); if (o.plays === "sing") D.mic(S, f);
    return f;
  };

  // ======================= THE CROWD, FROM BEHIND =======================
  /** one of the crowd seen from the back: x middle, y = the foot of the drawing, s = scale (1: shoulders 150 px). o: {col, head: hair|cap|kufi|ghutra|hijab, arms: up|clap|one|null, skin} */
  D.back = function (S, g, x, y, s, o) {
    var b = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + f1(s) + ") rotate(" + f1(o.tilt || 0) + ")" }), sk = o.skin || "#7a4c34", rim = o.rim || "#ffc27a", c = o.col, dk = K.shade(c, -0.55), w = o.head === "hijab" ? 62 : 74;
    var aL = G(b), aR = G(b), into = aL;
    function arm(pts) { D.line(into, pts, K.shade(c, -0.6), 35, 1); D.line(into, pts, K.shade(c, -0.12), 30, 1); }
    function hand(hx, hy, a) { El(G(into, { transform: "rotate(" + a + " " + hx + " " + hy + ")" }), hx, hy, 12, 20, sk); El(G(into, { transform: "rotate(" + a + " " + hx + " " + hy + ")" }), hx, hy - 6, 8, 12, "#e0a070", { opacity: 0.55 }); }
    if (o.arms === "up") { arm("M-58 -158C-84 -200 -84 -240 -66 -292"); hand(-62, -318, 8); into = aR; arm("M58 -158C86 -200 84 -240 70 -300"); hand(66, -326, -8); }
    if (o.arms === "clap") { arm("M-58 -160C-86 -206 -66 -252 -22 -292"); hand(-10, -312, 14); into = aR; arm("M58 -160C86 -206 66 -252 26 -292"); hand(12, -314, -14); }
    if (o.arms === "one") { into = aR; arm("M58 -158C88 -204 92 -248 84 -304"); hand(83, -330, -4); }
    var body = "M" + -w + " 40C" + (-w - 6) + " -40 " + (-w - 8) + " -110 " + (-w + 6) + " -150C-52 -178 -34 -186 -22 -192L22 -192C34 -186 52 -178 " + (w - 6) + " -150C" + (w + 8) + " -110 " + (w + 6) + " -40 " + w + " 40Z";
    if (o.head === "hijab") body = "M-74 40C-78 -60 -72 -130 -50 -176C-40 -200 -44 -262 0 -266C44 -262 40 -200 50 -176C72 -130 78 -60 74 40Z";
    Pa(b, body, H.grad(S, [[0, K.shade(c, 0.12)], [0.4, c], [1, dk]], 0, -190, 0, 40), { stroke: K.shade(c, -0.7), "stroke-width": 3, "stroke-opacity": 0.6 });
    if (o.head !== "hijab") {
      R(b, -19, -206, 38, 30, K.shade(sk, -0.2), { rx: 10 }); El(b, 0, -232, 37, 43, sk); El(b, -37, -228, 6, 11, sk); El(b, 37, -228, 6, 11, sk);
      var hd = { hair: "#1d1416", cap: o.hat || "#b03a34", kufi: "#efe6d4", ghutra: "#f2ead8" }[o.head] || "#1d1416";
      if (o.head === "ghutra") Pa(b, "M-44 -226C-46 -286 46 -286 44 -226C50 -196 62 -170 58 -146C20 -134 -20 -134 -58 -146C-62 -170 -50 -196 -44 -226Z", H.grad(S, [[0, "#fff4de"], [1, "#a89684"]], 0, -280, 0, -140));
      else if (o.head === "hair") Pa(b, "M-38 -226C-44 -284 44 -284 38 -226C36 -206 22 -198 0 -198C-22 -198 -36 -206 -38 -226Z", hd);
      else { Pa(b, "M-37 -222C-38 -204 -20 -198 0 -198C20 -198 38 -204 37 -222Z", "#1d1416"); Pa(b, "M-41 -228C-46 -290 46 -290 41 -228Q0 -216 -41 -228Z", H.grad(S, [[0, K.shade(hd, 0.2)], [1, K.shade(hd, -0.35)]], 0, -282, 0, -222)); }
      D.line(b, "M-33 -252C-22 -286 22 -286 33 -252", rim, 4.5, 0.75);
    } else D.line(b, "M-37 -234C-28 -274 28 -274 37 -234", rim, 4.5, 0.75);
    if (o.head !== "ghutra" && o.head !== "hijab") D.line(b, "M" + (-w + 8) + " -150C-52 -176 -40 -182 -26 -187M" + (w - 8) + " -150C52 -176 40 -182 26 -187", rim, 4.5, 0.6);
    b.armL = aL; b.armR = aR;
    return b;
  };
  /** the music's own beat: one every BEAT s, one of them at BEAT0 (video seconds). The hands meet on it. */
  D.BEAT = 0.6316; D.BEAT0 = 41.402;
  function onBeat(t0, P) { return 0.25 - (D.BEAT0 - t0) / P; }   // the phase that puts the top of the wave on the beat
  /** one of the crowd alive from t0 to t1: he claps, waves or sways on the beat */
  D.cheer = function (S, p, k, t0, t1) {
    var b = p.g, ph = onBeat(t0, D.BEAT) + (((k * 0.37) % 1) - 0.5) * 0.09, pw = (k * 0.13) % 0.3, sL = { svgOrigin: "-58 -158" }, sR = { svgOrigin: "58 -158" };
    if (p.arms === "clap") { S.wave(b.armL, "rotation", -7, 7, D.BEAT, ph, t0, t1, sL); S.wave(b.armR, "rotation", 7, -7, D.BEAT, ph, t0, t1, sR); }
    if (p.arms === "up") { S.wave(b.armL, "rotation", 0, 7, D.BEAT * 3, pw, t0, t1, sL); S.wave(b.armR, "rotation", 0, 7, D.BEAT * 3, pw, t0, t1, sR); }
    if (p.arms === "one") S.wave(b.armR, "rotation", 0, 9, D.BEAT * 2, pw, t0, t1, sR);
    S.wave(p.wrap, "y", 0, 5 * p.s, D.BEAT * 2, (k * 0.29) % 1, t0, t1);
  };
  /** the band plays: only the hands and the head move, what is in the lap stays still */
  D.play = function (f, plays, t0, t1) {
    var P = f.pose0, dur = t1 - t0, m = { oud: [{ e: 9 }, { w: 6 }, D.BEAT / 4], accordion: [{ e: -4 }, { e: 4 }, D.BEAT], drum: [{}, { a: 7, e: -16 }, D.BEAT / 2], darbuka: [{ a: -3, e: 9 }, { a: 5, e: -13 }, D.BEAT / 4],
      clap: [{ a: -9, e: -3 }, { a: 9, e: 3 }, D.BEAT / 2], organ: [{ e: 3, w: 4 }, { e: -3, w: -4 }, D.BEAT / 2], sing: [{}, { a: 14, e: 10 }, D.BEAT * 2] }[plays];
    function arm(a, d, k) { var r = {}, q; for (q in a) r[q] = a[q] + k * (d[q] || 0); return r; }
    function pose(k) { var r = {}, q; for (q in P) r[q] = P[q]; r.armN = arm(P.armN, m[0], k); r.armF = arm(P.armF, m[1], k); r.head = P.head + (k ? 3 : 0); return r; }
    // apart first, then together: the together pose arrives on the beat
    var ev = m[2], at = D.BEAT0 - 1.85 * ev; at -= Math.ceil((at - t0) / (2 * ev)) * 2 * ev;
    f.alternate(pose(1), pose(0), { at: at, dur: t1 - at, every: ev, morph: ev * 0.85 }); return f;
  };
  /** rows of the crowd, the far ones first: rows = [{y, s, n, dark}] */
  D.crowdBack = function (S, g, rows, seed, o) {
    var r = S.rng(seed), out = [], cols = ["#e8dcc6", "#5a6a94", "#a83c34", "#d8c8a8", "#3f5a5c", "#c87838", "#7a5470", "#f0e8d8", "#2f3a5c", "#8a9a6a"], sk = ["#8a5a3c", "#6a4230", "#a0704c", "#54342a"], hs = ["hair", "hair", "hair", "kufi", "cap", "ghutra", "hijab", "hair"], hats = ["#b03a34", "#2a3a6a", "#e0a040"];
    rows.forEach(function (q, ri) {
      var rg = G(g), st = 1240 / q.n, i;
      for (i = 0; i <= q.n; i++) {
        var a = r(), h = hs[Math.floor(r() * hs.length)], ar = h === "hijab" ? null : a < (q.up || 0.3) ? (a < (q.up || 0.3) * 0.55 ? "clap" : "up") : a > 0.93 ? "one" : null;
        if (q.arms === false) ar = null;
        var wr = G(rg), qs = q.s; out.push({ wrap: wr, s: qs, g: D.back(S, wr, -80 + st * (i + (ri % 2) * 0.5) + (r() - 0.5) * st * 0.3, q.y + (r() - 0.5) * 26 * q.s, q.s * (0.93 + r() * 0.14), { col: K.mix(cols[Math.floor(r() * cols.length)], "#2a2348", q.dark || 0.3), head: h, arms: ar, skin: K.mix(sk[Math.floor(r() * 4)], "#2a2348", (q.dark || 0.3) * 0.6), hat: hats[Math.floor(r() * 3)], tilt: (r() - 0.5) * 7 }), arms: ar, row: ri });
      }
      if (q.fog) R(rg, -200, q.y - 320 * q.s, 1500, 700, "#1c1838", { opacity: q.fog });
    });
    if (o && o.from !== undefined) out.forEach(function (p, k) { D.cheer(S, p, k, o.from, o.to); });
    return out;
  };
})(window.Khaam);
(function (K) {
  "use strict";
  var D = K.DERJ, H = K.LIBH, f1 = K.f1, R = H.R, Pa = H.Pa, Ci = H.Ci, El = H.El, G = H.G, W = D.WH;
  /** the white dome behind the parapet, a small finial on it */
  D.dome = function (S, g, cx, base, r, k) {
    var d = "M" + f1(cx - r) + " " + base + "C" + f1(cx - r) + " " + f1(base - r * 0.72) + " " + f1(cx - r * 0.5) + " " + f1(base - r * 0.98) + " " + cx + " " + f1(base - r) + "C" + f1(cx + r * 0.5) + " " + f1(base - r * 0.98) + " " + f1(cx + r) + " " + f1(base - r * 0.72) + " " + f1(cx + r) + " " + base + "Z";
    Pa(g, "M" + f1(cx - 9 * k) + " " + f1(base - r + 4) + "L" + cx + " " + f1(base - r - 34 * k) + "L" + f1(cx + 9 * k) + " " + f1(base - r + 4) + "Z", W.mid);
    Pa(g, d, H.grad(S, [[0, "#b08a78"], [0.4, "#f0d8b8"], [0.7, "#fff0d6"], [1, "#d8b894"]], cx - r, 0, cx + r, 0)); D.tex(S, g, d, "plaster", { s: 0.7 * k, k: 0.8 });
  };
  /** the round stage: its floor cloth (cx, cy = its middle, rx, ry) */
  D.roundStage = function (S, g, cx, cy, rx, ry, hh) {
    var d = "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + cy + "V" + (cy - ry * 0.9) + "H" + (cx - rx) + "Z";
    R(g, -300, cy - ry * 0.9, 1700, 1200, H.grad(S, [[0, "#8a5a48"], [0.3, "#5a3a42"], [1, "#241a30"]], 0, cy, 0, cy + 700));
    Pa(g, d, H.grad(S, [[0, "#6f8a6c"], [0.5, "#7f9a78"], [1, "#5c7560"]], 0, cy - ry, 0, cy + ry)); D.tex(S, g, d, "leather", { s: 0.6, k: 0.5 });
    D.blend(El(g, cx, cy + ry * 0.1, rx * 0.72, ry * 0.8, H.rgrad(S, [[0, "#ffd898", 0.55], [1, "#ffb060", 0]])), "screen");
  };
  /** its low wall in front, white along the top, and the clay jars standing on it: jars [[x, base y, k]] */
  D.stageRim = function (S, g, cx, cy, rx, ry, hh, jars) {
    var t = hh * 0.34, a = "M" + (cx - rx) + " " + cy + "A" + rx + " " + ry + " 0 0 0 " + (cx + rx) + " " + cy;
    var wall = a + "V" + (cy + hh) + "A" + rx + " " + ry + " 0 0 1 " + (cx - rx) + " " + (cy + hh) + "Z", top = a + "V" + (cy + t) + "A" + rx + " " + ry + " 0 0 1 " + (cx - rx) + " " + (cy + t) + "Z";
    Pa(g, wall, "#0c0610", { opacity: 0.45, filter: S.blur(12), transform: "translate(0 16)" });
    Pa(g, wall, H.grad(S, [[0, "#c88c5c"], [1, "#7a4a38"]], 0, cy + ry, 0, cy + ry + hh)); D.tex(S, g, wall, "earth", { s: 0.6, k: 0.7 });
    Pa(g, top, H.grad(S, [[0, W.hi], [1, W.mid]], 0, cy, 0, cy + ry + t)); D.tex(S, g, top, "plaster", { s: 0.6, k: 0.6 });
    (jars || []).forEach(function (j) { var u = (j[0] - cx) / rx; D.jar(S, g, j[0], cy + ry * Math.sqrt(1 - u * u) + t * 0.6, j[1]); });
  };
  /** a clay jar with two handles, its foot at (x, y), 74 px high at k = 1 */
  D.jar = function (S, g, x, y, k) {
    var q = G(g, { transform: "translate(" + f1(x) + " " + f1(y) + ") scale(" + k + ")" }), d = "M-13 0C-34 -12 -34 -44 -11 -54L-11 -64L-17 -72H17L11 -64V-54C34 -44 34 -12 13 0Z";
    El(q, 3, 1, 26, 5, "#1c0a0a", { opacity: 0.45 });
    D.line(q, "M-11 -62C-30 -64 -32 -48 -24 -42M11 -62C30 -64 32 -48 24 -42", "#8a4a28", 5, 1);
    Pa(q, d, H.grad(S, [[0, "#8a4a28"], [0.45, "#d88a54"], [1, "#a85e38"]], -30, 0, 30, 0), { stroke: "#4a2010", "stroke-width": 2 }); D.line(q, "M-27 -32q7 -7 13.5 0t13.5 0t13.5 0t13.5 0", "#f6e2b4", 3, 0.9);
  };
  /** a plain white chair under a sitting man: s = the way he faces */
  D.stool = function (S, g, cx, base, w, h, s) {
    s = s || 1; var x0 = cx - s * w * 0.62, x1 = cx + s * w * 0.55, c = "#f2ece2", d = "#a89c98", t = w * 0.1;
    El(g, cx, base + 2, w * 0.8, w * 0.1, "#160808", { opacity: 0.45, filter: S.blur(5) });
    D.line(g, "M" + f1(x0 - s * w * 0.1) + " " + f1(base - h - w * 1.0) + "L" + f1(x0) + " " + f1(base - h) + "L" + f1(x0 - s * w * 0.08) + " " + base, d, t * 1.5, 1);
    D.line(g, "M" + f1(x0 - s * w * 0.1) + " " + f1(base - h - w * 1.0) + "L" + f1(x0) + " " + f1(base - h) + "L" + f1(x0 - s * w * 0.08) + " " + base, c, t, 1);
    D.line(g, "M" + f1(x1) + " " + f1(base - h) + "L" + f1(x1 + s * w * 0.06) + " " + base, c, t, 1);
    D.line(g, "M" + f1(x0) + " " + f1(base - h + t) + "L" + f1(x1) + " " + f1(base - h + t), d, t * 1.6, 1); D.line(g, "M" + f1(x0) + " " + f1(base - h) + "L" + f1(x1) + " " + f1(base - h), c, t * 1.4, 1);
  };
  /** the singer, standing in the middle with his microphone, the other hand open */
  D.standSinger = function (S, o) {
    var P = { lean: -2, head: -5, legN: { t: 4, k: 4, af: 1 }, legF: { t: -4, k: 4, af: 1 }, armN: { a: 14, e: 140, w: 4 }, armF: { a: 16, e: 34, w: -6 } };
    var f = S.figure({ who: "man", outfit: "thobe", head: o.head || "hair", skin: o.skin || "tan", x: o.x, y: o.y, h: o.h, facing: o.facing || "right", pose: P, layer: "actors", rim: true, light: o.light, colors: { robe: "#f4eee0", shoes: "#7a4a2c" } });
    D.vest(S, f, o.vest); D.mic(S, f); return f;
  };
  /** the organ player, standing behind his organ on its folding stand */
  D.organist = function (S, o) {
    var P = { lean: 6, head: 12, legN: { t: 3, k: 4, af: 1 }, legF: { t: -3, k: 4, af: 1 }, armN: { a: 28, e: 56, w: -4 }, armF: { a: 38, e: 48, w: -4 } };
    var f = S.figure({ who: "man", outfit: "thobe", head: o.head || "hair", skin: o.skin || "tan", x: o.x, y: o.y, h: o.h, facing: o.facing || "left", pose: P, layer: "actors", rim: true, light: o.light, colors: { robe: "#f4eee0", shoes: "#7a4a2c" } });
    D.vest(S, f, o.vest);
    var a = f.handAt(P, "near"), b = f.handAt(P, "far"), y = Math.max(a[1], b[1]) + 0.012 * o.h, g = G(S.L("actors"));
    D.organ(S, g, (a[0] + b[0]) / 2, y, o.w, o.k, o.y + 0.03 * o.h); return f;
  };
})(window.Khaam);
