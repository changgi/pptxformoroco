#!/usr/bin/env python3
"""build_docs_data.py — 모로코 연수 패키지 쇼케이스 데이터 생성
=================================================================
`data/` 의 법령 원문·용어집·익명화 설문 요약을 하나의 JSON으로 묶어
`docs/data/package.json` 으로 떨어뜨린다. 정적 페이지는 이 파일만 읽는다.

    python3 scripts/build_docs_data.py

개인정보 원칙: 성명·생년·소속·직위는 저장소에 넣지 않는다. 설문은 응답자 번호와
한국어 요약만 수록하며, 원문 인용은 포함하지 않는다.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "data"))

from glossary_data_part1 import (  # noqa: E402
    CAT1_LIFECYCLE,
    CAT2_CLASSIFICATION,
    CAT3_DIGITAL,
    CAT4_AUTHENTICITY,
    CAT5_ACCESS,
)
from glossary_data_part2 import (  # noqa: E402
    CAT6_CONSERVATION,
    CAT7_LEGAL_STANDARDS,
    CAT8_AI,
    CAT9_MOROCCO_OPS,
)
from loi6999_verbatim import LAW_69_99_FULL_VERBATIM  # noqa: E402

CATEGORY_KO = {
    "general": "총칙·정의",
    "public_archives": "공공기록물",
    "lifecycle": "생애주기(3단계)",
    "private_archives": "민간기록물",
    "communication": "열람·공개",
    "anm": "Archives du Maroc",
    "penal": "벌칙",
    "transition": "경과 규정",
}

GLOSSARY_GROUPS = [
    ("lifecycle", "기록관리 일반·생애주기", CAT1_LIFECYCLE),
    ("classification", "분류·평가·처분", CAT2_CLASSIFICATION),
    ("digital", "디지털·시스템·아키텍처", CAT3_DIGITAL),
    ("authenticity", "진본성·보안·전자서명", CAT4_AUTHENTICITY),
    ("access", "열람·공개·개인정보", CAT5_ACCESS),
    ("conservation", "복원·보존과학·시청각", CAT6_CONSERVATION),
    ("legal", "법제·표준·국제", CAT7_LEGAL_STANDARDS),
    ("ai", "AI·신기술", CAT8_AI),
    ("morocco", "모로코·아랍권 실무", CAT9_MOROCCO_OPS),
]

DELIVERABLES = [
    {
        "id": "companion",
        "title": "Loi 69-99 Compagnon",
        "kind": "로컬 RAG 앱",
        "desc": "법 69-99 원문 32개 조항을 브라우저에서 조회하고, Anthropic API로 3개 언어(FR·KO·EN) 답변을 받는 로컬 서버. 출처 패널과 정정 모달 포함.",
        "run": "compagnon/START.bat · START.command",
    },
    {
        "id": "glossary",
        "title": "용어집 510선",
        "kind": "3개 언어 대조",
        "desc": "9개 주제군, EN·KO·FR 4컬럼. 불어 응답자 어휘와 마그레브 행정 프랑스어 표기를 반영.",
        "run": "python3 builders/build_glossary_md.py",
    },
    {
        "id": "report",
        "title": "연수 결과 보고서",
        "kind": "PPTX·DOCX·MD",
        "desc": "사전 설문 분석 → 모듈 구성 → 기대효과까지. 같은 데이터에서 PPTX·DOCX·Markdown 세 형식을 뽑는다.",
        "run": "node builders/build_pptx.js",
    },
    {
        "id": "playbook",
        "title": "진행 플레이북",
        "kind": "현장 운영",
        "desc": "일자별 진행 대본, 인터뷰 시트, 예상 질문 대응. 발표자가 현장에서 바로 쓰는 형태.",
        "run": "node builders/playbook/build_pdf.js",
    },
    {
        "id": "pocket",
        "title": "포켓 카드",
        "kind": "인쇄물",
        "desc": "연수생에게 건네는 1장 요약 카드 — 일정·핵심 용어·연락 체계.",
        "run": "node builders/pocket_card/build_pdf.js",
    },
    {
        "id": "bridge",
        "title": "2026 브리지 문서",
        "kind": "후속 협력",
        "desc": "연수 이후 협력 과제(공동 교육·디지털 전환) 제안서 형식.",
        "run": "node builders/bridge2026/build_bridge_docx.js",
    },
]


def build() -> dict:
    articles = []
    for a in LAW_69_99_FULL_VERBATIM:
        articles.append(
            {
                "num": a["num"],
                "title_fr": a.get("title_fr", ""),
                "title_ko": a.get("title_ko", ""),
                "fr": a.get("fr", ""),
                "category": a.get("category", ""),
                "category_ko": CATEGORY_KO.get(a.get("category", ""), ""),
                "important": bool(a.get("important")),
                "decret": a.get("decret", ""),
            }
        )

    groups = []
    for gid, name, rows in GLOSSARY_GROUPS:
        terms = [
            {"en": en, "ko": ko, "fr": fr, "note": note}
            for (en, ko, fr, note) in rows
        ]
        groups.append({"id": gid, "name": name, "terms": terms})

    interviews = json.loads((ROOT / "data" / "interview_themes.json").read_text(encoding="utf-8"))

    return {
        "meta": {
            "title": "모로코 기록관리 전문가 연수 패키지",
            "law": "Loi n° 69-99 relative aux archives",
            "dahir": "Dahir n° 1-07-167 du 19 kaada 1428 (30 nov. 2007)",
            "bulletin": "B.O. n° 5588 du 20 décembre 2007",
            "decret": "Décret n° 2-14-267 du 4 novembre 2015",
            "source": "ONOUSC 공식 PDF · WIPO Lex 교차 검증",
            "article_count": len(articles),
            "glossary_count": sum(len(g["terms"]) for g in groups),
            "respondents": len(interviews.get("respondents", [])),
        },
        "articles": articles,
        "categories": [
            {"id": k, "name": v} for k, v in CATEGORY_KO.items()
            if any(a["category"] == k for a in articles)
        ],
        "glossary": groups,
        "interviews": interviews,
        "deliverables": DELIVERABLES,
    }


def main() -> int:
    data = build()
    out = ROOT / "docs" / "data" / "package.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")
    m = data["meta"]
    print(f"package.json 생성: {out}")
    print(f"  조항 {m['article_count']} · 용어 {m['glossary_count']} · 설문 {m['respondents']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
