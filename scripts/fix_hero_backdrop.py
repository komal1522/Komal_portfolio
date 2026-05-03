"""
Replace saturated purple/blue fabric backdrop in hero.png with white.
Run from repo root: python scripts/fix_hero_backdrop.py
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src" / "assets" / "hero.png"
BACKUP = ROOT / "src" / "assets" / "hero.original.png"
# Match shirt / backdrop white in the asset
TARGET = np.array([255.0, 255.0, 255.0], dtype=np.float64)


def rgb_to_hsv(rgb: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """rgb float (H,W,3) -> H 0..360, S,V 0..255."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    chroma = mx - mn
    eps = 1e-7
    chroma_safe = np.where(chroma < eps, eps, chroma)

    h = np.zeros_like(mx)
    idx = chroma > eps

    mb = idx & (mx == b)
    h[mb] = (60.0 * (((r[mb] - g[mb]) / chroma_safe[mb]) + 4.0)) % 360.0

    mr = idx & (mx == r)
    h[mr] = (((g[mr] - b[mr]) / chroma_safe[mr]) % 6.0) * 60.0

    mg = idx & (mx == g)
    h[mg] = (60.0 * (((b[mg] - r[mg]) / chroma_safe[mg]) + 2.0)) % 360.0

    s = np.where(mx < eps, 0.0, (chroma / (mx + eps)) * 255.0)
    v = mx
    return h, s, v


def backdrop_mask(rgb: np.ndarray) -> np.ndarray:
    """Boolean mask: purple/violet fabric (royal blue strip in the photo)."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx = np.maximum(np.maximum(r, g), b)
    mn = np.minimum(np.minimum(r, g), b)
    chroma = mx - mn
    h, _s, v = rgb_to_hsv(rgb)
    idx = chroma > 1.0
    # Wider hue/chroma than a strict max(B) rule so folded fabric edges still match.
    return (
        idx
        & (v > 50.0)
        & (v < 248.0)
        & (chroma > 30.0)
        & (h >= 240.0)
        & (h <= 315.0)
        & (b > g + 15.0)
        & ((mx == b) | (b >= r - 10.0))
    )


def main() -> None:
    if not SRC.is_file():
        raise SystemExit(f"Missing {SRC}")

    # Always edit from the original backup when present so the script is idempotent.
    source = BACKUP if BACKUP.is_file() else SRC
    im = Image.open(source).convert("RGB")
    rgb = np.asarray(im, dtype=np.float64)
    mask = backdrop_mask(rgb).astype(np.float64)
    if mask.sum() < 100:
        raise SystemExit("Mask too small; aborting to avoid corrupting hero.png")

    # Feather boundaries, but keep full strength anywhere the boolean mask hits
    # (Gaussian alone can under-weight thin/isolated backdrop pixels).
    w = ndimage.gaussian_filter(mask, sigma=1.2)
    w = np.maximum(w, mask)
    w = np.clip(w, 0.0, 1.0)[..., None]
    out = rgb * (1.0 - w) + TARGET * w
    out_u8 = np.clip(np.round(out), 0, 255).astype(np.uint8)

    if source is SRC and not BACKUP.is_file():
        im.save(BACKUP)

    Image.fromarray(out_u8, mode="RGB").save(SRC, optimize=True)
    print(f"Updated {SRC} ({int(mask.sum())} pixels, source={source.name}). Backup: {BACKUP}")


if __name__ == "__main__":
    main()
