# Past decks (catalog)

`$H` denotes your local hackathon project folder. The original projects are separate from this skill.

| Deck | Files | Slides | Built with | Fonts | Borrow for |
|---|---|---|---|---|---|
| **ReleaseGate** (Kaya AI Grand Challenge, Dec 2026, newest) | `$H/kaya ai/pitch/ReleaseGate-Pitch.pptx`, `.pdf`, `deck-src/deck.js`, `architecture-diagrams/` | 28 | pptxgenjs, `deck.js` | Epilogue / Golos, embedded | The template came from here. Stamp motif, dark cover and close, R1–R10 table, five diagrams, results chart |
| **RelayProof** Round 1 | `$H/bifrost research/pitch/RelayProof-Pitch.pptx`, `deck-src/deck.js` | 25 | pptxgenjs | Georgia / Arial | Line chart of the Wilson lower bound, rollback timeline, "Life of one sampled request" in two lanes |
| **RelayProof** Final | `$H/bifrost research/pitch/RelayProof-Final-Round.pptx`, `deck-src/final.js` | 25 | pptxgenjs | Epilogue / Golos | Agenda of the track's questions, plain-language rewrite, "What the results prove", v2 diagrams (`architecture-diagrams/tools/build-generic.mjs`) |
| **RelayProof** Business | `$H/bifrost research/pitch/RelayProof-Final-Round-business.pptx` | 32 | final.js, then edited by hand | — | Market sizing, gap table, competitor matrix, ROI, go to market, "why it is worth it for the sponsor" |
| Bifrost Shadow (archive) | `$H/bifrost research/pitch/archive/Bifrost-Shadow-Pitch.pptx` | 21 | pptxgenjs | Arial | Origin of uppercase kicker labels |
| **ThokDesk** (Infer-a-Thon) | `$H/inferathon/docs/pitch/ThokDesk-Pitch.pptx`, `deck-src/deck.js`, `build.sh` | 21 | pptxgenjs | Epilogue / Golos | Native input formats (chat bubble, waveform), model-vs-code pipeline with a legend, price-band strip, "Where it fails, in plain numbers" |
| **Kavach** (HackIndia AgentVerse '26) | `$H/Agent Verse Project/agentverse-26/docs/pitch/Kavach-AgentVerse26-pitch.pptx` | 18 | pptxgenjs (source not kept) | Epilogue / Golos | Dark theme with one accent, full-accent problem slide, nine-protection icon grid, "the ask" slide |
| **Untangle** Pitch / Product / Finale / Complete | `$H/Untangle/docs/submission/*.pptx` | 20 / 17 / 32 / 61 | pptxgenjs (source not kept) | Epilogue / Golos; League Spartan / Hanken Grotesk | Rubric-structured finale, business model canvas, pricing tiers, funnel, security score, "explained" diagram pages |
| Untangle Round 1 | `$H/Untangle/Untangle_Hackfront_Pitch.pdf` | 12 | Keynote | sans | Compact technical Round 1 deck |
| **DealerWatch** (HackIn Drive) | `$H/DealerWatch Video/DealerWatch_Hackindrive_Pitch.pdf`, `DealerWatch_Diagrams_A2.pdf` | 13 (+14 diagram pages) | Keynote; ReportLab | sans | Flow tagged CODE / LLM / HUMAN / LEDGER; 14 UML-style diagrams (use case, component, sequence, state, deployment) |
| **CarbonSetu** (BUILD 2036) | `$H/build 2036/docs/CarbonSetu_Build2036_Deck.pptx`, `build_deck.py` | 15 | python-pptx filling the organiser's template | Poppins / Arial | Filling a fixed template: `set_title`, `box`, `badge`, `arrow`, `pic`, `crop_pic` |

**Pitch packs** (talk plus video plus Q&A):
- `$H/stock switch/PITCH.md` (DealerWatch): a 10-minute timing table, Q&A prep and a demo checklist.
- Untangle's supporting PDFs in `$H/Untangle/docs/submission/`: Persona Use Case Matrix, Market Fit Canvas, Finale Build Plan (A4 renders of `.md` files).

## Hackathon rules found in the folder

| Hackathon | Rule | Where |
|---|---|---|
| Kaya AI Grand Challenge | "Pitch deck of 8 to 10 slides"; sources for every answer, confidence with human hand-off, models with cost and latency, an MCP server | `$H/kaya ai/research/challenge_brief.md` (around line 184) |
| HackIn Drive 2026 | Pitch round: 10 min plus 5 min Q&A. Cover problem, solution and use case; technical approach and design; progress and demo; plan if funded. Criteria: relevance, innovation, feasibility, technical depth, impact, budget clarity, presentation. Also a 2–3 min pitch video | `$H/hack in drive/HackIn Drive 2026 Participants RuleBook.pdf` (image-only) |
| Azentio / HackCulture | "Slides alone will not qualify"; architecture overview and AI-tool disclosure required | `$H/dealwatch-rehersal/docs/prep/A_event_scrape.md` |
| BUILD 2036 | Fixed 15-slide organiser template | `$H/build 2036/docs/` |
| Hackfront (Untangle finale) | Five rubric sections, which became the deck's sections | `$H/Untangle/docs/submission/` |

## Lessons from the record

- Over-length decks happen when the brief's slide limit is not re-read before building. Check it first and last.
- The plain-language rewrite between rounds (RelayProof) made the final deck stronger than adding features would have.
- The strongest decks show misses next to wins ("Where it fails, in plain numbers") and always end with a limits slide.
- Keep the deck source (`deck.js`) in the repo. Two decks (Kavach, Untangle) lost their source, so they could not be rebuilt for the next round.
- LibreOffice output is good enough to check layout. Export the submitted PDF from PowerPoint.
