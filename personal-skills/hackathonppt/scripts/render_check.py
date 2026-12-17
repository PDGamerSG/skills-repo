"""Render a deck for checking: PDF via LibreOffice, one PNG per slide, a contact sheet, and text checks.

Usage: python3 render_check.py <deck.pptx> [out_dir]   (default out_dir: <deck folder>/check)
Needs: soffice (LibreOffice), pymupdf, Pillow, python-pptx.
Writes <out_dir>/<deck>.pdf, slide-NN.png (1600 px wide) and contact.jpg, and prints a report:
  - slides without speaker notes (every slide needs notes)
  - leftover <placeholder> text from the template (code such as <file> can trip it; judge by eye)
  - slides with more than 170 words on the slide (past content slides ran 80-215; aim for 60-150)
  - bullet characters (lists are ruled rows, not bullets)
  - titles long enough to wrap onto a second line
Then LOOK at the PNGs: overflow, overlap, clipped text and cramped tables are only visible there.
LibreOffice is for checking; export the final PDF from PowerPoint (File > Save As > PDF) when it is installed.
"""
import os
import re
import subprocess
import sys

import pymupdf
from PIL import Image
from pptx import Presentation

deck = os.path.abspath(sys.argv[1])
out = os.path.abspath(sys.argv[2]) if len(sys.argv) > 2 else os.path.join(os.path.dirname(deck), 'check')
os.makedirs(out, exist_ok=True)
base = os.path.splitext(os.path.basename(deck))[0]

subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', out, deck], check=True,
               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
pdf = os.path.join(out, base + '.pdf')
doc = pymupdf.open(pdf)
pngs = []
for i, page in enumerate(doc, 1):
    pix = page.get_pixmap(matrix=pymupdf.Matrix(1600 / page.rect.width, 1600 / page.rect.width))
    p = os.path.join(out, f'slide-{i:02d}.png')
    pix.save(p)
    pngs.append(p)

cols, tw = 4, 400
thumbs = [Image.open(p).convert('RGB') for p in pngs]
th = int(tw * thumbs[0].height / thumbs[0].width) if thumbs else 225
sheet = Image.new('RGB', (cols * (tw + 10) + 10, ((len(thumbs) + cols - 1) // cols) * (th + 10) + 10), 'white')
for i, im in enumerate(thumbs):
    sheet.paste(im.resize((tw, th)), (10 + (i % cols) * (tw + 10), 10 + (i // cols) * (th + 10)))
sheet.save(os.path.join(out, 'contact.jpg'), quality=85)

prs = Presentation(deck)
issues = []
for i, slide in enumerate(prs.slides, 1):
    text = ' '.join(sh.text_frame.text for sh in slide.shapes if sh.has_text_frame)
    for sh in slide.shapes:
        if sh.has_table:
            text += ' ' + ' '.join(c.text for row in sh.table.rows for c in row.cells)
    notes = slide.notes_slide.notes_text_frame.text.strip() if slide.has_notes_slide else ''
    if not notes:
        issues.append(f'slide {i}: no speaker notes')
    ph = re.findall(r'<[^<>]{2,80}>', text + ' ' + notes)
    if ph:
        issues.append(f'slide {i}: {len(ph)} placeholder(s) left, e.g. {ph[0]}')
    title = slide.shapes.title.text_frame.text if slide.shapes.title is not None else ''
    if len(title) > 58:
        issues.append(f'slide {i}: title is {len(title)} characters and will likely wrap at 28 pt (keep it under about 58)')
    words = len(text.split())
    if words > 170:
        issues.append(f'slide {i}: {words} words on the slide (aim for 60-150; move detail to the notes)')
    if re.search(r'(^|\n)\s*[•▪●◦-]\s', text):
        issues.append(f'slide {i}: bullet characters (use ruled rows)')
print(f'{len(prs.slides)} slides, {prs.slide_width / 914400:.2f} x {prs.slide_height / 914400:.2f} in')
print(f'PDF: {pdf}\nPNGs: {out}/slide-NN.png\nContact sheet: {out}/contact.jpg')
print(f'{len(issues)} issue(s)' + (':' if issues else ''))
for x in issues:
    print('  ' + x)
