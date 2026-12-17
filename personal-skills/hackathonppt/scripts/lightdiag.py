"""Undo Excalidraw's dark-mode export filter (invert(93%) hue-rotate(180deg)) so the
diagrams come back in their light-mode colours, then tint the white paper to the slide
background so the sketch sits directly on the slide.
usage: lightdiag.py out_dir paper_hex in.png..."""
import sys, numpy as np
from PIL import Image
out, paper, files = sys.argv[1], sys.argv[2], sys.argv[3:]
# CSS hue-rotate(180deg) matrix; it is its own inverse
A = np.array([[0.213, 0.715, 0.072]] * 3)
M = 2 * A - np.eye(3)
p = np.array([int(paper[i:i + 2], 16) for i in (0, 2, 4)]) / 255
for f in files:
    im = np.asarray(Image.open(f).convert("RGB")).astype(float) / 255
    x = im @ M.T
    light = np.clip((0.93 - x) / 0.86, 0, 1)      # inverse of invert(93%)
    tinted = light * p                             # multiply: white paper becomes slide colour
    name = f.rsplit("/", 1)[-1]
    Image.fromarray((tinted * 255 + 0.5).astype("uint8")).save(f"{out}/{name}")
    print(name, im.shape[1], im.shape[0])
