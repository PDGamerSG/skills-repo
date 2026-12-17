# Diagrams

Every deck needs diagrams. Judges score technical depth from them, and a diagram proves the architecture is real. There are two kinds:

1. **The five architecture diagrams.** Hand-drawn style, made in Excalidraw, placed as images.
2. **Native diagrams** drawn with pptxgenjs shapes and charts, so they stay sharp and editable.

## 1. The five architecture diagrams

The set comes from an organiser's template (the "Tecforz" Architecture Diagrams document used by Bifrost/RelayProof). The owner kept it box for box in RelayProof v2 and ReleaseGate, because judges recognise it.

| # | Diagram | What it shows | ReleaseGate slide title |
|---|---|---|---|
| 1 | **Microservices architecture** | One request end to end: client or agent → API (auth, rate limit) → queue → workers → event queue → stores and outputs | "The key parts, following one package assessment" |
| 2 | **User interaction** | The human path and the agent path (MCP or API) through the product, with what each sees back | "One address for users and agents, replicas behind it" |
| 3 | **Deployment workflow** | Commit → CI (tests, evaluation gate) → images → deploy targets (cloud, one-command local, offline) | "From a push on GitHub to a running cluster" |
| 4 | **Scaling** | Load balancer → stateless API replicas → queue → autoscaled workers → partitioned storage and cache | "How it scales as more packages arrive" |
| 5 | **Monitoring** | Metrics, traces, logs → dashboards → alerts → who gets paged; the product-specific quality signals | "What gets watched, and how" |

**House style for these drawings.** This is the owner's `excalidraw` skill style; follow it exactly.
- Black ink `#1e1e1e` only. No fills and no colours. Use transparent backgrounds.
- Excalifont, roughness 1, stroke width 2.
- About 12 boxes or fewer. Each box has a short title and at most 2 short lines. Number the steps.
- Show meaning with shape and line style: a dashed box is optional, a dashed arrow is a feedback loop, a diamond is a decision, an outline container is a group.
- Use example values inside boxes, such as "package: SWGR-A, PO revisions: 4". Concrete beats abstract.

**How to make them.**
1. Either use the `excalidraw` skill (it draws on excalidraw.com in the ego lite browser and exports PNG), or adapt `scripts/diagrams/five-diagrams-example.mjs`.
   - The example writes `<name>.excalidraw` and `<name>.clip.json` with the house style enforced; `save()` throws on any colour.
   - Copy it next to `excalifont-widths.json`, relabel the boxes and arrows, and run `node five-diagrams-example.mjs <out-dir>`.
   - Paste each `.clip.json` into excalidraw.com and export the selection as PNG: 2×, light mode, background on.
2. Tint the white paper to the slide background so the sketch sits on the slide:
   `python3 tintdiag.py img/diagrams <PAPER_HEX> <exported pngs>`
   If a PNG was exported in dark mode, use `lightdiag.py` (same arguments) instead.
3. Place each diagram with `diagramSlide(section, claimTitle, file, pxW, pxH, alt, caption, [[note, sentence] x3], notes)`. The slide puts the sketch on the left, 8.75 in wide, and three ruled notes on the right.
4. The caption says what runs **today** and what is **planned**. Diagrams 1 and 3–5 usually show the production plan; never imply it is all running.

## 2. Native diagrams (pptxgenjs)

| Diagram | When | Template helper or pattern |
|---|---|---|
| **Pipeline / flow** with numbered steps and arrows | Every deck: "How it works in N steps" | `pipeline(s, [[head, body], ...])`; arrows are `LINE` shapes with `endArrowType: "triangle"` |
| **Model vs code lanes** | When the product's trust story is "the model reads, code decides" | Two rows of boxes: outline boxes for model steps, solid ink boxes for code steps, plus a legend |
| **Comparison table** (Yes / Partly / No) | "What is different", competitor matrix | `ruledTable(..., { colors: { Yes: GOOD, No: BAD, Partly: WARN } })` |
| **Rules / components table** | How it works | `ruledTable` with `boldCol: 0` |
| **Big-number stats** | Why it matters, results, benchmarks | `stat()`, or the 66 pt number + unit text runs on slide 5 |
| **Bar or line chart** | Results vs baseline, first run vs published, latency, ROI | `addChart(pres.charts.BAR or LINE)`, styled as in slide 15: hidden value axis, no gridlines, values shown, body font, scheme hex colours. Add a dashed threshold line as a second LINE series when there is a target |
| **Timeline with dots** | Roadmap, rollback events, demo timeline | A rule plus `OVAL` dots plus labels (slide 18) |
| **Before / after, or three versions** | One worked case | Three panels, each with a `stamp()` showing the answer (slide 14) |
| **Code / JSON panel** | What the sponsor's agent gets back, API routes, config | Dark `panel(..., INK)` with 12 pt text in paper colour |
| **Bands / strips** | Thresholds (TD price bands: Reject / Owner / Agent / Auto) | Adjacent rectangles with tick labels |
| **Graph path** | Graph or relationship products (UT, DealerWatch) | Circles and connectors, or an Excalidraw sketch |
| **Business model canvas, money flow, funnel** | Business decks | Nine-box grid; Excalidraw money flow; a funnel only when there are real numbers |

## Screenshots are diagrams too

- Use the hero screenshot on the cover, the main screen on the demo slide, and one cropped close-up of the key result.
- Capture at 2× from the live product (1440×900 viewport). Frame with a 0.75 pt rule (`picture()`), and caption what it shows plus "Synthetic data" where true.
- Use 3D renders and decorative art only if the product already has them (UT and KV did). They are never a substitute for a real diagram.

## Checks

- Every diagram label is readable at slide size: 10.5 px Excalifont or larger after scaling. Re-export at 2× if it is soft.
- Arrows point to the right box, no labels overlap, and nothing is clipped. Check the rendered slide PNG, not the source.
- Component names match the repo (folder names, service names) and the components table.
