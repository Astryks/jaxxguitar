// Songs tab: the library, filterable by level and searchable, each song
// with its easiest capo and chord shapes, and a play-along.

import { flipButtonHtml, wireFlip } from "./settings.js";
import { strumHtml, strumFor } from "./lesson-songs.js";
import { SONGS, SONG_STRUCTURES, APPROX_STRUCTURES, getDifficulty } from "./songs-data.js";
import { songPlan, tuningOffset } from "./song-plan.js";
import { songSteps } from "./song-map.js";
import { licksFor, lickMidis } from "./solo-licks.js";
import { songInspireHtml } from "./inspire.js";
import { tabSvg } from "./fretboard.js";
import { playNote } from "./guitar-audio.js";
import { chordShape, shapeMidis, transposeSymbol } from "./guitar-theory.js";
import { videoHtml, wireVideos } from "./media.js";
import { SONG_VIDEOS } from "./media-data.js";
import { SONG_ART } from "./song-art-data.js";
import { icon } from "./icons.js";
import { chordDiagramSvg } from "./fretboard.js";
import { strum, stopAllSound } from "./guitar-audio.js";
import { mountInstrument, createPracticeBox } from "./practice-widget.js";
import { fullSoloLinkHtml } from "./songsterr-links.js";
import { getSavedSongs, markSongStatus } from "./storage.js";
import { chordTimeline } from "./guitar-player.js";
import { songDetail, detailPlan, detailChords, wholeSongItems, tuneItems, tempoText, playName } from "./song-detail.js";

const DDUUDU = ["down", null, "down", "up", null, "up", "down", "up"];
// The song's strum (by its style, lesson-songs.js) as directions, and as
// a short label like "D·DU·UDU".
const ARROW_DIR = { "↓": "down", "↑": "up" };
const songPattern = (song) => strumFor(song).arrows.map((a) => ARROW_DIR[a] || null);
const patLabel = (pat) => pat.map((d) => (d === "down" ? "D" : d === "up" ? "U" : "·")).join("");
// The solo a whole-song section belongs to ("Guitar solo 1", "Solo chorus 1 A1"...).
const normSec = (x) => String(x).toLowerCase().replace(/\s+/g, " ").trim();
function soloFor(song, section) {
  const sec = normSec(section);
  const solos = song.solos || [];
  return solos.find((so) => normSec(so.section).split(" / ").some((n) => n === sec || sec.startsWith(n) || n.startsWith(sec)))
    || (/\bsolo/.test(sec) && !/pre-solo|post-solo|\(solo vocal\)/.test(sec) ? solos.find((so) => /solo/i.test(so.section)) : null)
    || null;
}
// A solo section as single notes: our own practice licks in the solo's
// scale (solo-licks.js), one note a beat, each lick starting on a new bar,
// the leftover bars strummed. Returns timeline items from `at` (beats).
function lickItems(licks, at, beats, beatsPerBar) {
  const items = [];
  let pos = 0;
  for (let k = 0; ; k++) {
    const lick = licks[k % licks.length];
    const len = Math.ceil(lick.events.length / beatsPerBar) * beatsPerBar;
    if (pos + len > beats + 1e-9) break;
    lick.events.forEach((e, j) => items.push({ string: e.string, fret: e.fret, start: at + pos + j, dur: 1 }));
    pos += len;
  }
  return { items, used: pos };
}
// A chord held for two bars is listed once.
const tidy = (cs) => cs.filter((c, i) => c !== cs[i - 1]);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

let filter = { tier: "All", q: "" };
let cleanup = null;

