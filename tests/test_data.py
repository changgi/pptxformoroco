"""데이터 무결성 테스트 — 법령 조항·용어집·설문 요약.

이 테스트는 "공개 저장소에 나가도 되는 데이터인가"를 함께 검사한다.
개인정보(성명·생년·소속)가 다시 들어오면 실패한다.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "data"))

CATEGORIES = {
    "general", "public_archives", "lifecycle", "private_archives",
    "communication", "anm", "penal", "transition",
}


def test_law_articles_complete():
    from loi6999_verbatim import LAW_69_99_FULL_VERBATIM as law

    assert len(law) >= 30, "조항이 30개 미만이면 수록이 깨진 것이다"
    nums = [a["num"] for a in law]
    assert len(nums) == len(set(nums)), "조항 번호 중복"
    for a in law:
        assert a["num"].startswith("Art."), a
        assert a["fr"].strip(), f"{a['num']} 원문 없음"
        assert a["title_ko"].strip(), f"{a['num']} 한국어 제목 없음"
        assert a["category"] in CATEGORIES, f"{a['num']} 알 수 없는 분류 {a['category']}"


def test_law_key_articles_present():
    """핵심 조항이 빠지면 안 된다 — 연수에서 반드시 인용되는 조항."""
    from loi6999_verbatim import LAW_69_99_FULL_VERBATIM as law

    nums = {a["num"] for a in law}
    for required in ("Art. 1", "Art. 3", "Art. 6", "Art. 26"):
        assert required in nums, f"{required} 누락"


def test_glossary_shape():
    from glossary_data_part1 import (
        CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL,
        CAT4_AUTHENTICITY, CAT5_ACCESS,
    )
    from glossary_data_part2 import (
        CAT6_CONSERVATION, CAT7_LEGAL_STANDARDS, CAT8_AI, CAT9_MOROCCO_OPS,
    )

    groups = [
        CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL, CAT4_AUTHENTICITY,
        CAT5_ACCESS, CAT6_CONSERVATION, CAT7_LEGAL_STANDARDS, CAT8_AI, CAT9_MOROCCO_OPS,
    ]
    assert len(groups) == 9
    total = sum(len(g) for g in groups)
    assert total >= 500, f"용어 {total}개 — 500선 기준 미달"

    for g in groups:
        for row in g:
            assert len(row) == 4, f"4컬럼 아님: {row}"
            assert all(str(x).strip() for x in row[:3]), f"빈 칸: {row}"

    all_en = [r[0].lower() for g in groups for r in g]
    assert len(all_en) - len(set(all_en)) < 15, "영어 표기 중복이 과다"


def test_interview_is_anonymized():
    data = json.loads((ROOT / "data" / "interview_themes.json").read_text(encoding="utf-8"))
    assert len(data["respondents"]) >= 10
    raw = json.dumps(data, ensure_ascii=False)
    # 성명·생년·소속이 다시 들어오면 실패
    assert not re.search(r"(19|20)\d{2}\s*년?\s*생", raw)
    assert "name" not in raw.lower(), "응답자 이름 필드가 있으면 안 된다"
    for r in data["respondents"]:
        assert set(r) <= {"no", "language", "q1", "q2", "themes"}, r


def test_package_json_fresh():
    """docs/data/package.json 이 데이터와 어긋나면 실패 — 빌드를 다시 돌리라는 뜻."""
    sys.path.insert(0, str(ROOT / "scripts"))
    from build_docs_data import build

    on_disk = json.loads((ROOT / "docs" / "data" / "package.json").read_text(encoding="utf-8"))
    fresh = build()
    assert on_disk["meta"]["article_count"] == fresh["meta"]["article_count"]
    assert on_disk["meta"]["glossary_count"] == fresh["meta"]["glossary_count"]
    assert len(on_disk["articles"]) == len(fresh["articles"])
    assert len(on_disk["glossary"]) == len(fresh["glossary"])
