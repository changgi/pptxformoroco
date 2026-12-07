#!/usr/bin/env python3
"""quality_gate.py — 모로코 연수 패키지 품질 하네스
=====================================================
    python3 scripts/quality_gate.py            # 전체
    python3 scripts/quality_gate.py --quick    # 테스트 생략

게이트 6종
    G1 layout    데이터·앱·스킬·문서 필수 파일
    G2 syntax    Python 구문 + Node --check (JS 전부)
    G3 tests     pytest + node --test
    G4 secrets   평문 키 0건 · .env 미커밋 · 클라이언트 키 노출 0
    G5 privacy   공개 데이터에 성명·생년·소속 재유입 0
    G6 docs      정적 페이지 규칙 + package.json 정합
"""

from __future__ import annotations

import argparse
import json
import py_compile
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NODE = "node"
for cand in ("/workspace/.node/node-v22.23.5-linux-x64/bin/node",):
    if Path(cand).exists():
        NODE = cand

GREEN, RED, DIM, RESET = "\033[32m", "\033[31m", "\033[2m", "\033[0m"
if not sys.stdout.isatty():
    GREEN = RED = DIM = RESET = ""


class Gate:
    def __init__(self, name: str, label: str) -> None:
        self.name, self.label, self.checks = name, label, []

    def check(self, ok: bool, detail: str) -> bool:
        self.checks.append((bool(ok), detail))
        return bool(ok)

    @property
    def passed(self) -> bool:
        return bool(self.checks) and all(ok for ok, _ in self.checks)


def gate_layout() -> Gate:
    g = Gate("layout", "필수 파일·스킬")
    for rel in (
        "README.md", "LICENSE",
        "compagnon/server.js", "compagnon/check.js",
        "compagnon/Loi_69-99_Compagnon.html", "compagnon/.env.example",
        "data/loi6999_verbatim.py", "data/interview_themes.json",
        "docs/index.html", "docs/data/package.json", "docs/og.png", "docs/favicon.svg",
        "scripts/build_docs_data.py",
    ):
        g.check((ROOT / rel).exists(), rel)
    skills = sorted((ROOT / "skills").glob("*/SKILL.md"))
    g.check(len(skills) >= 3, f"skills {len(skills)}개 (≥3)")
    for sk in skills:
        t = sk.read_text(encoding="utf-8")
        g.check(t.startswith("---") and "name:" in t[:300] and "description:" in t[:600],
                f"{sk.parent.name} 프런트매터")
    g.check((ROOT / ".claude-plugin" / "plugin.json").exists(), ".claude-plugin/plugin.json")
    return g


def gate_syntax() -> Gate:
    g = Gate("syntax", "Python·Node 구문")
    bad = []
    for py in sorted(list((ROOT / "data").rglob("*.py")) + list((ROOT / "builders").rglob("*.py"))
                     + list((ROOT / "scripts").rglob("*.py")) + list((ROOT / "tests").rglob("*.py"))):
        try:
            py_compile.compile(str(py), doraise=True,
                               cfile=str(Path(tempfile.gettempdir()) / "m.pyc"))
        except py_compile.PyCompileError as exc:
            bad.append(f"{py.relative_to(ROOT)}: {exc.msg.splitlines()[-1][:100]}")
    g.check(not bad, f"Python 구문 {len(bad)} 실패")
    for b in bad:
        g.check(False, b)

    js_dir = [ROOT / "compagnon", ROOT / "builders"]
    js = [p for d in js_dir for p in d.rglob("*.js")]
    js_bad = []
    for p in js:
        proc = subprocess.run([NODE, "--check", str(p)], capture_output=True, text=True)
        if proc.returncode != 0:
            js_bad.append(f"{p.relative_to(ROOT)}: {proc.stderr.strip().splitlines()[:1]}")
    g.check(not js_bad, f"JS 구문 {len(js)}개 검사 · 실패 {len(js_bad)}")
    for b in js_bad:
        g.check(False, str(b))
    return g


def gate_tests() -> Gate:
    g = Gate("tests", "pytest · node --test")
    proc = subprocess.run([sys.executable, "-m", "pytest", "tests", "-q", "--no-header"],
                          cwd=ROOT, capture_output=True, text=True)
    g.check(proc.returncode == 0, (proc.stdout.strip().splitlines() or ["?"])[-1][:140])

    node_test = ROOT / "tests" / "node" / "server.test.mjs"
    env = {"PATH": f"{Path(NODE).parent}:/usr/local/bin:/usr/bin:/bin"}
    proc = subprocess.run([NODE, "--test", str(node_test)], cwd=ROOT,
                          capture_output=True, text=True, env=env)
    tail = [ln for ln in proc.stdout.splitlines() if ln.startswith("# pass") or ln.startswith("# fail")]
    g.check(proc.returncode == 0, "node " + (" · ".join(tail) if tail else "실패"))
    return g


SECRETS = [
    (re.compile(r"sk-ant-(?!fake|test|your|example|xxx)[A-Za-z0-9_\-]{20,}"), "Anthropic 키"),
    (re.compile(r"\bghp_[A-Za-z0-9]{30,}"), "GitHub PAT"),
    (re.compile(r"\bAKIA[0-9A-Z]{16}\b"), "AWS 키"),
    (re.compile(r"-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----"), "개인키"),
]
SKIP_DIRS = {".git", "__pycache__", ".pytest_cache", "node_modules"}


