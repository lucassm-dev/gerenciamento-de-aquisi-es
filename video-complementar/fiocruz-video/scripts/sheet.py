"""Contact sheet: python scripts/sheet.py <dir> <out.png> [cols] [width]"""
import sys, pathlib
from PIL import Image, ImageDraw

d = pathlib.Path(sys.argv[1])
out = sys.argv[2]
cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
W = int(sys.argv[4]) if len(sys.argv) > 4 else 640
files = sorted(d.glob("f*.png"))
ims = [Image.open(f).convert("RGB") for f in files]
h = int(W * 9 / 16)
rows = (len(ims) + cols - 1) // cols
sheet = Image.new("RGB", (cols * W, rows * (h + 22)), "white")
dr = ImageDraw.Draw(sheet)
for i, (f, im) in enumerate(zip(files, ims)):
    x, y = (i % cols) * W, (i // cols) * (h + 22)
    sheet.paste(im.resize((W, h)), (x, y + 22))
    fr = int(f.stem[1:])
    dr.text((x + 6, y + 4), f"{f.stem}  t={fr / 30:.1f}s", fill="black")
sheet.save(out)
print(out, sheet.size)
