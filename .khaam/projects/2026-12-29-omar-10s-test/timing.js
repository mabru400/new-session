// Made by <skill>/scripts/cues.py from vo10.words.json. Times are seconds of the whole video.
// Rebuild it after any narration change: python "<skill>/scripts/cues.py" build ...
window.KHAAM_WORDS = [{"text": "تعرفوا", "start": 0.07, "end": 0.36}, {"text": "الشيخ", "start": 0.4, "end": 0.64}, {"text": "اللي", "start": 0.72, "end": 0.8}, {"text": "صورته", "start": 0.88, "end": 1.2}, {"text": "على", "start": 1.28, "end": 1.36}, {"text": "العشرة", "start": 1.4, "end": 1.68}, {"text": "دينار", "start": 1.8, "end": 2.26}, {"text": "هادا", "start": 2.45, "end": 2.77}, {"text": "عمر", "start": 2.81, "end": 3.01}, {"text": "المختار", "start": 3.09, "end": 3.69}, {"text": "أسد", "start": 3.82, "end": 4.02}, {"text": "الصحرا", "start": 4.1, "end": 4.62}, {"text": "انولد", "start": 4.77, "end": 5.19}, {"text": "سنة", "start": 5.35, "end": 5.51}, {"text": "ألف", "start": 5.55, "end": 5.75}, {"text": "وتمنمية", "start": 5.87, "end": 6.31}, {"text": "وتمنية", "start": 6.39, "end": 6.79}, {"text": "وخمسين", "start": 6.91, "end": 7.47}, {"text": "في", "start": 7.59, "end": 7.67}, {"text": "زاوية", "start": 7.75, "end": 8.15}, {"text": "جنزور", "start": 8.19, "end": 8.71}, {"text": "قريب", "start": 8.87, "end": 9.19}, {"text": "من", "start": 9.27, "end": 9.35}, {"text": "طبرق", "start": 9.43, "end": 9.87}];
window.KHAAM_CUES = {};
window.KHAAM_CUE_ENDS = {};
window.KHAAM_DURATION = 10;
(function () {
  var HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
  var MAP = {"أ":"ا","إ":"ا","آ":"ا","ٱ":"ا","ى":"ي","ة":"ه","ؤ":"و","ئ":"ي","ء":""};
  function norm(w) {
    return String(w).normalize("NFC").replace(HARAKAT, "").replace(/[أإآٱىةؤئء]/g, function (c) { return MAP[c]; })
      .toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  }
  // cue("يسقي"), cue("يسقي#2"), cue("يسقي:end"), cue("ليلة مطر"), cue("يسقي+0.2"), or a name from cues.json or
  // beats.json, also with an ending: cue("dawn:end"), cue("dawn+0.2"), cue("dawn:end-0.1")
  window.cue = function (name) {
    var C = window.KHAAM_CUES, E = window.KHAAM_CUE_ENDS || {}, own = Object.prototype.hasOwnProperty;
    if (own.call(C, name)) return C[name];
    var m = /^(.+?)(?:#(\d+))?(?::(start|end))?([+-]\d+(?:\.\d+)?)?$/.exec(String(name).trim());
    if (!m) throw new Error('cue: cannot read "' + name + '"');
    if (own.call(C, m[1]) && (!m[2] || +m[2] === 1)) {
      if (m[3] === "end" && !own.call(E, m[1]))
        throw new Error('cue: «' + m[1] + '» has no end in timing.js (give it an "end" in plan/beats.json)');
      var v = (m[3] === "end" ? E[m[1]] : C[m[1]]) + (m[4] ? parseFloat(m[4]) : 0);
      return Math.round(Math.max(0, v) * 1000) / 1000;
    }
    var want = m[1].split(/\s+/).map(norm).filter(Boolean), W = window.KHAAM_WORDS, nth = +(m[2] || 1), seen = 0;
    for (var i = 0; i + want.length <= W.length; i++) {
      var ok = true;
      for (var k = 0; k < want.length; k++) if (norm(W[i + k].text) !== want[k]) { ok = false; break; }
      if (ok && ++seen === nth) {
        var t = m[3] === "end" ? W[i + want.length - 1].end : W[i].start;
        return Math.max(0, t + (m[4] ? parseFloat(m[4]) : 0));
      }
    }
    if (!W.length) throw new Error('cue: «' + m[1] + '» is not a name in timing.js, and this video has no ' +
                                   'narration words (name it in plan/beats.json, then run cues.py build --beats).');
    throw new Error('cue: the word «' + m[1] + '» is not in the narration timings (timing.js). ' +
                    'Write it as it is in the script, or run cues.py words to list them.');
  };
  // words between two times, for a word-lit block: wordsBetween(cue("المطر"), cue("أرضك:end"))
  window.wordsBetween = function (t0, t1) {
    return window.KHAAM_WORDS.filter(function (w) { return w.start >= t0 - 0.001 && w.end <= t1 + 0.001; });
  };
})();