def gate_secrets() -> Gate:
    g = Gate("secrets", "평문 키·노출")
    hits, n = [], 0
    for p in ROOT.rglob("*"):
        if not p.is_file() or any(x in SKIP_DIRS for x in p.parts):
            continue
        if p.suffix.lower() in {".png", ".zip", ".pyc", ".whl"}:
            continue
        n += 1
        try:
            t = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        for pat, label in SECRETS:
            if pat.search(t):
                hits.append(f"{p.relative_to(ROOT)} — {label}")
    g.check(not hits, f"{n}개 파일 스캔 · 의심 {len(hits)}")
    for h in hits:
        g.check(False, h)
    g.check(not (ROOT / "compagnon" / ".env").exists(), "compagnon/.env 미커밋")
    html = (ROOT / "compagnon" / "Loi_69-99_Compagnon.html").read_text(encoding="utf-8")
    g.check("api.anthropic.com" not in html, "클라이언트에서 Anthropic 직접 호출 없음")
    g.check('fetch("/api/chat"' in html, "클라이언트는 로컬 프록시만 호출")
    return g


NAME_HINTS = ["Larhmaid", "Hakour", "Belbah", "Berajaaou", "Hamatti", "Jamali",
              "Nasri", "Sebti", "Taoussi", "Mzaouali"]


def gate_privacy() -> Gate:
    g = Gate("privacy", "개인정보 비식별")
    data = json.loads((ROOT / "data" / "interview_themes.json").read_text(encoding="utf-8"))
    raw = json.dumps(data, ensure_ascii=False)
    found = [n for n in NAME_HINTS if n in raw]
    g.check(not found, f"설문 데이터 성명 {len(found)}건")
    for f in found:
        g.check(False, f)
    g.check(not re.search(r"(19|20)\d{2}\s*년?\s*생", raw), "생년 정보 없음")

    # 공개 산출물 전체에서 성명 흔적
    leaks = []
    for p in list((ROOT / "data").glob("*.py")) + [ROOT / "docs" / "index.html"]:
        t = p.read_text(encoding="utf-8")
        for n in NAME_HINTS:
            if n in t:
                leaks.append(f"{p.name}:{n}")
    g.check(not leaks, f"공개 데이터 성명 흔적 {len(leaks)}")
    for leak in leaks:
        g.check(False, leak)
    return g


def gate_docs() -> Gate:
    g = Gate("docs", "정적 페이지·데이터 정합")
    html = (ROOT / "docs" / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "docs" / "assets" / "app.css").read_text(encoding="utf-8")
    g.check(len(re.findall(r"<h1[\s>]", html)) == 1, "<h1> 1개")
    g.check("<footer" in html, "<footer>")
    g.check('name="viewport"' in html, "viewport")
    g.check('lang="ko"' in html[:400], 'lang="ko"')
    g.check('rel="icon"' in html and "favicon.svg" in html, "파비콘")
    g.check('property="og:image"' in html and "og:image:width" in html, "OG 카드 메타")
    g.check('rel="canonical"' in html, "canonical")
    g.check("prefers-reduced-motion" in css, "reduced-motion")
    g.check("transition: all" not in css, "transition: all 없음")
    g.check("overflow-x: clip" in css, "모바일 폭 가드")
    g.check("background-color: var(--bg)" in css, "본문 배경색 명시(대비 판정)")

    data = json.loads((ROOT / "docs" / "data" / "package.json").read_text(encoding="utf-8"))
    g.check(data["meta"]["article_count"] == len(data["articles"]), "조항 수 정합")
    g.check(sum(len(x["terms"]) for x in data["glossary"]) == data["meta"]["glossary_count"],
            "용어 수 정합")
    g.check(all(a["fr"].strip() for a in data["articles"]), "모든 조항 원문 존재")
    return g


def main(argv: list[str]) -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--quick", action="store_true")
    args = ap.parse_args(argv[1:])

    gates = [gate_layout(), gate_syntax()]
    gates += [gate_docs(), gate_privacy()] if args.quick else [
        gate_tests(), gate_secrets(), gate_privacy(), gate_docs()
    ]

    total = sum(len(g.checks) for g in gates)
    passed = sum(1 for g in gates for ok, _ in g.checks if ok)
    print("\npptxformoroco · quality gate")
    print("=" * 68)
    for g in gates:
        mark = f"{GREEN}PASS{RESET}" if g.passed else f"{RED}FAIL{RESET}"
        n_ok = sum(1 for ok, _ in g.checks if ok)
        print(f"[{mark}] {g.name:<8} {g.label}  {DIM}{n_ok}/{len(g.checks)}{RESET}")
        for ok, detail in g.checks:
            if not ok:
                print(f"        {RED}✗{RESET} {detail}")
    score = 100.0 * passed / total if total else 0.0
    print("-" * 68)
    print(f"checks {passed}/{total} · score {score:.1f} · "
          f"{'OK' if all(g.passed for g in gates) else 'BLOCKED'}")
    return 0 if all(g.passed for g in gates) else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv))
