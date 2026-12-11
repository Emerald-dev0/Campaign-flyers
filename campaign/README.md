# FATHER FIGURE — Campaign Graphics Suite
### Assistant General Secretary · NACOS, Faculty of Computing · Obafemi Awolowo University · 2026

Five coded graphics, one design system. Every piece is HTML + CSS + JS-free markup
that renders in any modern browser (Chrome, and therefore Rasterly, HTML-to-image
tools, or a plain headless screenshot).

---

## The set

| # | Folder | Format | Role in the campaign |
|---|--------|--------|----------------------|
| 01 | `01-declaration-intent` | 1080 × 1350 (4:5) | The flagship announcement — the declaration, the five priorities, the nameplate |
| 02 | `02-letter-to-nacosites` | 1080 × 1350 (4:5) | The letter itself, as a document: heading block, body column, commitments table |
| 03 | `03-my-priorities` | 1080 × 1350 (4:5) | The priorities index, set as a printed table against a vermilion duotone portrait |
| 04 | `04-the-office` | 1080 × 1350 (4:5) | The statement poster — one line, one face, maximum silence |
| 05 | `05-wide` | 1600 × 900 (16:9) | The wide cover / banner for page headers and group covers |

Each folder contains:

```
index.html        the artwork
style.css         all layout for that piece
export/*.png      the finished render at 2× (see below)
```

Shared by all five, in `assets/`:

```
assets/css/base.css     design tokens, type roles, grain, crest lockup, foil slash
assets/fonts/*.woff2    Fraunces, Newsreader, Archivo, Archivo Narrow, IBM Plex Mono
assets/img/*.png        crests (NACOS / OAU, in bone, forest, ink, white) and the graded portraits
```

---

## Rendering

Open any `index.html` from a local server (fonts and images are relative, so a
`file://` open may be blocked by CORS on some browsers):

```bash
cd campaign
python3 -m http.server 8080
# then visit http://localhost:8080/01-declaration-intent/
```

To export, screenshot the `.canvas` element at **2×** device pixel ratio:

```bash
# with a headless Chrome / puppeteer script
# viewport 1080×1350, deviceScaleFactor 2  →  2160×2700 PNG
# viewport 1600×900,  deviceScaleFactor 2  →  3200×1800 PNG
```

The renders in `export/` were produced this way. Nothing is baked into an image:
all type is live text, so copy edits are a matter of changing the HTML.

---

## The system

**Ground.** Two worlds, deliberately: a deep plum-ink (`#150a1c` → `#0e0612`) for
the statement pieces, and bone paper (`#f7f1e3` → `#eae0cd`) for the documentary
pieces. The alternation is the rhythm of the set.

**Type.** Fraunces for display (optical size 144, weight ~310–380 — the high-contrast
serif does the shouting so nothing else has to). Newsreader for reading text.
Archivo for labels in small caps. IBM Plex Mono for references, seat numbers, and
file metadata. Nothing decorative.

**Accent.** A single copper (`#c99a63`), used only for the slash in "FATHER FIGURE\",
rule tops, and the italic word. On 03, that role is taken by vermilion (`#a2432a`)
to match its duotone plate.

**Portrait treatment.** One photograph, four grades, all derived from
`assets/src/portrait-source.jpg` by a luminance-only duotone ramp + a hand-shaped
alpha edge:

| File | Grade | Used by |
|------|-------|---------|
| `figure-silver.png` | silver-plum | 01, 05 |
| `figure-letter.png` | forest-green | 02 |
| `figure-vermilion.png` | burnt orange | 03 |
| `figure-noir-crop.png` | neutral noir, tight crop | 04 |

Each is cut out on transparent alpha and dissolved into its ground with a CSS mask,
so it sits in the page rather than on it.

**Craft details.** 1px hairlines at 20–30% opacity, hand-drawn corner registration
marks, a fine film grain overlay (`soft-light`, 7%), and a consistent 64–72px margin
system.

---

## Editing

- **Copy** → edit the text nodes in `index.html`. Line breaks in the big headlines are
  intentional; keep the `<br>` positions unless you re-measure.
- **Colour** → tokens live at the top of `assets/css/base.css` (`--ground`, `--bone`,
  `--copper`, …). The bone pieces override their own ground in their local `style.css`.
- **Portrait** → swap the `<img src>` for another graded PNG, or regenerate a grade
  from `assets/src/portrait-source.jpg`. Keep the cut-out alpha if you want the edge
  dissolve to keep working.
- **Format** → each `.canvas` has a fixed `width` / `height` in px at the top of its
  `style.css`. Change both to re-proportion; the internal layout is absolutely
  positioned from the edges, so it will hold.

---

## Files in this package

```
00-contact-sheet.png    the whole set, one image
01-declaration-intent/  index.html  style.css  export/
02-letter-to-nacosites/ index.html  style.css  export/
03-my-priorities/       index.html  style.css  export/
04-the-office/          index.html  style.css  export/
05-wide/                index.html  style.css  export/
assets/css/base.css
assets/fonts/           8 × woff2
assets/src/             portrait-source.jpg (the supplied photograph)
assets/img/             8 × crest (bone / forest / ink / white), 4 × graded portrait
tools/                  serve.mjs + shot3x.mjs — the exact render loop used for export/
README.md
```

## Exporting from this folder

`tools/` contains the render harness used to produce every PNG in `export/`:

```bash
npm i puppeteer-core          # one-time; or point CHROME at an existing Chromium
node tools/serve.mjs          # serves this folder on :4321

# 4:5 pieces  → 2160 × 2700
node tools/shot3x.mjs /01-declaration-intent/index.html out/01.png 1080 1350 2
node tools/shot3x.mjs /02-letter-to-nacosites/index.html out/02.png 1080 1350 2
node tools/shot3x.mjs /03-my-priorities/index.html      out/03.png 1080 1350 2
node tools/shot3x.mjs /04-the-office/index.html         out/04.png 1080 1350 2

# 16:9 banner → 3200 × 1800
node tools/shot3x.mjs /05-wide/index.html                out/05.png 1600 900 2
```

`shot3x.mjs` waits for webfonts and network idle before capturing, so the output
is identical to the shipped renders.

---

## Verified

Every PNG in this package was rendered from this exact source and then re-rendered
from a fresh unzip of the archive to confirm the package is self-contained: no
missing fonts, no broken crests, no external requests.

All fonts are open-licensed (SIL OFL) and included, so the artwork renders
identically offline and on any machine handed this folder.
