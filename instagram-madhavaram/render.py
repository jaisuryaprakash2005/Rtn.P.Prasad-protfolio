"""Render panorama.html to PNG with headless Chrome, then cut it into three
1080x1350 Instagram posts plus two previews (profile grid, single posts)."""
import subprocess, pathlib
from PIL import Image, ImageDraw

HERE = pathlib.Path(__file__).resolve().parent
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
pano = HERE / "panorama.png"

subprocess.run([
    CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--force-device-scale-factor=1", "--window-size=3240,1350",
    f"--screenshot={pano}", (HERE / "panorama.html").as_uri(),
], check=True, capture_output=True)

img = Image.open(pano).convert("RGB").crop((0, 0, 3240, 1350))
names = ["post-1-MAD.png", "post-2-HAVA.png", "post-3-RAM.png"]
tiles = []
for i, name in enumerate(names):
    t = img.crop((i * 1080, 0, (i + 1) * 1080, 1350))
    t.save(HERE / name, optimize=True)
    tiles.append(t)

# Profile-grid preview: Instagram shows each 4:5 post as a 3:4 centre crop.
cw = round(1350 * 3 / 4)          # 1012
off = (1080 - cw) // 2            # 34
gap = 6
grid = Image.new("RGB", (cw * 3 + gap * 2, 1350), "white")
for i, t in enumerate(tiles):
    grid.paste(t.crop((off, 0, off + cw, 1350)), (i * (cw + gap), 0))
grid.save(HERE / "preview-profile-grid.png", optimize=True)
print("done")
