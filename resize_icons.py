from PIL import Image
import os

input_path = "public/icon.png"
if not os.path.exists(input_path):
    print(f"Error: {input_path} not found")
    exit(1)

img = Image.open(input_path)

sizes = [(192, 192), (512, 512)]
for size in sizes:
    resized = img.resize(size, Image.Resampling.LANCZOS)
    resized.save(f"public/pwa-{size[0]}x{size[1]}.png")
    print(f"Saved public/pwa-{size[0]}x{size[1]}.png")
