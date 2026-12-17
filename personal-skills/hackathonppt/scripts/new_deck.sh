#!/usr/bin/env bash
# Start a pitch deck project from the skill template.
# Usage: bash new_deck.sh <project>/pitch [DeckName]
# Creates <dest>/deck-src/ with deck.js (template), apply_theme.js, tintdiag.py, lightdiag.py, fonts/,
# img/ and img/diagrams/, a build.sh, and installs pptxgenjs 3.12. Builds the placeholder deck once.
set -euo pipefail
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:?usage: new_deck.sh <project>/pitch [DeckName]}"
NAME="${2:-Pitch}"
SRC="$DEST/deck-src"
[ -e "$SRC/deck.js" ] && { echo "$SRC/deck.js already exists; not overwriting" >&2; exit 1; }
mkdir -p "$SRC/fonts" "$SRC/img/diagrams"
cp "$SKILL/assets/deck-template.js" "$SRC/deck.js"
cp "$SKILL/scripts/apply_theme.js" "$SKILL/scripts/tintdiag.py" "$SKILL/scripts/lightdiag.py" "$SRC/"
cp "$SKILL/assets/fonts/"*.fntdata "$SRC/fonts/"
cat > "$SRC/build.sh" <<EOF
#!/bin/sh
# Rebuild ../$NAME.pptx, then render it for checking: PDF plus one PNG per slide in ../check/.
set -e
cd "\$(dirname "\$0")"
NODE_PATH="\$PWD/node_modules" node deck.js "../$NAME.pptx"
python3 "$SKILL/scripts/render_check.py" "../$NAME.pptx" ../check
EOF
chmod +x "$SRC/build.sh"
cd "$SRC"
[ -f package.json ] || npm init -y >/dev/null
npm install --silent pptxgenjs@3.12.0
NODE_PATH="$PWD/node_modules" node deck.js "../$NAME.pptx"
echo "Deck project ready in $SRC. Edit deck.js (CFG, THEME, slides), then ./build.sh"
