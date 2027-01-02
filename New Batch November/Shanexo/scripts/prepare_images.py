"""Prepare SHANEXO image assets: crop the wordmark for header/footer use,
resize/optimize product images, and build a favicon."""
from PIL import Image
import os

SRC = r"C:\Users\Jay\Desktop\sahilwebworks\New Batch November\Shanexo"
OUT = os.path.join(SRC, "public", "assets")
os.makedirs(OUT, exist_ok=True)

# 1. Brand banner -> header wordmark crop + resized banner
banner = Image.open(os.path.join(SRC, "logo.jpg")).convert("RGB")
print("banner", banner.size)
wordmark = banner.crop((300, 95, 1370, 500))  # SHANEXO letters + accent dashes
wordmark.save(os.path.join(OUT, "logo-mark.jpg"), quality=90, optimize=True)
print("wordmark", wordmark.size)

banner.resize((1400, int(639 * 1400 / 1600)), Image.LANCZOS).save(
    os.path.join(OUT, "logo-banner.jpg"), quality=85, optimize=True
)

# 2. Tote bag product image
tote = Image.open(os.path.join(SRC, "product 1.jpg")).convert("RGB")
tote.resize((1000, 1000), Image.LANCZOS).save(
    os.path.join(OUT, "tote-bag.jpg"), quality=84, optimize=True
)

# 3. Agarbatti product image
agar = Image.open(os.path.join(SRC, "agarbatti.jpg")).convert("RGB")
agar.resize((880, 1320), Image.LANCZOS).save(
    os.path.join(OUT, "agarbatti.jpg"), quality=84, optimize=True
)

# 4. Favicon: square crop of the tote-bag graphic on the left of the banner
favicon_src = banner.crop((55, 245, 320, 545))
favicon_src.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, "favicon.png"))

for f in sorted(os.listdir(OUT)):
    print(f, round(os.path.getsize(os.path.join(OUT, f)) / 1024, 1), "KB")
