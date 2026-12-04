# SPEC — ICSCSD 2027 site, rebuilt in React

Reference site: https://vit.edu/ICSCSD2027/index.php (pages `index.php`, `callpaper.php`)
Goal: same pages, same sections, same order, same wording — rebuilt as a React (Vite) app.
Nothing is dropped; commented-out blocks in the original PHP stay commented out (kept as
`// removed in the original` comments in `src/data/conference.js`), not deleted.

**Conference name (changed on request, 2026-12-04):** the site shows
"International Conference on Engineering Innovation for Sustainable Development (ICEISD 2027)".
The reference site's name was "International Conference on Smart Computing for Sustainable
Development (ICSCSD 2027)"; the acronym ICEISD is derived from the new name, and only the name
and its acronym were swapped — the rest of the reference wording (including "smart computing"
in descriptive sentences) is unchanged.

**Home text (replaced on request, 2026-12-04):** the organiser supplied their own copy for the
Home page, so ABOUT THE CONFERENCE (3 paragraphs), ABOUT THE UNIVERSITY (2 paragraphs — the panel
heading was "ABOUT THE INSTITUTE") and the four IMPORTANT DATES rows now use their wording exactly;
the dates carry no ordinal suffix, so they are plain text with no `<sup>`. The reference site's
paragraphs about VIT Pune and the "smart computing" scope are gone from the working tree (they
remain in git history). The dates panel's intro line and its closing "Ensure timely submission…"
note were **kept** — the organiser's list did not mention them; say so to drop either.

**Tracks (replaced on request, 2026-12-04):** the nine reference-site tracks were swapped for the
five themes the new Home text names — Healthcare, Semiconductor Technology, Smart Cities, Intelligent
Manufacturing, Environment. Their bullets reuse the reference page's wording wherever it belongs to a
theme; the four Semiconductor Technology bullets are **drafted** (flagged in the data file) because
nothing on the reference page covers that theme. The reference page's "smart computing" clause in the
Call For Papers intro was changed to "engineering". The full old list, including the bullets that fit
no theme (IoT/edge/cloud, blockchain & cybersecurity, data centres, 6G, disaster management,
explainable AI) and the "Technologiesy" typo, is in `src/data/archive/`.

## 1. Overview and users
- Users: researchers/academicians looking for the conference scope, deadlines, tracks;
  and the conference organisers who edit the text.
- Two routes only, matching the two PHP pages:
  - `#/` → Home
  - `#/call-for-papers` → Call For Papers
- Router: tiny built-in hash router (`src/App.jsx`, ~20 lines) so the clone needs no extra
  dependency and works from any sub-folder, like the original `/ICSCSD2027/` path.

## 2. Sections and layout (same order as the original)
Both pages share the shell:

The shell gained a utility strip (from `dypiu.ac.in`) and lost its centring; every section the
original has is still here, in this order:

| # | Section | Original markup | React component | Current proportions |
|---|---------|-----------------|-----------------|-------------|
| 0 | Maroon utility strip: institute left, tagline right | *(not in the original)* | `Header.jsx` fragment | full width, ~36px, inside the container |
| 1 | Masthead: deep-maroon banner — logo card, hairline, title only (the "(ICEISD 2027)" pill was **removed on request, 2026-12-04**) | `section.top-header` | `Header.jsx` | flex row, logo 84px tall (max 260px wide) on a white plate, 1px vertical hairline, then the title block (flexible) |
| 2 | Navbar, 2 links, white, sticky | `nav.custom-navbar` | `Navbar.jsx` | left-aligned row, `var(--s3)` gap, 2px maroon underline on the active page |
| 3 | Scrolling "Conference Dates" strip | `<marquee bgcolor="white">` | `Marquee.jsx` | full screen width, no side padding, maroon wash, ~42px; band > clip window > animated track |
| 4 | Page title with a hairline under it | `.section-title` | `SectionTitle.jsx` | inside the container, serif, plain text (the 16px brass glyph before it was **removed on request, 2026-12-04**) |
| 5 | Panels (see below) | `.panel` + `.panel-heading` | `Panel.jsx` | full width of the container |
| 6 | ~~Footer "Powered by …"~~ — **removed on request, 2026-12-04** | `footer.w3-gray` | *(moved to `components/archive-2026-12-04/Footer.jsx`)* | — |
| 7 | "To the top" floating button | `a.w3-button.w3-black` | `BackToTop.jsx` | bottom-right, fixed, appears after 300px |

