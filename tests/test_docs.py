"""companion 앱·문서 정적 검사 — 키 노출·구조·접근성."""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMPAGNON = ROOT / "compagnon"
DOCS = ROOT / "docs"


def test_companion_files_exist():
    for name in ("server.js", "check.js", "Loi_69-99_Compagnon.html", ".env.example"):
        assert (COMPAGNON / name).exists(), f"{name} 누락"


def test_companion_html_is_complete_document():
    html = (COMPAGNON / "Loi_69-99_Compagnon.html").read_text(encoding="utf-8")
    assert html.lstrip().startswith("<!DOCTYPE html>")
    assert "</html>" in html
    assert html.count("<style") >= 1 and html.count("<script") >= 1
    assert "Sources" in html, "출처 패널이 사라졌다"
    assert "/api/chat" in html, "채팅 엔드포인트 호출이 사라졌다"


def test_no_api_key_in_client():
    html = (COMPAGNON / "Loi_69-99_Compagnon.html").read_text(encoding="utf-8")
    assert not re.search(r"sk-ant-[A-Za-z0-9_\-]{20,}", html), "클라이언트에 키가 들어 있다"
    assert "ANTHROPIC_API_KEY" not in html or "process.env" in html


def test_server_never_exposes_key():
    server = (COMPAGNON / "server.js").read_text(encoding="utf-8")
    # 응답 본문에 키를 넣는 코드가 없어야 한다
    assert not re.search(r"res\.[a-zA-Z]+\([^)]*API_KEY", server)
    assert "api.anthropic.com" in server


def test_env_example_is_placeholder():
    env = (COMPAGNON / ".env.example").read_text(encoding="utf-8")
    assert "sk-ant-your_key_here" in env
    assert not re.search(r"sk-ant-[A-Za-z0-9_\-]{30,}", env)


def test_docs_page_rules():
    html = (DOCS / "index.html").read_text(encoding="utf-8")
    assert len(re.findall(r"<h1[\s>]", html)) == 1
    assert "<footer" in html
    assert 'lang="ko"' in html[:400]
    assert 'name="viewport"' in html
    assert 'rel="icon"' in html
    assert 'property="og:image"' in html
    css = (DOCS / "assets" / "app.css").read_text(encoding="utf-8")
    assert "prefers-reduced-motion" in css
    assert "transition: all" not in css
    assert "overflow-x: clip" in css


def test_og_card_dimensions():
    png = DOCS / "og.png"
    assert png.exists()
    head = png.read_bytes()[:26]
    assert head[:8] == b"\x89PNG\r\n\x1a\n"
    width = int.from_bytes(head[16:20], "big")
    height = int.from_bytes(head[20:24], "big")
    assert (width, height) == (1200, 630)
