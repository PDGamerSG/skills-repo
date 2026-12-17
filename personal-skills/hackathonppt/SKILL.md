---
name: hackathonppt
description: Playbook for building a hackathon pitch deck (PPTX) the way this owner does it. Covers the bare-minimum slide skeleton (cover, judges' questions, problem, why it matters, how it works, five architecture diagrams, results, demo, business, limits, close) and the diagrams every deck needs. Also covers claim headlines, ruled lists instead of bullets, big numbers with sources and speaker notes on every slide, and a pptxgenjs template with the house grid, type scale, embedded fonts and render checks. Built from 12 past decks (ReleaseGate, RelayProof, ThokDesk, Kavach, Untangle, CarbonSetu, DealerWatch). Use it whenever the user asks for a pitch deck, PPT, slides, presentation, finale deck, round 2 deck, business deck or submission deck for a hackathon or challenge. Also use it for architecture diagrams for a deck, or for fixing or restyling an existing pitch deck, even if they only say "make the ppt".
---

# Hackathon pitch deck

Build a 16:9 deck that answers the judges' questions in order. Every slide makes one claim and proves it with a number, a diagram or a screenshot, and every slide carries speaker notes.

This is the bare minimum, distilled from the owner's past decks. The theme changes per product, and anything can be upgraded. Do not ship below the minimum.

## Reference files

| File | Read it when |
|---|---|
| `references/skeleton.md` | Planning the slides: the full skeleton slide by slide, the short version for 8–10 slide limits, and round variants (Round 1, finale, business) |
| `references/diagrams.md` | Making the five architecture diagrams and the native diagrams (pipeline, comparison, chart, timeline, before/after) |
| `references/design.md` | Theme, grid, type scale, colours, masters, text rules, helper functions in the template |
| `references/past-decks.md` | Copying from a past deck, or finding the rules of a specific hackathon |
| `assets/deck-template.js` | The starting point: a 20-slide pptxgenjs deck with every layout and helper |
| `scripts/new_deck.sh` | Sets up `<project>/pitch/deck-src/` with the template, fonts, theme tool and `build.sh` |
| `scripts/render_check.py` | Renders to PDF and PNGs and reports missing notes, leftover placeholders, wrapping titles and bullets |
| `scripts/tintdiag.py`, `lightdiag.py` | Tint Excalidraw PNGs to the slide paper colour (`lightdiag` also undoes a dark-mode export) |
| `scripts/diagrams/five-diagrams-example.mjs` | Generator for the five-diagram set (ReleaseGate labels) to adapt |

## The bare minimum (every deck has all of these)

1. **Slide limit respected.** Read the brief first. If it says "8 to 10 slides", the main deck is 10 slides, and the rest goes in an appendix after the close, or nowhere. ReleaseGate shipped 28 slides against an 8–10 limit; do not repeat that. With no limit, 18–25 slides fit a 10-minute pitch.
2. **Cover:** event line, product name, a five-word tagline, a two-sentence pitch, team names, live URL and repo, and a hero screenshot of the real product.
3. **Agenda framed as the judges' questions:** "Five questions, answered in order", each with its slide range. Map them to the judging criteria in the brief.
4. **Problem:** the user's real question or artifact as a statement slide, then why today fails (three reasons, or a gap table).
5. **Why it matters:** two or three big numbers, each with a source caption.
6. **What is different:** a comparison table against existing tools (Yes / Partly / No) and why it fits the sponsor.
7. **How it works:** a numbered pipeline of 5–8 steps that says which steps are model and which are code, plus a components, rules or sponsor-tech table.
8. **The five architecture diagrams:** microservices architecture, user interaction, deployment workflow, scaling, monitoring. Each sits on its own slide with three side notes and a caption saying what runs today and what is planned. See `references/diagrams.md`.
9. **Proof:** one worked case (before/after), then results on held-out or synthetic data (big numbers, a native chart, a baseline), each with its caveat. Show misses beside wins.
10. **Live demo slide:** six numbered steps, a screenshot and a backup plan.
11. **Business** (always in finals and business rounds, short in Round 1): who buys and when, go to market (Land / Expand / Connect plus a north-star metric), a roadmap timeline.
12. **Limits and next:** two ruled columns, "Not yet" and "Next". Name the limits before a judge does.
13. **Close:** try-it URL in large type, code, the run-locally command, the sponsor hook, the tagline stamp, "Thank you. Questions?".
14. **Speaker notes on every slide,** written to be read aloud: 40–100 words, plain sentences.
15. **Truth:** every number traces to the repo or a cited source. Synthetic data is labelled. Use no invented customers, logos or quotes, and no AI attribution anywhere.

## Text rules

- **Headlines are claims, not labels.** Write "On 43 frozen cases: never a false ready", not "Results". Write "Reading orders is solved. Deciding on them is not.", not "Problem". Labels are allowed only on the agenda, demo and close slides. Keep titles under about 58 characters so they fit on one line at 28 pt.
- **A kicker above every title:** the section number and name in spaced capitals ("03   HOW IT WORKS").
- **No bullets.** Lists are ruled rows: a bold heading of 2–6 words, then one or two plain sentences in muted text (12–25 words).
- **Numbers first:** the big number, a bold unit, one line of meaning, and a source or caveat caption ("Synthetic data", "Single probe, not an evaluation").
- **Plain English.** Use short sentences and no hype words. A creed line helps judges remember ("The model reads. Code decides. A person signs.").
- **Density:** 60–150 words on a content slide. Detail goes into the notes, not onto the slide.

## Workflow

1. **Read the brief and rules.** Note the slide limit, required sections, judging criteria and their weights, the time limit for the talk, and the file format (PPTX or PDF). If the organiser gives a template (BUILD 2036 did), fill their template with python-pptx and keep their order.
2. **Gather the facts.** Take the live URL, repo, evaluation numbers, test counts, latency and cost from the repo, and sources for the market numbers. Take screenshots of the live product (2× scale). Use no numbers from memory.
3. **Plan the slides** in a table: #, kicker section, claim headline, visual, source. Use `references/skeleton.md`, cut to the slide limit, and show the plan to the user.
4. **Set up:** `bash ~/.claude/skills/hackathonppt/scripts/new_deck.sh "<project>/pitch" <Product>-Pitch`.
5. **Theme:** set `CFG`, then `THEME` colours from the product's CSS tokens: paper, ink, muted, panel, one brand accent, a second accent for dark slides, and status green, red and amber. Keep Epilogue and Golos Text unless the product has its own fonts.
6. **Diagrams:** draw the five diagrams in black-ink Excalidraw (use the `excalidraw` skill, or adapt `five-diagrams-example.mjs`), export at 2×, and tint them with `python3 tintdiag.py img/diagrams <paper hex> <pngs>`.
7. **Write the slides** in `deck.js`. Replace every placeholder, delete slides the brief does not need, and write the notes as you go.
8. **Build and check:** run `./build.sh`, which builds the deck and runs `render_check.py`. Then open the contact sheet and every slide PNG and look for overflow, overlap, clipped text and wrapped titles. Fix and rebuild until the report is clean apart from intended code text.
9. **Deliver:**
   - Send the `.pptx` and a PDF to the user.
   - LibreOffice's PDF is fine for checking. For the submitted PDF, export from PowerPoint (File > Save As > PDF); it is installed on this Mac. Ask the user to do it, or do it yourself if they ask.
   - Report slide count against the limit, and where the files are.

## Finish

Report to the user:
- the `.pptx` and PDF paths
- slide count against the limit
- which checks ran
- anything still marked as a placeholder or needing their input (team names, a screenshot, a market number to source)
