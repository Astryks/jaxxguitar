// Guitar theory for Jaxx Guitar: standard tuning, fret ↔ note maths,
// chord shapes, and capo suggestions.
//
// Every chord shape the app shows is CHECKED, not just typed in:
// validateShape() works out the notes a shape actually sounds (string +
// fret → MIDI) and compares them with the chord's real notes from
// chord-utils.js (the same parser Hayden Keys uses). A shape only passes
// if it plays the chord's root and third, nothing outside the chord, and
// (for slash chords) the requested bass note lowest. The test script
// (scripts/check-shapes.mjs) runs this over every chord in the song
// library.

import { parseChordSymbol, PITCH_CLASS } from "./chord-utils.js";

// Strings are numbered the guitarist's way: 6 = low E (thickest) … 1 =
// high E. Arrays below are ordered low → high: index 0 = 6th string.
const TUNING = [40, 45, 50, 55, 59, 64]; // E2 A2 D3 G3 B3 E4
const STRING_NAMES = ["E", "A", "D", "G", "B", "e"];
const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLAT_NAMES = { 1: "Db", 3: "Eb", 6: "Gb", 8: "Ab", 10: "Bb" };

function midiAt(stringIndex, fret, capo = 0) {
  return TUNING[stringIndex] + capo + fret;
}
function noteName(midi, { octave = false } = {}) {
  const pc = ((midi % 12) + 12) % 12;
  return NOTE_NAMES[pc] + (octave ? Math.floor(midi / 12) - 1 : "");
}

