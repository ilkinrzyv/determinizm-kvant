"""App icons without image libraries: |ψ|² curve (Laplas) over interference dots (Born), on paper.

    python build/icons.py      # -> build/icons/icon-192.png, icon-512.png, icon-maskable-512.png
"""
import math
import random
import struct
import zlib
from pathlib import Path

OUT = Path(__file__).resolve().parent / "icons"
PAPER, LAPLAS, BORN = (248, 248, 245), (30, 74, 134), (179, 23, 63)


def intensity(u):  # same two-slit pattern as sims/iki-yariq.js, u in [-1, 1]
    a = math.pi * 0.99 * u
    env = 1 if a == 0 else (math.sin(a) / a) ** 2
    return env * math.cos(math.pi * 3.66 * u) ** 2


def png(path, size, pad):
    inner = size * (1 - 2 * pad)
    x0, y0 = size * pad, size * pad
    px = [[PAPER] * size for _ in range(size)]
    rnd = random.Random(7)
    # Born dots: sampled from the intensity, in the lower half
    dots = []
    while len(dots) < int(inner * 1.6):
        u = rnd.uniform(-1, 1)
        if rnd.random() < intensity(u):
            dots.append((x0 + (u + 1) / 2 * inner, y0 + inner * (0.62 + 0.3 * rnd.random())))
    r = max(1.2, inner / 110)
    for cx, cy in dots:
        for y in range(int(cy - r - 1), int(cy + r + 2)):
            for x in range(int(cx - r - 1), int(cx + r + 2)):
                if 0 <= x < size and 0 <= y < size:
                    d = math.hypot(x + 0.5 - cx, y + 0.5 - cy)
                    if d < r:
                        px[y][x] = BORN
    # Laplas curve: |ψ|² in the upper half, anti-aliased by distance
    th = max(1.5, inner / 70)
    top, hgt = y0 + inner * 0.12, inner * 0.42
    curve = [top + hgt - intensity((i / (size * 4)) * 2 - 1) * hgt for i in range(size * 4 + 1)]
    for x in range(int(x0), int(x0 + inner)):
        for y in range(int(top - th - 2), int(top + hgt + th + 2)):
            best = 1e9
            for k in range(-12, 13):
                i = int(((x - x0) / inner) * size * 4) + k
                if 0 <= i <= size * 4:
                    cx = x0 + i / (size * 4) * inner
                    best = min(best, math.hypot(x + 0.5 - cx, y + 0.5 - curve[i]))
            a = max(0.0, min(1.0, th / 2 + 0.5 - best))
            if a > 0:
                px[y][x] = tuple(round(LAPLAS[c] * a + px[y][x][c] * (1 - a)) for c in range(3))
    raw = b"".join(b"\x00" + bytes(v for p in row for v in p) for row in px)
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    path.write_bytes(data)
    print(path.name, len(data), "bytes")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    png(OUT / "icon-192.png", 192, 0.08)
    png(OUT / "icon-512.png", 512, 0.08)
    png(OUT / "icon-maskable-512.png", 512, 0.2)
