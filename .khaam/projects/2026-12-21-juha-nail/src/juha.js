/*
  مسمار جحا · the story's own pieces (needs kit.js and libya.js first).
  K.drawNail(g, x, y, s)            an iron nail driven into a wall, seen from the front at a slight angle; its head at (x, y)
  K.drawJard(g, x, y, s)            a cream wool wrap (جرد) hanging from a point (x, y): the nail
  K.drawDonkey(g, {x, y, s})        a cartoon donkey on its back, legs up, X eyes: dead (an animal, so it may have eyes)
  K.drawMeida(g, {x, y, s})         a low round table with a bowl of bazeen and its sauce; (x, y) = the middle of its foot on the floor
  K.drawBundle(g, fig)              a knotted cloth bundle, held (fig.hold)
  K.drawContract(g, {x, y, w, h})   the sale contract on paper: a title, ruled scribble lines and two signatures
*/
(function (K) {
  "use strict";
  var E = K.el, H = K.LIBH;
  function P(g, d, fill, a) { return H.Pa(g, d, fill, a); }

  K.drawNail = function (g, x, y, s) {
    s = s || 1;
    var n = E("g", { transform: "translate(" + x + " " + y + ") scale(" + s + ")" }, g);
    E("ellipse", { cx: 10, cy: 16, rx: 26, ry: 10, fill: "#000", opacity: 0.22 }, n);           // its shadow on the wall
    P(n, "M-4 2L4 2L3 30L-3 30Z", "#5a5a60");                                                   // the shank, a little of it showing
    E("ellipse", { cx: 0, cy: 0, rx: 22, ry: 9, fill: "#3c3c44" }, n);                          // the head
    E("ellipse", { cx: 0, cy: -2, rx: 20, ry: 7, fill: "#6d6d78" }, n);
    E("ellipse", { cx: -6, cy: -4, rx: 7, ry: 2.6, fill: "#b8b8c4", opacity: 0.8 }, n);
    return n;
  };

  K.drawJard = function (g, x, y, s) {
    s = s || 1;
    var j = E("g", { transform: "translate(" + x + " " + y + ") scale(" + s + ")" }, g);
    E("path", { d: "M-10 0C-80 30 -120 160 -130 330C-100 350 -60 344 -30 336C-20 250 -6 160 0 30Z", fill: "#000", opacity: 0.18, transform: "translate(18 14)" }, j);
    E("path", { d: "M0 0C-70 34 -112 170 -120 330C-80 348 -30 342 0 330C30 342 80 348 120 330C112 170 70 34 0 0Z", fill: "#efe6d2" }, j);
    E("path", { d: "M0 0C-30 80 -40 200 -46 336M0 0C30 80 40 200 46 336M0 0C-2 120 0 240 0 332", fill: "none", stroke: "#d6c8a8", "stroke-width": 6, "stroke-linecap": "round" }, j);
    E("path", { d: "M-120 330C-80 348 -30 342 0 330C30 342 80 348 120 330", fill: "none", stroke: "#c9b48c", "stroke-width": 8, "stroke-linecap": "round" }, j);
    for (var i = -5; i <= 5; i++) E("path", { d: "M" + (i * 22) + " " + (336 + Math.abs(i) * 1.6) + "l" + (i * 0.6) + " 18", stroke: "#c9b48c", "stroke-width": 4, "stroke-linecap": "round" }, j);
    E("path", { d: "M-96 250H96", stroke: "#b5383c", "stroke-width": 8, opacity: 0.75 }, j);     // a red band woven in
    return j;
  };

  /** the dead donkey: grey, on its back, four stiff legs up, X eyes, tongue out. Returns {g, legs, head, body} */
  K.drawDonkey = function (g, o) {
    var s = o.s || 1, out = E("g", null, g), d = E("g", { transform: "translate(" + o.x + " " + o.y + ") scale(" + s + ")" }, out);
    var GR = "#8e8a92", GD = "#6c6872", GL = "#b4b0b8", BELLY = "#d9d3cf";
    E("ellipse", { cx: 0, cy: 10, rx: 250, ry: 22, fill: "#000", opacity: 0.25 }, d);
    var legs = E("g", null, d);
    [[-120, -6], [-70, 4], [80, -4], [130, 6]].forEach(function (p, i) {
      var lg = E("g", { transform: "rotate(" + p[1] + " " + p[0] + " -60)" }, legs);
      E("path", { d: "M" + (p[0] - 16) + " -60L" + (p[0] - 12) + " -250L" + (p[0] + 12) + " -250L" + (p[0] + 16) + " -60Z", fill: i % 2 ? GD : GR }, lg);
      E("path", { d: "M" + (p[0] - 18) + " -250h36v-26q0 -10 -10 -10h-16q-10 0 -10 10Z", fill: "#3a3036" }, lg);   // the hoof
    });
    var body = E("g", null, d);
    E("path", { d: "M-190 -40C-200 -120 -120 -150 0 -150C120 -150 200 -120 196 -40C192 0 120 10 0 10C-120 10 -186 0 -190 -40Z", fill: GR }, body);
    E("path", { d: "M-150 -110C-60 -150 60 -150 150 -110C120 -90 -120 -90 -150 -110Z", fill: BELLY, opacity: 0.9 }, body);
    E("path", { d: "M196 -60C240 -70 262 -40 250 -10", fill: "none", stroke: GD, "stroke-width": 12, "stroke-linecap": "round" }, body);   // the tail
    E("path", { d: "M244 -14l18 14l-24 2Z", fill: "#3a3036" }, body);
    var head = E("g", null, d);
    E("path", { d: "M-180 -40C-230 -60 -300 -40 -330 0C-350 30 -330 56 -290 56C-250 56 -200 30 -176 0Z", fill: GR }, head);
    E("ellipse", { cx: -322, cy: 28, rx: 34, ry: 28, fill: GL }, head);                              // the muzzle
    E("ellipse", { cx: -336, cy: 20, rx: 5, ry: 4, fill: "#3a3036" }, head);
    E("path", { d: "M-236 -40C-250 -90 -244 -140 -226 -160C-214 -130 -214 -80 -214 -46Z", fill: GR }, head);   // ears, flopped up
    E("path", { d: "M-232 -50C-240 -96 -236 -130 -226 -146C-220 -118 -222 -84 -220 -54Z", fill: "#d9a0a6", opacity: 0.8 }, head);
    E("path", { d: "M-200 -34C-196 -86 -178 -124 -156 -136C-152 -104 -168 -66 -184 -30Z", fill: GD }, head);
    var X = "M-12 -12L12 12M12 -12L-12 12";
    E("path", { d: X, transform: "translate(-262 6)", stroke: "#2a2228", "stroke-width": 8, "stroke-linecap": "round" }, head);   // X eye
    E("path", { d: "M-318 52q10 26 26 22q8 -4 2 -22Z", fill: "#e07a86" }, head);                     // the tongue out
    return { g: out, d: d, legs: legs, head: head, body: body };
  };

  /** the low round table (meida) with a dome of bazeen in a clay bowl */
  K.drawMeida = function (g, o) {
    var s = o.s || 1, m = E("g", { transform: "translate(" + o.x + " " + o.y + ") scale(" + s + ")" }, g);
    E("ellipse", { cx: 0, cy: 4, rx: 230, ry: 20, fill: "#000", opacity: 0.25 }, m);
    P(m, "M-150 0L-130 -60H130L150 0Z", "#6e4526");
    E("ellipse", { cx: 0, cy: -64, rx: 230, ry: 34, fill: "#8a5a36" }, m);
    E("ellipse", { cx: 0, cy: -72, rx: 230, ry: 34, fill: "#a8743f" }, m);
    E("ellipse", { cx: 0, cy: -76, rx: 196, ry: 26, fill: "#b9854c", opacity: 0.6 }, m);
    // the bowl
    P(m, "M-120 -96C-110 -40 110 -40 120 -96Z", "#9b4a26");
    E("ellipse", { cx: 0, cy: -96, rx: 120, ry: 20, fill: "#b85e30" }, m);
    // the sauce and the bazeen dome, an egg and potatoes round it
    E("ellipse", { cx: 0, cy: -98, rx: 106, ry: 16, fill: "#b8321e" }, m);
    P(m, "M-62 -100C-60 -170 60 -170 62 -100Z", "#c89a5a");
    P(m, "M-40 -130C-30 -156 10 -162 30 -150", "none", { stroke: "#e2bf84", "stroke-width": 8, "stroke-linecap": "round", opacity: 0.8 });
    E("ellipse", { cx: 80, cy: -104, rx: 18, ry: 10, fill: "#e8c470" }, m);
    E("ellipse", { cx: -84, cy: -104, rx: 16, ry: 9, fill: "#e8c470" }, m);
    E("ellipse", { cx: 0, cy: -112, rx: 16, ry: 9, fill: "#f6efe0" }, m);
    E("ellipse", { cx: 0, cy: -113, rx: 7, ry: 5, fill: "#f0b23a" }, m);
    return m;
  };

  K.drawBundle = function (g, fig) {
    var Hh = fig.H, r = Hh * 0.09;
    E("path", { d: "M" + (-r) + " " + (r * 0.3) + "C" + (-r * 1.2) + " " + (r * 1.6) + " " + (r * 1.2) + " " + (r * 1.6) + " " + r + " " + (r * 0.3) + "C" + (r * 0.8) + " " + (-r * 0.4) + " " + (-r * 0.8) + " " + (-r * 0.4) + " " + (-r) + " " + (r * 0.3) + "Z", fill: "#b5383c" }, g);
    E("path", { d: "M" + (-r * 0.9) + " " + (r * 0.6) + "Q0 " + (r * 0.9) + " " + (r * 0.9) + " " + (r * 0.6), fill: "none", stroke: "#efe6d2", "stroke-width": Hh * 0.008, opacity: 0.8 }, g);
    E("path", { d: "M" + (-r * 0.3) + " " + (-r * 0.1) + "l" + (-r * 0.3) + " " + (-r * 0.5) + "M" + (r * 0.3) + " " + (-r * 0.1) + "l" + (r * 0.3) + " " + (-r * 0.5), stroke: "#8a2a2c", "stroke-width": Hh * 0.018, "stroke-linecap": "round" }, g);
  };

  /** the contract page's scribble lines and two signatures, in brown ink; returns {g, lines: [paths], sigs: [paths]} */
  K.drawContract = function (g, o) {
    var c = E("g", null, g), lines = [], sigs = [], ink = o.ink || "#5a3a1e";
    var y0 = o.y, x0 = o.x, w = o.w;
    for (var i = 0; i < (o.rows || 5); i++) {
      var y = y0 + i * 64, d = "M" + (x0 + w) + " " + y, x = x0 + w, r = (i * 37) % 11;
      var end = x0 + (i === (o.rows || 5) - 1 ? w * 0.45 : 0);
      while (x > end + 30) { var step = 26 + ((x + r) % 22); d += "q" + (-step / 2) + " " + (-8 - (x % 7)) + " " + (-step) + " 0"; x -= step; if ((x + i * 13) % 90 < 12) { d += "m-16 0"; x -= 16; } }
      lines.push(E("path", { d: d, fill: "none", stroke: ink, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.75 }, c));
    }
    var sy = y0 + (o.rows || 5) * 64 + 110;
    sigs.push(E("path", { d: "M" + (x0 + w - 40) + " " + sy + "c-20 -40 -60 -30 -50 0c10 30 -30 40 -60 10c-20 -20 -40 20 -70 0", fill: "none", stroke: ink, "stroke-width": 5, "stroke-linecap": "round" }, c));
    sigs.push(E("path", { d: "M" + (x0 + 210) + " " + sy + "c-20 -30 -50 -20 -40 6c8 24 -40 30 -60 4c-14 -18 -30 10 -56 -4", fill: "none", stroke: ink, "stroke-width": 5, "stroke-linecap": "round" }, c));
    return { g: c, lines: lines, sigs: sigs, sigY: sy };
  };
})(window.Khaam);
