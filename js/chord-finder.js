// Finds the chords in an uploaded song from the notes the note finder heard.
// Shared with Hayden Keys (same file).
//
// It used to choose a chord for each beat on its own, so one loud melody note
// could flip a chord for a moment, and a beat estimate that was slightly off
// drifted away from the real changes. Now the whole song is read at once, in
// 0.1 s steps: every step scores all 24 major and minor chords, and the best
// path through the song is kept, where a change has to be worth making
// (Viterbi). A second pass knows the song's key from the first one.
//
// Tested Dec 2026 on 24 clips with known chords (81% -> 91% of the time on the
// right chord): node scripts/test-upload-chords.mjs

const STEP = 0.1; // seconds
const CHANGE_COST = 12; // how much better a new chord must be to switch to it
const KEY_WEIGHT = 0.3; // a nudge towards chords in the song's key
const SCALE_WEIGHT = 6; // how much the notes themselves decide the key
const SHARPS = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const FLATS = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const FLAT_KEYS = new Set([5, 10, 3, 8, 1]); // F, Bb, Eb, Ab, Db major (and their minors)
const STATES = [];
for (let root = 0; root < 12; root++) for (const minor of [false, true]) STATES.push({ root, minor, tones: [root, (root + (minor ? 3 : 4)) % 12, (root + 7) % 12] });
const stateOf = (root, minor) => (((root % 12) + 12) % 12) * 2 + (minor ? 1 : 0);
// I IV V ii iii vi of a major key (the same six chords as its relative minor).
const chordsInKey = (tonic) => [stateOf(tonic, false), stateOf(tonic + 5, false), stateOf(tonic + 7, false), stateOf(tonic + 2, true), stateOf(tonic + 4, true), stateOf(tonic + 9, true)];
const sum = (a) => a.reduce((x, y) => x + y, 0);

// notes: [{ midi, time, duration, velocity }] (velocity 0-1 or 0-127).
// Returns { chords: [{ root, minor, name, start, end }], key } where key is
// the pitch class of the song's major key (or its minor's relative major).
function findChords(notes) {
  if (!notes.length) return { chords: [], key: null };
  const loudest = Math.max(...notes.map((n) => n.velocity || 0)) || 1;
  const count = Math.ceil(notes.reduce((e, n) => Math.max(e, n.time + n.duration), 0) / STEP);
  const all = Array.from({ length: count }, () => new Float64Array(12));
  const low = Array.from({ length: count }, () => new Float64Array(12));
  notes.forEach((n) => {
    const loud = Math.pow((n.velocity || loudest / 2) / loudest, 0.7);
    const end = n.time + n.duration;
    for (let i = Math.max(0, Math.floor(n.time / STEP)); i < Math.min(count, Math.ceil(end / STEP)); i++) {
      const part = (Math.min((i + 1) * STEP, end) - Math.max(i * STEP, n.time)) / STEP;
      const w = loud * part * Math.exp(-0.5 * Math.max(0, i * STEP - n.time)); // notes fade
      const pc = n.midi % 12;
      all[i][pc] += w * (n.midi < 52 ? 1.4 : n.midi > 76 ? 0.6 : 1);
      if (n.midi < 55) low[i][pc] += w * (n.midi < 48 ? 1.3 : 1);
    }
  });
  const smooth = (rows) => rows.map((_, i) => {
    const out = new Float64Array(12);
    for (let d = -1; d <= 1; d++) if (rows[i + d]) for (let k = 0; k < 12; k++) out[k] += rows[i + d][k];
    return out;
  });
  const heard = smooth(all);
  const bass = smooth(low);

  // How well each chord explains each step.
  const fit = heard.map((row, i) => {
    const total = sum(row);
    if (total < 1e-3) return new Float64Array(24);
    const share = row.map((v) => v / total);
    const bassTotal = sum(bass[i]);
    return Float64Array.from(STATES, ({ root, minor, tones: [r, third, fifth] }) => {
      const inside = Math.min(share[r], 0.5) + Math.min(share[third], 0.45) + Math.min(share[fifth], 0.45);
      const outside = 1 - share[r] - share[third] - share[fifth];
      const seventh = Math.min(0.2, share[(root + 10) % 12] + share[(root + 11) % 12]); // a 7th belongs to the chord
      const otherThird = share[(root + (minor ? 4 : 3)) % 12];
      let score = inside - 0.6 * (outside - seventh) - 0.6 * Math.max(0, otherThird - share[third]);
      if (bassTotal > 1e-3) score += 0.9 * ((bass[i][r] * 0.5 + (bass[i][third] + bass[i][fifth]) * 0.12) / bassTotal);
      return 4 * score;
    });
  });

  const bonus = new Float64Array(24);
  const bestPath = () => {
    let score = fit[0].map((v, j) => v + bonus[j]);
    const from = [];
    for (let i = 1; i < count; i++) {
      const top = score.indexOf(Math.max(...score));
      const next = new Float64Array(24);
      const back = new Uint8Array(24);
      for (let j = 0; j < 24; j++) {
        const stay = score[j] >= score[top] - CHANGE_COST;
        back[j] = stay ? j : top;
        next[j] = (stay ? score[j] : score[top] - CHANGE_COST) + fit[i][j] + bonus[j];
      }
      from.push(back);
      score = next;
    }
    let at = score.indexOf(Math.max(...score));
    const path = [at];
    for (let i = from.length - 1; i >= 0; i--) path.push(at = from[i][at]);
    return path.reverse();
  };

  // First pass with no key, then again leaning towards the key it found.
  let path = bestPath();
  const time = new Float64Array(24);
  path.forEach((s) => { time[s]++; });
  // The key also has to fit all the notes heard, not just the chords guessed.
  const total = Array.from({ length: 12 }, (_, pc) => sum(heard.map((h) => h[pc])));
  const allNotes = sum(total) || 1;
  const scaleShare = (k) => sum([0, 2, 4, 5, 7, 9, 11].map((step) => total[(k + step) % 12])) / allNotes;
  let key = 0;
  let bestKey = -1;
  for (let k = 0; k < 12; k++) {
    const v = sum(chordsInKey(k).map((s) => time[s])) + 0.15 * (time[stateOf(k, false)] + time[stateOf(k + 9, true)]) + 0.05 * time[stateOf(k + 7, false)]
      + SCALE_WEIGHT * scaleShare(k) * path.length;
    if (v > bestKey) { bestKey = v; key = k; }
  }
  const inKey = new Set(chordsInKey(key));
  const minorV = stateOf(key + 4, false); // the major V of the relative minor
  bonus.forEach((_, s) => { bonus[s] = KEY_WEIGHT * (inKey.has(s) ? 1 : s === minorV ? 0.3 : -1); });
  path = bestPath();

  const names = FLAT_KEYS.has(key) ? FLATS : SHARPS;
  const chords = [];
  path.forEach((s, i) => {
    const last = chords[chords.length - 1];
    const { root, minor } = STATES[s];
    if (last && last.root === root && last.minor === minor) last.end = (i + 1) * STEP;
    else if (sum(heard[i]) > 1e-3) chords.push({ root, minor, name: names[root] + (minor ? "m" : ""), start: i * STEP, end: (i + 1) * STEP });
  });
  return { chords, key };
}

export { findChords };