let lastPanel = null;
// The library, Netflix-style: one row per genre, each scrolling sideways.
const ROW_TESTS = {
  "International": (g) => /^World/.test(g),
  "Christmas": (g) => /Christmas|Holiday/i.test(g),
  "Jazz": (g) => /Jazz/i.test(g),
  "Film & classical": (g) => /Classical|Film|Soundtrack|Contemporary Piano|Piano duet/i.test(g),
  "Hip-hop": (g) => /Hip-Hop/i.test(g),
  "R&B, soul & disco": (g) => /R&B|Soul|Funk|Disco/i.test(g),
  "Reggae & Latin": (g) => /Reggae|Dancehall|Latin/i.test(g),
  "Folk & country": (g) => /Folk|Country|Traditional|Hymn|Ukulele/i.test(g),
  "Metal": (g) => /Metal/i.test(g),
  "Rock & alternative": (g) => /Rock|Britpop|Alternative|Indie|Blues|Grunge/i.test(g),
  "Pop": () => true,
};
const KARAOKE = ["Sweet Caroline", "Bohemian Rhapsody", "Don't Stop Believin'", "I Want It That Way", "Dancing Queen", "Mr. Brightside", "I Will Survive", "Wonderwall", "Piano Man", "Man! I Feel Like a Woman!", "Total Eclipse of the Heart", "Take On Me", "Like a Prayer", "Valerie", "Before He Cheats", "Tennessee Whiskey", "Angels", "My Way", "Africa", "Lose Control"];
const ROW_ORDER = ["Popular right now", "Karaoke anthems", "Pop", "Rock & alternative", "Metal", "Folk & country", "R&B, soul & disco", "Hip-hop", "Reggae & Latin", "Jazz", "Film & classical", "Christmas", "International"];
function libraryRows(q, tier) {
  const byRank = (a, b) => (a.popularityRank || 999) - (b.popularityRank || 999);
  const songs = SONGS.filter((s) => songPlan(s).playable)
    .filter((s) => tier === "All" || getDifficulty(s) === tier)
    .filter((s) => !q || s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q));
  const rows = Object.fromEntries(ROW_ORDER.map((n) => [n, []]));
  // (Karaoke anthems is filled from its own list below.)
  if (!q) rows["Popular right now"] = songs.filter((s) => !s.genre?.startsWith("World")).sort(byRank).slice(0, 12);
  if (!q) rows["Karaoke anthems"] = KARAOKE.map((t) => songs.find((s) => s.title === t)).filter(Boolean);
  songs.forEach((s) => rows[Object.keys(ROW_TESTS).find((n) => ROW_TESTS[n](s.genre || ""))].push(s));
  return ROW_ORDER.map((name) => ({ name, songs: ["Popular right now", "Karaoke anthems"].includes(name) ? rows[name] : rows[name].sort(byRank) })).filter((r) => r.songs.length);
}

function renderSongs(panel) {
  lastPanel = panel;
  leaveSongs();
  const saved = getSavedSongs();
  const tiers = ["All", "Beginner", "Intermediate", "Advanced"];
  panel.innerHTML = `
    <div class="jg-row">
      <input class="jg-btn jg-song-q" type="search" placeholder="Search songs or artists" value="${esc(filter.q)}" style="flex:1 1 220px">
      ${tiers.map((t) => `<button class="jg-pill ${filter.tier === t ? "jg-pill-active" : ""}" data-tier="${t}">${t}</button>`).join("")}
    </div>
    <div class="jg-lib"></div>`;
  const lib = panel.querySelector(".jg-lib");
  function draw() {
    const rows = libraryRows(filter.q.toLowerCase(), filter.tier);
    lib.innerHTML = rows.map((row) => `
      <section class="jg-lib-row"><h3>${esc(row.name)}</h3>
        <div class="jg-lib-scroll">${row.songs.map((s) => {
          const art = SONG_ART[`${s.title}|${s.artist}`];
          return `<button class="jg-lib-card" data-song="${esc(s.title)}" aria-label="${esc(s.title)} by ${esc(s.artist)}">
            <span class="jg-lib-art">${art ? `<img src="${art.img}" alt="" loading="lazy" />` : `<span class="jg-lib-initials">${esc(s.title.slice(0, 1))}</span>`}
              ${saved[s.title]?.status === "completed" ? `<span class="jg-lib-tag">${icon("check", 14)} Learned</span>` : ""}
              <span class="jg-lib-play">${icon("play", 34)}</span></span>
            <span class="jg-lib-title">${esc(s.title)}</span>
            <span class="jg-lib-artist">${esc(s.artist)}</span>
          </button>`;
        }).join("")}</div>
      </section>`).join("") || '<p class="jg-note">No songs match.</p>';
  }
  draw();
  panel.querySelector(".jg-song-q").addEventListener("input", (e) => { filter.q = e.target.value; draw(); });
  panel.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.tier) { filter.tier = b.dataset.tier; renderSongs(panel); }
    // Tap a song: the play-along opens and starts right away.
    else if (b.dataset.song) openSong(panel, SONGS.find((s) => s.title === b.dataset.song), { autoplay: true });
  };
}

