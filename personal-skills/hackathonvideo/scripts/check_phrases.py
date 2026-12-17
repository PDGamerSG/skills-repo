"""Check that every phrase the scenes look up with T("...") or TE("...") exists in timing.json.

Usage: python3 check_phrases.py <video-root>
Scans <video-root>/remotion/src/**/*.ts(x). T() throws at render time when a phrase is missing, which kills a
long render late; run this after every script change and every re-alignment, before rendering.
Only literal first arguments are checked. Exit code 1 if anything is missing.
"""
import glob
import json
import re
import sys

ROOT = sys.argv[1]
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
words = [norm(w['w']) for w in json.load(open(f'{ROOT}/remotion/public/timing.json'))['words']]
joined = ' ' + ' '.join(words) + ' '
missing = []
count = 0
for f in sorted(glob.glob(f'{ROOT}/remotion/src/**/*.ts*', recursive=True)):
    src = open(f).read()
    for m in re.finditer(r'\bTE?\(\s*"([^"]+)"', src):
        count += 1
        phrase = ' ' + ' '.join(norm(w) for w in m.group(1).split()) + ' '
        if phrase not in joined:
            line = src.count('\n', 0, m.start()) + 1
            missing.append(f'{f.replace(ROOT + "/", "")}:{line}  "{m.group(1)}"')
print(f'{count} phrase lookups checked, {len(missing)} missing')
for x in missing:
    print('  MISSING', x)
sys.exit(1 if missing else 0)
