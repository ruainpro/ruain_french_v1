# Small preview pictures for /my/gallery, and the A0 poster as a 2-page PDF.   python3 posters/extras.py
# Run it after any poster was rendered again. It only reads the posters; it never changes them.
import json
from pathlib import Path
from PIL import Image

OUT = Path('public/posters')
SMALL = OUT / 'small'
SMALL.mkdir(exist_ok=True)
SIZE = (560, 433)  # same shape as a print sheet

for src in sorted(OUT.glob('*-[0-9].webp')) + [OUT / 'a0.png']:
    im = Image.open(src).convert('RGB')
    if src.stem == 'a0':  # a tall poster: show its top
        im = im.crop((0, 0, im.width, round(im.width * SIZE[1] / SIZE[0])))
    im.resize(SIZE, Image.LANCZOS).save(SMALL / f'{src.stem}.webp', quality=80)

poster, cut = Image.open(OUT / 'a0.png').convert('RGB'), json.load(open('src/data/posters/a0.json'))['cut']
DPI, M = 250, 75
pages = []
for top, bottom in ((0, cut), (cut, poster.height)):
    part = poster.crop((0, top, poster.width, bottom))
    k = min((8.5 * DPI - 2 * M) / part.width, (11 * DPI - 2 * M) / part.height)
    part = part.resize((round(part.width * k), round(part.height * k)), Image.LANCZOS)
    page = Image.new('RGB', (round(8.5 * DPI), 11 * DPI), 'white')
    page.paste(part, ((page.width - part.width) // 2, M))
    pages.append(page)
pages[0].save(OUT / 'a0.pdf', save_all=True, append_images=pages[1:], resolution=DPI, quality=88, title='French A0 on one page')
print(len(list(SMALL.iterdir())), 'small pictures, a0.pdf', round((OUT / 'a0.pdf').stat().st_size / 1e6, 1), 'MB')