Home: ABOUT THE CONFERENCE (3 paragraphs) → ABOUT THE UNIVERSITY (2 paragraphs) →
IMPORTANT DATES (intro line + 4 dated items + the closing note), laid out as `.layout-sidebar` — a
`minmax(0,1fr) 320px` grid where the two articles run down the left column and IMPORTANT DATES
is a `position: sticky` `<aside>` (`grid-row: 1 / span 3`) on the right. Below 1000px the grid
is one column and the aside drops back into reading order (its place in the markup), so no
content is ever reordered for a screen reader.
Call For Papers: CONFERENCE TRACKS & TOPICS → intro paragraph → Conference Tracks →
Track 1 … Track 5 — Healthcare, Semiconductor Technology, Smart Cities, Intelligent Manufacturing,
Environment (the organiser's five themes, 2026-12-04; their topics are the reference site's bullets
that belong to each theme), as `.track-grid` — `repeat(2, minmax(0,1fr))`, one card per track,
single column below 860px. The reference site's nine tracks (and the bullets that fit no theme) are
kept in `src/data/archive/conference-before-five-themes-2026-12-04.js`.

Container: `max-width: 1160px; margin: 0 auto; padding: 0 var(--s3)` (`var(--s2)` below 600px).
Masthead on tablet/phone (<900px): column, left-aligned (was centred in the original; left
alignment is what the rest of the page now follows), and the 1px divider lies flat across
under the logo card instead of standing between the two columns.

The banner carries the conference name and its acronym only. The university's name is **not**
repeated there — it is in the utility strip above and inside the logo lockup, so the banner
would otherwise have said it three times. The optional `instituteNote` line (empty in the data
today) still renders above the title if an affiliation line is ever added.

## 3. Colour palette (quiet academic: university maroon + one brass + warm greys)
Two rounds of restyling happened after the first clone: first onto the colours of the D Y Patil
logo, then onto `dypiu.ac.in`'s maroon, and finally ("more professional and decent") down to
**one accent + one metal + greys**. The five-colour rainbow is gone; gradients, coloured bars
and lift-on-hover are gone too. The earlier sheets are kept in
`src/styles/archive-2026-12-04/` for reference.

| Token | Hex | Used for |
|-------|-----|----------|
| `--maroon` | `#7e0a2c` | utility strip, all headings, active nav underline, links, "to the top" |
| `--maroon-deep` | `#5c0a1c` | hovers, the masthead banner |
| `--maroon-wash` | `#faf3f5` | panel heading bar, marquee strip, empty state |
| `--brass` | `#8a6d1f` | small accents only: list bullets, "Track N" pill (the panel/heading glyphs that also used it were removed 2026-12-04) |
| `--brass-wash` | `#fdf7ec` | the one tinted callout (dates note, Track pill) |
| `--ink` / `--muted` | `#1f2328` / `#5b636d` | body text / labels and secondary text |
| `--bg` / `--paper` | `#f5f6f7` / `#ffffff` | page behind the cards / cards |
| `--line` / `--line-brand` | `#dfe3e8` / `rgba(126,10,44,.16)` | hairlines everywhere / maroon hairline |
| `--on-dark` / `--on-dark-muted` | `#ffffff` / `rgba(255,255,255,.78)` | text on the maroon surfaces (utility strip, masthead) |
| `--hairline-dark` | `rgba(255,255,255,.22)` | the masthead divider (it also outlined the acronym pill until 2026-12-04) |
| `--brass-on-dark` | `#e8c47f` | brass in its light form — 8.4:1 on `#5c0a1c`, where the body-text brass `#8a6d1f` is only 1.6:1 |

