"""Builds the logo variants, course images, level-up GIF and favicon in public/ and app/.
Needs `npm install` first (fonts come from node_modules) and Pillow."""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

BASE = Path(__file__).resolve().parent.parent
PUB = BASE / "public" / "images"
FONTS = BASE / "node_modules" / "@fontsource"
VOID, INK, MUTED = (6, 5, 15), (236, 233, 255), (170, 163, 212)
VIOLET, CYAN, LIME, LINE = (180, 77, 255), (44, 245, 255), (184, 255, 61), (52, 42, 120)

def bold(s): return ImageFont.truetype(str(FONTS / "chakra-petch/files/chakra-petch-latin-700-normal.woff"), s)
def pixel(s): return ImageFont.truetype(str(FONTS / "press-start-2p/files/press-start-2p-latin-400-normal.woff"), s)

# Logo: the original is dark ink on a light background, so turn the ink into white-with-alpha.
src = Image.open(BASE / "assets" / "logo-original.jpg").convert("L")
alpha = src.point(lambda v: max(0, min(255, int((235 - v) * 255 / 195))))
logo = Image.new("RGBA", src.size, (255, 255, 255, 0)); logo.putalpha(alpha)
solid = alpha.point(lambda v: 255 if v > 60 else 0)

def padded(box, ratio, margin=40):
    img = logo.crop(box)
    w, h = img.size; cw, ch = w + 2 * margin, h + 2 * margin
    if cw / ch < ratio: cw = math.ceil(ch * ratio)
    else: ch = math.ceil(cw / ratio)
    out = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    out.paste(img, ((cw - w) // 2, (ch - h) // 2), img)
    return out

W, H = src.size
mark_box = solid.crop((0, 0, W, int(H * 0.61))).getbbox()      # the NA symbol only
full_box = solid.getbbox()                                       # symbol + name
padded(mark_box, 8 / 5).save(PUB / "logo-mark.png")
padded(full_box, 10 / 7).save(PUB / "logo-full.png")

mark = logo.crop(mark_box); mark.thumbnail((50, 50))
icon = Image.new("RGBA", (64, 64), VOID + (255,))
icon.paste(mark, ((64 - mark.width) // 2, (64 - mark.height) // 2), mark)
icon.save(BASE / "app" / "icon.png")

# Course images
def backdrop(w, h, tint):
    im = Image.new("RGB", (w, h), VOID); d = ImageDraw.Draw(im); horizon = int(h * 0.66)
    for y in range(horizon):
        t = (y / horizon) ** 2 * 0.45
        d.line((0, y, w, y), fill=tuple(int(a + (b - a) * t) for a, b in zip(VOID, tint)))
    for x in range(-w, 2 * w, 70):
        d.line((w / 2 + (x - w / 2) * 0.15, horizon, x, h), fill=tint, width=1)
    y, gap = horizon, 5
    while y < h:
        d.line((0, y, w, y), fill=tint, width=2); y += gap; gap = int(gap * 1.4) + 1
    return im

def glow(im, paint):
    layer = Image.new("RGBA", im.size, (0, 0, 0, 0)); paint(ImageDraw.Draw(layer))
    halo = layer.filter(ImageFilter.GaussianBlur(10))
    for l in (halo, halo, layer): im.paste(l, (0, 0), l)

def python_icon(c):
    def paint(d):
        for i, h in enumerate([60, 100, 80, 140, 180]):
            x = 250 + i * 62; d.rectangle((x, 245 - h, x + 36, 245), outline=c, width=5)
        pts = [(268, 150), (330, 112), (392, 130), (454, 78), (516, 44)]
        d.line(pts, fill=VIOLET, width=5, joint="curve")
        for p in pts: d.ellipse((p[0] - 9, p[1] - 9, p[0] + 9, p[1] + 9), fill=VOID, outline=VIOLET, width=4)
    return paint

def java_icon(c):
    def paint(d):
        body = [(330, 135), (470, 135), (450, 228), (350, 228)]
        d.line(body + [body[0]], fill=c, width=6, joint="curve")
        d.arc((440, 150, 505, 210), -90, 90, fill=c, width=6)
        d.line((305, 245, 495, 245), fill=c, width=6)
        for x in (365, 400, 435):
            d.line([(x + 9 * math.sin(t / 12 * 2 * math.pi), 118 - t * 3.4) for t in range(13)], fill=VIOLET, width=5, joint="curve")
    return paint

for slug, name, icon_fn, colour in [("course-python", "Python Data Science", python_icon, CYAN),
                                    ("course-java", "Java Application Development", java_icon, LIME)]:
    im = backdrop(800, 450, tuple(int(v * 0.6) for v in colour))
    glow(im, icon_fn(colour))
    ImageDraw.Draw(im).text((400, 365), name, font=bold(40), fill=INK, anchor="mm", stroke_width=5, stroke_fill=VOID)
    im.save(PUB / f"{slug}.png")

# Level-up GIF
frames, durations, N = [], [], 26
for f in range(N + 10):
    p = min(1, f / N)
    im = Image.new("RGB", (640, 300), (3, 2, 12)); d = ImageDraw.Draw(im)
    d.text((320, 70), "LEVEL UP YOUR FUTURE", font=pixel(24), fill=INK, anchor="mm")
    lvl = min(5, 1 + int(p * 5))
    d.text((60, 140), f"LVL {lvl}", font=pixel(18), fill=LIME, anchor="lm")
    d.text((580, 140), f"XP {int(p * 1000):04d}", font=pixel(18), fill=MUTED, anchor="rm")
    d.rectangle((58, 168, 582, 208), outline=CYAN, width=3)
    d.rectangle((64, 174, 64 + int(512 * p), 202), fill=CYAN)
    for q in (0.25, 0.5, 0.75):
        x = 64 + int(512 * q); d.line((x, 174, x, 202), fill=(3, 2, 12), width=3)
    if p >= 1 and f % 2 == 0:
        d.text((320, 255), "LEVEL UP!", font=pixel(20), fill=LIME, anchor="mm")
    frames.append(im); durations.append(110 if p < 1 else 350)
frames[0].save(PUB / "level-up.gif", save_all=True, append_images=frames[1:], duration=durations, loop=0)
print("mark", mark_box, "full", full_box)
