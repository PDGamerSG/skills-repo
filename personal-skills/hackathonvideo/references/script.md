# Writing the script

The script drives everything. Captions come from it, and the scene timing comes from its words. Write it first, show it to the user, and let them record while you build.

## Contents
- Shape and time budget
- Section by section, with real lines from past videos
- Sentence rules
- Reading notes for the face cam
- AI voice (ElevenLabs) variant
- Cutting a script that runs long
- Planning table and fact sheet

## Shape and time budget

This shape is from ReleaseGate (2:27, 302 words, owner reading at about 126 wpm after a 1.05× speed-up). It is the tightest version that still covers everything.

| # | Section | Seconds | What it does |
|---|---|---|---|
| 1 | hook | 10–13 | Stakes fact with a number, then how it goes wrong quietly |
| 2 | meet | 6–8 | "This is X." plus one sentence on what it does |
| 3 | example | 10–12 | One real case: the question, the answer, the exact numbers |
| 4 | how | 10–12 | What the model does and what code decides, in two sentences |
| 5–11 | feature tour | 6–10 each | One screen per section: board, detail, evidence, actions, plan, insight, records |
| 12 | try | 8–9 | The one action a judge takes on the live site |
| 13 | sponsor / agent | 9–10 | The track's technology by name (MCP tools, the sponsor's API or agent) |
| 14 | proof | 10–11 | Evaluation numbers with the honest caveat |
| 15 | outro | 8–10 | Three-beat creed, then the name and tagline |

**Word budget:** words = (target seconds − 8) × wpm / 60, where the 8 seconds covers pauses and the tail.

| Voice | wpm | 2:30 cap (aim 2:20) | 3:00 cap (aim 2:45) | No cap (aim 3:50) |
|---|---|---|---|---|
| Owner on face cam | about 130 | about 290–300 words | about 340–360 words | about 480 |
| ElevenLabs | 140–155 | about 320 | about 390–410 | about 560–600 |

Past results:

| Video | Words | Length |
|---|---|---|
| ReleaseGate | 302 | 2:27 |
| KeepAlive | 424 (AI voice) | 2:45 |
| RelayProof | 584 | 4:10 |
| SpecLens | 641 | 4:19 |

The first ReleaseGate draft had 610 words and ran 3:18 when the cap was 2:30.

## Section by section

**Hook.** Use one fact with a number that names the stakes. Then say how the failure happens quietly. Never open with "Hi, we are team…".
- "A switchgear lineup takes ten months to build. Build the wrong one, and the site opens late. And it happens quietly: a purchase order changes after approval, and nobody checks." (ReleaseGate)
- "Every subscription business on PayPal loses customers at the same place. The cancel button." (KeepAlive)
- "A quality engineer should never have to explain the same mistake twice." (SpecLens)
- "Every AI team knows the cheapest fix for its model bill… Almost nobody does." (RelayProof)
- A rival's own claim from the kickoff stream, then "So we tested it." (Interface Wars)

**Meet.** "This is <Product>." Then say what it does, for whom, in plain words, with no jargon. Example: "It checks purchase orders against approved drawings, and says what can go to the factory today."

**Example.** Ask the question a user really asks, give the answer, then the one fact that proves it. Example: "Take switchgear A. Can it go? No. Purchase order revision three raised the main breaker to 4,000 amps. The approved drawing says 3,200." Spoken numbers must match the numbers on screen exactly.

**How.** Use two sentences, splitting what the model does from what code does. Name the guard. Example: "A language model only reads. Every value must be on the page, or it is dropped. Then code decides, with ten fixed rules, and counts back from the site date."

**Feature tour.** Give each screen one or two sentences, and say what the judge sees and why it matters. Start with a verb or the screen name: "Every morning, the board ranks all six packages and says who has to act." "Click any quote, and the page opens with the value highlighted." Details you cannot afford to say go into on-screen rail points instead.

**Try.** "Try it yourself: load a sample or your own files, and click Decide release. Same answer, same citations."

**Sponsor or agent fit.** Name the sponsor's thing exactly. Example: "Kaya's agent, Amber, calls all of this over MCP: twenty-one tools, one envelope. It also runs offline, for private sites."

**Proof.** Give the numbers, then the caveat that makes them believable. Example: "Across 43 frozen test cases, it never gave a false ready. It caught all 976 tampered values, and missing evidence goes to a person."

**Outro.** A three-beat creed, then the name, then the tagline. Optionally a URL said in words ("relay proof dot pallab das dot me") and the team name.
- "The model reads. Code decides. A person signs. ReleaseGate. No release without proof."
- "Shadow first. Promote on evidence. Roll back on its own. RelayProof."
- "The AI inspects. People decide." (SpecLens)

## Sentence rules

- Use one idea per sentence, mostly under 15 words. A sentence a judge must re-hear is a lost sentence.
- Use plain English and no hype words (revolutionary, seamless, leverage, cutting-edge, game-changer).
- Write numbers the way they are said, and spell out hard words in the reading notes ("R five", "M C P", "C L I").
- Give the exact phrase, never "a lot of" or "many".
- Use the same word for the same thing every time. The captions show the script words, so the speaker should say them.
- Use present tense and active voice. Say "It checks", not "It is able to check".
- Make every section start with distinct first words. `align.py` finds sections by their first words.

## Reading notes for the face cam

The top of SCRIPT.txt holds notes the reader sees before the dashed line:
- Read at a steady, normal pace, like explaining to a friend. `(pause)` means stop for half a second.
- Lines in `[brackets]` are section names; do not read them.
- How to say hard words.
- If you make a mistake, pause and say the whole sentence again. The editor cuts it.
- Clap once on camera if the audio is recorded separately (it helps `sync_audio.py`).
- The expected length and the hard cap.

## AI voice (ElevenLabs) variant

Use this when the owner will not be on camera, or for a no-face-cam cut.
- Settings used before: model Multilingual v2, Stability 45, Similarity 75, Style 15, speaker boost on. Use an Indian English voice where the audience is Indian.
- `<break time="0.8s" />` between sections works on v2. Eleven v3 does not read `<break>` tags, so put one clip per section and place each clip at its timestamp instead.
- Spell out acronyms: "M C P", "C L I", "A P I".
- Never pair an AI voice with a face cam of a different take unless you lip-sync it. The KeepAlive and RelayProof tools exist for that, but the simple fix is to use the camera's own audio.

## Cutting a script that runs long

This is what took ReleaseGate from 610 words to 302 without losing a feature:
1. Keep every section. Cut each one to its single most important sentence.
2. Move supporting detail onto the screen as rail points the voice does not read.
3. Merge sections that share a screen.
4. Drop qualifiers and lists of three where one will do.
5. Only then speed up, at 1.03–1.08× with pitch kept (`facecam_voice.py --speed`).

Keep the long version as `asr/SCRIPT-long.txt` in case a later round allows more time.

## Planning table and fact sheet

Before building, write a section map for yourself and the user:

| # | Section | Opens on (first words) | Screen | Rail points |
|---|---|---|---|---|

Keep a fact sheet: every number in the script with the file it comes from (evaluation report, test count, README). Scripts for longer pitch videos also used a "Time | What I say | What's on screen" table and a table mapping the brief's required items to timestamps. Use those when the brief lists required content.
