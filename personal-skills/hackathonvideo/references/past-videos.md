# Past videos (catalog)

`$H` denotes your local hackathon project folder. The original projects are separate from this skill.

| Video | Folder | Length | Style | Voice / face cam | Borrow for |
|---|---|---|---|---|---|
| **ReleaseGate explainer** (8 Dec 2026, newest kit) | `$H/kaya ai/video/explainer` | 2:27 (cap 2:30) | A. Rail + Screen | Owner on face cam, one take, `--speed 1.05`; 4:3 window | Everything: `new_video.sh` copies this |
| ReleaseGate older demo | `$H/kaya ai/video` | 2:55 drafts | B. Browser + chapter panel | `cutcam.py` pause trimming | CDP screencast capture with an injected cursor (`capture/rec.mjs`), `tools/timeline.py` caption builder |
| **RelayProof** (the "RelayProof style") | `$H/bifrost research/RelayProof Video` | 4:10 | A | Camera audio; ElevenLabs version dropped | `elevenlabs-script.md` format, `facecam_sync.py` / `facecam_check.py`, `tools/sizes.py`, sun wipe |
| SpecLens | `$H/hack with bangalore(speclens)/SpecLens Video` | 4:19 | A, no face cam | ElevenLabs | Scan wipe, Kalam handwriting, local capture server |
| KeepAlive | `$H/KeepAlive Video` | 2:45 (cap 3:00) | A, round bubble | ElevenLabs + separate cam, DTW lip sync | `tools/lipsync.py`, `warp.py`, `checksync.py`; audio-reactive ring; `Thumbnail.tsx` |
| Untangle tour | `$H/Untangle/video` | 2:55 | B, no face cam | 18 ElevenLabs clips, one per chapter | `capture/scenes.mjs` (logs every step), `plan.ts` (captured steps to frame plan), `voice.mjs`, 25 MB two-pass encode, 4K master |
| ThokDesk | `$H/ThokDesk Video` | 2:57 | B, 16:9 face cam card | One take; read along to a muted draft | Chapter cut from one screen recording, Devanagari fonts, name tag on the cam |
| Kavach | `$H/Agent Verse Project/agentverse-26/video` | 2:48 | C. Dark stage | One take | `lib/time.tsx` pins scene moments to voice seconds; `capture/capture_landing.py`; npm `draft` and `final` scripts |
| Bifrost pitch and growth plan | `$H/Aditya bhiya bifrost video/bifrost-videos` | 3:22 / 5:35 | D. Face-cam-led | Another presenter | `scripts/prep.py` (silence cuts, whisper with a vocabulary prompt, name `FIXES`), `tighten.py`, `retime.py`, `kit/FaceCam.tsx` modes with punch-in |
| Interface Wars | `$H/toggle wars/interface-wars/recording` | 2:49 (cap 3:00) | E. Real recording | Face cam overlay | `SCRIPT.md` (Time, On screen, Say), `SCRIPT.srt` as teleprompter, OBS websocket recording, `assemble.mjs`, `final.mjs` |
| Foothold | `$H/neo4j final/video` | 2:00 | Captions only, no voice | — | Fixed-length scenes when there is no narration |

Rendered only (no source kept):

| Video | Length |
|---|---|
| `$H/DealerWatch Video/DealerWatch Pitch 4K.mp4` | 2:57 |
| `$H/Reporter to Release Video/Reporter to Release Explainer 1080p.mp4` | 2:52 |
| `$H/Vision/Vision Explainer.mp4` | 2:57 |
| `$H/strange devs/BLR Air Window 1080p.mp4` | 2:26 |
| `$H/hack with bangalore(speclens)/SpecLens Explainer.mp4` | 3:11 |

## Script and planning documents worth reading

- `$H/kaya ai/video/explainer/SCRIPT.txt` (302 words) and `asr/SCRIPT-long.txt` (610 words): the cut done right.
- `$H/bifrost research/RelayProof Video/elevenlabs-script.md`: section map table and ElevenLabs settings.
- `$H/paypal project/docs/DEMO_SCRIPT.md`:
  - open with the problem and who it is for
  - show the sponsor's tech end to end
  - cut loading screens
  - upload to YouTube early
  - a "Lines to avoid" list
- `$H/stock switch/PITCH.md`: a 2:35 video script, shot list, presentation timing, Q&A prep and a demo checklist.
- `$H/Meta project/docs/video-script.md`: a rubric column and an **AHA** marker per section; "sped up ×2" label on sped-up footage; unlisted YouTube.
- `$H/toggle wars/interface-wars/docs/DEMO_STORYBOARD.md`:
  - pre-flight: 125% zoom, Do Not Disturb, keys off camera
  - "If a live take fails" fallbacks
- `$H/strange devs/docs/submission.md`: a 2-minute and a 3–5 minute demo outline.

## Lessons from the record

- Almost every final lands at 2:25–2:57, because caps are "under 3:00" or "under 2:30". Explainers ran 4+ minutes only when there was no cap.
- The owner reads at about 126–135 wpm on camera; ElevenLabs voices run 140–155 wpm.
- Mixing an ElevenLabs voice with a face cam from a different take never looked right. Using the camera's own audio fixed it.
- Re-recording costs the owner time. Send the script early, and keep the long version for later rounds.
- `T()` lookups broke twice after wording changes. Run `check_phrases.py` before every render.
- The owner prefers a 4:3 rounded rectangle face cam over a circle.
