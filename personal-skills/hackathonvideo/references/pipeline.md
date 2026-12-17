# Pipeline: from script to final file

Paths below assume a video folder made by `scripts/new_video.sh`:

```
<project>/video/explainer/
  SCRIPT.txt            narration (drives captions and timing)
  sections.json         optional: [[key, first words], ...]; else [key] tags or s01..sNN
  aliases.json          optional: names whisper mishears
  say_fix.json          optional: how `say` should pronounce words
  src-media/            facecam.mov (and voice.wav if recorded apart)
  asr/                  vo.wav, vo.json (whisper), placeholder files, SCRIPT-long.txt
  tools/                the skill's python tools (copied)
  remotion/
    src/                lib.ts, components.tsx, Main.tsx, motion.tsx, screens.tsx, config.ts, Root.tsx, index.ts
    capture/            lib.mjs (generic Playwright helpers), app.mjs (per product)
    public/             timing.json, vo.mp3, facecam/facecam.mp4, shots/ (+log.json, sizes.json), sfx/, fonts/
    stills.mjs
  out/                  drafts and the final
```

Keep `video/` out of git: add it to `.git/info/exclude`.

## Tools needed

- Node and npm for Remotion 4.0.548 or later (`@remotion/cli`, `@remotion/google-fonts`, `@remotion/media-utils`), React 19 and Playwright.
- ffmpeg and ffprobe.
- `whisper-cli` (whisper.cpp) with `~/.cache/whisper/ggml-base.en.bin`.
- Python 3 with numpy (needed only by `sync_audio.py`).
- macOS `say`, for placeholder voice.

## 1. Capture the product

`remotion/capture/lib.mjs` has generic helpers. Rewrite `app.mjs` per product.

- `open()` launches Chromium at 1440×900 with `deviceScaleFactor` 2 and the scrollbars hidden.
- `shot(p, name, { boxes })` takes a viewport screenshot and records the boxes of named locators (CSS px) in `public/shots/log.json`.
- `el(locator, name)` takes an element screenshot, for a floating card.
- `burst(p, prefix, count, { every, between })` takes a run of JPEG frames that plays back as motion (typing, a list filtering, a cmd+K palette).

Then write `public/shots/sizes.json`, mapping each file to its [w, h]. The RelayProof `tools/sizes.py` does this.

Rules:
- Capture only the product's own demo or synthetic data, signed in with a test account.
- Wait for fonts and network idle. Close toasts. Use the light theme unless the product is dark.
- Record a box for every element a scene will zoom to, click or mark. `camOn`, `clickOn` and `markOn` read these boxes, so the scenes need no hand-typed coordinates.
- For files a judge uploads, capture the real try-it page with a sample loaded.

## 2. Voice: three options

| Option | When | How |
|---|---|---|
| **Owner on face cam** (default) | The owner records the script on camera | Voice comes from the camera's audio; lips match for free |
| **Separate mic track** | Better mic, same take | `sync_audio.py <root> voice.wav` prints the offset (above 0.3 match strength is good; a clap helps); pass `--voice voice.wav --offset <s>` to `facecam_voice.py` |
| **ElevenLabs** | No face cam, or a no-face-cam cut | Settings in `script.md`. Do not pair it with a face cam from another take unless you lip-sync (KeepAlive `lipsync.py` and `warp.py`, or RelayProof `facecam_sync.py`) |

**Placeholder first.** `python3 tools/placeholder_vo.py .` makes `vo.mp3` with `say` (Samantha, 150 wpm) so you can build and time scenes before the take exists. Align it the same way as the real voice (step 3).

## 3. Cut, transcribe, align

Run from the video folder:

```bash
# where speech starts and ends in the take
ffmpeg -i src-media/facecam.mov -vn -af silencedetect=noise=-40dB:d=0.4 -f null - 2>&1 | grep silence_
# cut voice and picture at the same span (add a little air); --speed fits a cap
python3 tools/facecam_voice.py . <start> <end> [--voice voice.wav --offset <s>] [--speed 1.05]
# word timings
ffmpeg -y -i remotion/public/vo.mp3 -ar 16000 -ac 1 asr/vo.wav
whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -f asr/vo.wav -ml 1 -sow -oj -of asr/vo
python3 tools/align.py . "$(ffprobe -v error -show_entries format=duration -of csv=p=0 remotion/public/vo.mp3)"
python3 tools/check_phrases.py .
```

