"""Tint the white paper of the light Excalidraw exports to the slide background, so the
sketch sits directly on the slide (multiply: white becomes the paper colour, ink stays ink).
usage: tintdiag.py out_dir paper_hex in.png..."""
import sys
from PIL import Image, ImageChops

out, paper, files = sys.argv[1], sys.argv[2], sys.argv[3:]
rgb = tuple(int(paper[i:i + 2], 16) for i in (0, 2, 4))
for f in files:
    im = Image.open(f).convert("RGBA")
    flat = Image.new("RGBA", im.size, "white")
    flat.alpha_composite(im)
    tinted = ImageChops.multiply(flat.convert("RGB"), Image.new("RGB", im.size, rgb))
    name = f.rsplit("/", 1)[-1]
    tinted.save(f"{out}/{name}")
    print(name, im.size[0], im.size[1])
