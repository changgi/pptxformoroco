#!/usr/bin/env python3
"""make_brand_assets.py — 파비콘·공유 카드(OG) 생성
=====================================================
빌드 도구 없이 표준 라이브러리 + Pillow 만으로 만든다. (Pillow 없으면 SVG만)
    python3 scripts/make_brand_assets.py

산출물
    docs/favicon.svg   1200×630 이전에 쓰는 벡터 아이콘
    docs/og.png        1200×630 공유 카드 (og:image)
"""

from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs"

BRAND = {
    "mark": "69",
    "title": "모로코 기록관리 연수 패키지",
    "sub": "Loi 69-99 조항 브라우저 · 용어집 510선 · 보고서 빌더",
    "bg": (13, 17, 23),
    "accent": (230, 174, 92),
    "accent2": (78, 197, 174),
    "ink": (238, 242, 246),
    "dim": (182, 194, 205),
}

FAVICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="{mark}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e6ae5c"/>
      <stop offset="1" stop-color="#4ec5ae"/>
    </linearGradient>
  </defs>
  <rect width="64" height="64" rx="14" fill="#0d1117"/>
  <rect x="10" y="10" width="44" height="44" rx="9" fill="none" stroke="url(#g)" stroke-width="3"/>
  <text x="32" y="41" text-anchor="middle" font-family="system-ui,sans-serif"
        font-size="22" font-weight="700" fill="#eef2f6">{mark}</text>
</svg>
"""


def make_og() -> None:
    try:
        from PIL import Image, ImageDraw, ImageFont
    except Exception:  # noqa: BLE001
        print("Pillow 없음 — og.png 생략")
        return

    W, H = 1200, 630
    img = Image.new("RGB", (W, H), BRAND["bg"])
    d = ImageDraw.Draw(img)

    # 배경 그라디언트(수평) — 성능보다 단순함 우선
    for x in range(W):
        t = x / W
        r = int(13 + (30 - 13) * t)
        g = int(17 + (24 - 17) * t)
        b = int(23 + (32 - 23) * t)
        d.line([(x, 0), (x, H)], fill=(r, g, b))

    # 자엘리주 격자
    for gx in range(0, W, 60):
        d.line([(gx, 0), (gx, H)], fill=(22, 29, 38))
    for gy in range(0, H, 60):
        d.line([(0, gy), (W, gy)], fill=(22, 29, 38))

    def font(size: int, bold: bool = False):
        root = Path(__file__).resolve().parent.parent
        candidates = [
            str(root.parent.parent / ".fonts" / ("NotoSansKR-700.ttf" if bold else "NotoSansKR-400.ttf")),
            str(Path.home() / ".fonts" / ("NotoSansKR-700.ttf" if bold else "NotoSansKR-400.ttf")),
            "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc" if bold else
            "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
            "/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc",
        ]
        for c in candidates:
            if c and Path(c).exists():
                try:
                    return ImageFont.truetype(c, size)
                except OSError:
                    continue
        return ImageFont.load_default()

    # 브랜드 마크
    d.rounded_rectangle([80, 80, 168, 168], radius=20, outline=BRAND["accent"], width=4)
    d.text((124, 124), BRAND["mark"], font=font(44, True), fill=BRAND["ink"], anchor="mm")

    d.text((80, 210), BRAND["title"], font=font(56, True), fill=BRAND["ink"])
    d.text((80, 300), BRAND["sub"], font=font(30), fill=BRAND["dim"])
    d.line([(80, 380), (420, 380)], fill=BRAND["accent"], width=6)
    d.text((80, 420), "archives.ai.kr · GitHub changgi", font=font(26), fill=BRAND["dim"])

    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / "og.png", optimize=True)
    print(f"og.png 생성: {OUT / 'og.png'} ({W}×{H})")


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "favicon.svg").write_text(FAVICON.format(mark=BRAND["mark"]), encoding="utf-8")
    print(f"favicon.svg 생성: {OUT / 'favicon.svg'}")
    make_og()
    return 0


if __name__ == "__main__":
    sys.exit(main())