- `facecam_voice.py` processes the two streams separately:
  - Audio: `atempo`, `highpass=70`, `afftdn`, a light compressor, `loudnorm I=-16:TP=-1.5:LRA=9`, written to `vo.mp3`.
  - Picture: `setpts`, 30 fps, scaled to 1080 high, the last frame held 3 s, written to `facecam/facecam.mp4`.
- `align.py` matches script words to whisper words with difflib. It retries with number aliases, interpolates the rest and prints the match rate.
  - In the last take, 283 of 302 words matched. Whisper mishearings ("Depends" for "Hand-offs", "ember" for "Amber") are handled by the interpolation; add them to `aliases.json` if a section start is hit.
- If the speaker changed wording, either update SCRIPT.txt to match (the captions then match the speech) or update the phrase lookups. Then re-run `check_phrases.py`.
- Set `FACECAM.src = "facecam/facecam.mp4"` in `config.ts`.

**Length math.** Final length = vo length + `TAIL` (2.6 s).
- If it is over the cap, cut words first, then re-record or re-cut with `--speed`. Up to 1.08× is invisible.
- Example: the ReleaseGate take ran 151 s of speech, cut with `1.30 152.60 --speed 1.05`, giving 2:26.8 under a 2:30 cap.

## 4. Scenes and timing

- `lib.ts` exposes:
  - `T(phrase, after?)`: start second of the phrase. It throws if the phrase is missing.
  - `TE(phrase)`: end second of the phrase.
  - `sec(key)` and `secEnd(key)`: section bounds.
  - `prog`, `ease`, `easeOut`, `easeBack`, `lerp`, `clamp`.
  - `camOn`, `markOn`, `clickOn`, `shotFile`, `burstFiles`.
- `Main.tsx` maps section keys to scene components. Each scene runs inside its section with 0.4 s fades. It also wires the backdrop dark/light switch, the face cam poses, the captions (with hide ranges), the voice, and the sound effects (whoosh per section, click per `CLICK_TIMES`, pop per `STAMP_TIMES`).
- Put pure motion-graphic scenes (hook, example, how, sponsor, proof, outro) in `motion.tsx`, and screenshot scenes (the product tour) in `screens.tsx`.
- When two cues must sit between spoken phrases, use `lerp(T(a), T(b), 0.45)` instead of a fixed offset. It survives re-recording.

## 5. Render and check

Follow the owner's global CLAUDE.md render rules:

```bash
cd remotion
# draft: hardware encoder, half size
npx remotion render src/index.ts <CompId> ../out/draft-half.mp4 --hardware-acceleration=required --video-bitrate=4M --scale=0.5
# full-size draft if needed
npx remotion render src/index.ts <CompId> ../out/draft-full.mp4 --hardware-acceleration=required --video-bitrate=8M
# final: software encoder
npx remotion render src/index.ts <CompId> "../out/<Product>-explainer-1080p.mp4" --crf=18
# stills for review (half size)
COMP=<CompId> node stills.mjs ../out/stills 5 15 30 60 90 120
# studio for interactive scrubbing
npx remotion studio src/index.ts
```

Rules:
- Never combine `--crf` with `--hardware-acceleration=required`, and never put `--x264-preset` on drafts. If a hardware draft fails, rerun it in software and tell the user.
- The log line `Encoder: libx264, hardware accelerated: false` near the end of a hardware render is harmless.
- Run renders in the background. A 2:30 final takes several minutes.
- Verify the result: `ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of json <file>`.
- Then grab and inspect frames: `ffmpeg -ss 60 -i <file> -frames:v 1 /tmp/f60.jpg`, plus 5–6 more points.
- Listen to the start and end for clipped words.

**Size limits.**
- For a portal capped at 25 MB, re-encode with two-pass x264: `-b:v 1000k -pass 1` / `-pass 2`, with AAC at 128k. Untangle got 2:55 into 23 MB this way.
- For quality masters, `--crf=16 --audio-bitrate=320k` and a 4K render (`--scale=2`) have been used.

## 6. Deliver

- Use the file name `<Product>-explainer-1080p.mp4`, or keep the hackathon's naming.
- Upload early. YouTube "unlisted" works for most hackathons, and processing near a deadline can take hours. Check the video plays at 1080p before submitting the link.
- Things the user does, never you:
  - recording the take
  - uploading to YouTube or Devpost
  - submitting the form
- Add a thumbnail if the platform shows one. KeepAlive used a separate Remotion `Still` composition (`Thumbnail.tsx`).
