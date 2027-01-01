# Jaxx Guitar - status

_Last updated 2027-01-01._ This file is the checklist of everything requested for Jaxx Guitar, so nothing gets missed. ✅ done · 🟡 in progress / waiting on something · ⬜ not started.

Repo: https://github.com/Astryks/jaxxguitar · Site: https://jaxxguitar.com (GitHub Pages) · iOS bundle: `com.jaxxguitar.app`

---

## 2026-12-31: Song chords audited, better upload chords, version 1.1

Asked: "some chords are wrong in jaxx and hayden, audit it all", check the other agent's list, test uploads, then update the websites and the App Store.

**How each song was checked:** the bar-by-bar chart was played against a 30-second store preview of the recording (nothing saved but note lists), then compared with published chord sites and the real track length. Most errors were timing: right chords, changing at the wrong rate.

**Charts corrected (24)**: Sunflower, Jerusalema, Budapest, Radioactive, Say You Won't Let Go, Someday, Hallelujah, The Night We Met, When I Was Your Man, Banana Pancakes, Creep, Marigold, Sunny Day, Papaoutai, Tage wie diese, La Bamba, Through the Night, Like a Star, Je veux, Anak, Angels, Aïcha, Tennessee Whiskey, Parisienne Walkways.
**Main chords corrected:** Ya Lili (Gm F Cm Dm), Starboy, Drown, Anak, La Bamba, Jerusalema, Sweater Weather.

**So it can't drift again:** `SONG_STRUCTURES` is now worked out from the bar-by-bar chart (`structureFromChart()` in `js/songs-data.js`). Before, the two were kept by hand and about 150 songs disagreed.

**Upload a song:** new `js/chord-finder.js` (same file idea in both apps) weighs the key, the bass and which chords usually follow each other. `node scripts/test-upload-chords.mjs` scores it on 24 known songs: 91.6% of the time on the right chord (81% before); it fails under 90%. On 153 real recordings it agrees with our charts 78% of the time on average, because full mixes are harder. Tried and dropped: also choosing the key from all the notes heard (no gain over the 153). It names plain major and minor chords only.

**The other agent's list (`hayden-jaxx-chord-fixes-complete.md`):** right about Levitating, When I Was Your Man, Hallelujah, Like a Star and Ya Lili. Not used: its Lucid Dreams chords, which the recording didn't support.

**Not checked against a recording (no preview found; charts only):** 20 songs, mostly traditional tunes and jazz standards, plus Amr Diab, Teresa Teng, SMAP and Kyu Sakamoto. Classical pieces come from scores and weren't measured.

**Left alone, not proven either way:** jazz standards, Summertime, Guantanamera, Ya Rayah, Have Yourself a Merry Little Christmas, Kal Ho Naa Ho and Heart and Soul (previews are other versions or keys); Gin and Juice, One Dance, Lucid Dreams (too little harmony to measure); Fade to Black, Iron Man, Sad but True (riffs, not chords). Beanie is in F as published; the recording sounds a semitone lower.

**Data files:** `js/song-detail-data.js` was corrected by hand. Don't regenerate it from the research files or these fixes are lost.

**Guitar shapes:** slash chords and 9sus4, 7sus2, 6sus2 and 7alt now have real shapes (147 chords, none simplified; 19 were).

**App Store:** version 1.1, build 45, **submitted 2027-01-01, waiting for review** (replaces build 44). It goes live by itself once Apple approves it.

**App Store questions answered 2027-01-01:** age rating (no location sharing, no dating; rating stays 13+), China security assessment (not needed) and China AI content (none). Change these if the app ever gets messaging, a chatbot or AI-made content.

**Upload test, 2027-01-01:** 12 new 30-second clips with known chords (6 piano, 6 guitar; strummed and picked; 6 keys), made with the Mac's sampled instruments and run through the files inside the app build. Right chord for 96% (piano 97.0%, guitar 95.9%) of the time. On song previews with singing and drums it was 78% against our charts, so a full mix is still a best guess.

**Capo fix (build 44, website too):** uploads opened on capo shapes with the setting hidden under Customise, so without a capo the chords sounded wrong. They now open on the real chords, with the capo choice above the fretboard. The Guitar sound also plays at the right pitch with a capo.

**Tuner fix (build 45, website too):** the reference notes were 1 to 8 cents sharp on open strings, and up to 33 cents high up the neck. They are now exact, and the green zone is ±5 cents (was 7). Listening was already accurate. Not yet tested with a real guitar and iPhone.

