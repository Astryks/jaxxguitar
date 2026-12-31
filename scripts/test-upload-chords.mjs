// How many of an uploaded song's chords does the app get right?
//   node scripts/test-upload-chords.mjs
//
// fixtures/upload-notes.json holds 24 made-up band clips (synthetic sounds,
// known chords): the notes the app's own note finder heard in each, and the
// chords that were really played. This runs the chord finder on those notes
// and fails if the share of time with the right chord drops.
import fs from "node:fs";
import { findChords } from "../js/chord-finder.js";

const MIN_AVERAGE = 0.9; // was 0.81 with the beat-by-beat method, 0.915 in Dec 2026
const PC = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
const clips = JSON.parse(fs.readFileSync(new URL("./fixtures/upload-notes.json", import.meta.url)));
const scores = clips.map((clip) => {
  const { chords } = findChords(clip.notes.map(([midi, time, duration, velocity]) => ({ midi, time, duration, velocity })));
  let right = 0;
  let all = 0;
  for (let t = 0.05; t < 30; t += 0.1) {
    const real = clip.chords.find(([, a, b]) => t >= a && t < b)?.[0];
    if (!real) continue;
    all++;
    const got = chords.find((c) => t >= c.start && t < c.end + 0.06);
    if (!got) continue;
    // "?" marks a chord with no 3rd (sus and power chords): the root is enough.
    const rootOk = got.root === PC[real.replace(/[m?]$/, "")];
    if (rootOk && (real.endsWith("?") || got.minor === real.endsWith("m"))) right++;
  }
  console.log(`${Math.round((100 * right) / all)}%`.padStart(4), clip.name);
  return right / all;
});
const average = scores.reduce((a, b) => a + b, 0) / scores.length;
console.log(`average ${(100 * average).toFixed(1)}% of the time on the right chord`);
if (!(average >= MIN_AVERAGE)) { console.error(`below ${100 * MIN_AVERAGE}%`); process.exit(1); }
