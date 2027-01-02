"""Generate final SHANEXO logo assets from the supplied banner.

Banner (1600x639) content map (measured):
  - SHANEXO letters : x 330-1249, y 126-415
  - orange accents  : x 1199-1347, y 83-239
  - GST line        : x ~350-1250, y 437-469
"""
from PIL import Image
import os

SRC = r"C:\Users\Jay\Desktop\sahilwebworks\New Batch November\Shanexo"
OUT = os.path.join(SRC, "public", "assets")

banner = Image.open(os.path.join(SRC, "logo.jpg")).convert("RGB")

# Wordmark + accent dashes (no GST) -> header logo
banner.crop((315, 75, 1360, 430)).save(
    os.path.join(OUT, "logo-mark.jpg"), quality=92, optimize=True
)

# Wordmark + GST line -> footer brand plate
banner.crop((315, 75, 1360, 495)).save(
    os.path.join(OUT, "logo-gst.jpg"), quality=92, optimize=True
)

for f in ("logo-mark.jpg", "logo-gst.jpg"):
    im = Image.open(os.path.join(OUT, f))
    print(f, im.size, round(os.path.getsize(os.path.join(OUT, f)) / 1024, 1), "KB")
