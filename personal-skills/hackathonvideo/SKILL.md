---
name: hackathonvideo
description: Playbook for making a hackathon demo or explainer video the way this owner does it. Covers the script (hook, worked example, how it works, feature tour, proof, three-beat close) and the word budget for the time limit. Also covers the look (RelayProof style), the Remotion pipeline, syncing and trimming the face cam, and the render, check and upload steps. Built from 10+ past videos (ReleaseGate, RelayProof, SpecLens, KeepAlive, Untangle, ThokDesk, Kavach, Bifrost, Interface Wars). Use it whenever the user asks for a hackathon video, demo video, explainer, pitch video, submission or Devpost video, walkthrough video or product video. Also use it for a video script to read on camera, adding or fixing a face cam, shortening a video under a time limit, or "make it like the RelayProof video", even if they never say "hackathon".
---

# Hackathon video

Make a narrated explainer of 2–3 minutes that a judge can watch once and remember. Show the real product. Prove one hard thing. End on a line they can repeat.

The owner has made more than ten of these. This skill is the bare minimum every video must have, plus the house style and pipeline that worked. Upgrade freely on top of it: a new look per product, new motion ideas, better tools. Do not drop below the minimum.

## Reference files (read when needed)

| File | Read it when |
|---|---|
| `references/script.md` | Writing or cutting the script, the word budget, hooks and closes, reading notes |
| `references/visual-style.md` | Designing the look: canvas layout, rail, screen, captions, face cam poses, stamps, sound, the five style variants |
| `references/pipeline.md` | Building it: capture, voice options, alignment, face cam cut, render commands, checks, upload |
| `references/ideas.md` | Looking for scene ideas, motion moments, hook types, or ways to make a feature visual |
| `references/past-videos.md` | Choosing a past project to copy from, or finding a file that already does something |
| `assets/SCRIPT-template.txt` | Starting a new SCRIPT.txt |
| `scripts/` | Generic tools: `new_video.sh`, `align.py`, `check_phrases.py`, `placeholder_vo.py`, `facecam_voice.py`, `sync_audio.py`, `stills.mjs`, `script.py` |

## The bare minimum (every video has all of these)

1. **Under the limit.** Read the brief for the cap, then aim for 10–20 s under it. With "under 3:00", aim for 2:35–2:50. With "under 2:30", aim for 2:15–2:27. If the brief gives no cap, stay under 3:00 anyway: judges watch dozens.
2. **A hook in the first 10 seconds.** Give one stakes fact with a number, or a rival's own claim, then the quiet way things go wrong. Never open with the team name or "Hi, we are…".
3. **"This is <Product>." by about 15 seconds.** Follow it with one plain sentence: what it does and for whom.
4. **One concrete worked example** from the demo data, with the exact numbers on screen (for example, "PO Rev 3 raised it to 4,000 A; the approved drawing says 3,200"). One case told well beats five named.
5. **How it works in two sentences and one visual.** Usually this splits what the model does from what code decides. Name the sponsor or track technology by name: their API, agent, MCP or platform.
6. **The real product on screen.** Use live-site screenshots or recordings with camera zooms, a cursor, clicks and pen marks. Give each feature 6–10 s, one or two sentences, and say what the judge sees.
7. **A "try it yourself" beat.** Show the one action a judge takes on the live URL, and what they get back.
8. **Proof numbers.** Use evaluation cases, tests, accuracy, latency and cost, each with its honest caveat. Label synthetic data as synthetic.
9. **A three-beat close.** A creed ("The model reads. Code decides. A person signs."), then "<Product>. <Tagline>.", then the URL on screen.
10. **The owner's face cam** for a human presence, plus **burned-in captions** (word highlight) for judges watching muted. Hide captions over the hook card and the outro.
11. **Clean delivery.** 1920×1080, 30 fps, H.264 + AAC, voice normalised to −16 LUFS. Use a short file name with the product name and "1080p". If a portal caps uploads, keep a copy under 25 MB.
12. **Truth.** Every number on screen must match the repo or the evaluation report. Use no invented customers, logos or quotes. All on-screen data is the product's own demo or synthetic data.

## Workflow

Work in this order. Each step unblocks the next, and the script drives all timing.

