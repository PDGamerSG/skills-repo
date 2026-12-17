# Visual style

The default is the **RelayProof style**: kinetic type, motion graphics and real screenshots of the live site, timed word by word to the narration, with a face cam. The style has run through KeepAlive → SpecLens → RelayProof → ReleaseGate, and all four share the same `lib.ts` and the same three sound files.

The theme changes per product. The grammar stays the same.

## Contents
- Canvas and layout (numbers)
- Palette and type: take them from the product
- Components and what each is for
- Face cam poses
- Motion, transitions, sound
- Five style variants and when to use each
- Visual checklist

## Canvas and layout

All coordinates are on a 1920×1080 canvas at 30 fps. The values come from the ReleaseGate kit; reuse them unless the product needs otherwise.

| Element | Position and size | Notes |
|---|---|---|
| **Rail** (left column) | x 66, y 76, width 470 | Blue numbered chip ("01") plus a mono uppercase label; headline 54–60 px; checklist points |
| **Screen** (browser window) | x 600, y 60, width 1250 | URL bar; 1440×900 screenshots at 2× inside |
| **Captions** | pill at x 600, y 952, width 1250 | 28 px, 600 weight, dark pill `rgba(21,25,28,0.92)`; spoken words turn white |
| **Face cam card** (hook and outro) | x 1170, y 110, 650×860, radius 28 | Beside the hook card and the outro |
| **Face cam window** (between) | x 64, y 671, 460×345 (4:3), radius 22, zoom 1.35 | Under the rail, never over the screen |

Older videos used a 270 px circle under the rail (RelayProof). The owner preferred the 4:3 rounded rectangle: it "looks better".

## Palette and type: take them from the product

- Copy the product's own CSS tokens (`globals.css`, the Tailwind theme) into `lib.ts` `C`. The video should look like the product the judge will open.
- Structure of `C`:
  - a light paper ground
  - ink plus two muted inks
  - a dark "room" colour for the hook and outro
  - one brand accent
  - one warm second accent
  - a highlighter
  - status colours: ready green, blocked red, needs-human amber, partial blue, each with a soft background
- Past palettes:

  | Product | Colours |
  |---|---|
  | ReleaseGate | paper `#F4F4F1`, ink `#15191C`, room `#1C2024`, stamp blue `#3346D8`, copper `#C4875C`, highlighter `rgba(255,196,64,.45)` |
  | RelayProof | daylight `#F3F4F8`, ink `#0F1030`, umbra `#0D0E29`, sun `#FFC21A`, lilac `#8F94FF` |
  | SpecLens | frost `#DEE3E8`, ink `#17202B`, marker `#FFCF1A` |
  | KeepAlive | paper `#F5F4EF`, PayPal blue `#0070E0`, navy `#003087` |
  | Kavach | dark titanium `#060607`, one saffron `#FF8A1F`, no traffic-light colours |
  | ThokDesk | paper `#F6F6F4`, green `#0A7F46` |

- Fonts: one sans and one mono, loaded with `@remotion/google-fonts` or local woff2.
  - Past choices: Inter with Geist Mono; Archivo with JetBrains Mono; Kalam for handwriting (SpecLens); Cal Sans for display (Kavach).
  - Add Noto Sans Devanagari or Tiro Devanagari when Indian scripts appear.
  - Headlines are tight: `letterSpacing -0.038em`, line height 1.02.

## Components (ReleaseGate kit, `components.tsx`)

| Component | Use |
|---|---|
| `Ground` | Paper with a drifting drafting grid (96 px and 24 px lines) and two slow radial glows. The `dark` prop fades in the dark room ground for the hook, the name card and the outro |
| `Rail` | Section number chip, label, headline, and `Point`s that tick in on the spoken phrase. The active point is at full opacity, earlier ones at 0.5. Tone colours: ready, blocked, human, partial |
| `Screen` | Browser window that plays screenshot segments and bursts. It has a camera (`camOn` zooms to a recorded element box), a cursor with press-scale and blue ripple (`clickOn`), and `PenMark` (ring, box, underline, highlight; drawn on over 0.55 s, from `markOn`) |
| `Card` | A cropped screenshot or element floating on its own, for close-ups |
| `Stamp` | Rubber stamp that slams in from 1.9× scale at −8° with a noise mask ("NOBODY CHECKED", "BLOCKED · R5"). Fire the pop sound on it |
| `Marker` / `Strike` | Highlighter sweep or red strike-through across a word, timed to the phrase |
| `Pill` / `Chip` | Status pills in the product's own colours |
| `Term` | A typing terminal card, for CLI, MCP and API calls |
| `Wipe` | Branded section transition: a skewed accent-colour edge sweeping across, starting 0.45 s before the section |
| `Captions` | Phrases of up to 7 words; each word turns white as it is spoken; hidden over chosen ranges |
| `Facecam` | One continuous clip that moves between poses with eased transitions |
| `SfxAt` | Sound effect at a time |

