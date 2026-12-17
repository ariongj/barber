"""Turns the PNG screenshots in ../img into JPEGs and trims the wordmark."""
import glob
import os
from PIL import Image

IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")

raw = os.path.join(IMG, "word-raw.png")
if os.path.exists(raw):
    im = Image.open(raw)
    im.crop(im.getbbox()).save(os.path.join(IMG, "word.png"), optimize=True)
    os.remove(raw)

for png in glob.glob(os.path.join(IMG, "*.png")):
    if os.path.basename(png) == "word.png":
        continue
    Image.open(png).convert("RGB").save(png[:-4] + ".jpg", quality=84, optimize=True, progressive=True)
    os.remove(png)