`--brass` was darkened from `#9a7b24` (4.0:1 on white) to `#8a6d1f` (4.9:1) so the brass text
passes AA; it is now the "Track N" chip's text colour. **No coloured bars at all** — the masthead's
3px brass rule, the track cards' 3px brass left edge, the footer's brass top rule and the panels'
2px maroon top rule were each removed on request. Separation now comes from 1px hairlines and the
tinted heading bar only. (The maroon masthead band is a surface the original site had too, not a
decorative bar: it carries no rule of its own — one hairline inside the banner divides the host's
logo from the conference statement.)

## 4. Typography
- Headings: `"Source Serif 4"` (academic serif, weight 600, `text-wrap: balance`).
  Body: `"Inter"`, 1rem / 1.7; paragraphs 0.9375rem / 1.8, justified inside panels
  (left-aligned below 600px, where justification breaks).
- Sizes (rem): hero title 1.875 (serif, cream on maroon) · affiliation note 0.875/400 muted-white
  (only when set in the data)
  · nav link 0.8125/600 uppercase +0.08em
  · marquee 0.875/600 · section title 1.125 (serif) · panel title 1.0625 (serif)
  · track label pill 0.6875/700 uppercase +0.12em · track title 1.0625 (serif) · dates label
  0.75 uppercase, value 600 with `tabular-nums`.

## 5. Components and states
- `Header` (utility strip + masthead) — the strip is `--maroon`, the banner below it
  `--maroon-deep`, so the two read as one unit and the white nav bar under them is a clean edge.
  The logo is a white-background lockup with dark-blue text, so on maroon it sits on a deliberate
  white plate (`--paper`, 8px radius, soft shadow) rather than floating unstyled; it keeps its own
  colours. The banner's only ornament is the 1px hairline that divides the logo from the title;
  `--brass-on-dark` is left to the two styles kept from the original (`.conf-date` and the button
  hover), neither of which renders today — the light-brass acronym pill that used to carry it was
  removed on request, 2026-12-04 (`styles/archive-2026-12-04/layout-acronym-pill.css`).
  The (commented-out on the original) schedule / inauguration button styles are
  kept and re-tuned for the dark banner: white-on-maroon filled, hairline-outline ghost,
  `--brass-on-dark` on hover.
- `Navbar` — link: `--ink`, 0.8125rem uppercase +0.08em; hover → `--maroon` + a faint maroon
  underline; **active route**: `--maroon` + a solid 2px maroon underline; the bar is sticky
  (`top: 0`, `z-index: 100`).
- `Panel` — white card, 1px `--line` all round (no coloured top rule), `--maroon-wash` heading
  bar with a plain serif maroon title — the small brass glyph that used to sit before it was
  removed on request, 2026-12-04 (`components/archive-2026-12-04/Panel-with-icons.jsx`).
  **No lift on hover** (that was the loudest thing
  about the old design); hover states exist only where they mean something — the track cards
  take a maroon-tinted border and a shadow.
- `Track card` — brass "Track N" pill (the only tinted chip on the page), serif maroon subject,
  hairline, then the four topics as a list with brass bullet markers.
- `SectionTitle` — serif maroon, 1px `--line` bottom rule (the animated gradient underline is
  gone, and so is the 16px brass glyph before the page name — removed on request, 2026-12-04;
  `components/archive-2026-12-04/SectionTitle-with-icons.jsx`). Plain text, so the row is no
  longer a flex container.
- `Dates aside` — ledger rows: uppercase label left, tabular-figure maroon date right, 1px
  hairline between rows; the closing line is the one brass-wash callout.
