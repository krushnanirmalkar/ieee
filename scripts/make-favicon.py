"""Cut the college emblem out of the D Y Patil logo lockup and save it as a square
favicon, so the browser tab shows the mark rather than a squashed wide lockup.

The source PNG is a transparent lockup (emblem at the left, blue text to the right), so
"non-white" is measured on the image composited over white. The emblem is found by its
green/orange pixels — the text is blue only — and the crop is the emblem's own box plus a
small margin, centred on a square white plate.

Run:  python -I scripts/make-favicon.py
"""
from PIL import Image
import os

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(HERE, "public", "images", "dypt-logo.png")
OUT = os.path.join(HERE, "public", "images", "dypt-emblem.png")
SIZE = 256  # 16x16 favicons are served from this; 256 also covers apple-touch-icon

src = Image.open(SRC)
flat = Image.new("RGB", src.size, "white")
flat.paste(src, mask=src.split()[-1] if src.mode == "RGBA" else None)

w, h = flat.size
px = flat.load()


def coloured(r, g, b):
    """The green square and the orange marks — the only parts that are neither blue nor white."""
    if g > 90 and g > r + 25 and g > b + 25:
        return True
    return r > 140 and r > b + 40 and g > b + 10 and g < r


xs, ys = [], []
for y in range(h):
    for x in range(w):
        if coloured(*px[x, y]):
            xs.append(x)
            ys.append(y)

if not xs:
    raise SystemExit("no green/orange emblem found - check the source image")

x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
# the mark is a square-ish stack, so pad by a share of its own size rather than a fixed
# number of pixels, and keep clear of the wordmark to the right
pad = int(max(x1 - x0, y1 - y0) * 0.10)
left, right = max(0, x0 - pad), min(w, x1 + pad + 1)
top, bottom = max(0, y0 - pad), min(h, y1 + pad + 1)

mark = flat.crop((left, top, right, bottom))

side = int(max(mark.size) * 1.10)
plate = Image.new("RGB", (side, side), "white")
plate.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
plate = plate.resize((SIZE, SIZE), Image.LANCZOS)
plate.save(OUT, optimize=True)

print(f"source {w}x{h}; emblem ({x0},{y0})-({x1},{y1}); crop ({left},{top},{right},{bottom})")
print(f"wrote {OUT} {SIZE}x{SIZE}, {os.path.getsize(OUT) // 1024 + 1} kB")
