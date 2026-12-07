---
name: trilingual-glossary
description: 기록관리 용어집을 영어·한국어·불어 3개 언어로 제작·검수한다. "용어집 만들어", "3개 언어 용어", "번역표" 요청에 사용한다.
---

# trilingual-glossary — 3개 언어 용어집 제작·검수

이 저장소의 `data/glossary_data_part1.py`·`part2.py`가 기준 사례다(9개 주제군 510개).
새 연수·기관용 용어집도 같은 구조로 만든다.

## 데이터 형식

```python
# (en, ko, fr, note) — 4컬럼 고정
CAT1_LIFECYCLE = [
    ("Records management", "기록관리", "Gestion des archives / Records management", "포괄 용어"),
]
```

- **en**: 국제 표준(ICA·ISO 15489) 표기를 우선.
- **ko**: 우리 기록관리 법령·교육 용어. 법령 용어와 실무 용어가 다르면 실무를 쓰고 비고에 법령어를 적는다.
- **fr**: 대상 국가의 행정 표기. 마그레브는 프랑스 식민기 행정 용어가 남아 있어 `pré-archivage`(준현용) 같은 표현이 통용된다.
- **note**: 왜 이 표기인지 한 줄. 비어 있으면 검수에서 반려한다.

## 검수 5원칙

1. **1:1 대응을 강요하지 않는다.** 한 개념이 두 표현으로 갈리면 `A / B`로 병기하고 비고에 차이를 적는다.
2. **동사형을 분리한다.** `archive`(명사) vs `archiver`(동사)처럼 품사를 표기한다.
3. **약어는 풀어쓴다.** 첫 등장에 원어+약어, 이후 약어.
4. **기관명은 공식 표기.** `Archives du Maroc`(ANM), `National Archives of Korea`(NAK).
5. **민감 용어는 맥락을 단다.** `classified`, `restricted`는 국가별 기준이 다르다.

## 생성

```bash
python3 builders/build_glossary_md.py      # Markdown
node builders/build_glossary_docx.js       # DOCX
python3 builders/build_glossary_xlsx.py    # XLSX (4컬럼)
python3 scripts/build_docs_data.py         # 쇼케이스 데이터(검색 UI)
```

## 품질 확인

```bash
python3 - <<'PY'
import sys; sys.path.insert(0, "data")
from glossary_data_part1 import CAT1_LIFECYCLE
bad = [t for t in CAT1_LIFECYCLE if not all(t[:3])]
print("빈 칸:", len(bad))
print("중복 en:", len(CAT1_LIFECYCLE) - len({t[0].lower() for t in CAT1_LIFECYCLE}))
PY
```

- 빈 칸 0, 같은 영어 표기 중복 0이 기본선이다.
- 500개 이상이면 카테고리당 40~75개로 고르게 나눈다(한 군데 몰리면 검색이 안 된다).

## 하지 말 것

- 기계번역 결과를 그대로 넣지 않는다. 특히 불어 관사·전치사는 행정 표기와 어긋나기 쉽다.
- 응답자 개인의 표현을 “표준어”로 승격하지 않는다. 개인 어휘는 비고에만.