1. **Brief.** Find the time limit, the required content (problem, solution, demo, tech, sponsor use), the upload target (YouTube unlisted, Devpost, a form) and any size limit. Note the live URL and the repo.
2. **Survey the product.** Open every route of the live site, list the features and pick the single best worked example. Read the evaluation or results numbers from the repo, not from memory.
3. **Script first.** Copy `assets/SCRIPT-template.txt` to `<video>/SCRIPT.txt` and write it with `references/script.md`.
   - Fit the word budget: words = (target seconds − 8) × wpm / 60. Use 130 wpm for the owner reading on camera and 145 wpm for an ElevenLabs voice. For a 2:30 cap that is about 300 words; for a 3:00 cap, about 360 (face cam) or about 400 (AI voice).
   - Show the script to the user before building scenes, so they can record early.
4. **Start the project.** From the skill folder, run `HACKATHON_VIDEO_KIT="/path/to/explainer" bash scripts/new_video.sh "/path/to/new-video" Demo`. Supply a local ReleaseGate-style starter containing `remotion/src/Root.tsx`. The helper uses macOS sed and rsync. Without a starter, create a Remotion composition from the scene plan. Install dependencies in the new remotion folder.
5. **Brand it.** Copy the product's own CSS tokens (colours, fonts) into `lib.ts` `C`. The video should look like the product.
6. **Placeholder voice.** Run `python3 tools/placeholder_vo.py .`, then `align.py` on its transcript, so scenes can be timed before the real take exists.
7. **Capture.** Take Playwright shots of the live site at 1440×900 and 2× scale, with element boxes logged (`capture/lib.mjs`: `shot`, `el`, `burst`). Use demo or synthetic data only.
8. **Build scenes.** Make one scene per script section and cue every motion by phrase with `T("phrase")` / `TE("phrase")`, never with hand-typed seconds. Run `python3 tools/check_phrases.py .` after every script change.
9. **Draft and review.**
   - Render half-size hardware drafts (`references/pipeline.md`) and stills at key seconds with `stills.mjs`.
   - Look at the frames yourself: check for overlaps, text hidden behind the face cam, and cut-off words.
   - Send the user the draft.
10. **Real voice.**
    - When the face cam arrives, find the speech span with `silencedetect`.
    - Cut voice and picture from the same span with `facecam_voice.py` (add `--speed 1.03–1.08` if it runs long).
    - Run whisper, then `align.py`, then `check_phrases.py`.
    - Fix any phrase the speaker changed: either edit SCRIPT.txt to match what was said, or edit the lookup.
11. **Final.**
    - Software render with `--crf=18`. Check with `ffprobe` that the duration, size and codecs are right.
    - Grab frames at about six points and inspect them.
    - Send the file. Remind the user to upload early: YouTube processing can take hours near a deadline.

## Rules that save hours

- **The owner's global CLAUDE.md render rules win.** Drafts use `--hardware-acceleration=required --video-bitrate=4M --scale=0.5` (or 8M at full size). Finals use `--crf` with no hardware flag. Never combine `--crf` with hardware acceleration, and never add `--x264-preset` to drafts. If a hardware draft fails, rerun it with software encoding and tell the user.
- **Run long renders in the background.** Then verify with `ffprobe` and frame grabs. Never claim a render is good without looking at frames.
- **Voice and picture come from one take.** Cut both at the same timestamps. Lips that drift by more than 0.2 s look fake. If the voice is an AI voice, either drop the face cam or use the past lip-sync tools listed in `references/past-videos.md`.
- **Fix length with words first.** Cut words before reaching for speed. A ≤1.08× speed-up with pitch kept is invisible; jump cuts on a face cam are not.
- **Phrase lookups fail loudly.** `T()` throws when a phrase is missing, which kills a render late. That is why `check_phrases.py` exists.
- **Keep the face cam off the product.** Use a big card beside the hook and outro and a small window under the left rail in between, never over the screenshot.
- **Keep the video folder out of git** (`.git/info/exclude`), or keep media out of it. Never commit renders over 10 MB.
- **No AI attribution** in the video, the description or the credits.

## Finish

Report to the user:
- the output path
- duration against the limit
- size, resolution and codecs
- which checks ran (stills, ffprobe)
- what the user still has to do (record, upload, submit before the deadline)
