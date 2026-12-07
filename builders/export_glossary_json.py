"""Python data 모듈을 JSON으로 export — DOCX 빌더가 읽기 위함"""
import json
import sys
sys.path.insert(0, '/home/claude/morocco')
from glossary_data_part1 import CAT1_LIFECYCLE, CAT2_CLASSIFICATION, CAT3_DIGITAL, CAT4_AUTHENTICITY, CAT5_ACCESS
from glossary_data_part2 import CAT6_CONSERVATION, CAT7_LEGAL_STANDARDS, CAT8_AI, CAT9_MOROCCO_OPS

CATEGORIES = [
    ("01", "01. 기록관리 일반 · 생애주기",   CAT1_LIFECYCLE,      "기록의 본질·생산·이관·처분 단계까지"),
    ("02", "02. 분류 · 평가 · 처분",        CAT2_CLASSIFICATION, "BRM·분류체계·평가 기준·메타데이터·처분 절차"),
    ("03", "03. 디지털 · 시스템 · 아키텍처",CAT3_DIGITAL,        "RMS·SAE·CAMS·OAIS·포맷·디지털화·인프라"),
    ("04", "04. 진본성 · 보안 · 전자서명",  CAT4_AUTHENTICITY,   "4대 원칙·전자서명·PKI·암호·접근통제·위협"),
    ("05", "05. 열람 · 공개 · 개인정보",    CAT5_ACCESS,         "공공열람·비공개 7사유·부분공개·익명화·GDPR"),
    ("06", "06. 복원 · 보존과학 · 시청각",  CAT6_CONSERVATION,   "환경통제·종이/시청각/자기매체 복원 기법"),
    ("07", "07. 법제 · 표준 · 국제",        CAT7_LEGAL_STANDARDS,"ISO·ISAD(G)·MoReq·한국 공공기록물법·모로코 법 69.99"),
    ("08", "08. AI · 신기술",               CAT8_AI,             "ML·LLM·RAG·지식그래프·자동분류·AI 거버넌스"),
    ("09", "09. 모로코 · 아랍권 특수 · 조직 운영", CAT9_MOROCCO_OPS, "ANM·ADD·아랍어·역사 시기·연수 운영·국제협력"),
]

out = []
for num, title, entries, desc in CATEGORIES:
    out.append({
        "num": num,
        "title": title,
        "desc": desc,
        "entries": [list(e) for e in entries],
    })

with open('/home/claude/morocco/glossary_data.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, indent=2)

print(f"Exported {sum(len(c['entries']) for c in out)} entries to JSON")
