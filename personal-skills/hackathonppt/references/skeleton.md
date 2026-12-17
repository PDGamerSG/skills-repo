# Slide skeleton

The template (`assets/deck-template.js`) builds this skeleton as 20 slides. Each line gives the slide, its layout in the template, and what goes on it. Real examples come from ReleaseGate (RG), RelayProof (RP), ThokDesk (TD), Kavach (KV) and Untangle (UT).

## Contents
- Full skeleton (18–25 slides, about a 10-minute pitch)
- Short skeleton for an 8–10 slide limit
- Round variants: Round 1, finale or rubric deck, business deck
- Speaker notes

## Full skeleton

| # | Section | Slide | Layout | What goes on it |
|---|---|---|---|---|
| 1 | — | **Cover** | Dark master | Event line in spaced capitals, name at 60 pt, tagline at 26 pt in the second accent, two-sentence pitch, creed line, team, URL and repo, hero screenshot with a stamp ("BLOCKED · R5"), synthetic-data caption |
| 2 | — | **Agenda** | Five panel cards | "Five questions, answered in order": each card holds a number, the question, a one-line answer and its slide range |
| 3 | 01 Problem | **The user's question** | Dark statement | Their real question as a 44 pt quote, or a real artifact (TD: a WhatsApp order as a chat bubble with a glossary row), plus the only honest answers as stamps |
| 4 | 01 Problem | **Why today fails** | Three cards, or a gap table | "Three ways a release goes wrong today" (RG); "Why the order desk is still a person" (TD); "What Bifrost had vs adds" table (RP) |
| 5 | 02 Why it matters | **Big numbers** | 2–3 stats + ruled list | "160 weeks / 44 weeks" with a source caption (RG); "40× / 98%" (RP); "31/31, ₹1,18,477" on an accent-coloured slide (KV) |
| 6 | 02 Why it matters | **What is different, why the sponsor** | Comparison table + panel, or numbered rows + code panel | Yes/Partly/No against existing tools; "A specialist Amber can call…" with the JSON the agent gets back (RG) |
| 7 | 03 How it works | **N steps** | Pipeline with arrows + "Then it…" bar | 5–8 steps; model steps vs code steps (TD drew model steps in white boxes, code steps in black, with a legend) |
| 8 | 03 How it works | **Rules / components / sponsor tech** | Ruled table (+ logic panel) | R1–R10 with "checks that" and "fails when" (RG); step, model, what it may and may not do (TD); component, what it does, where it lives |
| 9–13 | 03 How it works | **Five architecture diagrams** | `diagramSlide` | Microservices architecture, user interaction, deployment workflow, scaling, monitoring; three side notes each; "today vs planned" caption |
| + | 03 How it works | Optional: **grounding / citations / install** | Ruled list + panel; code blocks | "Every value must be on the page…" (RG); "It runs with one command, and four ways in" |
| 14 | 04 Does it work | **One worked case** | Three cards with stamps, or before/after | "SWGR-A: three versions, three right answers" (RG); "Six shops, six different right answers" (TD); "It catches wrong answers that look almost right" (RP) |
| 15 | 04 Does it work | **Results** | Stats + native bar chart + table | "On 43 frozen cases: never a false ready" with first run vs published run; "Measured on messages it never saw" (TD, eight numbers with confidence intervals) |
| + | 04 Does it work | Optional: **speed and cost / benchmarks / failures** | Stat panels + model-cost table | "Fast, and the published runs cost nothing in model calls" (RG); "Where it fails, in plain numbers" (TD) |
| 16 | 04 Does it work | **Live demo** | Six numbered steps + screenshot + backup bar | "Live demo: what you will see"; the backup is an offline command |
| 17 | 05 Business | **Who buys and when** | Two ruled lists | Personas and buying moments |
| 18 | 05 Business | **Go to market + roadmap** | Three panels + dot timeline | Land / Expand / Connect, north-star metric, Now / +1 / +3 / +6 months |
| + | 05 Business | Optional: **market sizing, competitor matrix, ROI, production readiness, why it is worth it for the sponsor** | Stats, Yes/No matrix, chart, Today-vs-Production table, numbered rows | Business round only, or when judged on market |
| 19 | 05 Next | **Limits and next** | Two ruled columns | "What it does not do yet, and what comes next" |
| 20 | — | **Close** | Dark master | TRY IT kicker, URL at 48 pt, Code / Run locally / For the sponsor columns, tagline stamp, "Thank you. Questions?", team and synthetic note |

## Short skeleton (8–10 slide limit)

When the brief caps slides (Kaya asked for "8 to 10 slides"), merge slides like this:

1. **Cover**, with the agenda folded in as one line under the pitch.
2. **Problem:** the user's question plus three failure reasons on one slide.
3. **Why it matters and why the sponsor:** two big numbers plus a three-row comparison.
4. **How it works:** the pipeline with the model/code split.
5. **Architecture:** diagram 1 (microservices) with three notes. Diagrams 2–5 move to an appendix after the close, or into one 2×2 grid slide when the brief demands all five.
6. **Proof:** the worked case and the results numbers together, with a chart.
7. **Demo:** steps plus a screenshot.
8. **Business and next:** who buys, go to market, the roadmap.
9. **Limits and next.**
10. **Close.**

Write the speaker notes so the 10 slides still cover everything in a 5–7 minute talk.

## Round variants

**Round 1 / online submission** (RP Round 1, UT Hackfront Round 1: 12 slides; DealerWatch: 13)
- Technical first: problem, how it works, diagrams, results, demo, close.
- Business is one slide at most.
- The judges read it without you, so captions and notes must stand alone.

**Final round** (RP final: 25 slides)
- Reorder around the judging questions, and add the agenda slide.
- Rewrite in plain language. RP renamed "Mirror/Judge/Gate" to "Copy/Compare/Decide".
- Add "What the results prove" (a problem → evidence table), and upgrade the diagrams.

**Rubric-structured finale** (UT Finale: 32 slides)
- When the organiser publishes rubric sections, use them as the section kickers, in their order. Untangle's were "01 Build & Complete", "02 Integrate & Innovate", "03 Secure Your Product", "04 Validate Your Market" and "05 Expand Your Impact".
- Add a status table (planned vs built), security scores, a market-fit canvas, customer tests and a persona matrix.
- Show each diagram on a dark page, then an "explained" page split into "On the live build today" and "Next".

**Business deck** (RP business: 32 slides; UT Product Pitch: 17)
- Final deck plus:
  - market sizing with four sourced numbers
  - the gap ("X moves traffic, Y scores it, nothing joins them")
  - a Yes/No/Partly competitor matrix
  - personas and buying moments
  - an ROI worked example with a chart
  - go to market with a north star
  - "Why it is worth it for <sponsor>"
- Its agenda gains a fifth question: "Why is it a business?".

**Organiser template** (BUILD 2036: fixed 15 slides at 10×5.625 in)
- Fill their template with python-pptx in their order. Do not restyle it.
- Their slides still need claim headlines, numbers and sources where the template allows.

## Speaker notes

- Write notes on every slide, including the cover and the close: 40–100 words, written to be read aloud.
- Shape: what the slide claims, the one number or example that proves it, and the bridge to the next slide.
- Notes carry the detail the slide does not show (sources, method, caveats). If a judge only had the notes, they should still follow the pitch.
- Pitch timing: a 10-minute talk covers about 18–22 slides at 25–35 s each. HackIn Drive allowed 10 minutes of presentation plus 5 minutes of Q&A.