// Album artwork from Apple's public iTunes Search (only the song title and
// artist are sent), cached on the device; initials if offline.
const ART_KEY = "jg_song_art";
const artCache = () => { try { return JSON.parse(localStorage.getItem(ART_KEY) || "{}"); } catch (e) { return {}; } };
async function songArt(song) {
  const id = `${song.title}|${song.artist}`;
  if (SONG_ART[id]) return SONG_ART[id];
  if (artCache()[id]) return artCache()[id];
  const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(`${song.title} ${song.artist}`)}&entity=song&limit=5&country=us`);
  const data = await res.json();
  const hit = (data.results || []).find((r) => r.artistName?.toLowerCase().includes(song.artist.split(/[ ,&(]/)[0].toLowerCase())) || data.results?.[0];
  if (!hit?.artworkUrl100) return null;
  const art = { img: hit.artworkUrl100.replace("100x100bb", "300x300bb"), url: hit.trackViewUrl || "" };
  try { localStorage.setItem(ART_KEY, JSON.stringify({ ...artCache(), [id]: art })); } catch (e) { /* ignore */ }
  return art;
}
// The song's chords section by section, neighbours with the same chords grouped.
function progressionRows(song, d = null) {
  if (d) {
    // The bar-by-bar chart: each section's chords, neighbours with the same
    // chords grouped.
    const rows = [];
    d.sections.forEach((sec) => {
      const chords = tidy(sec.bars.flatMap((bar) => bar.map((x) => x.chord)).filter((c) => c !== "N.C."));
      if (!chords.length) return;
      const uniq = [...new Set(chords)];
      const show = uniq.length <= 8 ? tidy(chords).slice(0, 12) : uniq;
      const name = sec.name.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+\d+$/, "").trim();
      const last = rows[rows.length - 1];
      if (last && last.key === show.join()) { if (!last.names.includes(name)) last.names.push(name); }
      else rows.push({ key: show.join(), names: [name], chords: show });
    });
    return rows.map((r) => ({ label: r.names.join(" · "), chords: r.chords }));
  }
  const st = SONG_STRUCTURES[song.title];
  if (!st) return [{ label: "Main part", chords: song.chords }];
  const rows = [];
  st.forEach((part) => {
    const name = part.section.replace(/\s+\d+$/, "");
    const last = rows[rows.length - 1];
    if (last && last.chords.join() === part.chords.join()) { if (!last.names.includes(name)) last.names.push(name); }
    else rows.push({ names: [name], chords: part.chords });
  });
  return rows.map((r) => ({ label: r.names.join(" · "), chords: tidy(r.chords) }));
}
// Start to finish: [{ chord, len }] with each section's pattern looping
// until its bars are filled (song-map.js).
function wholeSongChords(song) {
  return songSteps(SONG_STRUCTURES[song.title]);
}
// "Tune down half a step" etc., so the shapes match the record.
function tuningText(song) {
  const down = tuningOffset(song);
  if (!down) return /drop d/i.test(song.tuning || "") ? "Drop D tuning: low E string down to D" : "";
  return down === 1 ? "To match the record, tune every string down half a step (E♭ A♭ D♭ G♭ B♭ e♭). The chords below are the shapes you play." : `To match the record, tune every string down ${down === 2 ? "a whole step" : `${down} half steps`}. The chords below are the shapes you play.`;
}
// Two of our own practice licks in the solo's scale (solo-licks.js).
function soloLicksHtml(so, song) {
  const box = licksFor(so.scale, { tuningDown: tuningOffset(song) - (songPlan(song).capo || 0) });
  if (!box) return "";
  return `<div class="jg-licks"><span class="jg-label">Practice licks (our own, ${esc(box.label)})</span>
    ${box.licks.map((l, i) => `<div class="jg-lick"><button class="jg-pill" data-lick="${esc(so.section)}|${i}">${icon("play", 16)} ${esc(l.name)}</button><div class="jg-lick-tab">${tabSvg(l.events, { beatsPerBar: 4, bars: Math.ceil(l.events.length / 8) })}</div></div>`).join("")}</div>`;
}
// Every bar of the song, section by section: the chords (a chord sharing a
// bar shows its beats), the strum and any change of tempo.
const STRUM_ICON = { D: "↓", U: "↑", X: "×", "-": "·" };
function strumText(st) {
  if (st.kind === "pick") return `Fingerpicked${st.label && st.label !== "fingerpicked" ? ` (${st.label})` : ""}`;
  if (st.kind === "riff") return `Riff${st.label && st.label !== "riff" ? ` (${st.label})` : ""}: the chord shown on each beat`;
  if (st.kind === "ring") return "One strum, let it ring";
  if (st.kind === "rest") return `Guitar rests${st.label && st.label !== "guitar rests" ? ` (${st.label})` : ""}`;
  const bars = [...new Set(st.bars)];
  const step = st.slotQ;
  const grid = step === 0.25 ? "16ths" : step === 0.5 ? "8ths" : Math.abs(step - 1 / 3) < 0.01 ? "triplets" : step === 1 ? "beats" : "";
  return `${bars.map((b) => b.split("").map((c) => STRUM_ICON[c] || c).join("")).join(" | ")}${grid ? ` <small>(${grid})</small>` : ""}${st.label ? ` <small>${esc(st.label)}</small>` : ""}`;
}
function chartHtml(d, capo = 0, down = 0) {
  const bar = (b) => `<span class="jg-chart-bar">${b.map((x) => (b.length > 1 ? `${esc(x.chord)}<sub>${+(x.q / d.unitQ).toFixed(2)}</sub>` : esc(x.chord))).join(" ")}</span>`;
  return `<details class="jg-chart"><summary>${icon("song", 18)} Every bar, section by section (${d.totalBars} bars)</summary>
    <p class="jg-note">${d.ts} · ${esc(tempoText(d))}${d.tempoChanges ? " (changes where shown)" : ""}. Chords are concert pitch${capo || down ? ` (the play-along shows the shapes you play${capo ? ` with capo ${capo}` : ""}${down ? ", tuned down" : ""})` : ""}; small numbers are beats when a bar has two or more chords.</p>
    ${d.sections.map((sec) => `<div class="jg-chart-sec"><div class="jg-chart-head"><b>${esc(sec.name)}</b><span>${sec.bars.length} bar${sec.bars.length > 1 ? "s" : ""}${Math.abs(sec.qb - d.qb) > 1e-6 ? ` · ${Math.round((sec.qb / d.qb) * d.bpm)} BPM` : ""}</span></div>
      <div class="jg-chart-strum">${strumText(sec.strum)}</div>
      <div class="jg-chart-bars">${sec.bars.map(bar).join("")}</div></div>`).join("")}
    <p class="jg-note">${d.verified ? "Checked against" : "Our best guide, from"}: ${esc(d.sources.join(", "))}.</p>
  </details>`;
}

const initials = (name) => name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

function openSong(panel, song, { autoplay = false } = {}) {
  // The bar-by-bar chart (song-detail.js), when we have one: its tuning,
  // key and tempo; the capo still comes from song-plan.js.
  const d = songDetail(song);
  const p = d ? detailPlan(song, d) : songPlan(song);
  const songTuning = d ? { ...song, tuning: d.tuning === "standard" ? "" : d.tuning } : song;
  const beatsPerBar = song.beatsPerBar || 4;
  // The record's own tempo when we know it, slower practice tempos too.
  const songBpm = song.bpm > 0 ? Math.round(song.bpm) : null;
  let bpm = songBpm || 80;
  const tempos = [...new Set([60, 80, 100, 120, songBpm].filter(Boolean))].sort((a, b) => a - b);
  const tuneNote = tuningText(songTuning);
  // The solo's practice licks, counted from the capo (the shapes you play).
  const capoDown = tuningOffset(songTuning) - (p.capo || 0);
  const firstSolo = (song.solos || []).find((so) => licksFor(so.scale, { tuningDown: capoDown }));
  const soloLicks = firstSolo ? licksFor(firstSolo.scale, { tuningDown: capoDown }) : null;
  // Whole song: the chart's chords as the shapes you play (capo, tuning).
  const down = tuningOffset(songTuning);
  const shapeFor = (c) => {
    const t = transposeSymbol(playName(c), down - (p.capo || 0));
    const plain = t.replace(/(7#5|aug)$/, (m) => (m === "aug" ? "" : "7")).replace(/^([A-G](?:#|b)?)(m?)(?:maj7|7|6|9|add9|sus2|sus4|dim7|7b5|m7b5)$/, "$1$2");
    return [t, c, plain].find((x) => chordShape(x)) || null;
  };
  const unique = d ? [...new Set(detailChords(d).map(shapeFor).filter(Boolean))] : [...new Set(p.shapes)];
  const hasWhole = Boolean(d || SONG_STRUCTURES[song.title]);
  const approx = d ? !d.verified : APPROX_STRUCTURES.has(song.title);
  const tempoLine = d ? `${tempoText(d)} · ${d.ts}${d.tempoChanges ? " · tempo changes" : ""}` : songBpm ? `${songBpm} BPM${beatsPerBar !== 4 ? ` · ${beatsPerBar}/4` : ""}` : "";
  panel.onclick = null;
  panel.innerHTML = `
    <div class="jg-lesson-player">
      <div class="jg-lesson-content">
        <button class="jg-exit">← All songs</button>
        <div class="jg-song-card">
          <a class="jg-song-art" id="jg-song-art"><span>${esc(initials(song.artist))}</span></a>
          <div class="jg-song-info"><h2>${esc(song.title)}</h2><p>${esc(song.artist)}</p>
            <span class="jg-song-key">${icon("guitar", 18)} Key of ${esc(((d && d.key) || song.key || "?").replace(/\s*\(.*\)/, ""))}</span>
            ${p.capo ? `<span class="jg-capo">Capo ${p.capo}: play ${esc([...new Set(p.shapes)].join(" – "))}</span>` : ""}
            ${tempoLine ? `<span class="jg-song-key">${icon("drum", 18)} ${esc(tempoLine)}</span>` : ""}
            ${d ? `<span class="jg-song-check ${d.verified ? "jg-song-checked" : ""}">${d.verified ? `${icon("check", 16)} Bar by bar, checked` : "Bar by bar: our best guide"}</span>` : ""}</div>
        </div>
        ${tuneNote ? `<p class="jg-note">${icon("tuner", 18)} ${esc(tuneNote)}</p>` : ""}
        <p class="jg-songcard-strum">${strumHtml(song)}</p>
        <div class="jg-song-prog"><div class="jg-song-prog-title">The chords in this song</div>
          ${progressionRows(song, d).map((r) => `<div class="jg-song-prog-row"><span>${esc(r.label)}</span><b>${r.chords.map((c) => `<i>${esc(c)}</i>`).join("")}</b></div>`).join("")}
        </div>
        ${d ? chartHtml(d, p.capo || 0, p.down || 0) : ""}
        ${(song.solos || []).length ? `<div class="jg-solos"><div class="jg-song-prog-title">${icon("guitar", 18)} The guitar solo${song.solos.length > 1 ? "s" : ""}</div>${fullSoloLinkHtml(song.title, song.artist)}
          ${song.solos.map((so) => `<div class="jg-solo"><b>${esc(so.section)}</b>${so.chords ? `<span class="jg-solo-chords">Chords underneath: ${tidy(so.chords).map((c) => `<i>${esc(c)}</i>`).join("")}</span>` : ""}<span><b>Scale:</b> ${esc(so.scale)}</span>${so.tips ? `<span>${esc(so.tips)}</span>` : ""}${soloLicksHtml(so, song)}</div>`).join("")}
          <p class="jg-note">Tap "Solo licks" to practise these on the fretboard (the ring shows each note), or "Whole song" to play them in the solo's place. Then make up your own lines with this scale.</p></div>` : ""}
        ${SONG_VIDEOS[song.title] ? videoHtml(SONG_VIDEOS[song.title]) : ""}
        ${songInspireHtml(song, { advanced: getDifficulty(song) === "Advanced" })}
        <div class="jg-diagram-row">${unique.map((c) => `<button class="jg-btn jg-dg-btn" data-chord="${esc(c)}">${chordDiagramSvg(chordShape(c), c)}</button>`).join("")}</div>
        <div class="jg-row jg-set-row jg-tempo-row"><span class="jg-label">Tempo</span>${tempos.map((t) => `<button class="jg-pill ${t === bpm ? "jg-pill-active" : ""}" data-bpm="${t}">${t === songBpm ? `${t} (real speed)` : t}</button>`).join("")}