## Face cam poses

- One continuous clip for the whole video. It moves between poses and never cuts.
- **Hook and outro:** large card beside the title (650×860). The person is the presenter.
- **Between:** small 4:3 window under the rail (460×345). The product is the star.
- Style: white plus brand-colour ring, soft shadow, crop centre set in `config.ts` `focus` (for example `"47% 38%"`), mirror off.
- **Never cover the product.** Kavach put a 360 px round cam bottom-right "so the facecam never covers the product"; Interface Wars slid its card left while a key screen was showing. Check every section's stills for overlap with the rail text and the screen.

## Motion, transitions, sound

- Every motion is cued by a spoken phrase (`T("phrase")`). Things appear as they are said, not before.
- Use a 0.4 s crossfade between scenes, plus the branded `Wipe` at each section start.
- Easing: ease-in-out cubic for camera moves, ease-out for entrances, back-ease for pops. Camera moves take about 0.8–1.2 s; nothing snaps.
- Use one standout moment per section at most: a stamp slam, a zoom to a value, or a counter. Ten things moving at once reads as noise.
- Sound (no music):

  | File | Volume | When |
  |---|---|---|
  | `whoosh.wav` | 0.14 | Each section start, 0.45 s early |
  | `click.wav` | 0.35 | Cursor clicks |
  | `pop.wav` | 0.3 | Stamps |

  The files are in `remotion/public/sfx/`.
- Captions are hidden over the hook card, the name reveal and the outro. Those screens are their own typography.

## Five style variants

| Variant | Past videos | Choose when |
|---|---|---|
| **A. Rail + Screen explainer** (default) | ReleaseGate, RelayProof, SpecLens, KeepAlive | Web product, owner on face cam, 2–4 min. Best for judges: story plus real product |
| **B. Browser + chapter panel tour** | Untangle tour, ThokDesk, older Kaya demo | Feature-heavy product where the walkthrough is the story. Browser on one side, chapter panel ("NN / 14", title, points) on the other, progress bar. Can run without a face cam |
| **C. Dark stage, one accent** | Kavach | Security or infra product, dramatic tone. Dark `#060607`, one saffron accent, product on a 1500 px stage, chapter kicker "03 · ATTACK LAB" |
| **D. Face-cam-led pitch** | Bifrost pitch and growth plan | A pitch or business video where the person talks most of the time. Modes: full, hero, corner, split, gone. Jump cuts hidden with alternating punch-in zoom; aurora gradient; HUD chapter label; glowing active word in captions |
| **E. Real recording, ffmpeg only** | Interface Wars | When everything on screen must be real (live terminals, OBS takes). Speed up waiting with a visible "8×" label, rounded face cam overlay with ffmpeg masks, voice boundaries from the transcript |

Upgrade within a variant freely. New palettes, a new motif (a stamp, a scan line, a marker), and new scene types are welcome. Keep the minimum: hook, worked example, real product, proof, close, captions, face cam off the product.

## Visual checklist (run on stills before the final)

- [ ] Product colours and fonts. It looks like the product, not like a template.
- [ ] No text under the face cam; the face cam never covers the screenshot.
- [ ] Every number on screen matches the narration and the repo.
- [ ] The URL bar shows the real live URL. Synthetic data is labelled.
- [ ] Captions hidden on the hook, name and outro cards; no caption wider than the screen.
- [ ] Nothing clipped at the edges; text at least 24 px at 1080p.
- [ ] Each section has one clear focal point.
- [ ] The final frame holds the product name, tagline and URL for at least 2 seconds (`TAIL` about 2.6 s).
