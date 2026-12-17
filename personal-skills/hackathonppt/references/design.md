# Design: theme, grid, type, colour, helpers

The theme changes with every product. The system stays the same.

## Slide and grid

- `pres.layout = "LAYOUT_WIDE"`: 13.333 × 7.5 in (16:9). Use an organiser's size only if they supply a template (BUILD 2036 was 10 × 5.625 in).
- Margins: `L = 0.7`, content width `W = 11.93`, right edge `R = L + W`.
- Vertical rhythm on a content slide:

  | Element | y (in) | Size |
  |---|---|---|
  | Kicker | 0.42 | 10.5 pt bold, letter-spaced 2, accent colour |
  | Title placeholder | 0.72 | 28 pt bold, h 0.62, one line |
  | Lead line (optional) | 1.42 | 15 pt muted |
  | Body | 1.55–2.2 to about 6.5 | — |
  | Footer (product name) | 6.98 | 9 pt muted |
  | Slide number | 6.98, right edge (R − 0.6) | 9 pt muted |

- Columns: split W into 2, 3 or 5 with 0.22–0.35 in gaps. A split-slide vertical rule sits at about x 5.9.

## Masters and sections

- `Dark` (ink background, no objects): cover, statement slides, close.
- `Content` (paper background, title placeholder, footer, slide number): everything else.
- Some decks also had `Statement` and `Cover` masters (KV, UT) or a full accent-colour slide for the problem number (KV). Add them when the story needs a pause.
- PowerPoint sections (`pres.addSection`) follow the agenda: "01 The problem" … "05 …". The section name doubles as the kicker.
- Give every shape an `objectName` (the helpers do this) so the deck is easy to edit in PowerPoint.

## Type

- Two fonts, both embedded (`fonts/*.fntdata`, added by `embedFonts()` after writing):
  - **Epilogue** (bold) for titles, big numbers, card headings and stamps
  - **Golos Text** for everything else
  - Earlier decks used Georgia/Arial (RP Round 1) or League Spartan/Hanken Grotesk (UT finale); Epilogue/Golos has been the house pair since the RP final.
- Scale:

  | Element | Size (pt) |
  |---|---|
  | Cover name | 60–64 |
  | Close URL | 48 |
  | Statement quote | 44 |
  | Big numbers | 40–66 |
  | Slide title | 28 bold |
  | Tagline | 24–26 |
  | Card heading | 16–20 (Epilogue) |
  | List heading | 14.5–16 bold |
  | Body | 12–15 |
  | Caption | 10.5 |
  | Footer | 9 |

- Line spacing 1.05–1.15 on body text. Never go below 10.5 pt on a content slide.

## Colour

Take the colours from the product's CSS tokens, so the deck looks like the product. Map them to the theme slots (`apply_theme.js` writes them into `theme1.xml`):

| Slot | Role | ReleaseGate value |
|---|---|---|
| dk1 | ink | 15191C |
| lt1 | paper (slide background) | F6F7F4 |
| dk2 | muted text | 59616A |
| lt2 | panel fill | E8EBE6 |
| accent1 | brand accent: numbers, kickers, chips, chart series | 3346D8 |
| accent2 | status good | 067647 |
| accent3 | status bad | B42318 |
| accent4 | hairline rules | D3D7D0 |
| accent5 | second accent (dark slides, tagline) | C4875C |
| accent6 | status warning | B54708 |

- Past accents:

  | Product | Accent |
  |---|---|
  | RelayProof | orange E8590C |
  | ThokDesk | green 0A7F46 |
  | Untangle | 1C25D9 |
  | Kavach | FF8A1F on dark 0B0B0D |
  | CarbonSetu | forest 0F3D2E with saffron F5A524 |

- Use one brand accent. Red, green and amber are only for status, never decoration.
- Dark slides cannot use scheme colours for status tints; use the `DARK` hex set in the template.
- Paper backgrounds are warm or cool off-white (F6F7F4, F7F4EC, F6F6F4), never pure white. Ink is near-black, never pure black.

## Motif

Give the deck one motif from the product's world.
- ReleaseGate used a rubber review stamp (`stamp()`).
- Kavach used pill tags top-right ("How it works", "Proof").
- Archive decks used uppercase kickers ("THE PROBLEM", "HONEST SCOPE").

Use the motif on the cover, the statement slide, the worked case and the close. That is enough.

## Helpers in `deck-template.js`

| Helper | Draws |
|---|---|
| `content(section, title, notes)` | Content slide with kicker, title and notes |
| `newSlide(master, section)` | Any slide, registering the section |
| `txt(s, text, opts)` | Text box (margin 0, top-aligned, 14 pt ink; bold when the heading font is used) |
| `kicker`, `lead`, `caption` | Section label, lead line, 10.5 pt muted caption |
| `rule`, `vrule`, `panel` | Hairlines and rounded panels |
| `picture(s, file, x, y, w, h, alt)` | Framed image; a missing file draws a labelled placeholder so the deck still builds |
| `fit(pw, ph, x, y, w, h, align)` | Aspect-correct box for an image |
| `ruledTable(s, header, rows, {x, y, colW, colors, boldCol})` | Table with an ink header rule and hairline rows |
| `ruledList(s, [[head, body]], {x, y, w, step})` | The no-bullets list |
| `numberedRows(s, rows, {y, step, headW})` | Big numbers, heading, explanation |
| `pipeline(s, steps)` | Numbered steps with arrows |
| `stat(s, big, unit, body, x, y, color)` | Big number block |
| `stamp(s, text, x, y, w, h, color, {rotate, fill})` | Motif stamp |
| `chip(s, text, x, y, color)` | Status pill |
| `diagramSlide(...)` | Diagram plus three notes plus caption |
| `embedFonts(file)`, `applyTheme(file, THEME)` | Post-processing after `writeFile` |

## Build and check

- Build: `cd <project>/pitch/deck-src && ./build.sh`. It runs `NODE_PATH="$PWD/node_modules" node deck.js ../<Name>.pptx`, then `render_check.py`.
- `apply_theme.js` also mends `crossesAt autoZero` and rejects bad hex values and dashes. Both faults make PowerPoint offer a repair.
- `render_check.py` writes the PDF (LibreOffice), slide PNGs and a contact sheet. It reports missing notes, leftover placeholders, wrapping titles, dense slides and bullets. **Look at every PNG.**
- For the final PDF, use PowerPoint's File > Save As > PDF, as the past deck READMEs say. LibreOffice output is for checking.