**Full text check (build 45, website too, PR #17):** every lesson, song and help page read and checked against the charts. Fixed three tables that lost their first row, wrong instructions (minor barre shapes, November Rain bend and solo chords, ending notes, string counting), Creep and Last Christmas bar lengths, solo licks in the wrong key for two jazz songs, the boogie shuffle rhythm, and privacy / microphone / support wording. The library is 280 songs. All 400 lesson pages and 280 songs open with no errors.

**Offline cache:** `jaxx-guitar-v45`.

## 2026-12-26: Last library warnings fixed (build tool only; website and app unchanged)

GitHub listed 3 medium warnings (`glob`, and `minimatch` twice). Both come only with Capacitor's command-line tool, which builds the iPhone app; neither is in the website or the app. `rimraf` 6.1.5 brings fixed versions of both (glob 15, minimatch 11), and Capacitor already allows it. Only `package-lock.json` changed. `npm audit` finds 0. No new app build is needed for this.

## 2026-12-25: Low audit findings (PR #9, `f34890f`; website live, iPhone app needs a new build)

Asked: "fix it all, update STATUS.md and git with full context". These are the low findings from the 25 Dec audit; there were no serious or medium ones for this project.

**Done**
- **Privacy questions go to email**, not public GitHub issues, which was a poor route for children. The address is `support@astryks.com`, already public on `support.html`. Under-13s are asked to have a parent write.
- **Pinch zoom works** (`index.html` no longer blocks it). It stays off on the fretboard itself, because two fingers there may be playing. Search boxes and menus are 16px on touch screens so iPhones don't zoom in when they're tapped.
- **Service worker cache** is now `jaxx-guitar-v41`. Bump it whenever a cached file changes.
- **Build-tool alerts:** `npm audit fix` changed only `package-lock.json` and cleared all but 2 moderate ones. `@capacitor/cli` went from 8.5.2 to 8.7.2, which itself uses newer major versions of `tar` and `xcode`. The 2 left are in `glob` and `minimatch`, which `npm audit fix` left as they were. None of these packages reach visitors.
- `ios/APP_STORE_LISTING.md` gives the support page as the support URL.

**Tested:** `npm run check`, `test:pitch`, `test:chords`, `test:every-note` and `scripts/test-tuner-pitch.mjs` pass. The home, privacy and support pages load in headless Chrome at phone size with no errors.

**Not tested:** pinch zoom on a real phone, and `cap sync` with the newer Capacitor CLI. Run `npm ci && npm run cap:sync` before the next iOS build.

**How it goes live:** merging to `main` runs `deploy-pages.yml`. The iOS app needs a new build.

## 2026-12-19 (AEST): Security pass

**Done**
- **Internal notes were public on the live site.** The old deploy published the whole repo, so `STATUS.md`, `ios/*.md`, `scripts/` etc. could be opened on jaxxguitar.com. The deploy now publishes only the site files (allowlist: html pages, `assets/ css/ js/ learn/ songs/`, manifest, `sw.js`, robots, sitemap, llms.txt; `*.md` and source maps are deleted from the published copy). The `Deploy static site to GitHub Pages` workflow builds this allowlisted copy in `_site/` (PR #7, merged).
- **No AI / scraper bots.** `robots.txt` now refuses AI training, AI answer-engine and scraper crawlers (GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-Web, Claude-SearchBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, CCBot, Google-Extended, Applebot-Extended, Bytespider, Amazonbot, meta-externalagent, FacebookBot, cohere-ai, Diffbot, ImagesiftBot, Omgilibot, Timpibot, YouBot and others). Normal search engines (Google, Bing, Apple/Siri, DuckDuckGo...) are still allowed, so SEO is unchanged. **This reverses the earlier "AI crawlers welcome" choice**, per the owner's instruction. `scripts/build-seo.mjs` writes the same rules, so re-running it keeps them.
- **Content-Security-Policy on every page** (index, privacy, support, all learn/ and songs/ pages, and in the generator): scripts only from this site, no inline scripts, network only to this site + the iTunes Search API, images also from Apple's artwork CDN, video frames only from youtube-nocookie.com, no plugins, `base-uri`/`form-action` locked. Also `Referrer-Policy: strict-origin-when-cross-origin`. The inline scripts moved to `js/boot.js` (native flag, iOS fetch shim, service-worker registration, rotate-tip dismiss); `sw.js` precaches them and its cache version was bumped.
- **Tested:** staged the site exactly like the deploy, checked every local file referenced from html/js/css/sw.js/manifest exists in the published copy (0 missing), served it locally and loaded it in headless Chrome: no CSP violations, no JS errors, iTunes search, album art and the YouTube embed still load, a request to any other site is blocked, the service worker registers, the rotate tip still dismisses.
- **GitHub:** Dependabot alerts and Dependabot security updates turned on. Secret scan of the whole git history: no API keys or private keys found. No photos with GPS location in the repo.
- **Repo visibility:** stays **public** on purpose: GitHub Free cannot serve Pages from a private repo. Nothing secret is in it (checked); internal notes are no longer published on the site.

**Still for the owner**
- Merge the `security/hardening-2026-12` PR (the site keeps the old robots/CSP until then).
- Before the next iOS build: `index.html` (bundled into the app) now has the CSP and loads `js/boot.js`. Smoke-test the app once on a device/simulator (tuner mic, song upload/transcribe, video taps, tip jar) before submitting.
- `robots.txt` is a request, not a lock: polite bots obey it, bad bots ignore it, and GitHub Pages cannot block anyone server-side. For real enforcement put the domain behind Cloudflare (free plan): turn on "Block AI bots" and Bot Fight Mode.
- `llms.txt` is still published (it is a summary written for AI tools). Delete it from the site and from `scripts/build-seo.mjs` if you want no AI-facing content at all.
- GitHub Pages settings: keep **Enforce HTTPS** on. Turn on 2FA (passkey) on the GitHub account if not already.

## 2026-12-10: Approved and released 🎉

Jaxx Guitar 1.0 (build 42, with the three tips) passed App Review after the 4.3 changes (pink theme, Jam room, guitar tools) and was released on the App Store in 175 countries on 10 Dec 2026 (status Ready for Sale).

## 2026-11-16: Rejected under 4.3(a) "spam" (too similar to Hayden Keys); made distinct, build 42 ready

- **Apple's reason (13 Nov):** 4.3(a), shares a similar binary/metadata/concept with other apps (Hayden Keys), with a warning that repeat submissions can lead to account action.
- **Owner's choice:** keep two separate apps; make Jaxx clearly its own app. Colours: pastel pink (owner), not Hayden's purple.
- **Done:** pastel pink theme; new splash (Jaxx in front of six vibrating strings, "Let's jam" / "Tune my guitar first"); new home "Jam room" with guitar tools: chord library (108 chords, open + E/A barre), capo calculator, strum check (which strings rang), strum trainer (8 patterns, click), riff of the day (public-domain / original licks, tab); Treat jar ("buy Jaxx a treat") replaces the Tip jar wording; footer "Jaxx Guitar · made by Astryks".
- **Owner's lesson feedback fixed:** optional "tell me more" questions no longer block the task (card 3 left-handed); new messages appear at the bottom like WhatsApp; "Hear G" etc. on chord cards; "Skip this lesson" names its destination and ignores double taps (the jumps to 20 / 31); basics run 1-1/18 … 1-18/18 then return to card 2; tuning repeated only once; songs only use chords already taught (Man in the Mirror no longer at card 29); acoustic-version links on song cards; barre chart A–G majors/minors.
- **Tuner:** over-the-shoulder drawing (low E closest), reference tone repeats every 4 s, no auto-advance ("Next string" when in tune), better pitch detection (`scripts/test-tuner-pitch.mjs` passes). Chord cards listen for the strummed chord (chord-detect); app sounds are ignored by the mic.
- **App Store Connect:** new description/promo (tools-first), 12 new screenshots (`ios/screenshots/app-store-v4/`), review notes updated.
- **Submitted 2026-11-16:** owner accepted the updated Program License Agreement; build 42 uploaded and attached, 4.3 reply sent to App Review (guitar-only features, own design, Simply Guitar / Simply Piano precedent), **resubmitted, Waiting for Review**. If 4.3 comes back again, the fallback is merging guitar into Hayden Keys rather than resubmitting.
- **Owner to do:** add a card to the Apple Account so the developer membership auto-renews.
- **Not tested on a real guitar:** strum check and chord-card listening thresholds may need tuning on a device.

## 2026-11-10: Rejected again (Tip jar not found), fixed and resubmitted with build 41

- **Real cause:** the Tip jar never appeared in the iOS app. `SceneDelegate.swift` created a plain `CAPBridgeViewController`, so the custom bridge view controller that registers the TipJar and SongRecognizer plugins was never used (song recognition never worked natively either). Fixed in SceneDelegate, plus `js/native-plugin.js`, which falls back to `Capacitor.nativePromise` (the app doesn't load @capacitor/core, so `registerPlugin` doesn't exist). Verified on the iPad simulator: Tip jar shows and loads Apple's prices ($1 / $5 / $10).
- In-app tagline no longer says "for free".
- Screenshots replaced (no "free", no album art or YouTube thumbnails): `ios/screenshots/app-store-v3/`. Apple flagged Jaxx for both (2.3.7, 5.2.1); Hayden's had the same issues so they were replaced too.
- Build 41 attached, review notes updated with the fix and steps, reply sent to App Review, **resubmitted 2026-11-10, status Waiting for Review**.
- Still in the app: real album covers in the song library (Apple only flagged screenshots). Swap for generic art if a reviewer raises 5.2.1 for in-app content.

## ▶ Start here: where things stand (2026-10-19)

**Latest TestFlight build: 40** (uploaded 2026-10-28: App Review fixes). Everything requested so far is built, tested in headless Chrome, committed and pushed (0 uncommitted, 0 unpushed). The older handoff below is kept for history; its "Latest build: 23" is out of date.

**In build 33 (since build 23):** the 5-lesson course (4 chords + songs, other chords + single notes, genres, solos, loops), Back at the top, purple chat bubbles in WhatsApp order, right-handed by default with a per-session left-handed flip (words swap too), fretboard always low E at the bottom, the calm play-along view (chord name, next chord, sharp blinking strum arrows, single-note ring), Practice redesign (4 chord rows, chord loop, scales), Hotel California / Stairway to Heaven, Godfather, Parisienne Walkways, Beat It / Man in the Mirror, Songsterr "full solo" links, the sound fix (audio unlock kept alive), uploads → **Every note** (string and fret for every note, beats and bars, tuning/capo, Wait for me, speed, loop) and **Whole song bar by bar for 272 songs** with each section's own strum (34 checked, 238 "our best guide"; The tune note for note for 15 public-domain pieces). Details in the dated sections below.

### Next steps (2026-10-19)
1. **Owner: test build 33 on a phone** from TestFlight: upload a guitar song → Show: Every note; Whole song on Bohemian Rhapsody and a 6/8 song; left-handed flip on a lesson, then confirm the next lesson is right-handed again; sound after a phone call / other app.
2. **Owner: App Store.** Check in App Store Connect which build is in review / live. If it is older than 33, decide whether to submit 33 (Claude doesn't submit for review without your OK).
3. **Ear check worth doing:** the 238 "our best guide" songs (bar counts fitted to the recording length). 8 songs keep their old map: Master of Puppets, La Campanella, Piano Concerto No. 2, Chasse-Neige, Drop It Like It's Hot, Pal Pal Dil Ke Paas, Mouse Loves Rice, Ya Lili.
4. **Copyright rule stays:** chords and strums only for copyrighted songs; note-for-note solos link out to Songsterr; public-domain tunes in full.
5. **Offered, not started (say the word):** import Guitar Pro / MusicXML tab files (alphaTab) for exact notes of licensed songs; server-side Demucs to isolate the guitar before listening; more public-domain pieces.
6. Still from before: Google Search Console + Bing (steps below), Google Play listing, screenshot captions.

## ▶ Start here: older handoff summary (2026-10-07)

**Jaxx Guitar**, repo https://github.com/Astryks/jaxxguitar, site https://jaxxguitar.com, bundle `com.jaxxguitar.app` (App Store Connect app ID 6819445036). Sibling app: Hayden Keys (https://github.com/Astryks/haydenkeys).

**What's done (full history below):** pre-lessons (get a guitar → electric gear → tune it with the string tuner), Lesson 1 / Strumming / Changing chords as simple chat cards, all the curriculum in the table below, music scenes and legendary guitars (the home card shows the November Rain cliff scene), Tip jar with a donor thank-you, teacher and inspiration videos, falling-notes fretboard with Listen / Wait for me / Play in time, upload a song → chords, Guess the song (ShazamKit), Netflix-style song library (270 songs, incl. a new **Metal** row and International / Karaoke anthems) with album art, Main part / Whole song and the official YouTube video, How it works page, Astryks credit, App Store screenshots and listing text.

**Latest build:** 40. **Resubmitted to App Review 2026-10-28** after the 27 Oct rejection (Waiting for Review); earlier: 2026-10-13 submission of iOS 1.0 build 23 plus the three tips (Thank you, Bravo, Encore); status Waiting for Review. Earlier build 20 submission was withdrawn to apply the new listing. Release is manual. App ID 6819445036.

**App Store listing (changed 2026-10-13):** Name `Jaxx Guitar: Free Lessons` (was Jaxx Guitar: Lessons & Tuner) · Subtitle `Learn Chords, Songs & Tuner` · Keywords `beginner,acoustic,electric,tabs,strum,capo,fretboard,practice,tutor,teacher,solo,barre,metronome`. 

**Full listing applied 2026-10-13:** new promo text and description (US), plus en-GB, en-AU and en-CA localizations with their own subtitles and keywords. Resubmitted 2026-10-13 10:29 AM AEDT (build 23 + 3 tips). Exact text in `ios/ASO_LISTING_2026-10-13.md`. Still to do: screenshot captions (need new images) and the Google Play listing.

**Business (checked 2026-10-07):** Free and Paid Apps Agreements active until 18 Aug 2027, bank account active (paid in AUD), tax forms (ABN/GST, W-8BEN) active. Nothing to do here; tips can be paid out once approved.

### Next steps (to do, in order)
1. **Wait for App Review** (usually 1-3 days; Apple emails). If Apple sends a question or rejection, open it in App Store Connect and paste it to Claude to draft the reply and fix.
2. **Release:** after approval, App Store Connect > Jaxx Guitar > the 1.0 version > **Release this version** (release is set to manual on purpose).
3. **Google Search Console** (owner, about 10 minutes):
   1. Go to search.google.com/search-console, **Add property** > **URL prefix** > `https://jaxxguitar.com`.
   2. Choose the **HTML tag** method, copy the `<meta name="google-site-verification" ...>` line and give it to Claude, who adds it to `index.html` and pushes.
   3. Click **Verify** once the site has redeployed (a few minutes).
   4. **Sitemaps** > enter `sitemap.xml` > Submit.
4. **Bing Webmaster Tools** (optional, also covers Yahoo and DuckDuckGo): bing.com/webmasters > **Import from Google Search Console**.
5. **Apple Search Ads** (optional, costs money, owner's decision): plan in `ios/SEARCH_ADS_PLAN.md` (suggested start US$5-10 a day on "learn guitar" style keywords). Sign up at searchads.apple.com, then Claude can set up the campaigns.
6. **Test on a real phone** from TestFlight: Wait for me with the microphone, Guess the song with a real recording, a tip in the sandbox (TestFlight purchases are free) to see the thank-you animation, landscape player.
7. **After launch:** watch ratings and reviews; update promotional text any time (no review needed); the What's New text for 1.0.1 is in `ios/APP_STORE_LISTING.md`.
8. **Known gaps (later):** Wait for me could use chord detection for chords; more original licks per solo study.
9. Next apps after Hayden Keys and Jaxx Guitar: fitness, jiu jitsu, then public speaking, singing, investing and markets, dance.

### How to build and upload (both apps)
```
npm run cap:sync
# bump CURRENT_PROJECT_VERSION in ios/App/App.xcodeproj/project.pbxproj
cd ios/App && xcodebuild -project App.xcodeproj -scheme App -configuration Release -destination 'generic/platform=iOS' -archivePath /tmp/app.xcarchive -allowProvisioningUpdates DEVELOPMENT_TEAM=96H39GP2A4 CODE_SIGN_STYLE=Automatic archive
xcodebuild -exportArchive -archivePath /tmp/app.xcarchive -exportOptionsPlist ExportOptionsUpload.plist -exportPath /tmp/export -allowProvisioningUpdates
```
ExportOptionsUpload.plist: method `app-store-connect`, destination `upload`, teamID 96H39GP2A4. If Xcode says "Failed to Use Accounts", sign in again in Xcode → Settings → Accounts (owner only).

### Rules we keep
- Never print song lyrics or copyrighted melodies/tabs: chords, keys and song maps only. Videos are official uploads, verified with YouTube oEmbed.
- Payments: only the optional Tip jar (Apple In-App Purchase, unlocks nothing, app only). Don't submit for review until the owner says so. The owner types all passwords.

---

## Upload a song: just "Easy" or "Entire song" (2026-10-19)
- Owner: "dont make it every note just say either easy or entire song, entire song should automatically pick every note". Practice → Upload a song → Show now has two choices: **Easy** (the chords with strum arrows, as before) and **Entire song** (every note on its string and fret: the former "Every note" view). The separate "The tune (single notes)" option is gone. Tested in headless Chrome with a generated recording: both buttons switch views, Entire song mounts the every-note player, no page errors. Cache v31. Not in TestFlight build 33.

## Every song bar by bar ("hyper detailed" library, 2026-10-19)

Owner: make every song in the library hyper detailed. Research for 273 songs (published chord charts: Ultimate Guitar, Hooktheory, Musicnotes, SongBPM; scores for public-domain pieces) became `js/song-detail-data.js` via `scripts/build-song-detail.mjs` (`node scripts/build-song-detail.mjs <dir with found-*.json>`; it checks everything and writes nothing if any check fails). Cache v30. iOS not built.

1. ✅ **Counts:** 272 of the 280 library songs have a bar-by-bar chart: 2,538 sections, 27,937 bars, 12 section tempo changes. **34 checked** against the recording's charts (shown "Bar by bar, checked" and "Whole song ✓"), **238 "our best guide"** (sources agreed on the chords but bar counts or strums are estimates). 15 public-domain pieces have the tune note for note (Ode to Joy, Minuet in G, Für Elise, Rondo alla Turca, Prelude in C, Canon in D, Gymnopédie No. 1, Symphony No. 5 motto, Blue Danube, Amazing Grace, Jingle Bells, Twinkle Twinkle, Happy Birthday, Stille Nacht, Shchedryk). One research entry (Linger) isn't in the Jaxx library and was left out.
2. ✅ **The 8 songs that keep their old whole-song map** (research found no reliable bar-by-bar chart): Master of Puppets, La Campanella, Piano Concerto No. 2, Chasse-Neige, Drop It Like It's Hot, Pal Pal Dil Ke Paas, Mouse Loves Rice, Ya Lili.
3. ✅ **Checks in the build:** every bar adds up to its time signature (compound meters: bars in eighths or dotted quarters, tempo in the unit the record is quoted in); every chord has a validated guitar shape at the capo the song page uses (song-plan.js, in the chart's tuning); tempos 0.5-9 s a bar; strums parse; the tune fits the song; lyric snippets removed from section names. New shapes in `js/guitar-theory.js`: add9 (D, E, F, G, movable E/A), 7b9 (E, A, D, movable E/A), m9 (Am, Em, movable A), 7sus4 (D, G, movable E/A), m(maj7) (Am, Em, movable E/A), Fmaj9/A. A few chart-only colours play as the nearest checked chord (E13 as E7, G7alt as G7#5...), the chart name still shown. `npm run check` now also checks all 272 charts (0 problems).
4. ✅ **Whole song** (Songs → a song → Whole song): bar by bar at the record's tempo, section tempo changes included (Bohemian Rhapsody's opera and hard rock sections, Hungarian Rhapsody's friska...), in its time signature (3/4, 6/8, 9/8, 12/8, 5/4, 10/8...), each section's own strum driving the arrows and the sound (D/U, gaps, × muted chucks, palm-muted eighths, fingerpicked rolls, sections where the guitar rests, "N.C." rests that never wait), the chord changing on its beat, "Chorus · bar 3 of 8" above the chord, counts "1 & 2 &" (6/8 counted 1-6), the drum beat following the bars (and pausing in Wait for me). Shown as the shapes you play with the page's capo and tuning (e.g. Valerie and Lemon: half step down, as the charts play them). Strum: "Each section's own" or "Downs only". Solo sections still play our practice licks.
5. ✅ **The tune** (15 public-domain pieces): every note with the single-note view (string glow, ring, fret number) placed by `js/fret-map.js`, Listen / Wait for me / Play in time.
6. ✅ **Song page:** key, tempo with its unit and time signature, checked / best-guide badge, "The chords in this song" from the chart, and "Every bar, section by section" (all bars with beats, each section's strum and tempo, sources). Main part, speed, loop, Wait for me, left-handed flip unchanged.
7. ✅ **Lessons:** song cards (and the Main part strum) use the strum the song's chart has most; Lesson 1's Country Roads play-along uses the chart's verse and chorus strums at the record's 82 BPM (the intro stays 4 gentle downs).
8. ✅ **Tested** in headless Chrome (fresh profile, service worker unregistered, 402 px phone): every library song opened and Whole song played (chord and arrows advance, no page errors); 3/4 (Can't Help Falling in Love), 12/8 (Perfect), 6/8 (Beanie), tempo changes (Bohemian Rhapsody), capo (Wonderwall), half step down (Sweet Child O' Mine), Ode to Joy's tune; all 78 lessons (401 cards/pages) open without errors; no sideways scroll; screenshots checked.

## Upload a song: "Every note", string and fret for every note (2026-10-19)

Owner: "when users upload an mp3 it should be super detailed": every note, which string and which fret, not just chords. Tested in headless Chrome (upload → Every note → Listen, jump to bar 9, loop 4 bars at 50%, Wait for me answered note by note) on desktop and phone width, screenshots checked, no page errors; `npm run check` and the new `npm run test:every-note` pass. iOS not built. Cache v29.

1. ✅ **Every note view** (Practice → Upload a song → Show: **Every note**; `js/every-note-view.js`). All of Basic Pitch's notes (chords, bass and tune), with their onsets, lengths and loudness. Above the fretboard: the current moment big (fret number, or the chord it spells: "G", "Am7", "D/F#", "E5"), each note as "B string, fret 7" chips, **"Bar 5 · beat 2 &"**, and "next: ...". A strip of the next 8 moments as fret numbers on their strings (a page that turns over, never scrolls), with bar lines and bar numbers, chord names on top, louder notes bolder and a tail for how long each rings. On the fretboard: the moment's notes as dots with their fret numbers, their strings glowing with rings while they ring, the next moment faint. Controls: Listen / Wait for me (stops at every moment until the mic hears one of its notes, any octave, or you tap it), 50 / 75 / 100% speed (pitch kept), Loop 4 bars from here, a bar slider to jump anywhere, Sound: song / our guitar / both, Tuning and capo.
2. ✅ **Tablature algorithm** (`js/every-note.js` `assignTab`): dynamic programming (Viterbi) over every playable fingering of each moment, the "optimum path" approach (Sayegh 1989, *Computer Music Journal* 13(3); Radisavljevic & Driessen 2004, ICMC; playability rules as in Tuohy & Potter 2005, Barbancho et al. 2012, Yazawa et al. 2013). Candidates: each note on a different string, fretted notes within 4 frets, at most 4 fingers (a barre counts as one), frets 0-15 from the capo; notes out of range move by an octave; a moment no hand can hold drops octave doublings first, then the quietest inner note (counted in the summary). Hold cost: higher positions, stretches, fingers, a barre, skipped strings, crossed strings. Move cost: how far the hand's 4-fret window shifts, more in fast passages; open strings leave the hand where it is; the same pitch prefers the same string. ~12 ms for a 30 s song. Result on the test songs: open C / G / E / A / B7 shapes, scale runs in position.
3. ✅ **Tuning and capo**: tuning heard from notes below E2 (standard, half step down, drop D, whole step down; a bass guitar in the mix = standard), switchable; capo 0/2/3/4/5 and the capo that fits the chords. Fret numbers count from the capo, as in tab.
4. ✅ **Beats and bars** (`trackBeats`, `quantizeGroups`): tempo by autocorrelation, beat times by dynamic programming (Ellis 2007, *J. New Music Research* 36(1)), downbeats where the harmony in the bar before and after differs most (bars start on chord changes), then each moment moves 60% of the way to the nearest 16th (at most 40 ms, never past a neighbour, so every bar keeps the presses the recording has).
5. ✅ **Cleaner notes for a guitar** (`cleanForGuitar`, `transcribe.js` `detailedNotes`): Every note re-reads the model output with onset threshold 0.6 and drops harmonics of a louder ringing note (octave, 12th, 2 octaves, 17th, 19th, 3 octaves), sub-octave ghosts, short quiet blips and pitches above D6. The chord and tune views are unchanged.
6. ✅ **Accuracy**, three synthesized guitar recordings with known notes (Karplus-Strong, the app's own pluck algorithm; Ode to Joy and Twinkle Twinkle, both public domain, with strummed chords, bass walks and 8th-note scale runs, ±12 ms human timing; one tuned a half step down). Note F1 (pitch exact, onset within 50 ms):

   | Recording | Before (app cleanup) P / R / F | Every note P / R / F | Tempo | Bars and beats right | Unplayable positions |
   |---|---|---|---|---|---|
   | Ode to Joy, 100 BPM | 64 / 90 / 75 | 75 / 90 / 82 | 100 | 100% | 0 |
   | Twinkle, full strums, 84 BPM | 69 / 61 / 65 | 89 / 72 / 80 | 85 | 100% | 0 |
   | Twinkle, half step down | 71 / 61 / 66 | 87 / 71 / 78 (tuning found) | 85 | 100% | 0 |

   Every position sounds the right pitch in the chosen tuning; max span 4 frets. Timing vs the score 7-9 ms before and 7-8 ms after quantizing. Caveat: the cleanup thresholds were tuned on these same recordings; real band mixes (drums, vocals, distortion) will be noticeably worse.
7. ✅ **A better model? Not added.** Checked open guitar transcription models for one that runs on-device in TF.js / ONNX-web, is licensed for commercial use and clearly beats Basic Pitch (Apache-2.0, ~17K parameters, GuitarSet note F1 ~79%): Riley, Edwards & Dixon 2024 ("High Resolution Guitar Transcription via Domain Adaptation", ICASSP; ~87-90% F1, ~20M parameters) has no released weights or licence; MT3 (90%, Apache-2.0) is a 77M-parameter T5, far too big for a phone web view; TabCNN (Wiggins & Kim 2019) and FretNet score lower note F1 than Basic Pitch (58% / 66% in Riley et al.'s table), and the one ONNX export of TabCNN has no clear licence; NoodleGP / TART have no released web models. So Basic Pitch stays; revisit if Riley et al. publish weights under a permissive licence.

Known limits: a group of notes counts as one "moment" when they start within 75 ms; 4/4 only (3/4 songs get bars of 4); Wait for me's microphone hears one note at a time, so for a chord any one of its notes moves on; notes too close together for one hand are left out and counted; tuning detection needs the low strings to be heard.

## Owner additions: Godfather theme, Parisienne Walkways, Michael Jackson, full solos on Songsterr (2026-10-18)

- ✅ **Love Theme from The Godfather** (Nino Rota, 1972): library entry (C minor, capo 3 = Am shapes; whole-song map Intro / Theme A / Theme B / Theme A) and the song card on the Italian tremolo page of "Guitar around the world" (chords + "find the tune by ear with the video"). Video: Nino Rota - Topic, `Flb01Ni3p3M` (4.8M views, embeddable). Marked "our best guide": published sheet music for the film theme is also sold in D minor.
- ✅ **Parisienne Walkways** (Gary Moore, 1978): library entry (A minor, 12/8 feel at 59, whole-song map incl. both solos) and a new **Lesson 4 lesson "Solo study: Parisienne Walkways"** (after November Rain): the circle-of-fifths chords under the solo (Dm7 Dm7/G Cmaj7 Fmaj7 Bm7♭5 E7 → Am), A minor pentatonic box 1 at fret 5 + A natural minor, our own climb-and-hold lick, and the long sustained note / vibrato. Video: Gary Moore - Topic, `lUBCXGeK694` (1.8M views).
- ✅ **Michael Jackson**: **Beat It** (E♭m, tuned down half a step: Em D C shapes) as a new page + song card in Lesson 2's power-chord lesson, with a labelled beginner version (E5 D5 C5); **Man in the Mirror** (G, last choruses in A♭) added to the strumming lesson's songs (Lesson 1 chords + Am7 and slash chords). Videos: michaeljacksonVEVO `oRdxUFDoQe0` (1.5B views) and `PivWY9wn5ps` (217M views). Billie Jean was already in the library.
- ✅ **Exact chords** in the library / whole-song maps (slash chords and 7ths kept; simplification only on the labelled beginner page). New open shapes: E7sus4, C/B, A/C#, D/A, Dm7/G.
- ✅ **"Full solo, note for note ›" → Songsterr** (licensed tabs) on every song with a solo (67 songs) and on the solo/song-study lessons (Hotel California, November Rain, Parisienne Walkways, Sweet Child O' Mine, Stairway to Heaven, While My Guitar Gently Weeps). 56 direct tab URLs found with Songsterr's song search and each page title checked; the jazz standards with no matching tab use a Songsterr search link. Opens outside the app like YouTube. (`js/songsterr-links.js`)
- ✅ Lesson tables (e.g. "Get a guitar") no longer push the page sideways on a phone.
- **Chord sources** (chord names/progressions only, no lyrics): Godfather: GuitarTuna/Yousician "Speak Softly Love" chart (capo 3, Am shapes), cross-checked with e-chords (Am, Dm, E7 family). Parisienne Walkways: Spy Tunes section-by-section chart, Ultimate Guitar chords (Am Dm7 G11 Cmaj7 Fmaj7 Bm7b5 E7 Am), ChordWiki (A minor, 12/8, 59 BPM). Beat It: Heartwood Guitar chart (Em D, C turn), Cifra Club (E♭m, half step down), Wikipedia (E♭ minor, ~139 BPM). Man in the Mirror: Songsterr chords chart (s74748, incl. the A♭ key change), Hooktheory (G major, 100 BPM, verse I–V6–vi–V–IV, pre-chorus ii7–I6–IV). Bar counts are our best guide (marked so in the app).
- Tested: the four song pages (whole song playing, no sideways scroll at 402px), the new lesson pages, all 78 lessons / 401 cards and pages with no page errors, `npm run check` (147 chords, 0 problems).

## Owner list after TestFlight build 31: arrows, right-handed default, Practice redesign (2026-10-18)

- ✅ **Strum arrows fit the phone and are sharp.** The play-along view no longer sits inside the 720px sideways-scrolling fretboard. Arrows are SVG shapes at native size (no scale animation, which blurred them on iOS) in compact cells grouped in beats ("1 & 2 &"); 8 strums fit on one line at 402px, 16 strums make two lines of 8 (with "1 e & a" counts). The current strum is solid blue with a white arrow. Phones held upright show the chord name + "next" on one line above the arrows. (`js/play-along-view.js`, `css/style.css`)
- ✅ **Fretboards fit the screen on phones (Songs, Practice).** New fit window in `renderFretboard({ fit: true })`: on screens under 640px it shows about 5 frets scaled to the width, following the shape / scale box / current note, with the string names on the nut side. Landscape and tablets still show the whole neck. Lessons keep the full neck (tap quizzes need every fret); only the fretboard scrolls there, never the arrows. (`js/fretboard.js`, `js/practice-widget.js`)
- ✅ **Right-handed is the default everywhere.** One-time migration (`jg_lefty_reset_v1`) resets the saved left-handed flag for everyone. The per-screen "↔ Left-handed? Flip it" button now flips for this visit only (sessionStorage); the lasting switch is "Left-handed (mirrored) fretboard" in About & settings. `isLefty()` = this visit's flip if set, otherwise the switch; fretboards, chord diagrams, pictures, tuner and the hand words all use it. (`js/settings.js`, `js/about.js`, `js/lessons-data.js`)
- ✅ **Practice tab redesign** (`js/practice-ui.js`):
  - **Chord loop**: your loop as chips (✕ to remove), 12 everyday chords to add, Strum (Downs / Down-up / Pop) and Speed (Slow / Medium / Fast), one big Start. Start plays straight on the fretboard below: chord name, strum arrows and shape, looping until Stop.
  - **All chords**: 4 rows (Major, Minor, 7th, maj7 · m7 · sus, all 12 keys), each a sideways strip of names; 4 diagrams show the tapped chord and its neighbours (2×2 on phones); tapping plays it and shows it on the fretboard.
  - **Scales**: compact Scale / Key selects and a Start-at slider; the fretboard window fits the scale box on one screen; when playing, the current string glows (its name lights up), a ring + fret number show the note, the view says "D string, fret 5 · note G" and the next note is faint. The sideways-scrolling tab was removed.
- ✅ **No sideways scrolling** on Songs or Practice at 402px (document and every element measured; only the All chords strips scroll, on purpose).
- Tested in headless Chrome at 402×874 and 874×402 (DPR 3, touch): song arrows (8 and 16 strums), All chords, chord loop playing, a scale playing, left-handed migration (old `jg_lefty=1` shows right-handed), session flip, the About switch, all 77 lessons / 393 cards and pages with no page errors; `npm run check` clean.

## Owner list: Hayden-style course, hands, chat, orientation, web (2026-10-18)

Card numbers are the TestFlight build 30 numbers (Lesson 1 card n = index n-1 in `LESSON1_CARDS`). Tested in headless Chrome: every lesson card/page opened (67 lessons, 287 cards/pages) with left-handed off and on, no page errors; fretboards and chord boxes checked programmatically (low E below high e, string names on the nut side for each mode); screenshots of cards 3, 4, 7, 11, 12, 13, 15, a page lesson, lefty board/diagrams/tuner/guitar. `npm run check` passes. iOS not built.

1. ✅ **Back at the top on page lessons.** Page lessons now use the same top bar as the cards: ✕, ← Back, "Lesson 2.3 · title", card counter. Next stays at the bottom (`js/lessons-ui.js` openLesson).
2. ✅ **Card 4 picture** (the "looking down" art; it is on card 4, with the fretboard). `viewerSvg()` redrawn: 1) a person from the side holding the guitar, the six strings shown as a column of dots in a zoom circle, thick low E on top nearest the eyes, dashed sight line; 2) "What you see looking down": the app's fretboard picture, nut on the left, low E at the bottom labelled "the string nearest you", an eye under it ("You are here"). Mirrored inset for left-handed.
3. ✅ **Hands swap for left-handed players.** `settings.js` `hands()` / `handName()` / `handSide()`: lesson text uses `{{fret}}` / `{{strum}}` / `{{handed}}`; applied to every card message, question, answer, tip, done, quiz text and every page. Fixed texts: Lesson 1 hold card ("Neck on the {{fret}}, strum on the {{strum}}"), card 4 answer, strumming cards, p-parts (nut side), p-hands, p-hold (leg, strap shoulder), classical (leg), single-notes lesson. The whole-guitar picture's labels ("Left hand presses the frets" / "Right hand strums") and caption swap too.
4. ✅ **Chat in order + purple.** Questions and answers are inserted in order above the "tap the bubble" chip; replies to the task (oops, tips, "Yes!") now go in a feed right under the task, oldest first, instead of jumping up into the thread above the fretboard. Chips and "me" bubbles use Hayden Keys' purple (`--hk-purple` #8a63d2 → #7550c2, white text over 5:1); hint now says "Tap the purple bubble".
5. ✅ **Fretboard the right way round.** The default renderer was already right-handed (nut left, fret 1 left, low E bottom); the mirrored board came from the left-handed setting, which is remembered, so tapping "Left-handed? Flip it" on card 3 flipped every later card. Now: the flip button shouts "Left-handed view is ON · tap for right-handed" (purple), left-handed boards start scrolled to the nut, and mirrored text is drawn with plain SVG transforms instead of CSS `transform-box` (which the iOS web view can draw differently).
6. ✅ **Card 7 = G**, then Em, C, D (also the comparison card, the switching pairs and the loop G → Em → C → D).
7. ✅ **Chord boxes**: every renderer goes through `chordDiagramSvg` (cards compare, page diagrams, song cards, change drill, barre mover, daily review, Practice/Songs): high e on top, low E at the bottom, nut left (right for lefties), verified in Chrome in both modes. Same text-mirroring fix as item 5.
8. ✅ **Card 13**: JustinGuitar "Get FASTER Chord Changes On Guitar!" (mAgc7hr44WM, 1,235,154 views, embeddable, oEmbed 200) plus "find any video that works for you" and "just 2 minutes a day". **Card 15**: Country Roads in the practice box (new `songPractice` card type in `js/cards.js`, using `createPracticeBox` unchanged): intro / verse / chorus each with their chords (from the verified song map, capo 2) and their own strum, with a part list that lights up and a "now" strip showing the part, chord and strum as it plays.
9. ✅ **Course restructured like Hayden Keys** (`COURSE`/`MORE` in `js/lessons-data.js`, sections in `js/lessons-ui.js`, labels "Lesson 2.3"):
   - Lesson 1: 4 chords, 3 songs: chords G Em C D, switching, loop, Country Roads (play-along), Perfect, Stand By Me, quiz (I'm Yours, Zombie, Let It Be, Out of Reach), then "find any other song with these 4 chords". "Start with the basics" link still on card 1.
   - Lesson 2: More chords, and one note at a time: strumming + smooth changes (old Strumming and Changing chords merged, trimmed), E A Am Dm (+ the C→Am anchor), baby F, barre, power chords, jargon chords, capo, and "One note at a time": chords vs tune, tab, Twinkle Twinkle, Ode to Joy, Jingle Bells (all public domain) and how to find your favourite tune by ear.
   - Lesson 3: Genres: Out of Reach (Gabrielle, 2001: B G#m F# E = G Em D C with capo 4; song added to the library with its official video, no lyrics), Last Christmas, Love Story, metal (Metallica: Enter Sandman power chords, Nothing Else Matters), blues, jazz, reggae; then Fingerpicking, Classical, Guitar around the world.
   - Lesson 4: Solos: pentatonic, lead techniques, Hotel California (+ our own Bm→F#7 lick), November Rain (+ chords under the outro solo Bm G A and our own lick), "Just for fun: get yourself a wah pedal" (what it is and does; Paul Davids video NW9Yq99FeTU, 2,127,038 views), Sweet Child O' Mine (chords, our own picking pattern in the riff's style, E minor pentatonic 12th fret for the wah solo, official video).
   - Lesson 5: Loops: loop pedal or a friend; Ed Sheeran looping live (official: "Azizam (Looper Performance Live from Old Delhi)", lNPJBHUePl0, 2,671,717 views) and Ed Sheeran + Jimmy Fallon building Shape of You on a looper (yuq8Iggweck, 1,963,055 views, The Tonight Show channel); Knockin' on Heaven's Door in 2 parts: part 1 strummed loop, part 2 our own picked part (tab), both together, loop pedal how-to and gear, rhythm + lead.
   - Keep going: Les Paul, Red Special, Creep, scales, all chords, Stairway, Greensleeves, CAGED, modes, Prince/WMGGW, Ear Gym; then Master a song, World songs. Removed as separate lessons (merged): "Which songs use these chords?" (into Lesson 1), "Changing chords" (into 2.1/2.2). Bamboléo page dropped from Classical (it is in Guitar around the world). Lessons that teach their own songs set `songCount: 0`.
   - All videos above checked on the watch page (viewCount, playableInEmbed true) and oEmbed 200 on 2026-10-18.
10. ✅ **Web looks like the app.** Once the app script runs, `html.jg-app` hides the SEO/FAQ section (still in the HTML for search engines and no-JS visitors); a new footer link "About & FAQ" toggles it open and scrolls to it. Rule added in `scripts/build-seo.mjs` too so regenerating keeps it.
11. ✅ **Lessons restarting from 1 after Practice.** Cause: nothing remembered where you were inside a lesson; tapping Lessons (or the home card) always opened the next unfinished lesson at card 1. Now the current lesson and card are saved on every card/page (`jg_lesson_pos`) and reopening the lesson carries on there (checked: card 9 → Practice → Lessons = card 9, also after a reload).

## Curriculum audit and missing-topics pass (2026-10-16)

Read every lesson card and page in course order (Lesson 1 to Chord Ear Gym), checked the chords and notes against `js/guitar-theory.js`, and compared the course with what well-known teachers recommend.

**Flow problems fixed:**
- ✅ Reading tab said tab is "upside down compared with our fretboard pictures". Since the low E moved to the bottom, they're the same way round. Text fixed.
- ✅ Lesson 1 "the top one on your guitar" (the low E) reworded to "the one nearest your chin as you hold the guitar", so nothing says "top" for the low E. Stale code comments in `js/fretboard.js` (said low E on top) fixed.
- ✅ More open chords: "Am: same shape as E, moved down one string" (the thin strings are at the top of our pictures now) is now "moved over one string, towards the thin strings".
- ✅ Wonderwall (Jargon alert) said ring and pinky stay on fret 3 of the B and e strings, but the diagrams showed Em7 022000, G 320003 and A7sus4 x02030. It now uses the real anchored shapes (Em7 022033, G 320033, Dsus4 xx0233, A7sus4 x02033), all checked with `validateShape`.
- ✅ Jargon alert (7th chords) now comes **before** Music has flavours (Genres), which uses A7/D7/E7 and Dm7/G7/Cmaj7. The 12-bar blues was taught twice; it now lives only in Genres.
- ✅ Baby F was described after Fmaj7 ("same as the baby F…"). Order swapped, with Andy Guitar's caution that Fmaj7 works best in the key of C.
- ✅ Creep: "from C to Cm only one finger moves" was wrong for the fingerings shown; now "only one note changes: the B string drops one fret".
- ✅ How to practise scales mentioned hammer-ons before they're taught; now says "(next lesson)".
- ✅ Power-chord riff now has Wait for me, not only Listen; text explains the 3-note version the diagrams show.

**Topics added (short, same patterns as the existing cards/pages):**
- Lesson 1: "How do I strum?" on the Em card (strumming is used before the Strumming lesson); "My fingertips hurt!" on the G card (calluses, 10–15 min a day).
- Strumming: a first card of **4 down-strums** on G (hand still swings up), before D · D U · U D U.
- Changing chords: **never stop the strum** (strum open strings on the last strum while fingers move), the **rock-star G family** (G 4-finger, Cadd9, Dsus4, Em7 with fingers 3 and 4 anchored) as a card comparison, and a **10-minutes-a-day** routine card. (`js/cards.js` `compare` now accepts custom shapes too.)
- Capo: a **Capo tricks** page (where to clip it, capo maths, fit your voice, sparkle).
- Power chords: **notes on the low E and A strings** (to find any power/barre chord) and **mute with both hands** (palm mute, fret-hand mute, the acoustic "chuck") with a palm-muted E5 play-along.
- Lead techniques: **hammer-on / pull-off** play-along (our own exercise in the A minor pentatonic box).
- Fingerpicking: **Travis picking** play-along (our own pattern over C and G).
- Chord Ear Gym: **work out a song by ear** (find the home note on the low E, likely chords per key).

**Research findings (what top teachers stress) and sources:**
- One-minute changes and anchor fingers (already taught; kept): justinguitar.com/guitar-lessons/one-minute-changes-exercise-b1-110 · community.justinguitar.com/t/how-to-use-anchor-fingers/1779 · andyguitar.co.uk/lessons/03-changing-between-e-a-chords
- G / Cadd9 family with fingers 3+4 anchored (added): andyguitar.co.uk/videos/the-cadd9-chord-when-to-use-it-beginner-electric · community.justinguitar.com/t/c-vs-cadd9/208561
- Easy F: Fmaj7 / mini F (already taught; caveat added): andyguitar.co.uk/videos/02-easy-f-chord-fmaj7 · nationalguitaracademy.com/lessons/f-guitar-chord/
- Strumming hand never stops; start with downs, then D-DU-UDU (added the downs card): blog.guitar-pro.com/?p=49330 · goodguitarist.com/guitar-strumming-tips-for-beginners
- Palm and fret-hand muting, the percussive chuck (added): fretjam.com/palm-mute-guitar.html · laurenbateman.com/?p=4248 · community.justinguitar.com/t/the-backbeat-hit/2477/29
- Capo transposing / fit your voice (added): rhymebook.com/tools/capo-chart · musicademy.com/lesson/using-a-capo-part-2-transposing-basics/
- Power chords and note names on the E and A strings (added): goodguitarist.com/power-chords-guitar · justinguitar.com/guitar-lessons/IM-111
- Calluses, short daily sessions (added): fender.com/articles/techniques/5-tips-to-fight-finger-pain · fender.com/articles/techniques/how-to-minimize-finger-pain-playing-guitar
- Practice routine, slow with a metronome, +4–5 BPM (beginner card added; scale routine already there): learn.truefire.com/how-to-use-a-metronome-for-guitar · musicradar.com/how-to/10-ways-to-improve-your-guitar-practice-now
- Playing by ear: find the home note, the last chord is usually the key (added): guitarlessons.com/guitar-lessons/guitar-lessons-for-beginners/instantly-find-the-key-of-your-favorite-song · andyguitar.co.uk/videos/live-replay-how-to-work-out-songs-by-ear
- Travis picking, thumb alternating bass first (added): fender.com/articles/techniques/travis-picking-on-guitar · premierguitar.com/articles/19838-twang-101-travis-picking-essentials
- Hammer-ons / pull-offs / slides / bends (play-along added): guitar.com/lessons/lesson-basic-guitar-technique-hammer-on-pull-off-bend-slide/
- I–IV–V, I–V–vi–IV, 12-bar blues (already taught in Lesson 1, Open/barre, Genres): musiciangoods.com/en-ca/blogs/guitar/i-iv-v-chord-progression-guitar
- Note: JustinGuitar's lesson pages blocked fetching (403), so those points come from search results and his community forum.

**Not changed (on purpose):**
- "Before you start" lessons (p-guitar … p-pick) are not reachable from the app any more (home doesn't list the course, and Back from Lesson 1 doesn't go there). Their key tips (pressing, sore fingers, strumming) are now in the Beginner cards instead. Owner: decide whether to show them again or delete them.
- PRE has three tuner pages (Get a guitar, Tune, Six strings); left alone because PRE isn't shown.
- No new teacher videos (none were verified over 1M views in this pass).
- Song cards for Wonderwall still show the library's standard Em7/G shapes; the lesson page above them shows the anchored ones.

**Tested:** headless Chrome stepped through all 67 non-world lessons (290 cards/pages) with `openLesson(id, i)`: no page errors, no empty cards; spot checks of each changed card/page (4 down-strum slots, rock-star compare renders and plays, baby F order, capo tricks, notes page, muting play-along, Wonderwall shapes, hammer-ons, Travis, by-ear page, Jargon before Genres). `npm run check`: 141 chords, 0 problems. Cache `jaxx-guitar-v23`.

---

## SEO and AI-search pass (2026-10-13)

**Done:**
- `index.html`: kept title, description, canonical, OG/Twitter and the `apple-itunes-app` smart banner (app-id); new 1200x630 OG image `assets/og-image.jpg` (from the 4-chords App Store screenshot) and `summary_large_image` Twitter card.
- JSON-LD rebuilt as one graph: Organization **Astryks**, WebSite, MobileApplication (App Store name, offers price 0, installUrl to the App Store) and FAQPage. No ratings or review counts (none exist yet).
- Replaced the visually-hidden intro paragraph with a real, visible static landing + FAQ section below the app (`<section class="seo-landing">`), readable without JavaScript. It is hidden inside the iOS app (`html.native`, set when the page runs under `capacitor:`), so the app looks the same.
- New static pages: 6 lessons in `/learn/` + index, 50 song chord pages in `/songs/` + index (58 pages). Song pages show key, chord names, progression and fret numbers and a capo tip only: **never lyrics**. Only `confirmed` songs, most popular first. Every page links to the App Store.
- `sitemap.xml` (all pages), `robots.txt` (explicitly allows Googlebot, Bingbot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Applebot and others; references the sitemap) and `/llms.txt`.
- All of this is generated by `node scripts/build-seo.mjs` (re-run it after changing songs or listing facts; it rewrites `learn/`, `songs/`, sitemap, robots, llms.txt and the SEO blocks in index.html). The new folders are not copied into the iOS app (`build-www.sh` is unchanged).
- Service worker cache bumped. Checked with headless Chrome: the app loads, no JS errors, tabs work, the landing shows without JS and is hidden in native mode. No broken internal links.

**Left for the owner:**
1. Google Search Console: add `https://jaxxguitar.com` and send the `google-site-verification` meta tag so it can go into `index.html`, then Verify.
2. Search Console > Sitemaps > submit `sitemap.xml`; use URL Inspection > Request indexing on `/`, `/learn/index.html` and `/songs/index.html`.
3. Bing Webmaster Tools > Import from Google Search Console (also covers DuckDuckGo/Yahoo and feeds ChatGPT search).
4. After App Store approval, check that the App Store links work and, once there are real ratings, consider adding them (never invent them).

## Requests and where they stand

### Curriculum
| | Request | Where |
|---|---|---|
| ✅ | Lesson 1 = the 4 chords that play 100 songs (user said "G A C D"; the real progression is G–D–Em–C, and the lesson explains this) | `lesson-1` |
| ✅ | Tune before starting: a free tuner, all six strings one by one | `p-tune` (2nd pre-lesson); tune-up check at the start of Lesson 1; Tuner tab |
| ✅ | Buy a cheap guitar (Facebook Marketplace etc.) and what to check before paying | `p-guitar` |
| ✅ | Intro to strings, fretboard, acoustic vs electric vs classical vs **ukulele** vs other guitars | `p-guitar`, `p-parts`, `p-strings`, `p-fretboard` |
| ✅ | Best practice for pressing frets | `p-press`, plus a recap in the strumming lesson |
| ✅ | Strumming: how much pressure, wrist, pick grip | `lesson-strum` → "How hard should you strum?" |
| ✅ | Left-handed vs right-handed (the app focuses on right-handed for now) | `p-hands` |
| ✅ | When to use a pick vs fingers; pick thickness and grip | `p-pick` |
| ✅ | Wearing the guitar: sitting, standing, straps ("not around your neck") | `p-hold` |
| ✅ | Fun lesson: a street performer and the amplifier (fact-corrected: teenage Les Paul's drive-in rig; he didn't invent the amplifier) | `lesson-lespaul` |
| ✅ | Mid-course: the guitarist who built a guitar with his dad (fact-corrected: Brian May of Queen, not Led Zeppelin) | `lesson-redspecial` |
| ✅ | Kid-friendly "how a guitar is built" and "how acoustics vibrate" | `p-howitworks` + fun-fact cards |
| ✅ | Intermediate: scales | pentatonic, major, natural/harmonic minor, "How to practise scales", modes (Advanced) |
| ✅ | Learning all chords | `lesson-all-chords` + **Practice → All chords** (12 roots × 10 chord types, every one validated) |
| ✅ | Solos: November Rain, Hotel California (taught via chords, scales and techniques; no copyrighted transcriptions) | `lesson-hotel`, `lesson-november` |
| ✅ | Advanced: Prince's solo in While My Guitar Gently Weeps | `lesson-wmggw`: the 2004 Hall of Fame story, the lament-bass chords, A minor pentatonic + Dorian/harmonic-minor colour notes, an original fast run; photos of Prince and George Harrison; official Rock Hall video. Also in the Songs library. |
| ✅ | Stairway to Heaven at intermediate level | `lesson-stairway` + Songs library |
| ✅ | Countries and styles: classical/Spanish guitar, fingerpicking technique | `lesson-classical` (p-i-m-a, rest vs free stroke, *Romance*, which is public domain) |
| ✅ | Godfather tune and its really fast picking | `lesson-world` → tremolo picking on an original melody (the Godfather theme is copyrighted, so it's described, not printed) |
| ✅ | More world styles | `lesson-world`: flamenco rasgueado (Andalusian cadence), bossa nova, Hawaiian slack key, Mali/Congo, India's Mohan veena |

### App and experience
| | Request | Notes |
|---|---|---|
| ✅ | Falling "tetris" notes on a real fretboard; Listen / Wait for me / Play in time | `practice-widget.js`, `guitar-player.js` |
| ✅ | Songs library with the easiest capo and chord diagrams, play-along with a beat | 170 songs |
| ✅ | Practice tab: chord loop, scales, all chords, metronome + tap tempo, upload a song → chords | `practice-ui.js` |
| ✅ | Gamification: XP, levels, 3 daily quests, stars, streak + freezes, 2-minute daily review | `storage.js`, `daily-review.js` |
| ✅ | Random "Did you know?" facts between lessons (kid-friendly) | `fun-facts.js` |
| ✅ | Celebration = tiny musical notes falling from the sky | `app.js` `confetti()` |
| ✅ | Home: one step at a time (welcome box, then a fun fact with a single Start lesson button); no 1-5-6-4 jargon | |
| ✅ | Open chords vs barre chords, and the baby F (plus Fmaj7) early in Beginner | `lesson-open-barre` |
| ✅ | Card art: music scenes and legendary guitars | `assets/mascot/*.webp` (23 poses) |
| ✅ | Animated card art: sways while talking, bops while music plays, hops on celebrate, wiggles on fun facts | CSS, respects reduced-motion |
| ✅ | App icon | `assets/icons/`, iOS AppIcon |
| ✅ | Not locked to landscape; works in portrait (the fretboard scrolls sideways); dismissible rotate tip | |
| ✅ | No iOS text inflation, no stuck zoom; sound plays with the ringer switch on silent | |
| ✅ | **Photos of every person mentioned** (Brian May, Les Paul, Hendrix, Segovia…) | 18 freely licensed Wikimedia Commons photos in `assets/people/`, author and licence under each one and in THIRD_PARTY_NOTICES. No free photo exists for Leo Fender or Gabby Pahinui; the Nino Rota image was skipped because its source was unclear. |
| ✅ | **Embed free YouTube videos** | 14 videos, IDs verified, mostly official channels (Led Zeppelin, Eagles, Guns N' Roses, Queen, Les Paul, Martin Guitar, Smithsonian…). Click-to-load: youtube-nocookie.com on the web, opens YouTube in the iOS app. Privacy policy updated. |

### Shipping
| | Item | Notes |
|---|---|---|
| ✅ | GitHub repo + Pages workflow; Pages enabled | |
| ✅ | Custom domain jaxxguitar.com | DNS set 2026-10-06 (4 A records + www CNAME); site is live. ⬜ Once GitHub's certificate is issued, tick **Enforce HTTPS** in Settings → Pages. |
| ✅ | iOS project, Info.plist (mic text, encryption = NO), icon, App Store screenshots, listing draft | `ios/` |
| ✅ | App Store Connect record "Jaxx Guitar" (`com.jaxxguitar.app`, SKU `jaxxguitar-ios-1`, app ID 6819445036) | Created 2026-10-06 |
| ✅ | Build 1.0 (1) uploaded to App Store Connect | It doesn't include the photos/videos added afterwards; upload build 2 before submitting |
| ✅ | Build 1.0 (2) with photos and videos uploaded | 2026-10-06 |
| ✅ | Store text entered in App Store Connect: promo text, description, keywords, support URL, subtitle, categories (Education / Music), privacy URL, price Free, all 175 countries | |
| ⬜ | Owner: upload the screenshots from `ios/screenshots/` (6.9", 6.5", iPad 13"), select build 2 on the version page, fill in Content Rights, Age Rating, App Privacy (Publish) and App Review contact | The browser pane can't upload files |
| ⬜ | Owner: App Privacy ("Data Not Collected"), age rating, App Review contact, TestFlight test; submit only when the owner says so | |
| ✅ | Privacy policy mentions the optional YouTube videos | `privacy.html` |

### Ideas not yet requested
- A left-handed (mirrored) fretboard view setting.
- More original licks per solo study.
- A tuner for alternate tunings (DADGAD, open G for slack key).

---

## How it's tested
- Every lesson page is opened in headless Chrome: 220 pages, 0 errors.
- Wait mode is tested with simulated microphone input, for single notes and chords.
- Screenshots are checked on desktop, landscape phone and portrait phone.
- `npm run check` validates every chord shape: notes in the chord, root and 3rd present, correct bass.
- App Store screenshots: serve on :8766, then run `node ios/screenshots/shoot.mjs`.

## 2026-10-07: upload, Guess the song (ShazamKit), song fixes
- **Upload:**
  - **Heading:** "Upload any song and we'll find the chords for you!" with a big 📂 Choose a song button, and the disclaimer as small bracketed text.
  - **Layout:** a big ▶ Play right above the fretboard, then chord shapes falling onto it in time.
  - **Settings in "⚙️ Customise" below the fretboard:** capo, sound (original / guitar / both), chord diagrams, Guess the song, and songs with the same chords.
  - **Chord timing:** follows the tempo, 1 beat per chord on slow songs and 2 on fast ones.
- **🔎 Guess the song (iPhone/iPad app):**
  - **How it works:** the same ShazamKit native plugin as Hayden Keys (`SongRecognizerPlugin.swift`, registered in `JGBridgeViewController.swift`). Opt-in button; shows "We think this is…" with Open in Apple Music and Learn the whole song.
  - **Privacy policy:** updated.
  - **⬜ Owner:** enable the ShazamKit App Service for **com.jaxxguitar.app** (developer.apple.com → Identifiers → com.jaxxguitar.app → App Services → ShazamKit → Save).
- **"These songs use the same chords":** the heard loop is compared with the library in any key; tap one to open it in Songs.
- **Song data fixes (shared with Hayden Keys):**
  - Viva La Vida, Just the Way You Are, Hey Soul Sister and Shallow corrected.
  - Can You Feel the Love Tonight and Mr. Brightside marked as close versions.
  - Let It Be and Perfect chorus chords fixed.
  - Teaching-key labels like "G major (original recording in Ab major)".
- **iOS build 5.**

## 2026-10-06 - iOS build 6
- ShazamKit now enabled for com.jaxxguitar.app (new provisioning profile).
- Uploads decode natively on iPhone (AVFoundation, any format iOS plays incl. videos), web decoder as fallback.

## 2026-10-07 - iOS build 7
- Added Comfortably Numb (Pink Floyd, 1979): verse Bm A G Em Bm, chorus in D (D A D A C G D), song structure incl. both solo sections; solos not transcribed.
- Added Creep (Radiohead, 1992): G B C Cm loop (I III IV iv), song structure, official video (Radiohead channel, oEmbed-verified).
- New lesson "Looping: rhythm and lead" (after the minor pentatonic): rhythm vs lead with an Am G F G loop, with a friend (swap roles), on your own with the looping backing track, the loop pedal (Ed Sheeran: Boss RC-20XL first, later the custom "Chewie" rig by his tech Trevor Dawkins; NPR Tiny Desk video), and a beginner gear list (Ditto / RC-1 / RC-5 with Reverb prices, cables, amp, acoustic pickup, 9V power).

## 2026-10-07 - iOS build 8 (Hayden Keys feedback, ported to guitar)
- Clean home: tagline "Learn any song on the guitar for free!", four big tiles with our own icons (Lessons / Songs / Practice / Tuner; About moved to the footer), one Start/Continue card with Jaxx, and "Upload any song and we'll find the chords for you" (opens Practice → Upload). Level chip, quests, review and roadmap no longer on the home screen; footer only on About/Songs.
- Song screen: album artwork (iTunes Search, cached; privacy updated), key, chords section by section, official video (same verified list as Hayden Keys), Play "Main part (4 chords)" / "Whole song" (structure transposed to the capo shapes).
- Our own icons replace emoji in the practice controls (Listen / Wait for me / Play in time, Loop, Beat, Microphone) and the Practice/Upload screen; "Guess the song" without the Shazam name.
- Microphone wording everywhere (hint, Info.plist, privacy): "only to hear your guitar strings, nothing else".
- Upload disclaimer: same wording as Hayden Keys.
- Lesson 1 opens with: "In about a minute you'll learn 4 chords that play 100+ songs… bear with us while we cover the basics… Grab your guitar". Removed the "G, A, C, D" note.
- Chord pages: "I know it's hard to play a chord on the app… tap the notes one at a time; the real practice is on your guitar: press all the strings and strum them together."
- New lesson "Music has flavours: genres" (after 7th chords): pop (G D Em C), rock (D C G, Sweet Home Alabama), blues (12-bar A7 D7 E7), jazz (2-5-1 Dm7 G7 Cmaj7), reggae (off-beat upstrokes, Three Little Birds A D E), classical (fingerpicking).
- New final lesson "Chord Ear Gym": happy or sad, all 24 chords with 4 choices, then chords played different ways (strummed / picked / higher up); wrong answers compare both chords; shape shown on the fretboard.
- Fun fact #2 (always second): "Who invented the guitar?" - evolved from the lute and vihuela; Antonio de Torres shaped the modern guitar in the 1850s–60s (bigger body, thinner top, fan bracing); his papier-mâché guitar; photos: Torres (public domain) and a Torres guitar at the Museu de la Música de Barcelona (CC BY-SA 3.0, credited).

## Where things stand (2026-10-07)
- **TestFlight:** **build 8 uploaded** (2026-10-07: Hayden Keys feedback adapted for guitar, on top of build 7's Comfortably Numb, Creep and looping lesson).
- **ShazamKit:** enabled for com.jaxxguitar.app (from build 6); the button says "Guess the song".
- **App Store submission:** not submitted. Screenshots, content rights, age rating, App Privacy and review contact are still to do in App Store Connect.
- **Sibling app:** Hayden Keys (piano) has the same changes (its build 24).

## Next up
- After Hayden Keys and Jaxx Guitar: a **fitness app** and a **jiu jitsu app**.
- More app ideas after those: **public speaking**, **singing**, **investing and markets**, and **dance**.

## 2026-10-07 - iOS build 9
- **Songs tab, Netflix-style:** genre rows stacked vertically, each scrolling sideways with album-cover cards (165/188 covers from iTunes Search, looked up at build time; letter tile otherwise); search and level filters kept; tapping a card opens the song and starts the play-along right away.
- **Chord fact-check** (same corrections as Hayden Keys build 27) plus Comfortably Numb: the first solo is over the chorus chords (D A D A C G C G).
- **Uploads:** 2 MB pieces to the native decoder; real error shown if it fails.
- **Sound:** audio session re-activated on return to the app and kept on the loudspeaker after microphone use.
- Upload card uses a drawn cassette icon.
- Build 10: a note played while iOS has the audio engine paused now waits for it to wake up instead of being lost.
- Build 11: "Supported by the Astryks Group (astryks.com)" at the bottom of the home page; phone note on chord pages fixed (it wrapped into columns). App Store: 12 new screenshots (iPhone 6.9", iPad 13") in ios/screenshots/app-store/; listing, App Privacy, review notes and content rights updated in ios/APP_STORE_LISTING.md.
- Build 12: **How it works & support us** (link at the bottom of the home page): technology tour (Basic Pitch on the phone, ShazamKit, Wait for me listening, Karplus–Strong guitar sound, all on device) and the **tip jar** (app only): consumables `com.jaxxguitar.app.tip.small` / `.medium` / `.large` via the native StoreKit 2 plugin (ios/App/App/TipJarPlugin.swift). Tips unlock nothing.
  - **To do in App Store Connect (Sid):** create the three Consumable IAPs with those Product IDs ($2.99 / $4.99 / $9.99 suggested), review screenshot, Paid Applications Agreement + tax + banking, attach them to the version at submission.
- Build 13: tip jar removed for the first version (no In-App Purchases, no StoreKit plugin). The home link now just says "How it works" (technology tour kept).
- Build 14:
  - **Jaxx the kitten, animated** (js/kitten.js): a flat orange tabby drawn in SVG with a teal bowtie and his own guitar; cat-only moves (slow cat blink, tail swish, ear flick, idle strum, bobbing guitar). Poses idle/wave/cheer/think/oops/play/sing/sleep; tricks for right answers (spin, rock-out headbang, sparkly leap, batting yarn, fishy snack) and wrong ones (tangled in strings, oops). Replaces the old pictures everywhere (header, home, lessons, tuner, review, fun facts, About).
  - **Simple cards** (js/cards.js) for Lesson 1, Strumming and Changing chords: one message + one action, orange "tap to keep going" bubbles, the fretboard lights up each finger in turn then "Strum it!", quizzes, auto-advance, Back, and "Use my guitar (microphone)" so a card moves on when it hears your strings. Lesson 1: welcome (bear 🐻 with us), tuning check, the fretboard explained (strings along, frets across, long necks, like tab), string numbers, pressing a fret (only as hard as needed), Em, G, C, D, a quiz, then the G D Em C loop with Wait for me.
  - **Tuning right after getting a guitar:** "Get yourself a guitar" now ends with "Going electric? Keep it simple" (acoustic vs electric, starter gear with Sweetwater prices) and "Now that you have your guitar, let's make sure it's in tune" (tuner). Tapping a string in the tuner plays its note.
  - **Easy tricks:** fast scales (slow first + metronome, alternate picking, small movements, bursts, hammer-ons/pull-offs, one finger per fret) in How to practise scales; Spanish plucking (thumb first, rest stroke, planting, one-finger rasgueado flick) in Classical guitar, followed by **Bamboléo** (Gipsy Kings, F#m; easy: capo 2, Em B7 Am C) with the official video; also added to the song library and recommended from the flamenco section.
- Build 15: cassette icon on the Practice upload buttons, matching the home card.
- Build 16: Main part / Whole song on every song with 85 new song maps ("our best guide"); official videos for 187 of 188 songs; microphone switches to play-and-record while listening (iOS refused it in "playback"), fixing Wait for me / tuner microphone errors.
- Build 17: re-sent (build 16 did not appear in TestFlight); library rows "International" (non-English songs) and "Karaoke anthems".
- Build 18:
  - **Metal genre row** (between Rock & alternative and Folk & country) with **26 songs**: Metallica's 12 most-streamed on Spotify (Kworb): Enter Sandman, Nothing Else Matters, Master of Puppets, One, For Whom the Bell Tolls, The Unforgiven, Whiskey in the Jar, Sad but True, Fade to Black, Fuel, Seek & Destroy, Wherever I May Roam; plus Paranoid, Iron Man, Crazy Train, Breaking the Law, Run to the Hills, The Trooper, Fear of the Dark, In the End, Numb, What I've Done, Bring Me to Life, Snuff, The Sound of Silence (Disturbed), Drown. Each has chords, a whole-song map and the official video. Skipped (sources disagreed): Chop Suey!, Hail to the King, Walk, Ace of Spades, Symphony of Destruction, A Tout le Monde, Down with the Sickness, Duality, Freak on a Leash.
  - **55 more songs** (same as Hayden Keys build 34: classical, pop, Radiohead, karaoke, international, Nelly/Nelly Furtado/Colbie Caillat/Corinne Bailey Rae). Chords the fretboard can't draw were simplified (Dadd9→D, Eadd9→E, Bbadd9→Bb, G7sus4→G7, Ab7sus4→Ab7, Abaug→Ab). Total 270 songs.

## ⏸ Paused 2026-10-07 (out of credits). Pick up here next time

**Done after the last build (committed, not yet in a TestFlight build):**
- Every song now has real chords: the 15 placeholder songs (Wildest Dreams, Happy, Africa, Bohemian Rhapsody, Misty, Stella by Starlight, November Rain, Still D.R.E. and others) were researched.
- Every song now has a whole-song map, including all international songs. Maps for international songs go in SONG_STRUCTURES in songs-data.js, looked up by title.
- Every song has a video. Ya Lili's official video can't be embedded, so it opens on YouTube (new `noEmbed` flag in media-data.js / media.js).
- Every chord in every song and map is checked playable on the instrument. Jaxx simplified Dadd9→D, Gaug→G, Eaug→E.
- Map/key sanity check: no map in the wrong key.

**To do next (in order):**
1. **Spot-check chords:** many of the new maps (and the 15 fixed songs) were written by research agents from memory, not checked against a chord site. They're labelled "our best guide" / "close version". Spot-check the popular ones (Bohemian Rhapsody, Africa, November Rain, Happy, Wildest Dreams, the Metallica songs) against Ultimate Guitar or Hooktheory.
2. **Full click-through test of both apps** (not finished). Steps:
   - Open every lesson, step through with Next and Back, then close.
   - Open songs, switch Main / Whole song, turn on Wait for me (microphone), then close.
   - Visit every tab and check for page errors and screens with no way back.
   - Run Chrome with `--use-fake-ui-for-media-stream --use-fake-device-for-media-stream` for the mic.
   - The old scripts back.mjs / wait.mjs use outdated selectors. The card tests still pass (Hayden 58/58 cards; Jaxx lesson 1 completes; Main/Whole + video OK).
   - Selectors: lessons `[data-lesson]`, Hayden exit `.hk-lesson-exit`, back `.hk-lesson-back`, Jaxx exit `.jg-exit`, song cards `.hk-lib-card` / `.jg-lib-card`, parts `[data-part]`.
3. **Test on a real phone:** the Wait for me microphone, Guess the song with a real recording, the Back buttons, landscape.
4. **New builds:** build and upload Hayden Keys 35 and Jaxx Guitar 19 with these fixes. Steps are under "How to build and upload" above.
5. **App Store Connect (owner):**
   - Add the builds to the TestFlight tester group. Check that Jaxx shows up there.
   - Fill in the version page: screenshots, listing text, Age Rating, App Privacy, Content Rights, review contact.
   - **Submit only when the owner says so.**
6. **Guitar solos:** add "Solo" cards (the scale and fret position each solo uses, plus original practice licks; no copied lead lines) for the top guitar songs: Metallica, Stairway, Sweet Child O' Mine, Comfortably Numb and others.
7. Play-along isn't synced to the YouTube video timing (the chords play at the app's tempo). Possible future feature.

## 📝 Owner feedback on Jaxx lessons (2026-10-07)
Done 2026-10-07 (not yet in a TestFlight build). Tested in headless Chrome: every lesson clicked through card by card / page by page with 0 page errors, at desktop and 375px phone width.

**Home**
- [x] Show just the cat first (a splash), then the home screen, like Hayden Keys. New `js/intro.js`: Jaxx, the name and one button (tap anywhere also closes it), shown each time the app opens.

**Tuning**
- [x] Draw a guitar's strings/headstock in the tuner. `headstockSvg()` in new `js/guitar-art.js`: 3+3 pegs labelled E A D G B e, strings running to the nut (low E on top), the string being tuned glows and goes green when in tune; tap a peg to pick it and hear it.
- [x] Tuning radar never matches a real guitar. `js/pitch.js` rewritten: YIN instead of "first autocorrelation peak" (the old one read the low E an octave up whenever the 2nd harmonic was strong), the phone's voice processing switched off (echo cancellation, noise suppression and auto gain treat a held note as noise), a lower input gate, median smoothing over 5 frames, ~30 readings a second, sample rate always from the audio context, and the tuner treats a reading 1-2 octaves off as the right string. Test: `npm run test:pitch` (Karplus-Strong plucks and a "phone mic" signal with a weak fundamental and a strong 2nd harmonic, at 44.1 and 48 kHz, -20..+20 cents): 99% of frames within 10 cents, 0 octave errors (the old detector: 47%, 182 octave errors). ⬜ Still to check on a real phone.

**Lesson 1: fretboard pictures**
- [x] Fretboard flipped everywhere: low E on top, high e at the bottom (`js/fretboard.js` fretboard and chord diagrams, so lessons, cards, Songs, Practice, daily review and the tuner pictures all follow; highway lanes in `fret-highway.js` go thickest to thinnest). Lesson text that said "like tab / thin string on top" updated (tab itself stays standard notation, with a note).
- [x] Whole guitar picture (`guitarSvg()`): new card 3 in Lesson 1, "drawn for right-handed players… hold it however feels comfortable", plus a left-handed tip.
- [x] Fret numbers along the bottom, bigger; the card highlights frets 1-3 instead of putting "1 2 3" dots on a string.

**Lesson 1: card 4**
- [x] Wording: "Strings are named with letters: E A D G B e… (Frets are the ones with numbers.)"; string numbers 6→1 moved to a "Do strings have numbers too?" side note.
- [x] Course-wide card counter (e.g. 4/260) on cards and page lessons; the home page has an "All lessons" list with the card each lesson starts on, and the Continue card shows it too. Counts the main course from Lesson 1 (Before you start and World songs are optional and count on their own).
- [x] "Microphone isn't available": the real bug was in `cards.js`: after `await enableMic()` the click event's `currentTarget` is null, so updating the button threw and the catch showed that message even though the mic had started. Fixed, plus: a clear reason when it really fails (permission off, no mic, in use), and `openMicStream()` switches the iOS audio session to play-and-record first and retries once. ⬜ Still to test on a real phone.

**Chords (Em, G, C, D…)**
- [x] Slower: "Let's learn the G chord" → watch the fingers land → place them → strum → it stays on screen ("That's the G chord!") with "Strum it again" and **Next chord**; no auto-advance.
- [x] Finger placement: our own animation (`placeFingers()` in fretboard.js): each finger drops in with its name ("1 = index"), index first. (No new teacher videos: the web search budget was used up, so I didn't add unverified ones.)
- [x] Barre tips in the Barre chords lesson: close to the fret, roll the index onto its bony side, thumb behind the neck, pull with arm weight instead of squeezing, check each string, little and often (the standard advice from guitar teachers).
- [x] Chord diagrams custom-drawn in the fretboard orientation: low E on top, fret numbers at the bottom, ×/○ before the nut, pressed frets in the app's amber.
- [x] All chords in the comparison style: new `compare` cards (Lesson 1: all 4 side by side; Open chords: E vs Em, A vs Am, then all 8). Tap one to see it on the fretboard and hear it.

**Card 11: changing chords**
- [x] How to switch: our own animation (`morph()`): fingers slide from one chord to the next, anchors get a ring, the rest lift and move together; tips for anchor, pivot, lift together, look ahead. In Lesson 1 (G→Em, Em→C, C→D, D→G) and Changing chords (C→Am…).
- [x] Loop card: no Wait for me / speed / loop toggles; one Play that keeps looping (new `js/strum-loop.js`, scheduled on the audio clock) until Stop.
- [x] End of Lesson 1: 3 songs with G D Em C (Take Me Home Country Roads, Perfect, Amazing Grace), one card each with the official video.

**Lesson 2: strumming**
- [x] Finger strumming (no pick): first card, with an animated finger (nail down, pad up); the pick grip is a side note.
- [x] Strum-pattern card: no falling blocks, speed or loop. The chord's frets are lit in one colour and arrows ↓ ↓↑ ↑↓↑ light up with the beat ("1 & 2 & 3 & 4 &"), gaps faded. A second card does the same while changing G → C.
- [x] Quiz rewritten: "What does your hand do in a gap?" → "It keeps swinging but misses the strings".
- [x] 1-minute challenge recognises the guitar: new `js/chord-detect.js` (chroma from the FFT, templates from the real chord shapes with overtones, cosine match, strum detection, and the old chord still ringing is subtracted). "Count my strums (microphone)" counts each switch by itself; tapping still works. Test: `npm run test:chords` (synthesized strums: random string loudness, missed strings, up/down strums, phone-mic tilt, noise, previous chord ringing): two-chord choice 96%, any of 8 open chords 91%; end-to-end one-minute challenge counted 133 of 136 real changes (incl. strumming each chord twice). ⬜ Still to test with a real guitar.

**Everywhere**
- [x] Highlighted text: pastel light blue highlighter (#e3f2fd) with blue text #2a6fb0 (contrast 4.6:1 on the highlight, 5.3:1 on white).
- [x] Roadmap removed from under/next to lessons (the list now lives on the home page under "All lessons").
- [x] Every lesson ends with 3 songs (new `js/lesson-songs.js`): one card/page per song with chords, capo (and "no capo? same shapes"), diagrams, the official video and "Play along in Songs". Named per lesson where it matters, otherwise picked from songs playable with the chords taught so far, most popular first, no repeats, kid-friendly, official channels only. All 107 videos used re-checked with YouTube oEmbed today. Not added to the optional Before-you-start / World songs lessons, or to "Master: <song>" lessons (they already are a song).

## 📝 Owner feedback: restructure the Jaxx course (2026-10-07)
Done 2026-10-07. Principle: every new set of chords is followed straight away by songs.

- [x] **Lesson 1:** G D Em C, then 3 songs (Country Roads, Perfect, Amazing Grace).
- [x] **Quiz after Lesson 1** (new lesson "Which songs use these chords?"): I'm Yours, Someone Like You, Stand By Me, Zombie (all well-known G D Em C songs, some with a capo, cross-checked with songs-data.js); any answer: "Correct! In fact, all of them use these chords!", then "Search online…", then 3 of them as songs.
- [x] **Next:** Strumming and Changing chords (each with 3 songs), then new "More open chords: E, A, Am, Dm" (cards, with E vs Em / A vs Am and all 8 side by side) + 3 songs. Replaces the old lesson-minor and lesson-more.
- [x] **Barre chords:** "one shape, every chord": tap A B C D E F G (major/minor) and the E-shape barre moves up the neck on the fretboard; the Am-shape (Bm); tips; 3 songs.
- [x] **Creep** (Radiohead): G B C Cm as barre shapes, play-along, official video; chords only.
- [x] **Genres:** pop → Hey Soul Sister, rock → Sweet Child O' Mine, blues → Blue Monk (12-bar), jazz → Fly Me to the Moon, reggae → Three Little Birds, flamenco (new) → Bamboléo, classical → Für Elise; each with its official video.
- [x] **Jargon alert! Extra chords:** 7ths, maj7, sus2/sus4, add9 explained in one line each, the 12-bar blues, then Wonderwall (Em7 G Dsus4 A7sus4) taught and its song card.

**Notes for the other engineer (files I didn't edit):** the songs data changed under me while I worked (Shallow, Zombie, Someone Like You etc. now have slash/7th chords), so the lesson song picks are validated at runtime. Creep appears twice in SONGS (Alternative Rock and Alternative/Rock). Wait for me in `guitar-player.js` still matches a chord by "any one note of it"; it could use `startChordListening()` / `matchChord()` from `js/chord-detect.js` for real chord recognition.


## 2026-10-07 (late): song re-check, solos, music scenes

**Song data (shared with Hayden Keys, `js/song-verified.js`):** all songs re-researched against the original recordings (key at concert pitch, tuning, tempo, every section incl. every guitar solo with the chords underneath), applied on top of songs-data.js. 8 already right, 204 corrected, 59 "our best guide". Whole song now loops each section's chords for its real length at the record's tempo (new `js/song-map.js`; "real speed" tempo pill), tuned-down songs show "tune down a half step" and use the right shapes, power chords (E5) parse as root + fifth, colour chords the fretboard can't draw are simplified. New song: Something Just Like This (The Chainsmokers & Coldplay). Duplicate Creep entry removed.

**Guitar solos:** every song with a solo shows a "The guitar solo" card: the chords under it, the scale/position to use, tips, and two of our own practice licks in that scale (tab + play button, `js/solo-licks.js`; no copied lead lines).

**Identity: Jaxx Guitar has no animal or mascot; its identity is iconic guitars from legends.** Legacy character art lives in `js/puppy.js` and `css/puppy.css`: the logo is Jaxx in the truck bed, the splash is his show (hops out of the truck, tricks, plays, hops back in). Drawn with 3D lighting (SVG light filters), fur texture and a realistic truck.

**Card animations (`js/scenes.js`, `css/scenes.css`):** one animation per card, dealt from a shuffled deck so none repeats until all have shown (remembered in localStorage):
- Music things: boombox (speakers thump, EQ dances), cassette ("Jaxx's mixtape", reels turn), Walkman-style player with headphones, electric-strings close-up (a pick strums, strings shimmer), a rock concert (lights sweep, band rocks, crowd bounces, confetti), kid-friendly metal stage (amp stack, fog, lightning, Randy Rhoads' polka-dot V).
- Legendary guitars on a museum stand with a fact caption: Hendrix's Woodstock Strat, Brian May's Red Special, Van Halen's Frankenstrat, Willie Nelson's Trigger, B.B. King's Lucille, Elvis's leather-covered acoustic, Kurt Cobain's Mustang, Les Paul's The Log, Randy Rhoads' polka-dot V. Facts checked on Wikipedia; museum locations we couldn't confirm are left off the plaque.
- Slash's November Rain solo, kid-friendly: a top-hatted guitarist by a lone white church in the New Mexico desert. (The "threw his Les Paul off a cliff" story is a myth; the church was real and moved there for the video.)
- Lessons about metal get the metal stage; lessons naming a legend get that guitar.

**App icon:** Jaxx in his truck (all web sizes + iOS AppIcon).

**Other:** HTTPS now enforced on jaxxguitar.com (the certificate had never been issued; re-adding the custom domain fixed it). Service worker caches every app file.

**Tested 2026-10-07 (late):** every lesson (67) opened, stepped Next/Back and closed, and every library song (270) opened with Whole song played and Main part: 0 page errors. `npm run check` 139 chords, 0 problems; `npm run test:pitch` 99% of frames within 10 cents, 0 octave errors; `npm run test:chords` 133/136 strum changes counted.

## 2026-10-07 (night): guitar logo, guitar of the day, real proportions
- **Logo and app icon:** a Les Paul-style single-cut in the honey-amber flame-top finish made famous by Slash, with gold notes (`guitarLogo()` in js/scenes.js; no brand logo), in the header, on the splash and as the app icon.
- **Home stage:** a different legendary guitar on every visit (dealt so none repeats until all have shown): it drops onto its museum stand with a spin and sparkles, then sways under the spotlight, with its fact underneath.
- **Real proportions:** the character art is drawn to scale next to a ~4.8 m pickup: in the truck bed you see his head and ears over the side; at the wheel, his head in the window; the tennis ball is tennis-ball sized.
- **Second chord check:** see Hayden Keys STATUS (shared song data); Fade to Black's intro/outro moved to B minor.
- **TestFlight:** build 19 uploaded 2026-10-07.

## 2026-10-07 audit
**Bugs fixed**
- Sound kept playing after leaving a screen (strum loops, play-alongs, licks, ear-gym picks): new `stopAllSound()` in guitar-audio.js, called when a tab, lesson, card, song or practice section closes, and on Stop. Switching tabs now also cleans up the open lesson (it used to leave its loops, timers and the `jg-lesson-open` class running).
- Practice → Upload: "Guess the song" button showed literal `${icon(...)}` text; a second upload left the first song playing; picking the same file twice did nothing; `audio.play()` errors were unhandled.
- Daily review: unreachable (no button) and used old lesson ids, so Am/E/A/Dm never counted; its timer kept running after leaving. Now a "2-minute review" button on home after Lesson 1.
- Microphone: closing one listener (tuner) no longer switches iOS back to "playback" while another is still listening (ref-counted); double-tapping Start listening no longer opens two mic streams; friendly mic errors in the practice box.
- Silent cards: the one-minute challenge chord boxes and tab pages now play (tap a chord / "Hear it").
- Songs: "Main part (4 chords)" label (not always 4), two "Speed" rows renamed (Tempo).
- Service worker: settings.js added, cache bumped to v7.

**New:** left-handed (mirrored) fretboard and chord boxes (About & settings, and the Left-handed lesson; `js/settings.js`); Tuner tab tunes Standard, Drop D, DADGAD and Open G.

**Text:** developer wording removed (upload status messages, "basic-pitch", "vendored", TensorFlow), upload disclaimer and notes cut to one or two lines, Customise rows given labels, duplicated scale tips and tuning instructions removed, About rewritten, privacy network section split into a short list, em dashes replaced with hyphens in every file we own.

**Facts corrected:** November Rain (synth strings, not an orchestra; album year 1991; song is in B major), Torres (built his guitars in Seville; perfected, didn't invent, fan bracing), Les Paul (roadhouses), Prince 2004 (a stagehand caught him at the stage edge), A Dorian (pentatonic + B and F#), Frankenstrat (Strat-style body + Gibson pickup).

**For the other engineer (files not edited):** scenes.js LEGENDS: Elvis caption mixes up guitars (the leather-covered one is a 1955 Martin D-28; no source for "$175 / $8 trade-in"); Red Special caption says the guitar came from the mantel, only the neck did. songs-data.js: Vintersaga "Monica Törnell's breakthrough hit in 1984" (her breakthrough was 1972; Ted Ström wrote and first released it). songs-data.js and world-songs.js still have em dashes in user text. guitar-player.js Wait for me could use chord-detect.js for chords. More original licks per solo study (solo-licks.js) not done.

**Tested:** all 67 lessons (281 cards/pages) opened, sound buttons pressed, Next/Back/Close checked: 0 errors, 0 broken buttons, no sound after closing. All 270 library songs opened (autoplay), Whole song, Main part, back: 0 errors, all play (one first-song-after-load timing miss in the harness only). Tab-switch tests: no sound left playing. `npm run check` 0 problems; `test:pitch` 99.0%, 0 octave errors; `test:chords` 90.8% any-of-8, challenge counts unchanged.

## 2026-10-07 (late night): teacher and inspiration videos, Tip jar, App Store setup

**Videos**
- **Teacher videos** (`js/teach-videos.js`): "Watch a teacher" strips on pressing strings, tuning, first chords, strumming without a pick, changing chords, open-to-barre, barre chords and the capo, from reputable YouTube teachers, all checked with YouTube oEmbed.
- **Get inspired** (`js/inspire.js`, `js/inspire-data.js`): live performances for 30 songs (mostly advanced), plus 14 general picks on advanced lessons.
- **Song videos re-checked:** the artist's official acoustic version where one exists, otherwise the official live or music video.

**Tip jar (owner asked 2026-10-07)**
- A quiet, collapsed "Tip jar · optional" line at the bottom of the home screen (`js/tipjar.js`), iPhone/iPad app only. Three buttons (Thank you, Bravo, Encore) with Apple's localized prices.
- Native StoreKit 2 plugin restored (`ios/App/App/TipJarPlugin.swift`, registered in JGBridgeViewController).
- In-App Purchases created (consumable, 175 regions): `com.jaxxguitar.app.tip.small` US$1.00, `.medium` US$5.00, `.large` US$10.00. Each still needs a review screenshot (owner; file in `ios/screenshots/review/`).

**App Store Connect (filled in 2026-10-07)**
- Name "Jaxx Guitar: Lessons & Tuner", subtitle "Learn Easy Chords and Songs", keywords, promotional text, description, URLs, copyright, review notes, age rating; English (Australia) and English (UK) listings with extra keywords. Version set to manual release. App Privacy filled ("Data Not Collected"), not published.
- **Left for the owner:** screenshots (`ios/screenshots/app-store-v2/`) and IAP review screenshots; App Review contact; Content Rights; Publish App Privacy; Paid Applications Agreement, tax and banking; select build 20; Add for Review with the tips; submit when ready.
- **SEO:** title, description, Open Graph, structured data, Smart App Banner (6819445036), `robots.txt`, `sitemap.xml`; Search Ads plan in `ios/SEARCH_ADS_PLAN.md`.
- **Donor thank-you** (`js/thanks.js`): after a tip, Jaxx strums once, the sound hole glows and a warm heart floats out, his ears lift and tail wags, with three plucked notes. Bravo adds notes; Encore adds a spotlight, a bow with a paw on his chest, and confetti. Supporters get a gold heart by the logo, a gold bandana everywhere, and "Replay thank you".
- **Home screen:** the home card shows the November Rain cliff moment instead (redrawn `cliff()`: a top-hatted guitarist with a honey-amber Les Paul on a desert cliff at sunset, the white church far behind; one big string bend, then wind in the hair and coat). The legendary guitar of the day stays above it.
- **Fixed:** the first card in each library row was clipped by snap scrolling; the card art now mounts one shared SVG defs copy so it can't lose its colours when the header is hidden.
- **Screenshots:** `ios/screenshots/app-store-v2/` (6 iPhone 6.9", 6 iPad 13"); Tip jar review screenshot in `ios/screenshots/review/tip-jar.png`.
- **Tested (final):** all 270 library songs open, autoplay, Whole song and Main part all play: 0 problems. All lessons (387 cards/pages) stepped Next/Back/Close with sound checks: 0 errors, 0 broken buttons, no sound left playing. Every scene renders.
- **TestFlight:** build 20 (tip jar, thank-you, cliff home, videos) archived 2026-10-07; upload waits for the owner to sign in to Xcode again (Settings > Accounts), then run the export step.

## 2026-10-07 (late night): submitted for App Review
- **Submitted 2026-10-07** (owner asked): version 1.0 with build 20 plus the three tips (Thank you US$1, Bravo US$5, Encore US$10) in one review submission. Status: **Waiting for Review**. Release is set to **manual**, so after approval nothing goes live until the owner presses Release.
- **TestFlight:** build 20 uploaded and processed; the "Team" group gets every build automatically.
- **Store page:** 6 iPhone 6.9" and 6 iPad 13" screenshots from `ios/screenshots/app-store-v2/` uploaded (English U.S.; Australia and UK listings use the same). Each tip has its review screenshot.
- **Filled in:** App Review contact (same as the owner's other apps), review notes, Content Rights (uses third-party content: iTunes album art, YouTube embeds, chord progressions), App Privacy published as "Data Not Collected", export compliance (no non-exempt encryption).
- **Still for the owner:** Paid Applications Agreement, tax and banking must be active before tips can be sold; watch for App Review messages in App Store Connect; press Release after approval; Google Search Console verification and sitemap.

## 📝 Owner feedback, round 3 (2026-10-11)
**Supersedes the earlier "flip the fretboard" note:** keep the ORIGINAL orientation (thick low E at the **bottom**, thin high e on top) and explain it with a picture.

**Bugs**
- [x] Back doesn't go back to Lesson 1. **Fixed 2026-10-11:** Back on a lesson's first card/page now opens the last card of the previous lesson (e.g. 18/260 → Lesson 1's 17/260). Tested in Chrome.
- [x] Home page: tapping "Lessons" just spins the BB King guitar. **Fixed 2026-10-11:** the Lessons tab now opens the "All lessons" list and scrolls to it (it was folded up at the bottom of home, so the tab only re-dealt the guitar of the day).

**Fretboard orientation (tuner + every chord picture)**
- [x] **Done 2026-10-11** (fretboard.js board + chord diagrams, fret-highway.js lanes, guitar-art.js headstock/guitar, lesson text; new `viewerSvg()` head shadow under the Lesson 1 neck card and the tuner). Finger-strum picture left as is (a down strum goes thick → thin). Keep low E at the bottom, high e on top (as it was). Add a faint shadow of a head below the fretboard. Explain it as someone looking down at their guitar: their head is at the bottom of the screen and the neck is above it, so the thick E string (the top string on the guitar) is the one nearest them. Apply this to every chord too (A–G majors and minors).
- [ ] A cartoon of a guitarist in the style of *Once Upon a Time in Mexico* (a mariachi-style hero, not a likeness of Antonio Banderas; we can't use a real actor's face) looking down at the fretboard while tuning.

**Course order**
1. [ ] The 4 chords (G D Em C).
2. [ ] Then **all chords** (A–G, majors and minors).
3. [ ] Then all chords as **barre chords** (yes: one E-shape and one A-shape barre plays every major and minor chord up the neck).
4. [ ] Then all majors vs minors played together so users hear happy vs sad.
5. [ ] Then: "Stop! Too many chords. Let's use our 4 to play songs." Songs with the 4 chords.
6. [ ] Then the same songs with the 4 chords as barre chords.
7. [ ] After **every** lesson, teach songs.
- [ ] Add blues players: BB King and others (blues lesson + songs).
- [ ] Creep (Radiohead), plus Creed.
- [ ] Teach songs on electric vs acoustic vs bass.
- [ ] Ear training: pre-recorded G, Em, C, D at different speeds; users hear happy vs sad chords.
- [ ] Add the "Aerials" (System of a Down) barre-chord riff (chords only).

**New songs**
- [ ] B.B. King: The Thrill Is Gone. Santana (e.g. Smooth, Black Magic Woman, Oye Como Va, Maria Maria). Aerosmith: I Don't Want to Miss a Thing. Guns N' Roses: Don't Cry, November Rain (fix its chords). Scorpions: Still Loving You.

**Play-along animation**
- [ ] Replace the falling "tetris" blocks with an animated guitar: the fretboard lights up the chord shape and the strings ring as they're strummed (like the owner's reference video "guitar style.mp4" in ~/Downloads). Do it for all songs.

## 2026-10-11: Glory Box and I Don't Want to Talk About It
- **Glory Box** (Portishead, 1994): D# minor, one descending loop D#m → D#m/C# → Cm7b5 (B#ø7) → Bmaj7 all song (Hooktheory, Musicnotes), whole-song map incl. the guitar solo, official video (PortisheadVEVO 4qQyUi4zfDs).
- **I Don't Want to Talk About It** (Rod Stewart, 1977; written by Danny Whitten): Bb major; verse Bb Cm F, chorus Eb F Bb F/A Gm, chorus ending Cm F7sus4 Bbadd9 (Hooktheory); Jaxx uses F7 / Bb for the two chords its fretboard can't draw. Official video (esUHMBHJsn8). Guitar: capo 3, G shapes.
- Both in the song library of both apps (Rock & alternative row), album art from iTunes; maps marked "our best guide".
- **Fixed 2026-10-11:** 4 chords the fretboard couldn't draw (G7#5, Daug, Abaug, Eaug, in older song maps). Added movable **aug** and **7#5** shapes to both barre families in `js/guitar-theory.js` (E-shape aug `0 x 2 1 1 x`, 7#5 `0 x 0 1 1 x`; A-shape aug `x 0 3 2 2 x`, 7#5 `x 0 x 0 2 1`) plus open **Eaug** (0 3 2 1 1 0) and **Daug** (x x 0 3 3 2). Every chord in all 272 songs and their maps is now playable; `npm run check`: 141 chords, 0 problems.
- The aug / 7#5 chord fix is on the website but **not yet in a TestFlight build** (build 22 was uploaded just before it). Include it in the next build (23).

## 2026-10-11: today's songs in lessons and the library (iOS build 23)
- **Save Your Tears** (The Weeknd): library + first of the 3 songs after "More open chords" (C Am Em G, no capo).
- **I Don't Want to Talk About It** (Rod Stewart): first song after "The capo" (capo 3: G Am D).
- **Where Is My Mind?** (Pixies): now in the library (official PixiesOfficial video OJ62RzJkYUo) and first song after "Power chords" (capo 4: C Am E F; the band plays it as power chords).
- **Glory Box** (Portishead): song after "Jargon alert! Extra chords" (capo 6: Am Am/G F#m7b5 Fmaj7).
- Build 23 also includes the aug / 7#5 chord shapes fix.

## 2026-10-13: owner tweaks (website now; next TestFlight build, not in the build 23 under review)
- "You, looking down" picture redrawn: a small shadow of a 60s rock guitarist seen from behind (big round afro, red headband ties), about half the old size (`viewerSvg()` in js/guitar-art.js).
- Home "All lessons" list no longer shows "Before you start" (starts at Beginner).
- Lesson 1 card 1: "🐻 bear with us" (bear emoji before the word).
- **Beanie** (Chezile, 2024), 2026-10-13: added to the song library (Gm7 C7 Fmaj7 Dm7, key of F, official visualizer video). Website now; next TestFlight build.
- **iOS build 24** uploaded to TestFlight 2026-10-13 (everything up to this point; not the build under App Review).

## 2026-10-13: lit-up guitar play-along (iOS build 25)
- [x] **Falling "tetris" blocks replaced** (owner request, like the reference video "guitar style.mp4"): above the fretboard, a dark tab panel scrolls past a glowing green playhead (chords as chips with their strum arrow ↓/↑, single notes as fret numbers on their string, high e on top); on the fretboard, every ringing string glows orange from where it's pressed to the body and shimmers, with a glowing ring on the fret (`fb.glow()` in js/fretboard.js, js/fret-highway.js). Used by every play-along (lessons, songs, Practice). Tested: all 43 lessons stepped through (230 steps), songs play, 0 page errors.

## 2026-10-15: owner feedback (lessons, left-handed, strums)
- **Lessons tab** opens your next lesson; the course list ("All lessons" timeline) is removed from home.
- **Lesson 1 video**: one teacher video for all 4 chords: "Easy Guitar Chords - G, C, D, Em - Beginner Lesson" (Jackson Emmer's channel, tw09AanVXQo, embeddable) instead of two.
- **"Looking down the neck" picture**: over the shoulder of a bluesman (a generic silhouette, not a likeness): head bowed, his left hand on the neck stretching up toward the fretboard, the guitar body peeking out on his right, sized to him (`viewerSvg()`).
- **Left-handed**: a "↔ Left-handed? Flip it" button on every card with a fretboard or the guitar picture mirrors every fretboard, chord box and guitar picture for the whole course (the existing `setLefty` setting); "I'm left-handed!" now explains the three ways lefties learn (left-handed guitar like Paul McCartney, flipped and restrung like Jimi Hendrix, or playing right-handed).
- **Stuck cards fixed** (cards 4–5 and others): the next "tap the orange bubble" question used to appear above the answers, so the card looked stuck; it now always appears under the latest message, scrolls into view, and has a "Skip ›".
- **Strumming patterns** with ↓/↑ arrows over the beats (1 & 2 & 3 & 4 &) on every song card and song page, chosen by style (classic pop D DU UDU, rock/country, steady downs for metal, slow and simple for ballads, off-beat ups for reggae).
- Tested: all 43 lessons stepped through (230 steps), 0 page errors.
- **iOS build 26** uploaded to TestFlight 2026-10-15 with these changes.
- **Teacher videos (owner rule: over 1M views)**: Lesson 1 "How to play chords in the key of G (G, C, D, Em)" (Worship Tutorials, 2.2M); holding the guitar (JustinGuitar, 1.8M); strumming without a pick (JustinGuitar, 2.4M); beginner strumming patterns (Marty Music, 2.1M); changing chords (Andy Guitar, 1.1M); barre chords (swiftlessons, 3.9M); tuning (Fender, 1.0M). Capo video removed (none over 1M).
- **iOS build 27** uploaded to TestFlight 2026-10-15 (everything above).

## 2026-10-15 (evening): sound, left-handed everywhere, new "looking down" cartoon
- **Silent guitar fixed**: once sound had started, the app stopped listening for taps to wake it, so after YouTube, a call or the microphone (iOS pauses Web Audio) it stayed silent for the rest of the session. It now keeps listening, replaces a stuck ("interrupted") audio engine inside the next tap, and replays a note on a fresh engine if the old one won't wake (`freshAudioContext()` in js/guitar-audio.js).
- **Never stuck**: every card that asks you to do something has a "Skip ›".
- **Left-handed flip everywhere**: the "↔ Left-handed? Flip it" button is on every lesson card and page, every song page, Practice and the Tuner (the tuner's headstock mirrors too); one tap flips every fretboard, chord box and guitar picture (`flipButtonHtml()` / `wireFlip()` in js/settings.js).
- **"Looking down at your guitar" picture** redrawn as a clear cartoon over a guitar hero's shoulder (long dark hair, black embroidered jacket, warm acoustic guitar, sunny desert colours; seen from behind, not a likeness of anyone): his hand on the neck running up to the right, the other strumming over the sound hole, caption "This is you, looking down at your guitar: the thick low E string is the one nearest you".
- **iOS build 28** uploaded to TestFlight 2026-10-15 with these fixes.
- **iOS build 29** uploaded to TestFlight 2026-10-17 (includes the 2026-10-16 full lesson audit).

## 2026-10-17: "Before you start" reachable again (iOS build 30)
- The 10 "Before you start" lessons (get a guitar, tune it, parts, strings, fretboard, pressing a fret, which hand, holding it, picks…) were unreachable after the course list left home. Lesson 1's first card now has an optional "New to guitar? Start with the basics ›" link; it opens them in order (finishing one offers the next basics lesson, and the last one leads back to Lesson 1). Home still shows no course list.

## 2026-10-18: calm play-along view (replaces the scrolling dark tab panel)
- **Owner request**: the dark "tetris-like" panel racing across the top was hard to follow. Every play-along (lesson practice boxes, every song's Main part / Whole song, the Practice tab chord loop and scales, uploaded songs) now uses one calm view that never scrolls (`js/play-along-view.js`, driven by `js/guitar-player.js`; `js/fret-highway.js` removed).
- **Chords**: the chord's name (big) and "next: C" on the left, one row of strum arrows for that chord on the right (↓ · ↓ ↑ · ↑ ↓ ↑ with the count 1 & 2 & ... underneath; · = the hand swings but misses). The current arrow lights up and blinks in time. The fretboard shows the chord's shape (finger numbers, open ○ and muted ×), and the ringing strings glow, flashing on each strum. When the chord changes, shape, name and arrows change together. A chord held for more than a bar shows its bar's pattern once with "bar 2 of 3"; patterns with more than 4 strums show all of them (e.g. the 16-slot rasgueado).
- **Strum per song**: songs now default to their own style's pattern (`strumFor()` in js/lesson-songs.js: pop D·DU·UDU, rock/country, steady downs for metal, slow ballad, reggae off-beats), with D·DU·UDU and Downs as alternatives.
- **Single notes** (solos, riffs, melodies, scales, tab lessons): the fret number big, its string (coloured chip), the note name and "next: B string, fret 1"; a short tab strip of the next 8 notes as fret numbers on their strings (a page that turns over, not a scroll). On the fretboard: the current note's dot with its fret number and a glowing ring, its string glowing from the fret to the body while it rings, and the next note shown faintly.
- **Solos in songs**: a new "Solo licks" part plays our practice licks for the song's solo (Listen / Wait for me / Play in time); "Whole song" plays those licks as single notes in the solo sections and strums the rest. Licks are counted from the capo; song fretboards grow to 15-17 frets when a lick sits that high. The lick buttons under each solo also light up the notes on the fretboard.
- **Uploaded songs**: "Show: Chords + strums" (the detected chords with the classic pop strum on the detected beat) or "The tune (single notes)": the top line of the transcription, moved by octaves to sit in open position and placed at playable frets (lowest reasonable position, frets 0-12, hand kept in one 4-fret position; `js/fret-map.js`).
- **Wait for me** now waits at each new chord (any note of the chord, or a tap on a lit dot, moves it on; then it runs through that chord's strums while you strum) and at every single note, with the arrows / ring pulsing while it waits. Listen, Play in time (single notes), speed, loop, beat and microphone unchanged.
- Tested in headless Chrome: Country Roads (chords G Em D C change with the music, lit arrow advances 1 & 2 & ...), Enter Sandman whole song (reaches the solo, ring follows the lick), Comfortably Numb solo licks (listen + wait for me with a tap), Ode to Joy lesson, rasgueado / 3/4 / power-chord lessons, Practice chord loop and scales, an uploaded WAV in both views, left-handed landscape phone; all 77 lessons (396 steps, 116 practice boxes started) and all 275 playable songs (Main / Whole / Solo) opened with 0 page errors; `npm run check` 0 problems.
- **iOS build 31** uploaded to TestFlight 2026-10-18: the lessons/layout pass and the new calm play-along view (merged).
- **iOS build 32** uploaded to TestFlight 2026-10-18: arrows fit and sharp, right-handed default (one-time reset), Practice redesign, Godfather / Parisienne Walkways / Beat It / Man in the Mirror, Songsterr full-solo links.
- **iOS build 33** uploaded to TestFlight 2026-10-19: Every note view for uploads, and bar-by-bar Whole song for 272 songs with per-section strums (+ The tune for 15 public-domain pieces).

## 2026-10-25: learn from the greats
- New last page in Lesson 3 "Music has flavours: genres": learn from the greats, learn the details, then make it your own, with John Mayer explaining different styles of blues guitar (aPAzuIZ55Z0, Barstool's Backstage channel, 2.3M views, embeddable). Not built into iOS yet.
- **iOS build 35** uploaded to TestFlight 2026-10-25: learn-from-the-greats page (John Mayer).

## 2026-10-26: Back stays in one place, Skip this lesson
- **Back kept moving:** card lessons hid the app header (Back at the very top) while page lessons kept the header and scrolled the panel into view (Back lower down), so pressing Back across lessons made it jump. Now every lesson uses the same full-screen layout (`jg-lesson-open`, scroll to top) and the top bar sticks below the phone's safe area, so Back stays at the same spot (tested at phone width: 9px from the top on card and page lessons, also after scrolling) and pressing it repeatedly walks back card by card to Lesson 1.
- **Skip this lesson ›** at the bottom of every lesson (card and page lessons) opens the next lesson on the same path (not marked complete).
- Tested in headless Chrome (skip forward 6 lessons, back to Lesson 1, skip again). Cache bumped.
- **iOS build 36** uploaded to TestFlight 2026-10-26: Back stays in one place, Skip this lesson.

## 2026-10-26: sound dying after a few lessons (both apps), real fix attempt
- **Owner report:** the sound stops after a few lessons, every time, in Hayden and Jaxx.
- **Likely cause:** iOS changes the audio mode whenever the microphone turns on or off (Wait for me, chord listening, tuner), when a YouTube video plays (in the app or in the YouTube app) and after calls. Afterwards WebKit can leave the Web Audio engine reporting "running" while it is actually silent (its clock stops). The app only replaced engines that iOS reported as "interrupted" or "closed", so a silent "running" engine was never replaced and sound stayed dead until the app restarted.
- **Fix:** the microphone code marks the sound "dirty" every time it switches the audio mode; tapping a video and coming back to the app do the same; and a running engine whose clock stops advancing counts as stuck. On the next tap (inside the tap, where iOS allows a new engine to start) a fresh engine replaces it (at most once every 1.5 s; Hayden also reloads the piano samples into it).
- **Tested:** in desktop Chrome, healthy taps keep the same engine (no false alarms), a dirty flag swaps in a fresh running engine that plays. The real iOS behaviour can only be confirmed on a phone: please test several lessons in a row with Wait for me / the microphone and a video.
- **iOS build 37** uploaded to TestFlight 2026-10-26: sound recovery fix (silent engine after mic/video/app switches).

## 2026-10-26 (later): readable cards, lesson order, fewer fun facts, looking-down picture
- **Text squeezed to half the screen:** the scene picture beside each chat bubble is hidden; bubbles use the full width.
- **"Left-handed? Flip it" only where relevant:** on card and page lessons it now shows only when there's a fretboard, chord, guitar, viewer or strum picture (e.g. not on "You don't need an expensive guitar").
- **Tables in lessons** (guitar types, etc.) are shown as chat-style cards, one per row, built at render time from the existing tables.
- **"Looking down" picture redrawn:** a perspective view down the neck: the thin high e is furthest away (top, small), the thick low E closest to you (bottom, big), strings light up one by one from E to e; card text says the same. Mirrored for left-handed view.
- **Lesson order:** finishing a lesson now goes to the next lesson on the same path (not the first unfinished lesson anywhere, which jumped back to skipped lessons). The optional "Before you start" basics run in order (Basics 1/10 … 10/10, shown in the counter) and then into Lesson 1 (1/227). Tested end to end at phone width.
- **Fun facts:** the "Did you know?" pop-up showed on about half of all celebrations (roughly every other card) and a guitar-legend fact was attached to random cards. Now one pop-up every 12 celebrations and at most one legend fact every 12 cards.
- **iOS build 38** uploaded to TestFlight 2026-10-26: full-width cards, flip only where relevant, chat-style tables, looking-down picture, in-order lessons, fewer fun facts.

## 2026-10-26: fun animations merged
- Legend tribute scenes, string shimmer when tapped, beagle micro-moves (PR #1 from 15 Oct, brought up to date with main, tested in a browser: page and lessons load with no errors). Quick, transform/opacity only, off under reduced motion.
- **iOS build 39** uploaded to TestFlight 2026-10-26: fun animations.

## 2026-10-28: App Review fixes
- Rejected 27 Oct (2.3.7 name had "Free"; 2.1 crash or IAP not found; 1.5 support URL for Hayden). Added camera + photo library permission texts (iOS crashes when the upload's "Take video" opens the camera without one: Jaxx had none), a real support page at /support.html (contact support@astryks.com, FAQ incl. where the Tip jar is) linked in the footer.
- **iOS build 40** uploaded to TestFlight 2026-10-28 with these fixes, for resubmission.
- **App Store Connect (28 Oct):** name changed (Hayden Keys: Piano Lessons / Jaxx Guitar: Lessons & Tuner) in all 4 English localizations, support URL set to /support.html, promotional text without "Free" (Jaxx), tip jar steps added to the App Review notes, latest build attached, reply sent to App Review. Owner accepted the updated Developer Program License Agreement and Paid Applications Schedule; version re-added with Update Review and **resubmitted 2026-10-28, status Waiting for Review** (with the 3 tips).
