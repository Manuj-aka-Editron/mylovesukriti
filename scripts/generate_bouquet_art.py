"""
Computes parametric petal geometry & typographic curve placements for the
3-flower luxury bouquet (Lilies prominent center, Tulips left, Peonies right)
and generates a high-resolution botanical stems & ribbon PNG backdrop.
"""

import json
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

with open(os.path.join("src", "data", "loveLanguages.json"), "r", encoding="utf-8") as f:
    LANGUAGES = json.load(f)

# Canvas coordinate space: 1000 x 1100
W, H = 1000, 1100

def make_petal_rib_points(cx, cy, angle_deg, length, width, num_ribs=7):
    """
    Generates curved SVG path strings and point samples inside a natural petal
    oriented at `angle_deg` from (cx, cy).
    """
    rad = math.radians(angle_deg)
    cos_a, sin_a = math.cos(rad), math.sin(rad)

    def rot(lx, ly):
        return (round(cx + lx * cos_a - ly * sin_a, 1), round(cy + lx * sin_a + ly * cos_a, 1))

    # Outer petal silhouette SVG path
    p0 = rot(0, 0)
    c1 = rot(-width * 0.65, -length * 0.35)
    c2 = rot(-width * 0.45, -length * 0.85)
    tip = rot(0, -length)
    c3 = rot(width * 0.45, -length * 0.85)
    c4 = rot(width * 0.65, -length * 0.35)
    outline = f"M {p0[0]} {p0[1]} C {c1[0]} {c1[1]}, {c2[0]} {c2[1]}, {tip[0]} {tip[1]} C {c3[0]} {c3[1]}, {c4[0]} {c4[1]}, {p0[0]} {p0[1]} Z"

    # Internal typographic curve paths (from base toward tip, fanned across petal width)
    curves = []
    for r_idx in range(num_ribs):
        t = (r_idx / max(1, num_ribs - 1)) * 2 - 1  # -1 .. +1
        start = rot(t * width * 0.08, -length * 0.08)
        ctrl = rot(t * width * 0.55, -length * 0.52)
        end = rot(t * width * 0.14, -length * 0.94)
        # Ensure left-to-right readability by flipping path direction if dx < 0
        if end[0] < start[0]:
            path_d = f"M {end[0]} {end[1]} Q {ctrl[0]} {ctrl[1]}, {start[0]} {start[1]}"
        else:
            path_d = f"M {start[0]} {start[1]} Q {ctrl[0]} {ctrl[1]}, {end[0]} {end[1]}"
        curves.append({
            "d": path_d,
            "ribOffset": abs(t),
        })

    return outline, curves


flowers_data = []
lang_cursor = 0

def next_lang():
    global lang_cursor
    item = LANGUAGES[lang_cursor % len(LANGUAGES)]
    idx = lang_cursor % len(LANGUAGES)
    lang_cursor += 1
    return idx, item

# ---------------------------------------------------------------------------
# 1. LILIES (Most prominent — upper center & center-right, ivory/champagne)
# ---------------------------------------------------------------------------
lily_centers = [
    {"cx": 500, "cy": 295, "scale": 1.15, "tilt": -6},
    {"cx": 615, "cy": 385, "scale": 0.95, "tilt": 18},
    {"cx": 395, "cy": 395, "scale": 0.90, "tilt": -22},
]
lily_colors = ["#FAF5E9", "#FFFDF9", "#F4EBDD", "#E9DCC5", "#D5B47A"]

lily_petals = []
for f_idx, lc in enumerate(lily_centers):
    for p_i in range(6):
        angle = lc["tilt"] + p_i * 60 - 15
        length = 148 * lc["scale"]
        width = 58 * lc["scale"]
        outline, curves = make_petal_rib_points(lc["cx"], lc["cy"], angle, length, width, num_ribs=7)
        rib_entries = []
        for c_i, curve in enumerate(curves):
            l_idx, l_obj = next_lang()
            rib_entries.append({
                "id": f"lily-{f_idx}-{p_i}-{c_i}",
                "d": curve["d"],
                "langIndex": l_idx,
                "fontSize": round(6.2 + (1 - curve["ribOffset"]) * 2.4, 1),
                "color": lily_colors[(p_i + c_i) % len(lily_colors)],
                "opacity": round(0.76 + (1 - curve["ribOffset"]) * 0.22, 2),
            })
        lily_petals.append({
            "id": f"lily-petal-{f_idx}-{p_i}",
            "outline": outline,
            "fill": "#FAF5E9",
            "stroke": "#D5B47A",
            "ribs": rib_entries,
        })

