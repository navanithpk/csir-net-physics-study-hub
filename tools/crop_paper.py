"""Cuts each question of an official paper out of its PDF, for the mock test.

Run from the project root:  python tools/crop_paper.py
Needs the PDF named in study-hub/assets/official-*.js (download it from the `url` there).
The images are CSIR's text, so study-hub/official/ is git-ignored.
"""
import json
from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "study-hub" / "official"
done = []
for data in sorted((ROOT / "study-hub" / "assets").glob("official-*.js")):
    text = data.read_text(encoding="utf-8")
    paper = json.loads(text[text.index("push(") + 5 : text.rindex(");")])
    pdf = ROOT / paper["pdf"]
    if not pdf.exists():
        print("missing", pdf, "- download it from", paper["url"])
        continue
    doc = pdfium.PdfDocument(str(pdf))
    pages = {}
    folder = OUT / paper["id"]
    folder.mkdir(parents=True, exist_ok=True)
    for q in paper["qs"]:
        parts = []
        for page, x0, y0, x1, y1 in q["crop"]:
            if page not in pages:
                pages[page] = doc[page - 1].render(scale=2.4).to_pil().convert("L")
            im = pages[page]
            k = im.width / 1000  # crop boxes are in a 1000 px wide page, with a 60 px left margin
            parts.append(im.crop((round((x0 - 60) * k), round(y0 * k), round((x1 - 60) * k), round(y1 * k))))
        sheet = Image.new("L", (max(p.width for p in parts), sum(p.height for p in parts) + 8 * len(parts)), 255)
        y = 0
        for p in parts:
            sheet.paste(p, (0, y))
            y += p.height + 8
        sheet.save(folder / f"q{q['n']:02d}.webp", quality=80)
    done.append(paper["id"])
    print(paper["id"], len(paper["qs"]), "questions")
OUT.mkdir(exist_ok=True)
(OUT / "images.js").write_text("window.OFFICIAL_IMAGES = " + json.dumps({d: True for d in done}) + ";\n", encoding="utf-8")
