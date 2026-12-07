# /// script
# requires-python = ">=3.12"
# dependencies = [
#     "pillow>=11",
#     "fonttools>=4.55",
#     "brotli>=1.1",  # for reading the .woff2 fonts from node_modules
# ]
# ///
"""Generate the favicon, touch icon and link preview image in public/.

Run after changing the colours or the text below, with `npm install` done:

    uv run scripts/make_images.py

uv installs the dependencies listed above in a cached environment.
"""

import io
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = ROOT / "node_modules" / "@fontsource-variable"

# Dark mode colours from src/styles/global.css.
BG = (9, 9, 9)
TEXT = (255, 255, 255)
MUTED = (153, 153, 153)  # white at 60% on the background
ACCENT = (253, 212, 143)  # RWTH orange 50
CROSS = (56, 56, 56)  # white at 20% on the background

# Small cross at each grid corner, as in the site background.
CELL = 40
ARM = 5


def font(package: str, file: str, weight: int, size: int) -> ImageFont.FreeTypeFont:
    """Load a variable .woff2 font from node_modules at a fixed weight."""
    variable = TTFont(FONTS / package / "files" / file)
    static = instantiateVariableFont(variable, {"wght": weight})
    static.flavor = None
    data = io.BytesIO()
    static.save(data)
    data.seek(0)
    return ImageFont.truetype(data, size)


def draw_spaced(draw, xy, text, fnt, fill, spacing):
    """Draw text with extra letter spacing, as CSS letter-spacing does."""
    x, y = xy
    for char in text:
        draw.text((x, y), char, font=fnt, fill=fill)
        x += draw.textlength(char, font=fnt) + spacing


def crosses(size: tuple[int, int], fade_from: float) -> Image.Image:
    """Grid of corner crosses, fading out toward the bottom like the site."""
    width, height = size
    layer = Image.new("RGB", size, BG)
    draw = ImageDraw.Draw(layer)
    for y in range(0, height + 1, CELL):
        strength = (
            1.0
            if y <= fade_from * height
            else 1 - (y - fade_from * height) / ((1 - fade_from) * height)
        )
        color = tuple(round(b + (c - b) * strength) for b, c in zip(BG, CROSS))
        for x in range(0, width + 1, CELL):
            draw.rectangle((x - ARM, y, x + ARM, y), fill=color)
            draw.rectangle((x, y - ARM, x, y + ARM), fill=color)
    return layer


def preview_image() -> None:
    """1200x630 image shown when the site is linked on LinkedIn, in chats etc."""
    image = crosses((1200, 630), fade_from=0.35)
    draw = ImageDraw.Draw(image)
    left = 80

    caption = font("fira-code", "fira-code-latin-wght-normal.woff2", 400, 22)
    name = font("inter-tight", "inter-tight-latin-wght-normal.woff2", 300, 80)
    lead = font("inter", "inter-latin-wght-normal.woff2", 400, 28)

    draw_spaced(
        draw, (left, 200), "ROBOTICS ENGINEER · AACHEN, GERMANY", caption, ACCENT, 4.4
    )
    draw.text((left, 250), "JUSTINUS RIANDY HARTONO", font=name, fill=TEXT)
    draw.text(
        (left, 360),
        "Robot manipulation, calibration and perception with ROS 2",
        font=lead,
        fill=MUTED,
    )
    draw_spaced(draw, (left, 520), "JR-HARTONO.GITHUB.IO", caption, MUTED, 4.4)
    image.save(PUBLIC / "og.png", optimize=True)


def icon(size: int) -> Image.Image:
    """White cross on the dark background, as in public/favicon.svg."""
    scale = size / 32
    image = Image.new("RGB", (size, size), BG)
    draw = ImageDraw.Draw(image)
    centre = size / 2
    arm = 10 * scale
    half = 1.5 * scale
    draw.rectangle(
        (centre - arm, centre - half, centre + arm, centre + half), fill=TEXT
    )
    draw.rectangle(
        (centre - half, centre - arm, centre + half, centre + arm), fill=TEXT
    )
    return image


def icons() -> None:
    icon(180).save(PUBLIC / "apple-touch-icon.png", optimize=True)
    icon(64).save(
        PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)]
    )


if __name__ == "__main__":
    preview_image()
    icons()