flowers_data.append({
    "id": "lily",
    "name": "Lilies",
    "petals": lily_petals,
    "centers": [{"cx": c["cx"], "cy": c["cy"], "r": 16 * c["scale"]} for c in lily_centers],
})

# ---------------------------------------------------------------------------
# 2. TULIPS (Left cluster — blush pink, antique cream, muted red)
# ---------------------------------------------------------------------------
tulip_centers = [
    {"cx": 255, "cy": 475, "scale": 1.0, "tilt": -18},
    {"cx": 335, "cy": 545, "scale": 0.92, "tilt": -8},
    {"cx": 205, "cy": 575, "scale": 0.85, "tilt": -26},
]
tulip_colors = ["#E8C6C1", "#C58F8A", "#A8645E", "#F4EBDD"]

tulip_petals = []
for f_idx, tc in enumerate(tulip_centers):
    # Cupped tulip: 3 overlapping upright petals
    for p_i, offset_ang in enumerate([-20, 20, 0]):
        angle = tc["tilt"] + offset_ang
        length = (128 if offset_ang == 0 else 118) * tc["scale"]
        width = (68 if offset_ang == 0 else 58) * tc["scale"]
        outline, curves = make_petal_rib_points(tc["cx"], tc["cy"], angle, length, width, num_ribs=7)
        rib_entries = []
        for c_i, curve in enumerate(curves):
            l_idx, _ = next_lang()
            rib_entries.append({
                "id": f"tulip-{f_idx}-{p_i}-{c_i}",
                "d": curve["d"],
                "langIndex": l_idx,
                "fontSize": round(6.0 + (1 - curve["ribOffset"]) * 2.2, 1),
                "color": tulip_colors[(p_i + c_i) % len(tulip_colors)],
                "opacity": round(0.78 + (1 - curve["ribOffset"]) * 0.2, 2),
            })
        tulip_petals.append({
            "id": f"tulip-petal-{f_idx}-{p_i}",
            "outline": outline,
            "fill": "#E8C6C1",
            "stroke": "#C58F8A",
            "ribs": rib_entries,
        })

flowers_data.append({
    "id": "tulip",
    "name": "Tulips",
    "petals": tulip_petals,
    "centers": [],
})

# ---------------------------------------------------------------------------
# 3. PEONIES (Right & lower-center lush layered blooms — blush, dusty rose, cream)
# ---------------------------------------------------------------------------
peony_centers = [
    {"cx": 725, "cy": 505, "scale": 1.05, "tilt": 16},
    {"cx": 615, "cy": 595, "scale": 0.94, "tilt": 8},
    {"cx": 465, "cy": 585, "scale": 0.88, "tilt": -4},
]
peony_colors = ["#E8C6C1", "#C58F8A", "#F4EBDD", "#D5B47A"]

peony_petals = []
for f_idx, pc in enumerate(peony_centers):
    # Outer ring (8 petals) + Inner ring (6 petals)
    rings = [(8, 108, 66, 0), (6, 74, 52, 24)]
    for ring_i, (count, base_len, base_w, rot_offset) in enumerate(rings):
        for p_i in range(count):
            angle = pc["tilt"] + rot_offset + p_i * (360 / count)
            length = base_len * pc["scale"]
            width = base_w * pc["scale"]
            outline, curves = make_petal_rib_points(pc["cx"], pc["cy"], angle, length, width, num_ribs=5 if ring_i == 0 else 4)
            rib_entries = []
            for c_i, curve in enumerate(curves):
                l_idx, _ = next_lang()
                rib_entries.append({
                    "id": f"peony-{f_idx}-{ring_i}-{p_i}-{c_i}",
                    "d": curve["d"],
                    "langIndex": l_idx,
                    "fontSize": round(5.8 + (1 - curve["ribOffset"]) * 2.0, 1),
                    "color": peony_colors[(p_i + c_i + ring_i) % len(peony_colors)],
                    "opacity": round(0.75 + (1 - curve["ribOffset"]) * 0.22, 2),
                })
            peony_petals.append({
                "id": f"peony-petal-{f_idx}-{ring_i}-{p_i}",
                "outline": outline,
                "fill": "#E8C6C1",
                "stroke": "#C58F8A",
                "ribs": rib_entries,
            })

