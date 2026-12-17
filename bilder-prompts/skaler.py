"""Lager nettsidevarianter av bildene i node/verkstedet/bilder/.

Portretter -> <navn>-128.png (nearest-neighbor, 128x128).
16:9-bilder -> <navn>-1920.jpg (beskåret til 16:9 og skalert til 1920x1080).
Kjør: uv run --with pillow python bilder-prompts/skaler.py
"""
from pathlib import Path

from PIL import Image

MAPPE = Path(__file__).resolve().parent.parent / "node" / "verkstedet" / "bilder"


def beskjaer_16_9(img: Image.Image) -> Image.Image:
    b, h = img.size
    maal = 16 / 9
    if b / h > maal:
        ny_b = round(h * maal)
        x = (b - ny_b) // 2
        return img.crop((x, 0, x + ny_b, h))
    ny_h = round(b / maal)
    y = (h - ny_h) // 2
    return img.crop((0, y, b, y + ny_h))


for fil in sorted(MAPPE.glob("*.png")):
    if fil.stem.endswith("-128"):
        continue
    img = Image.open(fil)
    if fil.stem.startswith("portrett-"):
        ut = fil.with_name(f"{fil.stem}-128.png")
        img.convert("RGBA").resize((128, 128), Image.NEAREST).save(ut)
    else:
        ut = fil.with_name(f"{fil.stem}-1920.jpg")
        beskjaer_16_9(img.convert("RGB")).resize((1920, 1080), Image.LANCZOS).save(ut, quality=88)
    print(f"{fil.name} {img.size} -> {ut.name}")
