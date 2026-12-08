#!/usr/bin/env python3
"""Home-screen icons from the ORIGINAL NCPO logo (transparent PNG).
Only proportional scaling + padding onto a square WHITE background. No redraw, recolor or stretch."""
from pathlib import Path
from PIL import Image
HERE = Path(__file__).resolve().parent
SRC = Path('/home/box/teu-templates/teu-white-navy/logos/ncpo_logo_transparent.png')
logo = Image.open(SRC).convert('RGBA')

def square(size, margin, dest):
    inner = size * (1 - 2 * margin)            # logo must fit inside the inner box
    scale = min(inner / logo.width, inner / logo.height)
    w, h = max(1, round(logo.width * scale)), max(1, round(logo.height * scale))
    lg = logo.resize((w, h), Image.LANCZOS)    # same factor for w and h (aspect kept)
    canvas = Image.new('RGB', (size, size), (255, 255, 255))
    canvas.paste(lg, ((size - w) // 2, (size - h) // 2), lg)
    canvas.save(dest, optimize=True)
    return w, h

out = HERE / 'icons'
for name, size, m in [('apple-touch-icon.png', 180, 0.11), ('icon-192.png', 192, 0.11), ('icon-512.png', 512, 0.11),
                      ('maskable-512.png', 512, 0.20), ('favicon-32.png', 32, 0.06)]:
    print(name, square(size, m, out / name))
fav = Image.open(out / 'favicon-32.png')
fav.save(HERE / 'favicon.ico', sizes=[(16, 16), (32, 32)])
print('favicon.ico ok')
