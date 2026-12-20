# Maakt proefversies van de voorbeelden: eerste pagina scherp, daarna een paar pagina's vervaagd met een uitnodiging.
import subprocess, sys, pathlib
from PIL import Image, ImageFilter, ImageDraw, ImageFont
SRC = pathlib.Path('/home/claude/online/jetamania/inc/voorbeelden')  # downloads uit de demo (OBS De Demo)
OUT = pathlib.Path('/home/claude/online/jetamania/assets/site')
FONT = '/home/claude/online/jetamania/assets/fonts/'
def font(sz, bold=False):
    for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf']:
        try: return ImageFont.truetype(f, sz)
        except Exception: pass
    return ImageFont.load_default()
def pages(pdf, first, last, dpi):
    pre = f'/tmp/teaser/p_{pathlib.Path(pdf).stem}'
    subprocess.run(['pdftoppm', '-r', str(dpi), '-f', str(first), '-l', str(last), '-png', pdf, pre], check=True)
    return [Image.open(p).convert('RGB') for p in sorted(pathlib.Path('/tmp/teaser').glob(pathlib.Path(pre).name + '-*.png'))]
def blurred(im, title):
    b = im.filter(ImageFilter.GaussianBlur(radius=max(6, im.width // 90)))
    w, h = b.size; d = ImageDraw.Draw(b, 'RGBA')
    bw, bh = int(w * .88), int(h * (.2 if h > w else .34)); x0, y0 = (w - bw) // 2, (h - bh) // 2
    d.rounded_rectangle([x0, y0, x0 + bw, y0 + bh], radius=int(w * .02), fill=(0, 124, 128, 235))
    f1, f2 = font(int(w * (.034 if h > w else .036)), True), font(int(w * (.022 if h > w else .024)))
    d.text((w // 2, y0 + bh * .36), title, fill='white', font=f1, anchor='mm')
    d.text((w // 2, y0 + bh * .66), 'Vul je e-mailadres in op xseven.nl/groepskompas', fill='white', font=f2, anchor='mm')
    return b
def teaser(src, dst, sharp, blur_pages, title):
    for p in pathlib.Path('/tmp/teaser').glob('p_*'): p.unlink()
    s = pages(str(src), sharp, sharp, 110)[0]
    rest = [blurred(im.resize(s.size), title) for im in pages(str(src), blur_pages[0], blur_pages[-1], 60)]
    s.save(OUT / dst, save_all=True, append_images=rest, resolution=110)
    print(dst, 1 + len(rest), 'pagina\'s')
teaser(SRC / 'voorbeeld-groepsanalyses.pdf', 'proef-groepsanalyses.pdf', 2, [3, 4], 'Het volledige voorbeeld ontvangen?')
teaser(pathlib.Path('/tmp/teaser/voorbeeld-teambespreking.pdf'), 'proef-teambespreking.pdf', 2, [3, 5], 'Alle 16 dia\'s ontvangen?')
teaser(SRC / 'voorbeeld-rapport.pdf', 'proef-rapport.pdf', 1, [2, 3], 'Het volledige rapport ontvangen?')