// --- Chord shapes ---------------------------------------------------------
// frets: low E → high e; -1 = don't play (x), 0 = open string.
// fingers: 0 = open/none, 1 index, 2 middle, 3 ring, 4 pinky; barre = fret
// the index finger lays across.
const OPEN_SHAPES = {
  // The famous four (Lesson 1)
  G: { frets: [3, 2, 0, 0, 0, 3], fingers: [2, 1, 0, 0, 0, 3] },
  D: { frets: [-1, -1, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  Em: { frets: [0, 2, 2, 0, 0, 0], fingers: [0, 2, 3, 0, 0, 0] },
  G7alt: { frets: [3, -1, 3, 4, 4, -1], fingers: [1, 0, 2, 3, 4, 0] },
  E9sus4: { frets: [0, 2, 0, 2, 0, 2], fingers: [0, 1, 0, 2, 0, 3] },
  D7sus2: { frets: [-1, -1, 0, 2, 1, 0], fingers: [0, 0, 0, 2, 1, 0] },
  A6sus2: { frets: [-1, 0, 2, 2, 0, 2], fingers: [0, 0, 1, 2, 0, 3] },
  "Dm(maj7)": { frets: [-1, -1, 0, 2, 2, 1], fingers: [0, 0, 0, 2, 3, 1] },
  "Cm(maj7)": { frets: [-1, 3, 5, 4, 4, 3], fingers: [0, 1, 4, 2, 3, 1], barre: 3 },
  C: { frets: [-1, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  // More open chords
  Am: { frets: [-1, 0, 2, 2, 1, 0], fingers: [0, 0, 2, 3, 1, 0] },
  E: { frets: [0, 2, 2, 1, 0, 0], fingers: [0, 2, 3, 1, 0, 0] },
  A: { frets: [-1, 0, 2, 2, 2, 0], fingers: [0, 0, 1, 2, 3, 0] },
  Dm: { frets: [-1, -1, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  // Open power chords (root + 5th + octave)
  E5: { frets: [0, 2, 2, -1, -1, -1], fingers: [0, 1, 2, 0, 0, 0] },
  A5: { frets: [-1, 0, 2, 2, -1, -1], fingers: [0, 0, 1, 2, 0, 0] },
  D5: { frets: [-1, -1, 0, 2, 3, -1], fingers: [0, 0, 0, 1, 3, 0] },
  // 7ths
  E7: { frets: [0, 2, 0, 1, 0, 0], fingers: [0, 2, 0, 1, 0, 0] },
  E7sus4: { frets: [0, 2, 0, 2, 0, 0], fingers: [0, 2, 0, 3, 0, 0] },
  A7: { frets: [-1, 0, 2, 0, 2, 0], fingers: [0, 0, 2, 0, 3, 0] },
  D7: { frets: [-1, -1, 0, 2, 1, 2], fingers: [0, 0, 0, 2, 1, 3] },
  G7: { frets: [3, 2, 0, 0, 0, 1], fingers: [3, 2, 0, 0, 0, 1] },
  C7: { frets: [-1, 3, 2, 3, 1, 0], fingers: [0, 3, 2, 4, 1, 0] },
  B7: { frets: [-1, 2, 1, 2, 0, 2], fingers: [0, 2, 1, 3, 0, 4] },
  Cmaj7: { frets: [-1, 3, 2, 0, 0, 0], fingers: [0, 3, 2, 0, 0, 0] },
  Emaj7: { frets: [0, 2, 1, 1, 0, 0], fingers: [0, 3, 1, 2, 0, 0] },
  Fmaj7: { frets: [-1, -1, 3, 2, 1, 0], fingers: [0, 0, 3, 2, 1, 0] },
  Gmaj7: { frets: [3, 2, 0, 0, 0, 2], fingers: [3, 2, 0, 0, 0, 1] },
  Dmaj7: { frets: [-1, -1, 0, 2, 2, 2], fingers: [0, 0, 0, 1, 1, 1] },
  Amaj7: { frets: [-1, 0, 2, 1, 2, 0], fingers: [0, 0, 2, 1, 3, 0] },
  Am7: { frets: [-1, 0, 2, 0, 1, 0], fingers: [0, 0, 2, 0, 1, 0] },
  Em7: { frets: [0, 2, 0, 0, 0, 0], fingers: [0, 2, 0, 0, 0, 0] },
  Dm7: { frets: [-1, -1, 0, 2, 1, 1], fingers: [0, 0, 0, 2, 1, 1] },
  // Sus / add
  Asus2: { frets: [-1, 0, 2, 2, 0, 0], fingers: [0, 0, 1, 2, 0, 0] },
  Asus4: { frets: [-1, 0, 2, 2, 3, 0], fingers: [0, 0, 1, 2, 3, 0] },
  Dsus2: { frets: [-1, -1, 0, 2, 3, 0], fingers: [0, 0, 0, 1, 3, 0] },
  Dsus4: { frets: [-1, -1, 0, 2, 3, 3], fingers: [0, 0, 0, 1, 3, 4] },
  Esus4: { frets: [0, 2, 2, 2, 0, 0], fingers: [0, 2, 3, 4, 0, 0] },
  Cadd9: { frets: [-1, 3, 2, 0, 3, 0], fingers: [0, 2, 1, 0, 3, 0] },
  // The first barre chords (Lesson: barre chords)
  F: { frets: [1, 3, 3, 2, 1, 1], fingers: [1, 3, 4, 2, 1, 1], barre: 1 },
  Bm: { frets: [-1, 2, 4, 4, 3, 2], fingers: [0, 1, 3, 4, 2, 1], barre: 2 },
  // Common slash chords
  "D/F#": { frets: [2, -1, 0, 2, 3, 2], fingers: [1, 0, 0, 2, 4, 3] },
  "G/B": { frets: [-1, 2, 0, 0, 0, 3], fingers: [0, 1, 0, 0, 0, 3] },
  "C/E": { frets: [0, 3, 2, 0, 1, 0], fingers: [0, 3, 2, 0, 1, 0] },
  "C/B": { frets: [-1, 2, 2, 0, 1, 0], fingers: [0, 2, 3, 0, 1, 0] },
  "A/C#": { frets: [-1, 4, 2, 2, 2, -1], fingers: [0, 4, 1, 1, 1, 0] },
  "D/A": { frets: [-1, 0, 0, 2, 3, 2], fingers: [0, 0, 0, 1, 3, 2] },
  "Dm7/G": { frets: [3, -1, 0, 2, 1, 1], fingers: [3, 0, 0, 2, 1, 1] },
  "Am/G#": { frets: [4, -1, 2, 2, 1, 0], fingers: [4, 0, 2, 3, 1, 0] },
  "Am/F#": { frets: [2, -1, 2, 2, 1, 0], fingers: [4, 0, 2, 3, 1, 0] },
  "Am/G": { frets: [3, -1, 2, 2, 1, 0], fingers: [4, 0, 2, 3, 1, 0] },
  "C/G": { frets: [3, 3, 2, 0, 1, 0], fingers: [3, 4, 2, 0, 1, 0] },
  "F/A": { frets: [-1, 0, 3, 2, 1, 1], fingers: [0, 0, 3, 2, 1, 1] },
  "Am/C": { frets: [-1, 3, 2, 2, 1, 0], fingers: [0, 4, 2, 3, 1, 0] },
  // Jazz / altered voicings used by the song library (all validated)
  A7sus4: { frets: [-1, 0, 2, 0, 3, 0], fingers: [0, 0, 2, 0, 3, 0] },
  C7b9: { frets: [-1, 3, 2, 3, 2, 3], fingers: [0, 2, 1, 3, 1, 4] },
  Caug: { frets: [-1, 3, 2, 1, 1, 0], fingers: [0, 4, 3, 1, 2, 0] },
  Eaug: { frets: [0, 3, 2, 1, 1, 0], fingers: [0, 4, 3, 1, 2, 0] },
  Daug: { frets: [-1, -1, 0, 3, 3, 2], fingers: [0, 0, 0, 2, 3, 1] },
  CmMaj7: { frets: [-1, 3, 1, 0, 0, -1], fingers: [0, 3, 1, 0, 0, 0] },
  "D6/9": { frets: [-1, 5, 4, 4, 5, 5], fingers: [0, 2, 1, 1, 3, 4] },
  D7b5: { frets: [-1, -1, 0, 1, 1, 2], fingers: [0, 0, 0, 1, 1, 2] },
  Dbadd9: { frets: [-1, 4, 3, 1, 4, 1], fingers: [0, 3, 2, 1, 4, 1] },
  Dm9: { frets: [-1, 5, 3, 5, 5, -1], fingers: [0, 2, 1, 3, 4, 0] },
  G7b9: { frets: [3, -1, 3, 4, 3, 4], fingers: [1, 0, 1, 3, 1, 4] },
  Gm9: { frets: [3, -1, 3, 3, 3, 5], fingers: [1, 0, 1, 1, 1, 4] },
  "A/F#": { frets: [2, -1, 2, 2, 2, 0], fingers: [1, 0, 2, 3, 4, 0] },
  "B/D#": { frets: [-1, 6, 4, 4, 4, -1], fingers: [0, 3, 1, 1, 1, 0] },
  "Cmaj7/B": { frets: [-1, 2, 2, 0, 1, 0], fingers: [0, 2, 3, 0, 1, 0] },
  "D7/C": { frets: [-1, 3, 0, 2, 1, 2], fingers: [0, 3, 0, 2, 1, 4] },
  "Dm7/C": { frets: [-1, 3, 0, 2, 1, 1], fingers: [0, 3, 0, 2, 1, 1] },
  "G#m/F#": { frets: [2, -1, 1, 1, 0, 4], fingers: [2, 0, 1, 1, 0, 4] },
  "G7/B": { frets: [-1, 2, 0, 0, 0, 1], fingers: [0, 2, 0, 0, 0, 1] },
  // Added 2026-10-19 for the bar-by-bar song charts (song-detail-data.js).
  Dadd9: { frets: [-1, 5, 4, 2, 3, 0], fingers: [0, 4, 3, 1, 2, 0] },
  Eadd9: { frets: [0, 2, 2, 1, 0, 2], fingers: [0, 2, 3, 1, 0, 4] },
  Fadd9: { frets: [-1, -1, 3, 2, 1, 3], fingers: [0, 0, 3, 2, 1, 4] },
  Gadd9: { frets: [3, 2, 0, 2, 0, 3], fingers: [2, 1, 0, 3, 0, 4] },
  E7b9: { frets: [0, 2, 0, 1, 0, 1], fingers: [0, 3, 0, 1, 0, 2] },
  A7b9: { frets: [-1, 0, 2, 3, 2, 3], fingers: [0, 0, 1, 3, 2, 4] },
  D7b9: { frets: [-1, 5, 4, 5, 4, -1], fingers: [0, 2, 1, 3, 1, 0] },
  Am9: { frets: [-1, 0, 2, 4, 1, 3], fingers: [0, 0, 2, 4, 1, 3] },
  Em9: { frets: [0, 2, 0, 0, 0, 2], fingers: [0, 2, 0, 0, 0, 3] },
  D7sus4: { frets: [-1, -1, 0, 2, 1, 3], fingers: [0, 0, 0, 2, 1, 4] },
  G7sus4: { frets: [3, 3, 0, 0, 1, 1], fingers: [3, 4, 0, 0, 1, 1] },
  AmMaj7: { frets: [-1, 0, 2, 1, 1, 0], fingers: [0, 0, 3, 1, 2, 0] },
  EmMaj7: { frets: [0, 2, 1, 0, 0, 0], fingers: [0, 2, 1, 0, 0, 0] },
  // The usual hand-picked voicings; findSlashInversion covers the rest.
  "G/D": { frets: [-1, -1, 0, 0, 0, 3], fingers: [0, 0, 0, 0, 0, 3] },
  "Dm/F": { frets: [-1, -1, 3, 2, 3, 1], fingers: [0, 0, 3, 2, 4, 1] },
  "Am7/G": { frets: [3, 0, 2, 0, 1, 0], fingers: [3, 0, 2, 0, 1, 0] },
  "Dm/A": { frets: [-1, 0, 0, 2, 3, 1], fingers: [0, 0, 0, 2, 3, 1] },
  "Gm/Bb": { frets: [-1, 1, 0, 0, 3, 3], fingers: [0, 1, 0, 0, 3, 4] },
  "Gm/A#": { frets: [-1, 1, 0, 0, 3, 3], fingers: [0, 1, 0, 0, 3, 4] },
  "Em/B": { frets: [-1, 2, 2, 0, 0, 0], fingers: [0, 1, 2, 0, 0, 0] },
  "Em/G": { frets: [3, 2, 2, 0, 0, 0], fingers: [3, 1, 2, 0, 0, 0] },
  "E/G#": { frets: [4, -1, 2, 1, 0, 0], fingers: [4, 0, 2, 1, 0, 0] },
  "E7/G#": { frets: [4, -1, 0, 1, 0, 0], fingers: [4, 0, 0, 1, 0, 0] },
  "A7/G": { frets: [3, 0, 2, 0, 2, 0], fingers: [3, 0, 1, 0, 2, 0] },
  "Eb/G": { frets: [-1, -1, 5, 3, 4, 3], fingers: [0, 0, 3, 1, 2, 1], barre: 3 },
  "D#/G": { frets: [-1, -1, 5, 3, 4, 3], fingers: [0, 0, 3, 1, 2, 1], barre: 3 },
  "Dm/C": { frets: [-1, 3, 0, 2, 3, 1], fingers: [0, 3, 0, 2, 4, 1] },
  "Cm/Eb": { frets: [-1, -1, 1, 0, 1, 3], fingers: [0, 0, 1, 0, 2, 4] },
  "Cm/D#": { frets: [-1, -1, 1, 0, 1, 3], fingers: [0, 0, 1, 0, 2, 4] },
  "G/E": { frets: [0, 2, 0, 0, 0, 3], fingers: [0, 1, 0, 0, 0, 3] },
  "G/F#": { frets: [2, -1, 0, 0, 0, 3], fingers: [1, 0, 0, 0, 0, 3] },
  "G/F": { frets: [1, -1, 0, 0, 0, 3], fingers: [1, 0, 0, 0, 0, 3] },
  "G7/F": { frets: [1, -1, 0, 0, 0, 1], fingers: [1, 0, 0, 0, 0, 2] },
  "Bm/F#": { frets: [2, 2, 4, 4, 3, 2], fingers: [1, 1, 3, 4, 2, 1], barre: 2 },
  "Bbmaj7/F": { frets: [1, 1, 3, 2, 3, 1], fingers: [1, 1, 3, 2, 4, 1], barre: 1 },
  "A#maj7/F": { frets: [1, 1, 3, 2, 3, 1], fingers: [1, 1, 3, 2, 4, 1], barre: 1 },
  "F/G": { frets: [3, -1, 3, 2, 1, 1], fingers: [3, 0, 4, 2, 1, 1] },
  "G/A": { frets: [-1, 0, 0, 0, 0, 3], fingers: [0, 0, 0, 0, 0, 3] },
  "Am7/D": { frets: [-1, -1, 0, 2, 1, 3], fingers: [0, 0, 0, 2, 1, 4] },
  "G7/C": { frets: [-1, 3, 0, 0, 0, 1], fingers: [0, 3, 0, 0, 0, 1] },
  "D/G": { frets: [3, -1, 0, 2, 3, 2], fingers: [3, 0, 0, 1, 4, 2] },
  "Fmaj9/A": { frets: [-1, 0, 3, 0, 1, 0], fingers: [0, 0, 3, 0, 1, 0] },
};

// Movable shapes, relative to the root fret r on the 6th (E-shape) or
// 5th (A-shape) string. null = don't play that string.
const MOVABLE = {
  E: {
    "": [0, 2, 2, 1, 0, 0],
    m: [0, 2, 2, 0, 0, 0],
    "7": [0, 2, 0, 1, 0, 0],
    m7: [0, 2, 0, 0, 0, 0],
    maj7: [0, null, 1, 1, 0, null],
    sus4: [0, 2, 2, 2, 0, 0],
    "7sus4": [0, 2, 0, 2, 0, 0],
    "9sus4": [0, null, 0, 2, 0, 2], // root, b7, 4th, 5th, 9th
    "7alt": [0, null, 0, 1, 1, null], // root, b7, 3rd, #5
    mmaj7: [0, 2, 1, 0, 0, 0],
    "m(maj7)": [0, 2, 1, 0, 0, 0],
    m9: [0, null, 0, 0, 0, 2],
    "7b9": [0, null, 0, 1, 0, 1], // root, b7, 3rd, 5th, b9
    add9: [0, null, 2, 1, 0, 2], // root, root, 3rd, 5th, 9th
    aug: [0, null, 2, 1, 1, null], // root, root, 3rd, #5
    "7#5": [0, null, 0, 1, 1, null], // root, b7, 3rd, #5
    "5": [0, 2, 2, null, null, null],
  },
  A: {
    "": [null, 0, 2, 2, 2, 0],
    m: [null, 0, 2, 2, 1, 0],
    "7": [null, 0, 2, 0, 2, 0],
    m7: [null, 0, 2, 0, 1, 0],
    maj7: [null, 0, 2, 1, 2, 0],
    m7b5: [null, 0, 1, 0, 1, null],
    sus2: [null, 0, 2, 2, 0, 0],
    sus4: [null, 0, 2, 2, 3, 0],
    "7sus4": [null, 0, 2, 0, 3, 0],
    "9sus4": [null, 0, 0, 0, 0, 0], // root, 4th, b7, 9th, 5th
    "7alt": [null, 0, null, 0, 2, 1], // root, b7, 3rd, #5
    mmaj7: [null, 0, 2, 1, 1, 0],
    "m(maj7)": [null, 0, 2, 1, 1, 0],
    "7sus2": [null, 0, 2, 0, 0, 0], // root, 5th, b7, 2nd, 5th
    "7b9": [null, 0, -1, 0, -1, null], // root, 3rd, b7, b9
    m9: [null, 0, -2, 0, 0, null], // root, b3, b7, 9th
    add9: [null, 0, 2, 4, 2, 0], // root, 5th, 9th, 3rd, 5th
    "6": [null, 0, 2, 2, 2, 2],
    m6: [null, 0, 2, -1, 1, 2],
    "9": [null, 0, -1, 0, 0, 0],
    dim: [null, 0, 1, 2, 1, null],
    dim7: [null, 0, 1, -1, 1, null],
    aug: [null, 0, 3, 2, 2, null], // root, #5, root, 3rd
    "7#5": [null, 0, null, 0, 2, 1], // root, b7, 3rd, #5
    "5": [null, 0, 2, 2, null, null],
  },
};

const QUALITY_KEYS = [
  "m(maj7)", "mmaj7", "9sus4", "7sus4", "7sus2", "6sus2", "7alt", "maj9", "m9", "7b9", "7#9", "7b5", "7#5", "m7b5", "m7", "m6", "dim7", "dim",
  "maj7", "add9", "sus2", "sus4", "aug", "6/9", "6", "9", "7", "5", "m", "",
];
function splitSymbol(symbol) {
  const m = /^([A-G](#|b)?)(.*)$/.exec(symbol.trim());
  if (!m) return null;
  let rest = m[3];
  let bass = null;
  const slash = /^(.*)\/([A-G](#|b)?)$/.exec(rest);
  if (slash && rest !== "6/9") {
    rest = slash[1];
    bass = slash[2];
  }
  const quality = QUALITY_KEYS.find((q) => rest.toLowerCase().startsWith(q.toLowerCase())) ?? "";
  return { root: m[1], quality, bass };
}

function chordPitchClasses(symbol) {
  const p = parseChordSymbol(symbol);
  if (!p) return null;
  return { root: p.root, pcs: p.intervals.map((iv) => (p.root + iv) % 12), third: p.intervals.find((iv) => iv === 3 || iv === 4 || iv === 2 || iv === 5), bass: p.bass };
}

// Does `shape` really play `symbol`?
function validateShape(symbol, shape) {
  const want = chordPitchClasses(symbol);
  if (!want) return { ok: false, why: "unparseable" };
  const sounding = shape.frets.map((f, i) => (f >= 0 ? midiAt(i, f) : null)).filter((m) => m !== null);
  if (sounding.length < 3 && !/5$/.test(symbol)) return { ok: false, why: "fewer than 3 strings" };
  const pcs = new Set(sounding.map((m) => m % 12));
  const allowed = new Set(want.pcs);
  // A slash chord's bass note may be outside the chord (A/F# = A over F#).
  if (want.bass !== null && want.bass !== undefined) allowed.add(want.bass);
  for (const pc of pcs) if (!allowed.has(pc)) return { ok: false, why: `plays ${NOTE_NAMES[pc]}, not in ${symbol}` };
  if (!pcs.has(want.root)) return { ok: false, why: "root missing" };
  if (want.third !== undefined && !pcs.has((want.root + want.third) % 12) && !/5$/.test(symbol)) return { ok: false, why: "third missing" };
  const lowest = Math.min(...sounding) % 12;
  const bassPc = want.bass !== null && want.bass !== undefined ? want.bass : null;
  if (bassPc !== null && lowest !== bassPc) return { ok: false, why: "wrong bass note" };
  if (bassPc === null && lowest !== want.root) {
    // Root-position names: the lowest note should be the root, except the
    // well-known open shapes that are standard as-is.
    return { ok: false, why: "lowest note isn't the root" };
  }
  return { ok: true };
}

function movableShape(rootPc, quality, kind) {
  const rel = MOVABLE[kind][quality];
  if (!rel) return null;
  const openPc = kind === "E" ? 4 : 9;
  let r = (rootPc - openPc + 12) % 12;
  if (r === 0) r = 12; // open position is covered by OPEN_SHAPES
  const frets = rel.map((d) => (d === null ? -1 : r + d));
  if (frets.some((f) => f < -1 || f > 17) || frets.some((f, i) => rel[i] !== null && f < 0)) return null;
  const minF = Math.min(...frets.filter((f) => f > 0));
  const fingers = frets.map((f) => (f < 0 ? 0 : f === minF ? 1 : Math.min(4, f - minF + 1)));
  return { frets, fingers, barre: minF, movable: kind };
}


function findSlashInversion(symbol) {
  const want = chordPitchClasses(symbol);
  if (!want || want.bass === null || want.bass === undefined) return null;
  const wantSet = new Set(want.pcs);
  wantSet.add(want.bass);
  const thirdPc = want.third !== undefined ? (want.root + want.third) % 12 : null;
  let best = null, bestScore = 1e9;
  for (let s0 = 0; s0 <= 2; s0++) {
    const f0 = (want.bass - (TUNING[s0] % 12) + 12) % 12;
    for (const bassFret of (f0 === 0 ? [0, 12] : [f0])) {
      if (bassFret > 12) continue;
      const loMin = Math.max(1, bassFret === 0 ? 1 : bassFret - 3);
      const loMax = Math.min(11, bassFret === 0 ? 4 : bassFret);
      for (let winLo = loMin; winLo <= loMax; winLo++) {
        const winHi = winLo + 3;
        const opts = [];
        for (let si = 0; si < 6; si++) {
          if (si < s0) { opts.push([-1]); continue; }
          if (si === s0) { opts.push([bassFret]); continue; }
          const o = [-1];
          if (wantSet.has(TUNING[si] % 12) && winLo <= 4) o.push(0);
          for (let f = winLo; f <= winHi; f++) if (wantSet.has((TUNING[si] + f) % 12)) o.push(f);
          opts.push(o);
        }
        const frets = [-1, -1, -1, -1, -1, -1];
        frets[s0] = bassFret;
        const dfs = (si) => {
          if (si === 6) {
            const sounded = [];
            for (let i = 0; i < 6; i++) if (frets[i] >= 0) sounded.push(TUNING[i] + frets[i]);
            if (sounded.length < 3) return;
            const pcs = new Set(sounded.map((m) => m % 12));
            if (!pcs.has(want.root)) return;
            if (thirdPc !== null && !pcs.has(thirdPc)) return;
            const nz = frets.filter((f) => f > 0);
            const maxF = nz.length ? Math.max(...nz) : 0;
            const minF = nz.length ? Math.min(...nz) : 0;
            if (maxF - minF > 3) return;
            const aboveMin = nz.filter((f) => f > minF).length;
            const atMin = nz.filter((f) => f === minF).length;
            // One finger can only bar strings that have no open string between them.
            const barred = frets.slice(frets.indexOf(minF), frets.lastIndexOf(minF) + 1);
            const canBarre = atMin < 2 || !barred.includes(0);
            if (aboveMin + (canBarre ? Math.min(1, atMin) : atMin) > 4) return;
            let gaps = 0, lastSound = s0;
            for (let i = s0 + 1; i < 6; i++) if (frets[i] >= 0) { if (i - lastSound > 1) gaps++; lastSound = i; }
            const missing = [...wantSet].filter((pc) => !pcs.has(pc)).length;
            const score = maxF * 3 + missing * 12 + gaps * 8 + (sounded.length < 4 ? 5 : 0) + (maxF - minF) * 2;
            if (score < bestScore) { bestScore = score; best = [...frets]; }
            return;
          }
          for (const f of opts[si]) { frets[si] = f; dfs(si + 1); }
        };
        dfs(s0 + 1);
      }
    }
  }
  if (!best) return null;
  const nz = best.filter((f) => f > 0);
  const minF = nz.length ? Math.min(...nz) : 0;
  const atMin = best.filter((f) => f === minF).length;
  const barre = minF > 0 && atMin >= 2 && !best.slice(best.indexOf(minF), best.lastIndexOf(minF) + 1).includes(0);
  // Fingers go up the neck fret by fret, then low string to high.
  const fingers = best.map(() => 0);
  let next = 1;
  for (const f of [...new Set(nz)].sort((a, b) => a - b)) {
    if (f === minF && barre) { best.forEach((v, i) => { if (v === f) fingers[i] = 1; }); next = 2; continue; }
    best.forEach((v, i) => { if (v === f) fingers[i] = next++; });
  }
  return { frets: best, fingers, ...(barre ? { barre: minF } : {}) };
}

// Best playable shape for a chord symbol, or null. Prefers an open shape,
// then the lower-fret barre shape. Every candidate is validated.
const shapeCache = new Map();
function chordShape(symbol) {
  if (shapeCache.has(symbol)) return shapeCache.get(symbol);
  let result = null;
  const open = OPEN_SHAPES[symbol];
  if (open && validateShape(symbol, open).ok) result = { ...open, symbol };
  if (!result) {
    const s = splitSymbol(symbol);
    const parsed = parseChordSymbol(symbol);
    if (s && parsed) {
      const plain = s.root + s.quality;
      const cands = [];
      if (OPEN_SHAPES[plain]) cands.push(OPEN_SHAPES[plain]);
      for (const kind of ["E", "A"]) {
        const m = movableShape(parsed.root, s.quality, kind);
        if (m) cands.push(m);
      }
      // A slash chord with no valid inversion falls back to the plain chord
      // (the lesson then says which bass note the song has).
      const valid = cands
        .filter((c) => validateShape(s.bass ? symbol : plain, c).ok)
        .sort((a, b) => Math.max(0, ...a.frets) - Math.max(0, ...b.frets));
      if (valid.length) result = { ...valid[0], symbol: s.bass ? symbol : plain, ...(s.bass ? {} : {}) };
      else if (s.bass) {
        const inv = findSlashInversion(symbol);
        if (inv && validateShape(symbol, inv).ok) result = { ...inv, symbol };
        else {
          const fallback = chordShape(plain);
          if (fallback) result = { ...fallback, symbol: plain, bassNote: s.bass, simplified: true };
        }
      }
    }
  }
  shapeCache.set(symbol, result);
  return result;
}

// MIDI notes a shape sounds (low → high), optionally with a capo.
function shapeMidis(shape, capo = 0) {
  return shape.frets.map((f, i) => (f >= 0 ? midiAt(i, f, capo) : null)).filter((m) => m !== null);
}

// --- Capo suggestions ----------------------------------------------------
const OPEN_FRIENDLY = new Set(["G", "C", "D", "Em", "Am", "E", "A", "Dm", "E7", "A7", "D7", "G7", "C7", "B7", "Cmaj7", "Fmaj7", "Am7", "Em7", "Dm7", "Asus2", "Asus4", "Dsus2", "Dsus4", "Cadd9", "Esus4"]);
function transposeSymbol(symbol, semis) {
  const s = splitSymbol(symbol);
  if (!s) return symbol;
  const sh = (name) => {
    const pc = (PITCH_CLASS[name] + semis + 120) % 12;
    return NOTE_NAMES[pc];
  };
  const root = sh(s.root);
  const rest = symbol.trim().slice(s.root.length).replace(/\/([A-G](#|b)?)$/, "");
  return root + rest + (s.bass ? "/" + sh(s.bass) : "");
}
// For each capo position 0-7: the chord shapes you'd play (transposed
// DOWN by the capo) and how many are easy open shapes. Returns the best.
function suggestCapo(chords) {
  const unique = [...new Set(chords)];
  let best = null;
  for (let capo = 0; capo <= 7; capo++) {
    const shapes = unique.map((c) => transposeSymbol(c, -capo));
    const easy = shapes.filter((s) => OPEN_FRIENDLY.has(s.replace(/\/.*/, ""))).length;
    // Each capo fret costs a little: a high capo changes the sound, so
    // one barre chord with no capo usually beats capo 7.
    const score = easy - capo * 0.15;
    if (!best || score > best.score) best = { capo, shapes, easy, total: unique.length, score, map: Object.fromEntries(unique.map((c, i) => [c, shapes[i]])) };
  }
  return best;
}

// Display name with the usual flat spellings for black-key roots.
function displayName(pc) {
  return FLAT_NAMES[pc] && [1, 3, 8, 10].includes(pc) ? `${NOTE_NAMES[pc]}/${FLAT_NAMES[pc]}` : NOTE_NAMES[pc];
}

// --- Scales -----------------------------------------------------------------
const SCALES = {
  minorPentatonic: [0, 3, 5, 7, 10],
  majorPentatonic: [0, 2, 4, 7, 9],
  major: [0, 2, 4, 5, 7, 9, 11],
  naturalMinor: [0, 2, 3, 5, 7, 8, 10],
  harmonicMinor: [0, 2, 3, 5, 7, 8, 11],
  blues: [0, 3, 5, 6, 7, 10],
};
// Every note of the scale inside a 4-fret window starting at lowFret,
// low E → high e, each note higher than the last (one pass up the neck in
// position) - the standard "box" a guitarist learns.
function scaleBox(rootPc, intervals, lowFret, width = 4) {
  const pcs = new Set(intervals.map((iv) => (rootPc + iv) % 12));
  const out = [];
  let last = -1;
  for (let s = 0; s < 6; s++) {
    for (let f = lowFret; f < lowFret + width; f++) {
      const m = midiAt(s, f);
      if (pcs.has(m % 12) && m > last) {
        out.push({ string: s, fret: f, midi: m, root: m % 12 === rootPc });
        last = m;
      }
    }
  }
  return out;
}

export {
  SCALES,
  scaleBox,
  TUNING, STRING_NAMES, NOTE_NAMES, midiAt, noteName, OPEN_SHAPES, chordShape, validateShape,
  shapeMidis, suggestCapo, transposeSymbol, splitSymbol, displayName,
};
