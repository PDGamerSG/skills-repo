"""Shared: the narration words from SCRIPT.txt.

SCRIPT.txt layout: reading notes for the speaker, then a line of 20+ dashes, then the narration.
Inside the narration:
  (pause)        a half-second stop between sections (not spoken)
  [key]          optional line naming the section that follows, e.g. [hook] (not spoken)
"""
import re

TAG = re.compile(r'^\s*\[([a-z0-9_-]+)\]\s*$', re.M)


def raw_narration(root):
    raw = open(f'{root}/SCRIPT.txt').read()
    if '-' * 20 not in raw:
        raise SystemExit('SCRIPT.txt needs a line of 20+ dashes between the reading notes and the narration')
    body = raw.split('-' * 20, 1)[1]
    return re.sub(r'^-+\s*$', '', body, flags=re.M)


def narration(root):
    """Spoken text with (pause) marks kept and [key] tags removed."""
    return TAG.sub('', raw_narration(root))


def words(root):
    return narration(root).replace('(pause)', ' ').split()


def blocks(root):
    """[(key or None, first three words)] for each (pause)-separated block, in order."""
    out = []
    for part in raw_narration(root).split('(pause)'):
        m = TAG.search(part)
        text = TAG.sub('', part).split()
        if text:
            out.append((m.group(1) if m else None, ' '.join(text[:3])))
    return out
