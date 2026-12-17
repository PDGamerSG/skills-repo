#!/usr/bin/env bash
# Start a new explainer video from the ReleaseGate explainer kit (the newest RelayProof-style video).
#
# Usage: bash new_video.sh <new-video-folder> [CompositionId]
#
# Copies the Remotion project and tools WITHOUT the ReleaseGate media (face cam, voice, shots, renders),
# swaps in this skill's generic tools, writes a SCRIPT.txt template, and renames the composition.
# After it runs, the scenes still describe ReleaseGate: rewrite lib.ts colours, motion.tsx, screens.tsx,
# Main.tsx SCENES and capture/app.mjs for the new product (see the skill's references/pipeline.md).
set -euo pipefail
KIT="${HACKATHON_VIDEO_KIT:?Set HACKATHON_VIDEO_KIT to the folder containing remotion/src}"
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:?usage: new_video.sh <new-video-folder> [CompositionId]}"
COMP="${2:-Explainer}"
[ -d "$KIT/remotion/src" ] || { echo "kit not found at $KIT (moved?). Copy any RelayProof-style video's remotion/ folder instead." >&2; exit 1; }
[ -e "$DEST/remotion" ] && { echo "$DEST/remotion already exists; not overwriting" >&2; exit 1; }
mkdir -p "$DEST"/{src-media,asr,out,tools}
rsync -a \
  --exclude node_modules --exclude 'public/shots' --exclude 'public/facecam' --exclude 'public/docs' \
  --exclude 'public/vo.mp3' --exclude 'public/timing.json' --exclude 'public/logo.svg' \
  "$KIT/remotion/" "$DEST/remotion/"
mkdir -p "$DEST/remotion/public/shots" "$DEST/remotion/public/facecam"
echo '{}' > "$DEST/remotion/public/shots/log.json"
echo '{}' > "$DEST/remotion/public/shots/sizes.json"
cp "$SKILL"/scripts/{script.py,align.py,placeholder_vo.py,facecam_voice.py,sync_audio.py,check_phrases.py} "$DEST/tools/"
cp "$SKILL/scripts/stills.mjs" "$DEST/remotion/stills.mjs"
[ -e "$DEST/SCRIPT.txt" ] || cp "$SKILL/assets/SCRIPT-template.txt" "$DEST/SCRIPT.txt"
sed -i '' "s/id=\"ReleaseGate\"/id=\"$COMP\"/" "$DEST/remotion/src/Root.tsx"
cat <<EOF
Created $DEST
  SCRIPT.txt              write the narration here first (template copied)
  remotion/src/lib.ts     replace the C colour tokens with the new product's CSS tokens
  remotion/src/config.ts  FACECAM (src null until the take exists) and SITE
  remotion/src/motion.tsx, screens.tsx, Main.tsx SCENES   still ReleaseGate scenes: rewrite per section
  remotion/capture/       lib.mjs is generic; rewrite app.mjs and BASE in lib.mjs for the new site
Next: cd "$DEST/remotion" && npm install
EOF
