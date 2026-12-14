from PIL import Image
import os, sys

SRC = sys.argv[1]
OUT = sys.argv[2]

def key_black(path):
    """Turn a pure-black backdrop into alpha. Geometry and hue are untouched:
    alpha = max(r,g,b); colour is un-premultiplied back to its full value."""
    im = Image.open(path).convert('RGB')
    px = im.load()
    w, h = im.size
    out = Image.new('RGBA', (w, h))
    op = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            a = max(r, g, b)
            if a == 0:
                op[x, y] = (0, 0, 0, 0)
            else:
                s = 255.0 / a
                op[x, y] = (min(255, int(r * s + 0.5)),
                            min(255, int(g * s + 0.5)),
                            min(255, int(b * s + 0.5)), a)
    return out

def trim(im, pad=0):
    bbox = im.getchannel('A').getbbox()
    if not bbox:
        return im
    l, t, r, b = bbox
    l = max(0, l - pad); t = max(0, t - pad)
    r = min(im.width, r + pad); b = min(im.height, b + pad)
    return im.crop((l, t, r, b))

os.makedirs(OUT, exist_ok=True)

# 1. Full horizontal lockup (mark | ASCND + BUILT TO ELEVATE)
lock = trim(key_black(os.path.join(SRC, 'Logo.png')), 4)
lock.save(os.path.join(OUT, 'ascnd-lockup.png'))
print('lockup', lock.size)

# 1b. Header lockup: the same artwork with the tagline row cropped off. At
#     header and footer sizes "BUILT TO ELEVATE" renders below legibility.
#     Found by scanning for the empty rows between the two elements.
la = lock.getchannel('A')
lrows = [sum(1 for x in range(0, lock.width, 2) if la.getpixel((x, y)) > 8)
         for y in range(lock.height)]
_start = next(i for i, v in enumerate(lrows) if v > 0)
_gap = next((y for y in range(_start + 20, lock.height) if lrows[y] == 0), None)
horizontal = trim(lock.crop((0, 0, lock.width, _gap or lock.height)))
horizontal.save(os.path.join(OUT, 'ascnd-logo-horizontal.png'))
print('horizontal', horizontal.size)

# 2. Wordmark only
word = trim(key_black(os.path.join(SRC, '3.png')), 4)
word.save(os.path.join(OUT, 'ascnd-wordmark.png'))
print('wordmark', word.size)

# 3. Stacked mark + wordmark
stack = trim(key_black(os.path.join(SRC, '4.png')), 4)
stack.save(os.path.join(OUT, 'ascnd-stacked.png'))
print('stacked', stack.size)

# 4. The A-mark on its own, cropped out of the untouched stacked artwork.
#    Find the row where the wordmark starts by scanning for the vertical gap.
a = stack.getchannel('A')
rows = [sum(1 for x in range(stack.width) if a.getpixel((x, y)) > 8) for y in range(stack.height)]
# walk down from the top until the first empty-ish row after content begins
start = next(i for i, v in enumerate(rows) if v > 0)
gap = None
for y in range(start + 20, stack.height):
    if rows[y] <= 1:
        gap = y
        break
mark = trim(stack.crop((0, 0, stack.width, gap or stack.height)), 2)
mark.save(os.path.join(OUT, 'ascnd-mark.png'))
print('mark', mark.size, 'gap row', gap)

# Square icon for favicon / apple-touch, mark centred on matte black
for size, name in ((512, 'icon-512.png'), (180, 'apple-icon.png'), (32, 'icon-32.png')):
    canvas = Image.new('RGBA', (size, size), (5, 5, 5, 255))
    pad = int(size * 0.17)
    box = size - pad * 2
    m = mark.copy()
    ratio = min(box / m.width, box / m.height)
    m = m.resize((max(1, int(m.width * ratio)), max(1, int(m.height * ratio))), Image.LANCZOS)
    canvas.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
    canvas.save(os.path.join(OUT, name))
    print(name, canvas.size)