</div>
        <p class="jg-note jg-real-tempo" hidden>${icon("drum", 16)} Real tempo, ${esc(tempoLine)}: use Speed below to slow it down.</p>
        <div class="jg-row jg-set-row jg-wstrum-row" hidden><span class="jg-label">Strum</span><button class="jg-pill jg-pill-active" data-wpat="chart">Each section's own</button><button class="jg-pill" data-wpat="simple">Downs only</button></div>
        <div class="jg-row jg-set-row jg-mstrum-row"><span class="jg-label">Strum</span><button class="jg-pill jg-pill-active" data-pat="song" title="${esc(strumFor(song).name)}">${esc(patLabel(songPattern(song)))}</button>${patLabel(songPattern(song)) !== patLabel(DDUUDU) ? `<button class="jg-pill" data-pat="dduudu">${patLabel(DDUUDU)}</button>` : ""}<button class="jg-pill" data-pat="d">Downs</button></div>
        <div class="jg-row jg-set-row"><span class="jg-label">Play</span><button class="jg-pill jg-pill-active" data-part="main">Main part</button>${hasWhole ? `<button class="jg-pill" data-part="whole">Whole song${approx ? " (our best guide)" : d ? ` ${icon("check", 14)}` : ""}</button>` : ""}${d?.melody ? `<button class="jg-pill" data-part="tune">The tune</button>` : ""}${soloLicks ? `<button class="jg-pill" data-part="solo">Solo licks</button>` : ""}</div>
        <div class="jg-practice-host"></div>
        <div class="jg-row"><button class="jg-btn jg-learned">${getSavedSongs()[song.title]?.status === "completed" ? `${icon("check", 18)} Learned` : "Mark as learned (+15 XP)"}</button></div>
      </div>
      ${flipButtonHtml()}
      <div class="jg-instrument-host"></div>
    </div>`;
  // Room on the fretboard for the highest solo lick (they sit in box 1, up to fret 17).
  const chordMaxFret = Math.max(0, ...(song.chords || []).map((c) => Math.max(0, ...(chordShape(c)?.frets || [0]))));
  const topFret = Math.max(12, chordMaxFret, ...(song.solos || []).map((so) => (licksFor(so.scale, { tuningDown: capoDown })?.fret || 0) + 3));
  const inst = mountInstrument(panel.querySelector(".jg-instrument-host"), { frets: topFret, fit: true });
  let pattern = songPattern(song);
  let lickRaf = null;
  let part = "main";
  let box = null;
  let wholeSimple = false;
  // Show the controls that fit the part: the real tempo for the whole song
  // and the tune, the song strum pills for the main loop.
  const syncRows = () => {
    const real = part === "whole" && d || part === "tune";
    panel.querySelector(".jg-tempo-row").hidden = Boolean(real);
    panel.querySelector(".jg-real-tempo").hidden = !real;
    panel.querySelector(".jg-mstrum-row").hidden = part !== "main";
    panel.querySelector(".jg-wstrum-row").hidden = !(part === "whole" && d);
  };
  const mount = () => {
    syncRows();
    if (box) box.destroy();
    const strums = (seq, at) => chordTimeline(seq.map(({ chord, beats }) => ({ chord, shape: chordShape(chord), beats })), { beatsPerChord: beatsPerBar, pattern }).map((it) => ({ ...it, start: it.start + at }));
    let items;
    let label = "Play along";
    let extra = {};
    if (part === "whole" && d) {
      // Bar by bar at the record's tempo (and its tempo changes), in its
      // time signature, each section with its own strum; a solo section
      // plays our practice licks in its place.
      const r = wholeSongItems(d, {
        capo: p.capo || 0, down: p.down || 0, simple: wholeSimple,
        soloFor: (name) => { const so = soloFor(song, name); return so ? licksFor(so.scale, { tuningDown: capoDown }) : null; },
      });
      items = () => r.items;
      label = `Whole song · ${d.totalBars} bars · ${d.ts}${p.capo ? ` · capo ${p.capo}` : ""}${d.verified ? " · checked" : " · our best guide"}`;
      extra = { bpm: d.qb, bpmLabel: tempoText(d), beatsPerBar: d.barQ, drumBeats: r.drums };
    } else if (part === "tune") {
      const notes = tuneItems(d, { capo: p.capo || 0, down: p.down || 0 });
      items = () => notes;
      label = `The tune · every note${p.capo ? " (frets counted from the capo)" : ""}`;
      extra = { bpm: d.qb, bpmLabel: tempoText(d), beatsPerBar: d.barQ };
    } else if (part === "solo") {
      // The licks on their own: one note a beat, all three ways to practise.
      const once = soloLicks.licks.reduce((n, l) => n + Math.ceil(l.events.length / beatsPerBar) * beatsPerBar, 0);
      const { items: notes } = lickItems(soloLicks.licks, 0, once, beatsPerBar);
      items = () => notes;
      label = `Solo licks · ${soloLicks.label}${p.capo ? " (frets counted from the capo)" : ""}`;
    } else if (part === "whole") {
      // Section by section; a solo section plays its practice licks as
      // single notes, then strums whatever bars are left.
      const all = [];
      let at = 0;
      const steps = wholeSongChords(song);
      for (let i = 0; i < steps.length;) {
        let j = i;
        while (j < steps.length && steps[j].section === steps[i].section) j++;
        const group = steps.slice(i, j).map(({ chord, len }) => ({ chord: shapeFor(chord), beats: len * beatsPerBar })).filter((x) => x.chord);
        const beats = group.reduce((n, x) => n + x.beats, 0);
        const so = soloFor(song, steps[i].section);
        const lk = so && licksFor(so.scale, { tuningDown: capoDown });
        let used = 0;
        if (lk) {
          const r = lickItems(lk.licks, at, beats, beatsPerBar);
          all.push(...r.items);
          used = r.used;
        }
        // Strum the bars the licks didn't use.
        let skip = used;
        const rest = [];
        group.forEach((x) => {
          const cut = Math.min(skip, x.beats);
          skip -= cut;
          if (x.beats - cut > 0) rest.push({ chord: x.chord, beats: x.beats - cut });
        });
        all.push(...strums(rest, at + used));
        at += beats;
        i = j;
      }
      items = () => all;
    } else {
      const seq = p.shapes.concat(p.shapes).map((chord) => ({ chord, beats: beatsPerBar }));
      items = () => strums(seq, 0);
    }
    const single = part === "solo" || part === "tune";
    const modes = single ? ["listen", "wait", "timed"] : ["listen", "wait"];
    box = createPracticeBox(panel.querySelector(".jg-practice-host"), inst, { items, bpm, modes, mic: single, label, drums: true, beatsPerBar, key: `song:${song.title}${part === "solo" ? ":solo" : part === "tune" ? ":tune" : ""}`, restore: () => inst.fb.showShape(chordShape(p.shapes[0])), ...extra });
  };
  mount();
  inst.fb.showShape(chordShape(p.shapes[0]));
  if (autoplay) setTimeout(() => panel.querySelector(".jg-pb-go")?.click(), 400);
  cleanup = () => { if (lickRaf) cancelAnimationFrame(lickRaf); box && box.destroy(); inst.hw.destroy(); inst.fb.destroy(); };
  panel.querySelector(".jg-exit").addEventListener("click", () => renderSongs(panel));
  wireFlip(panel, () => openSong(panel, song));
  panel.querySelectorAll(".jg-dg-btn").forEach((b) => b.addEventListener("click", () => {
    const sh = chordShape(b.dataset.chord);
    inst.fb.showShape(sh);
    strum(shapeMidis(sh));
  }));
  panel.querySelectorAll("[data-bpm]").forEach((b) => b.addEventListener("click", () => {
    bpm = Number(b.dataset.bpm);
    panel.querySelectorAll("[data-bpm]").forEach((x) => x.classList.toggle("jg-pill-active", x === b));
    mount();
  }));
  panel.querySelectorAll("[data-part]").forEach((b) => b.addEventListener("click", () => {
    part = b.dataset.part;
    panel.querySelectorAll("[data-part]").forEach((x) => x.classList.toggle("jg-pill-active", x === b));
    mount();
  }));
  panel.querySelectorAll("[data-lick]").forEach((b) => b.addEventListener("click", () => {
    const [section, i] = b.dataset.lick.split("|");
    const so = (song.solos || []).find((x) => x.section === section);
    const lick = so && licksFor(so.scale, { tuningDown: capoDown })?.licks[Number(i)];
    if (!lick) return;
    const beat = 60 / (bpm || 80);
    // Hear it and see it: each note's ring and glow on the fretboard.
    if (box) box.stop();
    if (lickRaf) cancelAnimationFrame(lickRaf);
    lickMidis(lick.events).forEach((m, k) => playNote(m, { delay: lick.events[k].start * beat, duration: 0.9 }));
    const evs = lick.events.map((e) => ({ t: e.start * beat, d: e.dur * beat * 0.95, span: e.dur * beat, string: e.string, fret: e.fret }));
    const end = evs[evs.length - 1].t + evs[evs.length - 1].d + 0.3;
    inst.hw.load(evs, { beatSec: beat });
    const t0 = performance.now();
    const step = () => {
      const now = (performance.now() - t0) / 1000;
      inst.hw.update(now);
      if (now < end) lickRaf = requestAnimationFrame(step);
      else { lickRaf = null; mount(); inst.fb.showShape(chordShape(p.shapes[0])); }
    };
    inst.hw.update(0);
    lickRaf = requestAnimationFrame(step);
  }));
  wireVideos(panel);
  songArt(song).then((art) => {
    const el = panel.querySelector("#jg-song-art");
    if (!art || !el) return;
    el.innerHTML = `<img src="${art.img}" alt="" />`;
    if (art.url) { el.href = art.url; el.target = "_blank"; el.rel = "noopener"; }
  }).catch(() => {});
  panel.querySelectorAll("[data-wpat]").forEach((b) => b.addEventListener("click", () => {
    wholeSimple = b.dataset.wpat === "simple";
    panel.querySelectorAll("[data-wpat]").forEach((x) => x.classList.toggle("jg-pill-active", x === b));
    mount();
  }));
  panel.querySelectorAll("[data-pat]").forEach((b) => b.addEventListener("click", () => {
    pattern = b.dataset.pat === "d" ? ["down", "down", "down", "down"] : b.dataset.pat === "song" ? songPattern(song) : DDUUDU;
    panel.querySelectorAll("[data-pat]").forEach((x) => x.classList.toggle("jg-pill-active", x === b));
    mount();
  }));
  panel.querySelector(".jg-learned").addEventListener("click", (e) => {
    markSongStatus(song.title, "completed");
    e.currentTarget.innerHTML = `${icon("check", 18)} Learned`;
  });
}

function leaveSongs() {
  if (cleanup) { cleanup(); cleanup = null; }
  stopAllSound();
}

// Used by "songs with the same chords" and "Guess the song" in Practice.
function openSongByTitle(title) {
  const song = SONGS.find((s) => s.title.toLowerCase() === String(title).toLowerCase());
  if (!song) return false;
  document.querySelector('.jg-tab[data-tab="songs"]')?.click();
  setTimeout(() => lastPanel && openSong(lastPanel, song), 50);
  return true;
}

export { renderSongs, leaveSongs, openSongByTitle };