flowers_data.append({
    "id": "peony",
    "name": "Peonies",
    "petals": peony_petals,
    "centers": [{"cx": c["cx"], "cy": c["cy"], "r": 14 * c["scale"]} for c in peony_centers],
})

geom_path = os.path.join("src", "data", "bouquetGeometry.json")
with open(geom_path, "w", encoding="utf-8") as f:
    json.dump({"width": W, "height": H, "flowers": flowers_data}, f)

# ---------------------------------------------------------------------------
# Generate transparent PNG stems, foliage & antique ribbon tie with Pillow
# ---------------------------------------------------------------------------
img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Soft radial parchment/gold halo behind bouquet
halo = Image.new("RGBA", (W, H), (0, 0, 0, 0))
h_draw = ImageDraw.Draw(halo)
h_draw.ellipse([120, 130, 880, 840], fill=(213, 180, 122, 34))
halo = halo.filter(ImageFilter.GaussianBlur(radius=55))
img = Image.alpha_composite(img, halo)
draw = ImageDraw.Draw(img)

# Draw graceful natural green stems converging at ribbon knot (500, 770)
all_origins = (
    [(c["cx"], c["cy"]) for c in lily_centers]
    + [(c["cx"], c["cy"]) for c in tulip_centers]
    + [(c["cx"], c["cy"]) for c in peony_centers]
)

for idx, (ox, oy) in enumerate(all_origins):
    knot_x = 500 + (idx - 4) * 3.5
    knot_y = 775
    end_x = 500 + (ox - 500) * 0.22
    end_y = 980 + (idx % 3) * 14

    # Quadratic Bezier sampling for smooth stem
    pts = []
    ctrl_x = (ox + knot_x) * 0.5 + (ox - 500) * 0.08
    ctrl_y = (oy + knot_y) * 0.5
    for step in range(41):
        t = step / 40
        px = (1 - t) ** 2 * ox + 2 * (1 - t) * t * ctrl_x + t ** 2 * knot_x
        py = (1 - t) ** 2 * oy + 2 * (1 - t) * t * ctrl_y + t ** 2 * knot_y
        pts.append((px, py))
    pts.append((end_x, end_y))

    draw.line(pts, fill=(137, 148, 122, 215), width=7, joint="curve")
    draw.line(pts, fill=(96, 108, 84, 150), width=2, joint="curve")

# Botanical leaves fanning behind stems
leaf_specs = [
    [(360, 660), (210, 610), (270, 690)],
    [(640, 660), (790, 620), (720, 700)],
    [(420, 710), (300, 760), (380, 780)],
    [(580, 710), (700, 765), (620, 785)],
]
for poly in leaf_specs:
    draw.polygon(poly, fill=(137, 148, 122, 140), outline=(96, 108, 84, 180))

# Antique champagne-rose ribbon wrap at (500, 775)
draw.rounded_rectangle([476, 762, 524, 792], radius=6, fill=(197, 143, 138, 235), outline=(118, 91, 70, 200), width=2)
# Flowing ribbon tails
draw.polygon([(488, 790), (452, 895), (470, 882), (496, 792)], fill=(197, 143, 138, 215))
draw.polygon([(512, 790), (548, 895), (530, 882), (504, 792)], fill=(197, 143, 138, 215))

out_png = os.path.join("public", "assets", "flowers", "bouquet-stems.png")
img.save(out_png, optimize=True)
print(f"Generated {geom_path} and {out_png} with {sum(len(f['petals']) for f in flowers_data)} typographic petals.")
