"""Makes the header logo, tab icon and touch icon from "YonoBhai Logo.jpg".

Usage: python scripts/brand.py   (needs Pillow), then npm run social-image
The original is never changed.
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'src/assets'
art = Image.open(ROOT / 'YonoBhai Logo.jpg').convert('RGB')
side = art.width
mask = Image.new('L', art.size)
# The source has black corners. This radius sits just inside them.
ImageDraw.Draw(mask).rounded_rectangle((0, 0, side - 1, side - 1), side * .24, fill=255)
logo = art.convert('RGBA')
logo.putalpha(mask)
logo.resize((144, 144), Image.LANCZOS).save(OUT / 'logo.webp', quality=88, method=6)
logo.resize((512, 512), Image.LANCZOS).save(OUT / 'logo-512.webp', quality=88, method=6)  # structured data
logo.resize((96, 96), Image.LANCZOS).save(OUT / 'favicon.png', optimize=True)
# Phones round the corners themselves, so fill them with the logo's edge green.
touch = Image.new('RGB', art.size, (1, 59, 37))
touch.paste(art, mask=mask)
touch.resize((180, 180), Image.LANCZOS).save(OUT / 'apple-touch-icon.png', optimize=True)
