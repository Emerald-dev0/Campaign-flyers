# FATHER FIGURE — Campaign Graphics Suite

Complete coded campaign graphics for **FATHER FIGURE**, candidate for
**Assistant General Secretary**, NACOS, Faculty of Computing,
Obafemi Awolowo University (2026).

Five pieces, one design system, every element coded in HTML + CSS.
No design templates were used.

---

## Deliverables

| # | Piece | Format | File |
|---|-------|--------|------|
| 01 | Declaration of Intent (flagship) | 1080 × 1350 → 2160 × 2700 | `campaign/01-declaration-intent/` |
| 02 | A Letter to NACOSites | 1080 × 1350 → 2160 × 2700 | `campaign/02-letter-to-nacosites/` |
| 03 | The Five Priorities | 1080 × 1350 → 2160 × 2700 | `campaign/03-my-priorities/` |
| 04 | The Office (statement) | 1080 × 1350 → 2160 × 2700 | `campaign/04-the-office/` |
| 05 | Wide cover / banner | 1600 × 900 → 3200 × 1800 | `campaign/05-wide/` |

- **Source** — `campaign/` (each piece: `index.html`, `style.css`, `export/`)
- **High-res PNGs** — inside each piece's `export/`, at 2× device pixel ratio
- **Contact sheet** — `campaign/00-contact-sheet.png`
- **ZIP package** — build it in one command (kept out of git as build output):

  ```bash
  cd campaign && zip -rq ../dist/father-figure-campaign-suite.zip \
    00-contact-sheet.png 0*-*/ assets README.md tools
  ```
- **Shared system** — `campaign/assets/` (design tokens, 8 woff2 fonts, crests, graded portraits)

Full documentation, render instructions and the editing guide are in
[`campaign/README.md`](campaign/README.md).

---

## Design approach

**Not a template.** The set alternates two deliberate registers:

- **Plum-ink statement pieces** (01, 04, 05) — deep aubergine ground, a single
  graded portrait dissolved into the page with a CSS mask, copper accent.
- **Bone documentary pieces** (02, 03) — paper ground, ruled typographic
  structure, forest and vermilion duotones.

**Typography as the design.** Fraunces at optical size 144 for display
(set at weight ~310–380 so the high-contrast serif does the work),
Newsreader for reading text, Archivo for labels, IBM Plex Mono for
file metadata. One accent colour per piece. No gradients used decoratively,
no stock shapes, no drop-shadow furniture.

**The portrait.** One supplied photograph, four luminance-only duotone grades
(silver-plum, forest, vermilion, noir), each cut out on transparency and
dissolved into its ground so the candidate sits *in* the page rather than on it.
The candidate remains the only human focal point in every frame.

**The writing.** Copy is edited per piece rather than crammed: the declaration
carries the formal statement and the five priorities; the letter carries the
prose; the priorities piece carries the index; the statement piece carries one
sentence. Nothing repeats at the same volume twice.

---

## Rendering

Open any `index.html` behind a local server (`python3 -m http.server`), or use
the included harness:

```bash
cd campaign
node tools/serve.mjs                                   # :4321
node tools/shot3x.mjs /01-declaration-intent/index.html out.png 1080 1350 2
```

Browser-compatible for Rasterly, headless Chrome, or any HTML-to-image pipeline:
all text is live, all assets are relative, all fonts are bundled (SIL OFL).

---

## Verified

Each PNG was rendered from this source, then the archive was unzipped to a clean
directory and re-rendered to confirm it is fully self-contained — no missing
fonts, no broken crests, no external requests.