- `Marquee` — CSS keyframe scroll (no deprecated `<marquee>` tag), paused on hover and on
  keyboard focus inside it. Three layers: the band (colour) > the clip window (full screen
  width, `overflow: hidden`, no horizontal padding, so the text is cut exactly at the band's
  own edges) > the track (two identical copies, `translateX(-50%)` = exactly one copy, so the
  loop never jumps). The sentence is repeated as many times as the window needs
  (`ceil(windowWidth / itemWidth)`, measured on mount and by a `ResizeObserver`), so the strip
  is never part-empty; the duration comes from the measured copy width at a fixed 35px/s
  (`--marquee-duration`) so filling the width does not speed the text up. No bullet/dot
  separators between the repeats — just the sentence's own trailing space.
  `prefers-reduced-motion` → one still, centred sentence (the second copy is hidden).
- `ScrollFade` — hidden + 12px down, revealed by an `IntersectionObserver` once, over 0.5s, at
  thresholds `[0, 0.2]` — 20% visibility alone is unreachable for a block much taller than the
  viewport (the tracks panel on a phone is ~5 screens), so `0` is there to fire as soon as any
  part of it enters. Reduced motion → shown immediately.
- `BackToTop` — real `<button>`; visible only after 300px of scroll (original was always visible
  in flow; fixed position is the craft fix). The organiser asked for a smaller one, then for
  **the arrow alone with no text**, then for **the arrow inside a white round circle**, then for
  **"a normal arrow"** — so the mark is no longer the solid block glyph but a plain stroked one
  (a shaft and an open V head, 2px round-capped stroke; `Icon.jsx` keeps solid marks in `PATHS`
  and line marks in `STROKES`)
  (2026-12-04): a 39px white disc — 18px arrow inside 10px padding, 1px `--line-brand`
  edge and a soft shadow so a white circle still keeps its edge on the white page — 16px from the
  corner. Hover inverts it (maroon disc, white arrow). The words are not lost — they are the
  button's `aria-label` and `title` ("To the top"), so it is still announced and shows a tooltip.
  Its focus ring stays **maroon** (`base.css`): the disc is white, so the white ring the other
  maroon surfaces use would vanish into it. `.to-top .icon` needs `color: inherit` —
  it is the only SVG mark the site still renders (`Icon.jsx` now holds just this one `STROKES`
  entry; the four solid heading marks it used to share the file with are in
  `components/archive-2026-12-04/Icon-with-solid-marks.jsx`), and a fixed brass would nearly
  disappear on the maroon hover; the arrow is maroon on the white disc and white on the maroon
  one.
- `Empty / error` — tracks list and dates list come from data files: an empty array renders an
  `.empty-state` ("Tracks will be announced soon.") — dashed maroon hairline, italic, centred —
  instead of a blank gap. Missing logo image → alt text only.
- Focus: one 2px `--maroon` ring with 2px offset on light surfaces (and on the white "to the top"
  disc, at 3px offset), white on the maroon strip and masthead; a `.skip-link` appears as
  the first tab stop.

## 6. Behaviour and data
- All text lives in `src/data/conference.js` (site meta, nav, about paragraphs, important
  dates, tracks) so organisers edit one file, no JSX.
- No network calls, no backend. Images: `public/images/dypt-logo.png` (institute logo, in the
  masthead), `public/images/dypt-emblem.png` (tab icon), `public/images/EPC-logo.png`.
  `public/images/vit-logo.png` is left over from the reference site and is no longer referenced.
- **Tab title and favicon (on request, 2026-12-04).** `index.html` sets `<title>IEEE Conference</title>`
  — the organiser's words; the long conference name is still what the masthead shows. The tab icon is
  the college emblem, not the full logo: `dypt-logo.png` is a 1312×641 lockup and squashes to an
  unreadable blob at 16px, so `scripts/make-favicon.py` (PIL) flattens the transparent PNG onto white,
  finds the mark by its green/orange pixels (the wordmark to its right is blue only, so it is excluded),
  crops that box +10% and centres it on a square white plate at 256px — which also covers
  `apple-touch-icon`. Regenerate with `python -I scripts/make-favicon.py`.
