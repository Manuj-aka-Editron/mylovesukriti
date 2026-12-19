"""
Generates original high-resolution vintage textures for "A Little World For You":
1. public/assets/textures/paper-grain.png — subtle warm fibrous parchment grain
2. public/assets/textures/wood-desk.png — antique warm espresso/walnut desk surface
3. public/assets/textures/m-atmosphere.png — dark dreamy purple & amber nebula texture for M.
"""

import os
import numpy as np
from PIL import Image, ImageFilter

OUT_DIR = os.path.join("public", "assets", "textures")
os.makedirs(OUT_DIR, exist_ok=True)

# Ensure all organized asset directories exist
for sub in ["textures", "flowers", "letters", "music", "photographs", "fonts", "illustrations"]:
    os.makedirs(os.path.join("public", "assets", sub), exist_ok=True)

rng = np.random.default_rng(42)

# 1. Paper grain texture (512x512 seamless-like fibrous parchment)
w, h = 512, 512
base = np.full((h, w, 3), [244, 235, 221], dtype=np.float32)  # #F4EBDD
noise_fine = rng.normal(0, 6.5, (h, w, 1))
noise_speck = rng.choice([0, -14, 8], size=(h, w, 1), p=[0.96, 0.025, 0.015])
paper = np.clip(base + noise_fine + noise_speck, 0, 255).astype(np.uint8)
paper_img = Image.fromarray(paper, mode="RGB").filter(ImageFilter.GaussianBlur(radius=0.35))
paper_img.save(os.path.join(OUT_DIR, "paper-grain.png"), optimize=True)

# 2. Antique wooden desk texture (800x600)
dw, dh = 800, 600
y_idx, x_idx = np.mgrid[0:dh, 0:dw]
grain_wave = np.sin(y_idx * 0.08 + np.sin(x_idx * 0.015) * 3.5) * 8.0
plank_lines = (np.sin(y_idx * 0.03) > 0.992).astype(np.float32) * -18.0
wood_noise = rng.normal(0, 3.0, (dh, dw))
r = np.clip(62 + grain_wave + plank_lines + wood_noise, 25, 95)
g = np.clip(46 + grain_wave * 0.75 + plank_lines + wood_noise, 18, 75)
b = np.clip(36 + grain_wave * 0.55 + plank_lines + wood_noise, 12, 60)
wood = np.stack([r, g, b], axis=-1).astype(np.uint8)
wood_img = Image.fromarray(wood, mode="RGB").filter(ImageFilter.GaussianBlur(radius=0.6))
wood_img.save(os.path.join(OUT_DIR, "wood-desk.png"), optimize=True)

# 3. Dark dreamy M. atmosphere texture (800x600 — deep charcoal, muted purple, warm amber)
mw, mh = 800, 600
yy, xx = np.mgrid[0:mh, 0:mw].astype(np.float32)
purple_glow = np.exp(-(((xx - 240) ** 2) / (2 * 220 ** 2) + ((yy - 220) ** 2) / (2 * 180 ** 2)))
amber_glow = np.exp(-(((xx - 580) ** 2) / (2 * 210 ** 2) + ((yy - 380) ** 2) / (2 * 190 ** 2)))
rose_glow = np.exp(-(((xx - 420) ** 2) / (2 * 260 ** 2) + ((yy - 300) ** 2) / (2 * 220 ** 2)))
m_noise = rng.normal(0, 2.2, (mh, mw))

mr = np.clip(16 + purple_glow * 46 + amber_glow * 74 + rose_glow * 24 + m_noise, 8, 130)
mg = np.clip(12 + purple_glow * 22 + amber_glow * 42 + rose_glow * 14 + m_noise, 6, 95)
mb = np.clip(18 + purple_glow * 58 + amber_glow * 18 + rose_glow * 28 + m_noise, 8, 120)
m_img = Image.fromarray(np.stack([mr, mg, mb], axis=-1).astype(np.uint8), mode="RGB")
m_img = m_img.filter(ImageFilter.GaussianBlur(radius=1.2))
m_img.save(os.path.join(OUT_DIR, "m-atmosphere.png"), optimize=True)

print("Generated textures in", OUT_DIR)
