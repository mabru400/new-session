/* when each thing happens, from the spoken words (timing.js); the fallbacks are the same numbers, for the test page */
window.DESK_TIMES = function (cue) {
  return { nring1: cue("صورته") - .05, nring2: cue("العشرة") - .05, photo: cue("هادا") - .06, tape1: cue("عمر") + .10, tape2: cue("المختار") + .08, tag: cue("أسد") + .02,
    open: cue("انولد") - .02, year: cue("ألف") - .02, yearLen: 1.22, under: 6.92, underLen: .34, ring: cue("جنزور") + .06, ringLen: .42, link: cue("قريب") + .04, linkLen: .46, tobruk: cue("طبرق") + .02 };
};