- **Footer removed on request (2026-12-04).** The original's "Powered by …" strip (link to
  `https://www.edupluscampus.com/` + the EPC logo) is gone from both pages; `Footer.jsx` and its
  `.site-footer` styles are kept in `src/components/archive-2026-12-04/` and
  `src/styles/archive-2026-12-04/`, and `site.poweredBy` is left in `conference.js` in case it is
  wanted back. `public/images/EPC-logo.png` is now unreferenced.
- Deliberately not cloned: the Google Translate widget (third-party script, needs its own
  key/terms) and the broken `text-align: centre` typo. Both noted in the final summary.

## 7. Edge cases
- Long track titles at 375px: the "Track N" pill and the title both wrap, bullets never
  overflow (`overflow-wrap: break-word` on the title and every topic).
- Nav at <768px: 0.75rem links, tighter gap; wraps to two lines, never scrolls sideways.
- Masthead title: 1.625rem ≤900px, 1.375rem ≤768px; the logo shrinks to 68px (plate 8px 12px);
  the divider turns horizontal at ≤900px so it never becomes a stray vertical stub. The title is
  the only text in the banner now, so nothing else has to scale with it.
- Panel paragraphs stop being justified below 600px (justification leaves rivers in a narrow
  column), and the sidebar/track grids collapse before that.
- Route not found → falls back to Home, same as the original's single landing page.
- Superscripts (`15th`, `25th`) kept as real `<sup>` via a small `<Ord/>` helper, not unicode hacks.

## 8. Acceptance checklist
1. `npm install && npm run dev` serves without console errors.
2. Masthead: maroon utility strip, then the deep-maroon banner — D Y Patil logo on a white
   plate at the left, 1px vertical hairline, cream serif title and nothing else (no "(ICEISD 2027)"
   pill since 2026-12-04), the university's name not repeated in the banner — then the white
   sticky nav and the date strip. No gradient, no coloured bar.
3. Navbar shows exactly Home, Call For Papers; both navigate; active one is underlined.
4. Home shows ABOUT THE CONFERENCE (3 paras), ABOUT THE UNIVERSITY (2 paras),
   IMPORTANT DATES (intro + 4 dated items + closing line) — the organiser's wording of
   2026-12-04, same order, nothing reworded.
5. Call For Papers shows CONFERENCE TRACKS & TOPICS + intro + the five theme tracks (Healthcare,
   Semiconductor Technology, Smart Cities, Intelligent Manufacturing, Environment) with their topics.
6. No "Powered by" footer on either page; the page ends on the grey background with the usual
   `--s5` space below the last panel, and "To the top" returns to the hero.
7. Panels fade in on scroll (12px, 0.5s); the dates aside stays sticky beside the articles on a
   wide screen and joins the reading order below 1000px.
8. No horizontal overflow at 1200 / 768 / 375 px; tracks are two-up above 860px, one-up below.
9. Keyboard: every link and button reachable, focus ring visible.
10. `npm run build` succeeds and `dist/` opens from a sub-folder (`base: './'`).
11. Only the §3 palette is used — no colour left over from the original site or from the earlier
    logo-palette pass, **no coloured bars** (hairlines only; the maroon banner surface the original
    had is kept), and every text/background pair clears 4.5:1 — on the dark surfaces
    through `--brass-on-dark` / `--on-dark-muted` (checked with the layout audit).
12. The browser tab reads "IEEE Conference" and shows the college emblem (square, no wordmark,
    nothing clipped) — `/images/dypt-emblem.png` returns 200 from the dev server and the file is
    copied into `dist/images/` by the build.
13. No emoji and no heading pictograms anywhere: `python -I scripts/find-emoji.py` reports
    `clean: no emoji/symbol characters` over the whole project, and `Icon` is used by
    `BackToTop.jsx` only, so every heading on both pages is plain text. (The site never contained
    emoji — what looked like them was the set of small SVG marks beside headings, removed on
    request, 2026-12-04.)
