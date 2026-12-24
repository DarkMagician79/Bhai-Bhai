"""Makes web-sized logos from "WEBP YONO LOGO/" into src/assets/logos/<listing id>.webp.

Usage: python scripts/logos.py   (needs Pillow)
Originals are never changed. A listing without an entry in LOGOS shows its initials.
"""
import json
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / 'WEBP YONO LOGO'
OUT = ROOT / 'src/assets/logos'
SIZE = 168  # three times the 56 px display size

# Files whose name differs from the listing name. Everything else matches by name.
NAMED = {'spin-rummy': 'spin-rummy.webp', 'jaiho-777': 'Jaiho 777.png', 'jeet-spin': 'Jeet Spin.png',
         'rush-gala': 'Rush Gala.png', 'jaiho-arcade': 'Jaiho Arcade.webp'}
# Yono Games, Yono Rummy and Yono Slots share one logo (confirmed by the site owner).

key = lambda s: ''.join(c for c in s.lower() if c.isalnum())
files = {}
for f in SOURCE.iterdir():
    files.setdefault(key(f.stem), []).append(f)

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob('*.webp'):
    old.unlink()
missing = []
for p in json.loads((ROOT / 'data/platforms.json').read_text('utf8')):
    found = [SOURCE / NAMED[p['id']]] if p['id'] in NAMED else files.get(key(p['name']), [])
    if not found:
        missing.append(p['name'])
        continue
    if len(found) > 1:
        raise SystemExit(f"{p['name']}: choose one of {[f.name for f in found]} in NAMED")
    img = Image.open(found[0]).convert('RGBA')
    img = img.crop(img.getchannel('A').point(lambda a: 255 if a > 24 else 0).getbbox())
    side = max(img.size)
    square = Image.new('RGBA', (side, side))
    square.paste(img, ((side - img.width) // 2, (side - img.height) // 2))
    logo = square.resize((SIZE, SIZE), Image.LANCZOS)
    # Round the corners so sources with white or black corners match the others.
    mask = Image.new('L', (SIZE * 4, SIZE * 4))
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, SIZE * 4 - 1, SIZE * 4 - 1), SIZE * 4 * .24, fill=255)
    mask = mask.resize((SIZE, SIZE), Image.LANCZOS)
    alpha = Image.composite(logo.getchannel('A'), Image.new('L', (SIZE, SIZE)), mask)
    logo.putalpha(alpha)
    logo.save(OUT / f"{p['id']}.webp", quality=82, method=6)
    print(f"{p['name']:14} <- {found[0].name}")
made = list(OUT.glob('*.webp'))
print(f'{len(made)} logos, {sum(f.stat().st_size for f in made) // 1024} KB in total. Initials: {", ".join(missing)}')
