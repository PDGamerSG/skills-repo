"""Align SCRIPT.txt to whisper-cli word timings and write remotion/public/timing.json.

Usage: python3 align.py <video-root> <vo-length-seconds>
Needs <video-root>/asr/vo.json from:
  whisper-cli -m ~/.cache/whisper/ggml-base.en.bin -f asr/vo.wav -ml 1 -sow -oj -of asr/vo

Sections, in order of preference:
  1. <video-root>/sections.json: [["hook", "A switchgear lineup"], ["meet", "This is ReleaseGate."], ...]
     (the phrase is the exact first words of the section, punctuation included, as in SCRIPT.txt)
  2. [key] tags in SCRIPT.txt above each block
  3. otherwise s01, s02, ... one per (pause)-separated block
Optional <video-root>/aliases.json: {"script word normalised": "what whisper writes"} for names whisper mishears.

timing.json = {words: [{w, s, e}], sections: [{key, word, t}], voLength}. Scenes look phrases up with T()/TE().
"""
import difflib
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from script import blocks, words

ROOT, VO_LEN = sys.argv[1], float(sys.argv[2])
script = words(ROOT)
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
# Number words whisper usually writes as digits.
ALIAS = {'zero': '0', 'one': '1', 'two': '2', 'three': '3', 'four': '4', 'five': '5', 'six': '6', 'seven': '7',
         'eight': '8', 'nine': '9', 'ten': '10', 'eleven': '11', 'twelve': '12', 'fifteen': '15', 'twenty': '20',
         'twentyone': '21', 'thirty': '30', 'forty': '40', 'fifty': '50', 'hundred': '100', 'thousand': '000',
         'percent': '%'}
if os.path.exists(f'{ROOT}/aliases.json'):
    ALIAS.update({norm(k): norm(v) for k, v in json.load(open(f'{ROOT}/aliases.json')).items()})


def asr_words():
    d = json.load(open(f'{ROOT}/asr/vo.json'))
    out = []
    for s in d['transcription']:
        for piece in s['text'].strip().split():
            n = norm(piece)
            if n:
                out.append((n, s['offsets']['from'] / 1000, s['offsets']['to'] / 1000))
    return out


asr = asr_words()
a = [norm(w) for w in script]
b = [w[0] for w in asr]
t = [None] * len(script)


def match(aa):
    for blk in difflib.SequenceMatcher(None, aa, b, autojunk=False).get_matching_blocks():
        for k in range(blk.size):
            if t[blk.a + k] is None:
                t[blk.a + k] = (asr[blk.b + k][1], asr[blk.b + k][2])


match(a)
match([ALIAS.get(w, w) for w in a])
known = [i for i, v in enumerate(t) if v]
if not known:
    raise SystemExit('no script word matched the transcript: check asr/vo.json and SCRIPT.txt')
# Fill unmatched words by interpolating between their matched neighbours.
for i in range(len(t)):
    if t[i] is None:
        lo = max([k for k in known if k < i], default=None)
        hi = min([k for k in known if k > i], default=None)
        if lo is None:
            t[i] = (t[hi][0], t[hi][0])
        elif hi is None:
            t[i] = (t[lo][1], t[lo][1] + 0.3)
        else:
            f = (i - lo) / (hi - lo)
            s = t[lo][1] + f * (t[hi][0] - t[lo][1])
            t[i] = (s, s + 0.2)
for i in range(1, len(t)):  # keep times monotonic
    if t[i][0] < t[i - 1][0]:
        t[i] = (t[i - 1][0], max(t[i - 1][0], t[i][1]))
print(f'matched {len(known)} of {len(script)} words ({100 * len(known) / len(script):.0f}%). Below about 85%, check the take against SCRIPT.txt.')

if os.path.exists(f'{ROOT}/sections.json'):
    SECTIONS = [tuple(x) for x in json.load(open(f'{ROOT}/sections.json'))]
else:
    SECTIONS = [(key or f's{i + 1:02d}', first) for i, (key, first) in enumerate(blocks(ROOT))]
sec, start = [], 0
for key, phrase in SECTIONS:
    pw = phrase.split()
    for i in range(start, len(script)):
        if script[i:i + len(pw)] == pw:
            sec.append({'key': key, 'word': i, 't': round(t[i][0], 3)})
            start = i + 1
            break
    else:
        raise SystemExit(f'section {key}: phrase "{phrase}" not found in SCRIPT.txt after word {start}')
out = {'words': [{'w': w, 's': round(x, 3), 'e': round(y, 3)} for w, (x, y) in zip(script, t)],
       'sections': sec, 'voLength': VO_LEN}
os.makedirs(f'{ROOT}/remotion/public', exist_ok=True)
json.dump(out, open(f'{ROOT}/remotion/public/timing.json', 'w'), indent=1)
for s in sec:
    print(f"{s['key']:<12} {s['t']:7.2f}s  word {s['word']}")
