# Generates the original hero, poster and explainer video (our own artwork, no third-party footage).
import subprocess, tempfile, os, textwrap
from PIL import Image, ImageDraw, ImageFont
F = '/usr/share/fonts/truetype/google-fonts/Poppins-%s.ttf'
font = lambda w, s: ImageFont.truetype(F % w, s)
BG, FG, ACC, MUTED = '#14202b', '#f4f6f8', '#e59a72', '#9fb0bf'

def card(title, body, note, size=(1280, 720)):
    im = Image.new('RGB', size, BG); d = ImageDraw.Draw(im); w, h = size
    for i in range(9):  # chip-pin motif
        y = 120 + i * 58; d.line([(w - 190, y), (w, y)], fill='#2b4052', width=6)
    d.rounded_rectangle([w - 330, 170, w - 140, h - 170], 18, outline=ACC, width=6)
    d.rectangle([80, 110, 180, 122], fill=ACC)
    y = 160
    for text, f, color, width, lh in [(title, font('Bold', 58), FG, 22, 76), (body, font('Regular', 36), FG, 38, 52), (note, font('Regular', 28), MUTED, 48, 40)]:
        for line in textwrap.wrap(text, width):
            d.text((80, y), line, font=f, fill=color); y += lh
        y += 30
    d.text((80, h - 80), 'LogBook analysis', font=font('Bold', 26), fill=ACC)
    return im

card('AI chip export bill', 'What it changes for US cloud, developers and hardware buyers', 'Status as of December 26, 2026', (1600, 900)).save('public/media/chip-bill-hero.jpg', quality=88)
card('The bill in 25 seconds', 'Cloud access, chip checks and China’s response', 'Silent explainer with on-screen text').save('public/media/chip-bill-poster.jpg', quality=88)
slides = [
  ('Where it stands', 'Passed the House 331–0. Trump says he will sign it.', 'Not yet signed as of December 26, 2026'),
  ('Cloud access', 'Licenses for certain remote access by users tied to countries of concern', 'Final rules due 60 days after enactment'),
  ('Chip security', 'Exporters must be able to show advanced chips were not diverted', 'First requirements within one year of enactment'),
  ('Allied equipment', 'Allies are pressed to match US controls on chipmaking tools', 'Alignment assessed at 150 days, extendable by 90'),
  ('The wild card', 'China warns of countermeasures', 'Reuters: new rare earth limits under consideration'),
]
with tempfile.TemporaryDirectory() as t:
    lst = []
    for i, s in enumerate(slides):
        p = os.path.join(t, f'{i}.png'); card(*s).save(p); lst.append(f"file '{p}'\nduration 5")
    lst.append(f"file '{p}'")
    open(f'{t}/l.txt', 'w').write('\n'.join(lst))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{t}/l.txt', '-vf', 'fps=24,format=yuv420p', '-t', '25', '-c:v', 'libx264', '-movflags', '+faststart', 'public/media/chip-bill-explainer.mp4'], check=True)
im = Image.new('RGB', (512, 512), '#1c1d1f'); d = ImageDraw.Draw(im)
d.text((256, 256), 'LB', font=font('Bold', 220), fill=ACC, anchor='mm'); im.save('public/logo.png')
