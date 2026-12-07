"""답변키트 MD v2 — Part 3~6 추가"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from data import ROSTER, RESPONSES

OUT = '/home/claude/morocco/모로코연수단_강사용_답변키트_v2.md'
resp_by_no = {r["no"]: r for r in RESPONSES}

# 개인별 맞춤 응대 메모
PERSONAL_NOTES = {
    1: {
        "seat": "좌장석 (Day 1 환영식)",
        "greeting_en": "Welcome, Director (비식별). Your continuing leadership over Morocco's archival chain has shaped this delegation. We are honored to host you.",
        "first_response": "Audio-visual preservation deserves a dedicated session. Day 6 Module 15 will address exactly your question — magnetic tape migration, BWF/MXF formats, and the Daejeon laboratory.",
        "watch": "프랑스어 답변 — 불어 통역 가까이.  최연장자, 좌장으로 활용.",
    },
    2: {
        "seat": "중앙 좌석",
        "greeting_en": "Mr. El (비식별), your openness to learn from NAK's values is appreciated. We hope our practice inspires yours.",
        "first_response": "[Day 1 Q&A 1에서 직접 호명] 'Mr. El (비식별), you mentioned wanting to be inspired by NAK's values. Which value do you find most relevant to Morocco's HR records management?'",
        "watch": "초기 \"질문 없음\" → 중반 발화 유도 필수. 직접 호명.",
    },
    3: {
        "seat": "재무 그룹",
        "greeting_en": "Mr. (비식별), document classification and restoration are foundational. We have prepared concrete examples.",
        "first_response": "On classification: Korea uses BRM, function-based. On restoration: Day 4 Daejeon visit includes hands-on session. On online courses: yes, we will share Cyber Education access credentials at closure.",
        "watch": "기초·실무 지향 — 이론보다 시범 우선. 영어 단문 응답 선호.",
    },
    4: {
        "seat": "재무 그룹",
        "greeting_en": "Madame (비식별), the intersection of financial control and archival security is exactly where Day 5 will focus.",
        "first_response": "Financial records security combines three legal regimes in Korea. Day 5 Module 10 covers exactly this. We will share a one-page English summary of NAK's budget document for your reference.",
        "watch": "불어 응답 — 불어 통역 동선. 정책·비교 관심 (실제로는 유형 D).",
    },
    5: {
        "seat": "재무 그룹",
        "greeting_en": "Madame (비식별), the balance between transparency and privacy, and the use of AI in archiving — Day 5 and Day 6 address both directly.",
        "first_response": "Three concerns, three sessions: Day 5 Module 11 for transparency vs. privacy, Day 6 Module 13 for AI applications (Kyle's session), and Day 5 Module 9 for document management methods.",
        "watch": "불어 응답 + 카일 직강 핵심 청중. KARDA·IARNA 시연 시 우선 시선 확보.",
    },
    6: {
        "seat": "재무 그룹",
        "greeting_en": "Mr. (비식별), building foundational skills and finding paths for continued learning — both are central to our design.",
        "first_response": "On accessing other programs: yes, KOICA pathways exist. On online courses: NAK Cyber Education credentials at closure. On the database: a curated link package is in your USB.",
        "watch": "현재 staff(technician) — 기초 실무 지향. 단문 응답 선호.",
    },
    7: {
        "seat": "Communication 그룹",
        "greeting_en": "Mr. (비식별), your three-pronged Moroccan transformation — 2 million documents, information system, Law 69.99 — is precisely the scale Korea navigated. Day 2 is built for you.",
        "first_response": "Day 2 Module 3 covers NAK's four major phases. Module 4 covers abandoned ideas and fruitful policies. We will follow up with a one-page memo comparing your Law 69.99 revisions to Korea's 2007 full revision.",
        "watch": "전략 정책 카운터파트. ★★★★★급 질문. 본 연수의 핵심 청중 중 1인.",
    },
    8: {
        "seat": "Collection 그룹 (선임)",
        "greeting_en": "Madame (비식별), welcome back to Korea. Your 2022 visit and your deep work on SAE place you in a special position in this delegation.",
        "first_response": "Three questions, three modules: Module 6 for long-term preservation, Module 7 for SAE/RMS architecture, Module 8 for hybrid management. Given your prior expertise, we welcome your interventions during sessions.",
        "watch": "2022년 한국 초청 이력. 재방문 환영 + 선임 대우. 발언 기회 부여.",
    },
    9: {
        "seat": "Collection 그룹",
        "greeting_en": "Madame (비식별), welcome back. Your continued interest in restoration is gratifying.",
        "first_response": "On NAK's budget: Day 5 has a 30-minute mini-session designed for the four Budget & Accounting colleagues. You're welcome to join.",
        "watch": "재방문. 짧은 질문 — 부서 공식 질의 가능성. 복원 실습이 핵심 동기.",
    },
    10: {
        "seat": "Collection 그룹",
        "greeting_en": "Madame El (비식별), welcome back. The restoration workshops are designed with you in mind.",
        "first_response": "NAK's annual budget question is shared with your colleagues. Day 5 covers it. The annual figure is approximately [예산 수치], with about 25–30% on digitization.",
        "watch": "재방문. #9와 거의 동일 답변. 그룹 단위 응답 가능.",
    },
    11: {
        "seat": "Collection 그룹",
        "greeting_en": "Madame (비식별), the methodology of building an integrated Morocco archives management system is the kind of question that earns full sessions.",
        "first_response": "Your four-part question maps directly to Day 3. Modules 6–8 cover practices and access conditions for digital archives. Module 5 (Day 2) and Workshop 1 cover SAE construction methodology and integrated system design.",
        "watch": "혼용 언어. 한국 SAE를 모로코 시스템 설계에 직접 적용하려는 의도 명확. 카일 시연 세션에서 #5와 함께 우선.",
    },
    12: {
        "seat": "Collection 그룹",
        "greeting_en": "Madame (비식별), your focus on collaboration with Korean experts is exactly the spirit of this program.",
        "first_response": "Korea's main current challenge is the explosion of digital records and capturing cloud/SaaS-resident records. Day 7's roundtable will explore where Morocco–Korea collaboration could address this together.",
        "watch": "단일 질문, 협력 의도. 만찬·라운드테이블 등 비공식 자리에서 연락처 교환 적극.",
    },
    13: {
        "seat": "Collection 그룹 (휴식실 근접)",
        "greeting_en": "Madame (비식별), we understand you have recently undergone surgery. Please use the rest room whenever needed. We have flexible options for the Daejeon visit.",
        "first_response": "On records management policy formulation, Korea uses a six-phase methodology. We will provide a Korean template translated into English for your direct adaptation. Day 7's roundtable can address Morocco-specific application.",
        "watch": "⚠ 신장이식 수술 — 휴식실 안내. 식사 옵션 사전 확인. Day 4 견학 부분 면제 옵션 사전 안내. 본인 의향 존중.",
    },
    14: {
        "seat": "Central Admin 좌석",
        "greeting_en": "Madame (비식별), the question of who builds the system — NAK staff or external vendors — is one Morocco must answer soon.",
        "first_response": "Korea uses a hybrid model. NAK defines standards and conducts oversight; external SI vendors build and operate; NAK retains policy authority. Day 6 Workshop 2 covers governance models in detail.",
        "watch": "모로코 ANM의 현재 결정 사안 가능성. ADD(누리아 #15)와 함께 응대 시너지.",
    },
    15: {
        "seat": "ADD 좌석 (정책 카운터파트)",
        "greeting_en": "Madame (비식별), ADD's leadership of Morocco's digital transformation places you in a unique position. We have set aside a dedicated 1:1 meeting on Day 6 to discuss potential cooperation tracks.",
        "first_response": "Your three questions speak to Korea's full journey. The model selection (Day 2 Module 3), centralized vs. distributed governance (Day 6 Workshop 2), and implementation difficulties (Day 2 Module 4) are all on the program. The 1:1 meeting will go deeper.",
        "watch": "⭐⭐⭐ 본 연수의 최대 ROI. Day 6 오찬 시 NAK 부장급 + 카일 1:1 면담 사전 확정. MOU·기관 협력 단초.",
    },
}

md_add = []

# ============================================================
# Part 3. 개인별 응대 카드
# ============================================================
md_add.append("## Part 3. 연수생 15명 개인 응대 카드\n\n")
md_add.append("> 각 카드: ① 좌석 권장, ② 영어 환영 인사 스크립트, ③ 본인 질문에 대한 첫 응답 전략, ④ 강사 유의사항.\n\n")

for row in ROSTER:
    no, name_ko, name_en, gender, birth, org, title, remark = row
    age = 2026 - birth
    gender_ko = "남" if gender == "M" else "여"

    md_add.append(f"### #{no}. {name_ko} ({name_en})\n\n")
    md_add.append(f"- **인적사항**: {gender_ko} · {birth}년생(만 {age}세) · {title}\n")
    md_add.append(f"- **소속**: {org}\n")
    md_add.append(f"- **참가 이력 / 비고**: {remark}\n\n")

    if no in PERSONAL_NOTES:
        n = PERSONAL_NOTES[no]
        md_add.append(f"**좌석 권장**: {n['seat']}\n\n")
        md_add.append(f"**환영 인사 (영어 스크립트)**\n\n")
        md_add.append(f"> {n['greeting_en']}\n\n")
        md_add.append(f"**본인 질문에 대한 첫 응답 전략**\n\n")
        md_add.append(f"> {n['first_response']}\n\n")
        md_add.append(f"**강사 유의사항**: {n['watch']}\n\n")

    if no in resp_by_no:
        r = resp_by_no[no]
        md_add.append(f"<details><summary>본인이 적은 원문 (Q1, Q2)</summary>\n\n")
        md_add.append(f"**Q1 원문 ({r['language']})**: {r['q1_original']}\n\n")
        md_add.append(f"**Q2 원문**: {r['q2_original']}\n\n")
        md_add.append("</details>\n\n")

    md_add.append("---\n\n")

# ============================================================
# Part 4. 카일 시연 슬라이드 골격
# ============================================================
md_add.append("## Part 4. 카일 시연 슬라이드 골격\n\n")
md_add.append("> Day 6 Module 13~14 (3시간)에 활용할 카일 직강 슬라이드 골격. 각 프로젝트마다 (1) 1-line pitch, (2) 시연 흐름, (3) 모로코 시사점.\n\n")

demos = [
    {
        "title": "Demo 1. KARDA — Korean Archival Relation Discovery Agent",
        "pitch_en": "An AI agent that discovers hidden relationships between Korean and foreign archival collections (NARA, TNA, JACAR).",
        "pitch_ko": "한국 기록과 NARA·TNA·JACAR 등 외국 아카이브 사이의 숨겨진 관계를 발견하는 AI 에이전트.",
        "flow": [
            "Slide 1: 문제 정의 — 단일 아카이브 검색의 한계 (\"한 곳에 있는 기록은 다른 곳의 기록을 모른다\")",
            "Slide 2: KARDA 아키텍처 — 다중 소스 입력 → 개체명 추출 → 지식그래프 → 관계 가설 생성 → 학자 검증",
            "Slide 3: 실제 사례 — \"독립운동가 X의 NARA 문서와 JACAR 문서의 교차점\"",
            "Slide 4: 라이브 시연 — 검색어 입력 → 3개 아카이브 동시 가설 표시",
            "Slide 5: 모로코 시사점 — 모로코 식민지 기록은 프랑스국립도서관·영국TNA에 분산. 동일 모델 적용 가능.",
        ],
        "morocco": "프랑스 식민지 시기 기록(1912–1956)이 프랑스 국립도서관·영국 TNA·NARA 등에 분산. KARDA 같은 다중 아카이브 검색 에이전트는 모로코에 즉시 유용. ADD와의 협력 트랙으로 직접 연결 가능.",
    },
    {
        "title": "Demo 2. IARNA — 지식그래프 기반 한국 기록 발견 플랫폼",
        "pitch_en": "A knowledge-graph platform (Cloud Spanner + MCP + Obsidian) for archival discovery in Korean public records.",
        "pitch_ko": "Cloud Spanner + MCP + Obsidian 기반의 한국 공공기록 지식그래프 발견 플랫폼.",
        "flow": [
            "Slide 1: 왜 지식그래프인가 — 키워드 검색의 한계, 관계 기반 발견의 가치",
            "Slide 2: IARNA 아키텍처 — 데이터 인입 → 개체·관계 추출 → Cloud Spanner 그래프 → MCP 노출 → Obsidian 시각화",
            "Slide 3: 한 화면 시연 — 인물 노드 클릭 → 관련 기록·기관·사건 동시 표시",
            "Slide 4: 메타데이터 표준과의 정합성 — ISAD(G) · NAK 표준 매핑",
            "Slide 5: 모로코 시사점 — 메타데이터 표준이 갖춰지면 그래프 구축은 빠르다. 표준화가 선행 조건.",
        ],
        "morocco": "모로코는 부처별 메타데이터 표준 통일이 선행 과제. 표준이 통일된 뒤에는 IARNA 모델로 신속한 그래프 구축 가능. ADD와의 디지털 거버넌스 협력 영역.",
    },
    {
        "title": "Demo 3. 기록이 AI — 공공기록물법 RAG 어시스턴트",
        "pitch_en": "A retrieval-augmented chatbot that answers Korean public records law questions with provenance citations.",
        "pitch_ko": "공공기록물법 질의에 출처와 함께 답하는 RAG 챗봇.",
        "flow": [
            "Slide 1: 왜 RAG인가 — LLM 환각의 위험, 법령 답변에 출처 필수",
            "Slide 2: 기록이 AI v11 아키텍처 — 법령·표준·판례 인덱싱 → 사용자 질문 → 임베딩 검색 → 출처 인용 답변",
            "Slide 3: 실시간 시연 — \"비공개 사유 7가지를 알려줘\" 입력 → 19조 인용 답변 출력",
            "Slide 4: 정확도 검증 — 95.1% 정확도 (ArchiveArena 벤치마크)",
            "Slide 5: 모로코 시사점 — 법 69.99 개정 후 본 모델을 모로코어/불어/아랍어로 확장 가능. 카일 협력 가능.",
        ],
        "morocco": "법 69.99 개정 후 모로코 RAG 챗봇을 다중언어(아랍어·불어·영어)로 구축할 수 있음. ANM 내부용 + 시민용 두 트랙. 카일 협력 트랙으로 즉시 제안 가능.",
    },
    {
        "title": "Demo 4. BankForensics — AI 진본성 검증 (위·변조 탐지)",
        "pitch_en": "A forensic AI platform for verifying authenticity of financial records — built for litigation support.",
        "pitch_ko": "재무 기록의 진본성을 검증하는 포렌식 AI 플랫폼 — 소송 지원용으로 개발.",
        "flow": [
            "Slide 1: 문제 정의 — 스캔된 재무 기록의 위·변조를 어떻게 탐지하는가",
            "Slide 2: BankForensics v7.0 — 픽셀 수준 위·변조 흔적 + 메타데이터 무결성 + 거래 패턴 이상 탐지",
            "Slide 3: 실제 소송 사례 — 이혼 소송 K-Bank 거래 데이터 분석",
            "Slide 4: 정확도와 법적 증거능력",
            "Slide 5: 모로코 시사점 — 재무 기록 보안 질문(#4 Khadija)에 직접 연결. 모로코 사법 디지털 전환에도 응용 가능.",
        ],
        "morocco": "#4 Khadija의 \"재무 기록 보안·기밀성\" 질문에 직접 응답. 모로코 사법 디지털 전환에서 증거능력 확보 도구로 응용 가능.",
    },
    {
        "title": "Closing. 모로코–카일 협력 트랙 제안",
        "pitch_en": "Concrete cooperation tracks proposed to Morocco delegation.",
        "pitch_ko": "모로코 대표단에 제안할 구체적 협력 트랙.",
        "flow": [
            "Slide 1: 4가지 협력 트랙 — ① 다중 아카이브 검색(KARDA) ② 지식그래프(IARNA) ③ 다국어 RAG(기록이) ④ 진본성 검증(BankForensics)",
            "Slide 2: 단기 (6개월): 영문 1매 정리본 + 1회 화상 워크숍",
            "Slide 3: 중기 (1–2년): 모로코 데이터 파일럿 + 카일 방문 워크숍",
            "Slide 4: 장기 (3년+): 공동 연구·논문·MOU",
            "Slide 5: Next Step — Day 6 ADD 1:1 면담에서 구체화",
        ],
        "morocco": "Day 6 누리아(#15) 1:1 면담에서 직접 제안. NAK 국제협력 담당과 사전 협의 필수.",
    },
]

for d in demos:
    md_add.append(f"### {d['title']}\n\n")
    md_add.append(f"**1-line pitch (EN)**: {d['pitch_en']}\n\n")
    md_add.append(f"**한국어**: {d['pitch_ko']}\n\n")
    md_add.append("**슬라이드 흐름 (5장)**\n\n")
    for s in d["flow"]:
        md_add.append(f"- {s}\n")
    md_add.append(f"\n**모로코 시사점**: {d['morocco']}\n\n")
    md_add.append("---\n\n")

# ============================================================
# Part 5. 영·불·한 용어집 50선
# ============================================================
md_add.append("## Part 5. 영·불·한 용어집 50선\n\n")
md_add.append("> 통역·자료 작성·강사 발화 시 표준 어휘. 불어 4명 응답자가 사용한 실제 어휘를 우선 반영. 1열: 영어 / 2열: 한국어 / 3열: 프랑스어 / 4열: 비고.\n\n")

glossary = [
    # 기록관리 일반
    ("Records management", "기록관리", "Gestion des archives / des documents", "포괄 용어 — 불어권에서 'gestion des documents'도 사용"),
    ("Archives", "기록물 / 아카이브", "Archives", "장기 보존 가치 있는 기록"),
    ("Record", "기록", "Document / Archive", "단일 단위"),
    ("Records center", "기록관", "Centre de pré-archivage", "준현용 단계 기관"),
    ("National Archives", "국가기록원", "Archives nationales", "한국: NAK / 모로코: ANM"),
    ("Public records", "공공기록물", "Archives publiques", "공공기관 생산·접수 기록"),
    ("Lifecycle", "생애주기", "Cycle de vie", "생산→이관→폐기/보존"),
    ("Current records", "현용 기록", "Archives courantes", "업무 활용 단계"),
    ("Semi-current / Intermediate", "준현용 기록", "Archives intermédiaires", "#13 Siham 표현 사용"),
    ("Historical / Permanent records", "역사기록 / 영구보존 기록", "Archives historiques / définitives", "#11 Laila 표현 사용"),
    # 처리·평가
    ("Classification", "분류", "Classement", "BRM 기반"),
    ("Appraisal", "평가", "Évaluation / Tri", "보존가치 판단"),
    ("Retention schedule", "보존기간표 / 보유일정", "Calendrier de conservation", "필수 정책 요소"),
    ("Disposal / Disposition", "처분 (폐기 또는 이관)", "Élimination / Versement", "처벌 조항 부착 가능"),
    ("Transfer", "이관", "Versement", "기관→NAK"),
    ("Accession", "수집·등록", "Acquisition / Entrée", "접수 시점"),
    ("Disposition authority", "처분 권한", "Autorité de tri", "법적 근거 필요"),
    # 디지털·시스템
    ("RMS (Records Management System)", "기록관리시스템", "Système de gestion des archives (SGA)", "처리과 단위"),
    ("EAS / SAE (Electronic Archiving System)", "전자기록관리시스템", "Système d'archivage électronique (SAE)", "#8·#11 핵심 질문"),
    ("CAMS (Central Archives Management System)", "영구기록관리시스템", "Système central de gestion des archives", "NAK CAMS"),
    ("Digitization", "디지털화", "Numérisation", "200만 건 대상"),
    ("Digital preservation", "디지털 보존", "Préservation numérique", "OAIS 기반"),
    ("Long-term preservation", "장기보존", "Conservation à long terme", "포맷 노후화 대응"),
    ("Format migration", "포맷 마이그레이션", "Migration de format", "5–10년 주기"),
    ("Format obsolescence", "포맷 노후화", "Obsolescence des formats", "#8 직접 언급"),
    ("Born-digital records", "원본 디지털 기록", "Documents nativement numériques", "#8 직접 언급"),
    ("Interoperability", "상호운용성", "Interopérabilité", "#8 직접 언급"),
    ("Metadata", "메타데이터", "Métadonnées", "ISAD(G) 표준"),
    # 진본성·보안
    ("Authenticity", "진본성", "Authenticité", "4대 원칙 중 하나"),
    ("Reliability", "신뢰성", "Fiabilité", "4대 원칙"),
    ("Integrity", "무결성", "Intégrité", "4대 원칙"),
    ("Usability", "이용가능성", "Utilisabilité / Exploitabilité", "4대 원칙"),
    ("Chain of custody", "관리 연속성", "Chaîne de conservation", "이관·열람 추적"),
    ("Digital signature", "전자서명", "Signature électronique", "RFC 3161 표준"),
    ("Timestamp", "타임스탬프", "Horodatage", "법적 증거 효력"),
    ("Hash value", "해시값", "Valeur de hachage / Empreinte", "무결성 검증"),
    # 열람·법제
    ("Access / Disclosure", "열람 / 공개", "Accès / Communicabilité", "공공기록물법 19조"),
    ("Non-disclosure", "비공개", "Non-communicabilité", "7가지 사유"),
    ("Partial disclosure", "부분공개", "Communication partielle", "기본 옵션"),
    ("Reclassification", "재분류", "Reclassement / Réévaluation", "30년 경과 후"),
    ("Personal information", "개인정보", "Données à caractère personnel", "개보법 교차"),
    ("Anonymization / Pseudonymization", "익명·가명 처리", "Anonymisation / Pseudonymisation", "공개 전 처리"),
    ("Privacy", "사생활 보호", "Vie privée", "#5 Kawtar 직접 언급"),
    ("Transparency", "투명성", "Transparence", "#5 Kawtar 직접 언급"),
    # 복원·시청각
    ("Restoration / Conservation treatment", "복원 / 보존 처리", "Restauration", "#1 Lhassan 핵심 관심"),
    ("Deacidification", "탈산처리", "Désacidification", "산성지 대응"),
    ("Mold prevention", "곰팡이 방제", "Prévention des moisissures", "온습도 관리"),
    ("Audio-visual records", "시청각 기록", "Archives audiovisuelles", "#1 직접 언급"),
    # 거버넌스
    ("Records management policy", "기록관리 정책", "Politique de gestion des archives", "#13 직접 요청"),
    ("Standards / Norms", "표준", "Normes", "ISO 15489 등"),
    ("Best practices", "모범 사례", "Bonnes pratiques", "#4·#15 직접 언급"),
]

md_add.append("| EN | 한국어 | Français | 비고 |\n|---|---|---|---|\n")
for en, ko, fr, note in glossary:
    md_add.append(f"| **{en}** | {ko} | *{fr}* | {note} |\n")
md_add.append("\n---\n\n")

# ============================================================
# Part 6. 체크리스트
# ============================================================
md_add.append("## Part 6. 강사 사전 체크리스트\n\n")
md_add.append("### 자료 준비\n\n")
md_add.append("- [ ] 핵심 슬라이드 1~2장 영·불 병기 (Module 3, 5, 11에 우선)\n")
md_add.append("- [ ] 공공기록물법 영문본 + 불문 키워드 글로사리\n")
md_add.append("- [ ] NAK 예산서 1페이지 영문 샘플 (Day 5)\n")
md_add.append("- [ ] CAMS 데모 영상 또는 화면 캡처 (Day 3)\n")
md_add.append("- [ ] 카일 시연 환경: KARDA · IARNA · 기록이 AI · BankForensics 라이브 작동 점검\n")
md_add.append("- [ ] 영·불·한 용어집 50선 인쇄본 (운영진 + 통역사)\n")
md_add.append("- [ ] 8종 산출물 패키지 USB 15부 (Day 7 배포)\n")
md_add.append("- [ ] 대전 견학 사전 예약 (Day 4) — 복원실 핸즈온 슬롯 확정\n\n")

md_add.append("### 인사·예우 (Day별)\n\n")
md_add.append("- [ ] **Day 1**: #1 (비식별) 좌장 의전 — 환영사 발언 기회. #2 (비식별) Q&A에서 직접 호명.\n")
md_add.append("- [ ] **Day 4**: #13 시함 좌석·휴식·견학 부분 참여 옵션 본인 확인.\n")
md_add.append("- [ ] **Day 6 오찬**: ⭐⭐⭐ #15 누리아 1:1 면담 1시간 사전 확정 — NAK 부장급 + 카일.\n")
md_add.append("- [ ] **Day 6 만찬**: 재방문 5명(#8·#9·#10·#11·#12) 환영 인사.\n")
md_add.append("- [ ] **Day 7**: 모든 연수생 연락처 교환, 사이버교육원 ID 발급.\n\n")

md_add.append("### 질문 응대 (질문 클러스터 → 대응 모듈)\n\n")
md_add.append("- [ ] 디지털 장기보존 / SAE / 진본성 → Day 3 전체\n")
md_add.append("- [ ] NAK 발전사 / 모델 선택 → Day 2\n")
md_add.append("- [ ] 예산·재무 / 보안 → Day 5\n")
md_add.append("- [ ] 공공열람 vs. 개인정보 → Day 5\n")
md_add.append("- [ ] AI · 기술 활용 → Day 6 카일 직강\n")
md_add.append("- [ ] 시청각 보존 → Day 6 Module 15\n")
md_add.append("- [ ] 시스템 거버넌스 → Day 6 Workshop 2\n")
md_add.append("- [ ] RM Policy 수립 → Day 7 라운드테이블\n\n")

md_add.append("### 위험·민감 사안\n\n")
md_add.append("- [ ] #13 건강 — 의료기관 연락처 사전 확보\n")
md_add.append("- [ ] 정치·종교 관련 질문 회피 가이드 (모로코는 입헌군주제·이슬람 국가)\n")
md_add.append("- [ ] 사진·녹화 동의: 단체사진 외 개별 사진은 본인 동의 후\n")
md_add.append("- [ ] 식이 제한 사전 조사 — 할랄·채식 옵션 확보\n\n")

md_add.append("---\n\n")
md_add.append("**Soli Deo Gloria.**\n")

with open(OUT, 'a', encoding='utf-8') as f:
    f.write("".join(md_add))

print("Appended Part 3~6:", OUT, "—", len(open(OUT, encoding='utf-8').read()), "chars total")
