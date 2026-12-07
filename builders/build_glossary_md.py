"""용어집 500선 → Markdown 생성"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from glossary_data_part1 import CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL, CAT4_AUTHENTICITY, CAT5_ACCESS
from glossary_data_part2 import CAT6_CONSERVATION, CAT7_LEGAL_STANDARDS, CAT8_AI, CAT9_MOROCCO_OPS

CATEGORIES = [
    ("01. 기록관리 일반 · 생애주기", CAT1_LIFECYCLE, "lifecycle"),
    ("02. 분류 · 평가 · 처분", CAT2_CLASSIFICATION, "classification"),
    ("03. 디지털 · 시스템 · 아키텍처", CAT3_DIGITAL, "digital"),
    ("04. 진본성 · 보안 · 전자서명", CAT4_AUTHENTICITY, "authenticity"),
    ("05. 열람 · 공개 · 개인정보", CAT5_ACCESS, "access"),
    ("06. 복원 · 보존과학 · 시청각", CAT6_CONSERVATION, "conservation"),
    ("07. 법제 · 표준 · 국제", CAT7_LEGAL_STANDARDS, "legal"),
    ("08. AI · 신기술", CAT8_AI, "ai"),
    ("09. 모로코 · 아랍권 특수 · 조직 운영", CAT9_MOROCCO_OPS, "morocco"),
]

OUT = '/home/claude/morocco/모로코연수단_용어집_500선.md'

total = sum(len(c[1]) for c in CATEGORIES)

md = []

# Header
md.append("# 모로코 국가기록원 연수단 — 용어집 500선\n\n")
md.append("> **국가기록원 기록관리교육센터** | 카일 (@카일의_AI_기록관리) | 2026-05-12\n")
md.append(f"> 9개 카테고리 · 총 {total}개 용어 · EN / 한국어 / Français / 비고\n\n")
md.append("> **활용**: 통역사 사전 배포 · 강사 발화 시 표준 어휘 · 자료 작성 시 용어 통일 · 연수생 USB 동봉\n>\n")
md.append("> **불어 어휘 원칙**: 모로코 행정 표준(Maghreb)과 프랑스 본토 표준이 다를 경우 모로코 표기를 우선하거나 병기. 응답자 4명(#1 (비식별)·#4 (비식별)·#5 (비식별)·#15 누리아)이 사전 설문에서 실제 사용한 어휘는 비고에 표기.\n\n")
md.append("---\n\n")

# 목차
md.append("## 카테고리 목차\n\n")
md.append("| # | 카테고리 | 용어 수 | 바로가기 |\n|---|---|---|---|\n")
for title, cat, anchor in CATEGORIES:
    md.append(f"| {title.split('.')[0]} | {title.split('.', 1)[1].strip()} | {len(cat)}개 | [#{anchor}](#{anchor}) |\n")
md.append(f"| — | **합계** | **{total}개** | — |\n\n")
md.append("---\n\n")

# 카테고리별 본문
for title, cat, anchor in CATEGORIES:
    md.append(f"## {title} <a id='{anchor}'></a>\n\n")
    md.append(f"({len(cat)}개)\n\n")
    md.append("| EN | 한국어 | Français | 비고 |\n|---|---|---|---|\n")
    for en, ko, fr, note in cat:
        md.append(f"| **{en}** | {ko} | *{fr}* | {note} |\n")
    md.append("\n---\n\n")

# Footer
md.append("## 활용 가이드\n\n")
md.append("**우선 학습 우선순위 (강사용)**\n\n")
md.append("- **★★★ 필수 30선**: Records management · Archives · Lifecycle · Provenance · Classification · BRM · Appraisal · Retention schedule · Transfer · Disposal · RMS · EAS/SAE · CAMS · OAIS · Digital preservation · Authenticity · Reliability · Integrity · Usability · Digital signature · Hash · Access · Non-disclosure · Personal information · Anonymization · Restoration · Deacidification · ISAD(G) · ISO 15489 · Best practices\n")
md.append("- **★★ 자주 등장 80선**: 각 카테고리의 핵심 50% (강사 발화 시 자연스럽게 등장)\n")
md.append("- **★ 참고 400선**: 특수 영역 (보존과학 세부·법제 세부·AI 신기술·모로코 특수)\n\n")
md.append("**모로코 측 빈출 어휘** (사전 설문 분석 기반)\n\n")
md.append("- #1 (비식별): Audio-visual records · Restoration · Magnetic tape · Conservation treatment\n")
md.append("- #4 (비식별): Financial records security · Best practices · Personal information\n")
md.append("- #5 (비식별): AI · Privacy · Transparency · Conservation\n")
md.append("- #15 누리아: Model selection · Centralized vs. distributed · Implementation difficulties · Best practices\n\n")
md.append("**불어 행정 용어 특이점 (Maghreb 표기)**\n\n")
md.append("- **DUA** (Durée d'utilité administrative) = 행정 보존 기간. 프랑스·모로코 공통.\n")
md.append("- **GED** (Gestion électronique des documents) = EDMS의 불어 표준.\n")
md.append("- **ROC** (Reconnaissance optique de caractères) = OCR의 불어 약어.\n")
md.append("- **RGPD** (Règlement général sur la protection des données) = GDPR의 불어 표기.\n")
md.append("- **CIA** (Conseil international des archives) = ICA의 불어 약어.\n")
md.append("- **Bordereau de versement** = 이관 목록. Maghreb 표준 양식 명칭.\n")
md.append("- **Caviardage** = 부분공개 시 마스킹·삭제 행위. Maghreb·프랑스 공통.\n\n")
md.append("---\n\n")
md.append("**Soli Deo Gloria.**\n")

with open(OUT, 'w', encoding='utf-8') as f:
    f.write("".join(md))

print(f"Saved: {OUT}")
print(f"Total terms: {total}")
print(f"File size: {len(open(OUT, encoding='utf-8').read())} chars")
