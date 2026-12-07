"""강사용 답변키트 v2 — 시간표 + 시연 슬라이드 + 영/불 용어집 통합"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from data import ROSTER, RESPONSES

OUT = '/home/claude/morocco/모로코연수단_강사용_답변키트_v2.md'

resp_by_no = {r["no"]: r for r in RESPONSES}

md = []

# ============================================================
# 표지
# ============================================================
md.append("# 모로코 국가기록원 연수단 — 강사용 답변키트 v2\n\n")
md.append("> **국가기록원 기록관리교육센터** | 카일 | 2026-05-12\n")
md.append("> 사전 설문 기반 모범 답변 + 일자별 운영 + 시연 자료 + 영·불 용어집 통합본\n\n")
md.append("---\n\n")

# ============================================================
# 목차
# ============================================================
md.append("## 목차\n\n")
md.append("- **[Part 0. 한눈에 보기](#part-0-한눈에-보기)** — 구성·언어·건강 배려 등\n")
md.append("- **[Part 1. 일자별 운영 시간표 골격](#part-1-일자별-운영-시간표-골격)** — Day 1~7 모듈 배치 (날짜 미정)\n")
md.append("- **[Part 2. 11개 클러스터별 모범 답변](#part-2-11개-클러스터별-모범-답변)** — 영문 표준 답변 + 한국어 요약 + 후속 질문\n")
md.append("- **[Part 3. 연수생 15명 개인 응대 카드](#part-3-연수생-15명-개인-응대-카드)** — 좌석·인사·맞춤 답변\n")
md.append("- **[Part 4. 카일 시연 슬라이드 골격](#part-4-카일-시연-슬라이드-골격)** — KARDA · IARNA · 기록이 AI · BankForensics\n")
md.append("- **[Part 5. 영·불·한 용어집 50선](#part-5-영불한-용어집-50선)** — 통역·자료 작성용 표준 어휘\n")
md.append("- **[Part 6. 강사 사전 체크리스트](#part-6-강사-사전-체크리스트)**\n\n")
md.append("---\n\n")

# ============================================================
# Part 0
# ============================================================
md.append("## Part 0. 한눈에 보기\n\n")
md.append("### 연수단 구성\n\n")
md.append("- **15명** (남 4·여 11) / 출생 1966–1994 / 모로코 국가기록원(ANM) 13명 + 모로코 디지털개발청(ADD) 1명 + 통신·확산부 1명\n")
md.append("- 부서: 수집·처리 6, 재무·회계 4, 인사 2, 기타 3\n")
md.append("- 참가 이력: 신규 6 · 1차 3 · 1·2차 재방문 4 · 2차 1 · 다국 연수 이력자 다수\n\n")

md.append("### 강사 사전 인지 사항\n\n")
md.append("| 항목 | 내용 | 액션 |\n|---|---|---|\n")
md.append("| **건강 배려** | #13 응답자 13 — 2025.5. 신장이식 | 식사 옵션, 휴식실 안내, 체력 안배 |\n")
md.append("| **언어 배려** | 영어 11 · 불어 3 · 혼용 1 | 핵심 슬라이드 1~2장 불어 병기 |\n")
md.append("| **재방문 5명** | #8, #9, #10, #11, #12 | 기초 반복 지양, 심화·실습 중심 |\n")
md.append("| **상위 의전** | #1 (비식별) (Head of Service) | 좌장, 환영사·만찬 좌석 |\n")
md.append("| **⭐ 카운터파트** | #15 누리아 (ADD) | 별도 1:1 면담 1시간 — MOU 단초 |\n")
md.append("| **무발화형** | #2 (비식별) | 중반 자유 Q&A에서 직접 호명 |\n\n")
md.append("---\n\n")

# ============================================================
# Part 1. 시간표 골격
# ============================================================
md.append("## Part 1. 일자별 운영 시간표 골격\n\n")
md.append("> 7일 과정 가정 — 실제 일정 확정 시 모듈을 그대로 옮겨 사용. 사전 설문 응답 분석에서 도출된 시수 비중(디지털 25% / 복원 20% / 발전사 15% / 예산 10% / AI 10% / 정책 10% / 토론 10%)을 반영.\n\n")

md.append("### Day 1 — Welcome · Orientation · Foundation\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–10:30 | 환영식 | NAK 원장 인사 + 좌장 인사(#1 (비식별)) | 원장 · #1 | 영·불 자막 슬라이드 |\n")
md.append("| 10:30–11:00 | 휴식 | — | — | #13 휴식실 안내 |\n")
md.append("| 11:00–12:30 | Module 1 | 한국 기록관리 체계 개관 (1시간 30분) | NAK 부장급 | 영문 슬라이드 |\n")
md.append("| 12:30–14:00 | 오찬 | 자기소개 라운드 | 운영진 | #13 식사 옵션 사전 확인 |\n")
md.append("| 14:00–15:30 | Module 2 | 공공기록물법 핵심 조항 | 법무 전문가 | 영문본 + 불문 키워드 |\n")
md.append("| 15:30–17:00 | Q&A 1 | 자유 질의응답 + 연수생 자기 목표 발표 | 카일 진행 | #2 발화 유도 |\n\n")

md.append("### Day 2 — 한국 기록관리 발전사 · 정책 결정\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–11:00 | Module 3 | NAK 발전사 1962→현재 (시기 구분 + 전환점) | NAK 정책실 | #7·#15 직접 요청 응답 |\n")
md.append("| 11:00–11:20 | 휴식 | — | — | — |\n")
md.append("| 11:20–12:30 | Module 4 | 정책 시행착오와 교훈 (폐기된 아이디어 vs. 결실 정책) | NAK 정책실 | 스토리텔링 |\n")
md.append("| 12:30–14:00 | 오찬 | — | — | — |\n")
md.append("| 14:00–15:30 | Module 5 | 한국의 SAE/RMS/CAMS 3단계 아키텍처 | IT 운영실 | 다이어그램 + 데모 영상 |\n")
md.append("| 15:30–17:00 | 워크숍 1 | 모로코 법 69.99 vs. 한국 공공기록물법 비교 | 카일 진행 | #7 중심 그룹 토론 |\n\n")

md.append("### Day 3 — 디지털 기록관리 · 장기보존 · 진본성\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–11:00 | Module 6 | 디지털 장기보존 · OAIS 참조모델 | 보존 전문가 | #8 핵심 관심 |\n")
md.append("| 11:00–11:20 | 휴식 | — | — | — |\n")
md.append("| 11:20–12:30 | Module 7 | 진본성·신뢰성·무결성·이용가능성 4대 원칙 | 보존 전문가 | 전자서명·해시·타임스탬프 데모 |\n")
md.append("| 12:30–14:00 | 오찬 | — | — | — |\n")
md.append("| 14:00–15:30 | Module 8 | 디지털·물리 통합(하이브리드) 관리 | NAK 운영실 | #8·#11 직접 요청 |\n")
md.append("| 15:30–17:00 | Q&A 2 | SAE 구축 방법론 라운드테이블 | NAK + 카일 | #11·#13 RM Policy 토론 |\n\n")

md.append("### Day 4 — 대전 기록보존센터 견학 · 복원 실습\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 08:00 | 출발 | 서울→대전 이동 (KTX 또는 버스) | 운영진 | #13 좌석 배려 |\n")
md.append("| 10:30–12:00 | 견학 | 보존시설·서고·실험실 견학 | 보존센터 | 영·불 가이드 동행 |\n")
md.append("| 12:00–13:30 | 오찬 | 대전 현지 | — | — |\n")
md.append("| 13:30–16:30 | 복원 실습 | 종이 복원·일본지 배접·탈산처리 핸즈온 | 복원 전문가 | 6명 Collection 그룹 중심 |\n")
md.append("| 16:30–17:00 | 정리·이동 | 복귀 | — | — |\n\n")

md.append("### Day 5 — 예산·재무 · 공공열람 vs. 개인정보\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–10:30 | Module 9 | NAK 예산 편성·집행·결산 (미니세션) | NAK 기획재정 | #4·#5·#9·#10 집중 |\n")
md.append("| 10:30–11:00 | 휴식 | — | — | — |\n")
md.append("| 11:00–12:30 | Module 10 | 재무 기록 보안·접근권한·감사 | 보안 전문가 | #4 직접 요청 |\n")
md.append("| 12:30–14:00 | 오찬 | — | — | — |\n")
md.append("| 14:00–15:30 | Module 11 | 비공개 7가지 사유 · 부분공개 · 재분류 | 열람 운영 | #5 직접 요청 |\n")
md.append("| 15:30–17:00 | Module 12 | 개인정보보호법 교차 적용 · 가명·익명 처리 | 개인정보 전문가 | #4·#5 합동 |\n\n")

md.append("### Day 6 — AI · 기술 활용 (카일 직강) · 시청각 보존\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–11:00 | Module 13 | **AI 기록관리 패러다임** (카일 직강) | **카일** | KARDA · IARNA · 기록이 AI 시연 |\n")
md.append("| 11:00–11:20 | 휴식 | — | — | — |\n")
md.append("| 11:20–12:30 | Module 14 | **자동 분류·OCR·진본성 검증 AI** (카일 직강) | **카일** | BankForensics 사례 |\n")
md.append("| 12:30–14:00 | 오찬 | ⭐ **#15 누리아(ADD) 1:1 면담** 시작 | NAK 부장 + 카일 | MOU 단초 논의 |\n")
md.append("| 14:00–15:30 | Module 15 | 시청각 기록 보존 (자기테이프 · BWF · MXF) | 시청각 전문가 | #1 직접 요청 |\n")
md.append("| 15:30–17:00 | 워크숍 2 | 시스템 개발 거버넌스 (자체 vs. 위탁) | NAK 운영실 | #14·#15 직접 요청 |\n\n")

md.append("### Day 7 — 종합 토론 · 협력 트랙 · 수료\n\n")
md.append("| 시간 | 모듈 | 내용 | 강사 | 비고 |\n|---|---|---|---|---|\n")
md.append("| 09:30–11:00 | Module 16 | 한국이 마주한 도전과제 · 모로코 적용 가능 사례 | NAK 정책실 | #12·#15 직접 요청 |\n")
md.append("| 11:00–11:20 | 휴식 | — | — | — |\n")
md.append("| 11:20–12:30 | 라운드테이블 | 한–모 협력 잠재 트랙 토론 | 전원 + 카일 | 8종 산출물 패키지 배포 |\n")
md.append("| 12:30–14:00 | 만찬 | 수료 만찬 | 원장 · #1 좌장 | — |\n")
md.append("| 14:00–15:30 | 수료식 | 수료증 수여 · 사진 촬영 | 원장 | — |\n")
md.append("| 15:30–17:00 | 마무리 | 연락처 교환 · 자료 USB 배포 · 후속 안내 | 운영진 | 사이버교육원 ID 발급 |\n\n")

md.append("### 핵심 운영 원칙\n\n")
md.append("- **재방문 5명 우선 배려**: Day 3·4의 심화 세션에서 추가 질문 권한 부여\n")
md.append("- **⭐ Day 6 오찬 동시 ADD 면담**: 누리아(#15) 1:1 면담을 일정에 명시적으로 박아둠 — 운영진 사전 협의 필수\n")
md.append("- **#13 건강 동선**: Day 4 대전 이동·견학에서 좌석·휴식 배려 필수, 본인 의향에 따라 견학 일부 면제 가능\n")
md.append("- **Day 1 Q&A 1 시점에 #2 (비식별)에게 \"What would you most like to learn this week?\" 직접 호명**\n\n")
md.append("---\n\n")

# ============================================================
# Part 2. 11개 클러스터 모범 답변
# ============================================================
md.append("## Part 2. 11개 클러스터별 모범 답변\n\n")
md.append("> 각 클러스터마다: (1) 영문 표준 답변 200단어 (통역사·강사진 공통 활용), (2) 한국어 요약, (3) 예상 후속 질문 3개와 응답 키워드. 카일이 별도로 시연할 수 있는 영역에는 ⭐ 표시.\n\n")

clusters_full = [
    {
        "title": "A. 디지털 장기보존 · 진본성 · SAE/RMS ⭐",
        "weight": "★★★★★ (최우선)",
        "raisers": "#8 Loubna · #11 Laila · #13 Siham · #15 Nouria",
        "answer_en": (
            "Korea ensures long-term preservation and authenticity of born-digital records through a four-pillar approach: legal foundation, "
            "tiered systems, standardized formats, and proactive obsolescence management. "
            "Legally, the 2007 Public Records Management Act mandates four core principles—authenticity, reliability, integrity, and usability—"
            "for all electronic records throughout their lifecycle. Systemically, records flow through a three-tier architecture: "
            "agency-level RMS at the creation point, intermediate records centers, and the Central Archives Management System (CAMS) at NAK. "
            "Each tier preserves provenance metadata and chain-of-custody evidence. "
            "Format-wise, Korea standardizes on PDF/A for documents and a custom XML-based NEO format for structured records, with mandatory "
            "long-term preservation formats. Authenticity is technically guaranteed through digital signatures, RFC 3161 timestamping, "
            "and hash-value verification at every transfer. "
            "To address format obsolescence, NAK operates a format registry, conducts periodic migration cycles, and maintains emulation "
            "environments for legacy formats. The OAIS reference model underpins the entire preservation strategy."
        ),
        "answer_ko": (
            "한국은 법적 기반·계층적 시스템·표준화 포맷·노후화 선제 대응의 4축으로 디지털 원본기록의 장기보존과 진본성을 보장한다. "
            "공공기록물법(2007 전부개정)이 진본성·신뢰성·무결성·이용가능성 4대 원칙을 명문화했으며, 시스템은 처리과 RMS → 기록관 → "
            "CAMS(영구) 3단계로 구성된다. 포맷은 PDF/A와 XML 기반 NEO를 표준으로 채택하고, 전자서명·타임스탬프·해시값으로 진본성을 "
            "기술적으로 보장한다. 포맷 노후화에는 포맷 레지스트리·주기적 마이그레이션·에뮬레이션으로 대응하며, 전체 보존전략은 OAIS "
            "참조모델 기반이다."
        ),
        "followups": [
            ("얼마나 자주 포맷 마이그레이션을 수행하는가?",
             "포맷 위험도 등급에 따라 5–10년 주기. NAK 포맷 레지스트리에서 지원 종료 예정 포맷을 사전 식별 → 단계적 변환."),
            ("클라우드 기록은 어떻게 다루는가?",
             "이관 시점에 SaaS API로 추출 → 표준 포맷 변환 → NEO/PDF/A로 저장. 단, 클라우드 원본의 진본성 입증은 현재 도전과제 중 하나."),
            ("진본성 검증 실패 시 절차는?",
             "해시 불일치 발견 시 즉시 격리 → 원본 재이관 요청 → 감사 로그 기록. 위·변조 의심 시 디지털 포렌식 의뢰."),
        ],
    },
    {
        "title": "B. NAK 발전사 · 정책 의사결정",
        "weight": "★★★★★ (전략 중요)",
        "raisers": "#7 Mohammed · #15 Nouria",
        "answer_en": (
            "Korea's archival modernization unfolded in four major phases. Phase 1 (1962–1998): the Government Records Preservation Office "
            "operated as a custodial body without comprehensive legal mandate. Phase 2 (1999–2006): the first Public Records Management Act "
            "established a national framework but suffered from weak enforcement and fragmented agency practice. Phase 3 (2007–2019) marked "
            "the watershed: the Act's full revision separated presidential records into a distinct law, criminalized record destruction, "
            "and mandated digital records management at every public agency. Phase 4 (2020–present): full digital transition, AI-assisted "
            "classification, and the emerging challenge of cloud and generative-AI records. "
            "Key successful decisions: tiered RMS-CAMS architecture, BRM (Business Reference Model) classification, and dedicated presidential "
            "records protection. Abandoned ideas: a single nationwide uniform classification scheme (replaced by agency-level BRM autonomy) "
            "and rigid paper-disposal schedules (relaxed to allow risk-based assessment). Today's frontier challenges are SNS records, "
            "generative-AI outputs, and inter-agency interoperability."
        ),
        "answer_ko": (
            "한국 기록관리 현대화는 4단계로 전개됐다. 1단계(1962–98)는 정부기록보존소 시기로 통합 법제가 부재했다. 2단계(1999–2006)는 "
            "첫 공공기록물법이 도입됐으나 집행이 약했다. **3단계(2007–19)가 분수령** — 전부개정으로 대통령기록을 분리 입법하고 폐기를 "
            "범죄화했으며 모든 공공기관의 전자기록관리를 의무화했다. 4단계(2020–)는 전면 디지털, AI 자동분류, 클라우드·생성AI 산출물 "
            "대응의 시기다. 성공한 결정: RMS–CAMS 계층, BRM 분류, 대통령기록 별도 보호. **폐기된 아이디어**: 전국 단일 분류체계(→ "
            "기관별 BRM 자율로 전환), 일률적 종이폐기 일정(→ 위험기반 평가로 완화). 현재 도전과제: SNS·생성AI 기록, 기관 간 상호운용성."
        ),
        "followups": [
            ("법 전부개정의 가장 큰 정치적 장애물은?",
             "기관별 자율성과 폐기 권한 축소에 대한 부처 반발 → 강제 이관 + 처벌 조항으로 돌파."),
            ("어떤 정책이 가장 큰 실패였나?",
             "초기 통일 분류체계 — 기관별 업무 현실을 반영하지 못해 BRM 자율로 전환. 단, 표준 메타데이터는 유지."),
            ("어떤 정책이 가장 결실을 맺었나?",
             "대통령기록 별도 입법 — 정권 교체에도 기록의 연속성 확보. 모로코에도 시사점."),
        ],
    },
    {
        "title": "C. 디지털 · 물리 기록의 통합 관리 (하이브리드)",
        "weight": "★★★★",
        "raisers": "#8 Loubna · #11 Laila",
        "answer_en": (
            "Korea manages digital and physical records within a single conceptual and metadata framework, regardless of medium. "
            "Classification follows the Business Reference Model (BRM), which is function-based and medium-agnostic — paper, electronic, "
            "and audiovisual records all receive the same BRM code. Metadata applies ISAD(G) and NAK domestic standards uniformly. "
            "In CAMS, each record carries both a logical identifier and physical location attributes; for paper records, the box number, "
            "shelf, and stack location are tracked alongside the digital surrogate. Lifecycle events (transfer, appraisal, disposal) are "
            "triggered by the same retention schedule whether the record is electronic or physical. "
            "Access conditions, including the seven categories of restricted disclosure under Article 19 of the Public Records Management "
            "Act, apply identically. The system enables a single search interface that returns hybrid result sets, and digitized surrogates "
            "are linked to their physical originals via metadata. The result: archivists work with information, not media."
        ),
        "answer_ko": (
            "한국은 매체와 무관하게 하나의 분류·메타데이터 체계로 디지털·물리 기록을 통합 관리한다. 분류는 BRM(Business Reference Model)을 "
            "사용해 기능 기반·매체 중립이며, 종이·전자·시청각 모두 같은 BRM 코드를 받는다. 메타데이터는 ISAD(G)와 NAK 표준을 통일 적용. "
            "CAMS는 논리 식별자와 물리 위치(상자번호·서가·랙)를 함께 추적하고, 생애주기 이벤트는 동일한 보존기간표로 작동한다. "
            "공공기록물법 19조 비공개 7가지 사유도 동일 적용. 결과: **기록전문가는 매체가 아니라 정보를 다룬다**."
        ),
        "followups": [
            ("종이 기록을 디지털화한 경우 둘 다 보존하는가?",
             "원칙적으로 원본 보존. 디지털 사본은 열람용. 단, 보존조건 미달 종이 기록은 디지털화 후 평가 폐기 가능."),
            ("종이 기록의 위치 정보는 누가 갱신하는가?",
             "기록관 운영 인력이 이관 시점에 입력 → CAMS에 자동 반영. 정기 재고조사로 검증."),
            ("하이브리드 검색 결과는 사용자에게 어떻게 표시되나?",
             "단일 결과 목록에 매체 아이콘만 다르게 표시 — 디지털은 즉시 열람, 종이는 신청 후 열람."),
        ],
    },
    {
        "title": "D. 예산 · 재무 거버넌스",
        "weight": "★★★★ (Budget & Accounting 4명 집중)",
        "raisers": "#4 Khadija · #5 Kawtar · #9 Meryeme · #10 Oumayma",
        "answer_en": (
            "NAK's annual budget operates within Korea's central government finance framework. The budget structure separates the general "
            "account (operations, personnel, ongoing programs) from special accounts (capital projects, digitization, R&D). The planning "
            "cycle begins each spring with departmental needs assessment, consolidates into NAK's annual plan, undergoes Ministry of "
            "Economy and Finance review, parliamentary approval, and quarterly execution with year-end settlement. "
            "Major budget lines reflect strategic priorities: preservation facilities, digitization programs (currently the dominant line "
            "item), human resources, and research and development. Financial records themselves are managed under multiple legal regimes: "
            "the Public Records Management Act ensures preservation, while the Personal Information Protection Act and procurement laws "
            "restrict access. Role-based access control limits visibility to approved personnel, and the Board of Audit and Inspection "
            "conducts annual external audits supplementing NAK's own records management compliance checks. "
            "For Morocco, the key lesson: digitization budgets should include not just scanning, but format migration reserves and trained "
            "personnel for at least a decade."
        ),
        "answer_ko": (
            "NAK 연간 예산은 중앙정부 재정 체계 안에서 운영된다. 일반회계(운영·인력·정기사업)와 특별회계(시설·디지털화·R&D)로 구분되며, "
            "봄에 부서별 수요조사 → NAK 종합 → 기재부 심의 → 국회 의결 → 분기 집행 → 결산의 사이클이다. 주요 항목: 보존시설·디지털화"
            "(현재 최대 항목)·인력·R&D. **재무 기록 자체**는 공공기록물법·개인정보보호법·계약법이 교차 적용되며, 역할 기반 접근제어와 "
            "감사원 외부감사 + NAK 자체 점검이 이중으로 작동한다. **모로코 시사점**: 디지털화 예산은 스캔뿐 아니라 **포맷 마이그레이션 "
            "예비비 + 10년 이상의 전담 인력**을 포함해야 한다."
        ),
        "followups": [
            ("재무 기록의 비공개 기간은?",
             "원칙적으로 30년 비공개 후 재검토. 개인 식별 정보 포함 부분은 별도 처리."),
            ("디지털화 예산은 전체의 몇 %인가?",
             "최근 5년 평균 약 25–30%. 모로코 200만 건 디지털화 시 유사 비율 권장."),
            ("예산 부족 시 우선순위는?",
             "법적 의무(보존) > 진행 중 디지털화 > 신규 시스템 > 연구 순. 모로코 동일 우선순위 권장."),
        ],
    },
    {
        "title": "E. 공공열람 vs. 개인정보 보호",
        "weight": "★★★★",
        "raisers": "#4 Khadija · #5 Kawtar",
        "answer_en": (
            "Korea balances transparency and privacy through a layered legal regime. Article 19 of the Public Records Management Act "
            "enumerates seven grounds for non-disclosure: national security, foreign relations, ongoing judicial proceedings, criminal "
            "investigation, personal information, corporate trade secrets, and matters significantly impairing government operations. "
            "Each restriction is time-bound — typically 30 years for security-related restrictions, shorter for others. "
            "Partial disclosure is the default response when only segments warrant protection: sensitive portions are redacted while the "
            "remainder is released. After the restriction period, automatic reclassification triggers full disclosure unless review extends "
            "protection. The Personal Information Protection Act intersects with Article 19: where 'personal information' is the sole "
            "restriction ground, the record may be released after pseudonymization or anonymization. "
            "External oversight comes from the Records Disclosure Review Committee, which adjudicates contested non-disclosure decisions, "
            "preventing unilateral suppression by agencies. The balance is dynamic, not static — every record's accessibility is "
            "periodically re-evaluated."
        ),
        "answer_ko": (
            "한국은 다층적 법제로 투명성과 사생활을 균형 잡는다. 공공기록물법 19조의 **비공개 7대 사유**: 국가안보·외교·재판진행·범죄수사·"
            "개인정보·기업영업비밀·국정운영 현저 지장. 각 사유는 기한이 정해져 있어 만료 시 자동 공개 전환된다. **부분공개**가 기본 — "
            "민감 부분만 가리고 나머지는 공개. 개인정보보호법과 교차해, 개인정보가 유일 사유라면 **가명·익명 처리 후 공개**한다. "
            "**기록물공개심의회**가 외부 감독 기구로 작동해 비공개 결정의 일방성을 견제한다."
        ),
        "followups": [
            ("외국 정부 기록과의 관계는?",
             "외교부와 협의 → 상대국 동의 필요. 외교 관계 손상 우려 시 비공개 연장 가능."),
            ("AI 가명처리의 신뢰성은?",
             "초안만 AI 생성, 최종 검토는 사람. 가명처리 결과는 별도 메타데이터로 추적."),
            ("심의회 위원 구성은?",
             "법조·언론·시민단체·학계 외부 위원 중심. 정부 위원은 소수."),
        ],
    },
    {
        "title": "F. AI · 기술 활용 ⭐⭐ (카일 직강)",
        "weight": "★★★ (카일 전문 영역)",
        "raisers": "#5 Kawtar",
        "answer_en": (
            "AI is reshaping Korean archival practice across five domains. First, automatic classification: machine learning models map "
            "incoming records to BRM codes, accelerating the classification bottleneck. Second, OCR and entity recognition: handwritten "
            "Korean and historical Chinese characters are now machine-readable, enabling semantic search via retrieval-augmented generation "
            "(RAG). Third, authenticity verification: AI models flag possible tampering in scanned financial documents — a domain "
            "demonstrated in our BankForensics platform for litigation support. Fourth, archival discovery: knowledge-graph systems like "
            "IARNA and multi-archive relationship engines like KARDA surface hidden connections across NARA, TNA, JACAR, and Korean "
            "collections. Fifth, education and public outreach: the @카일의_AI_기록관리 channel and 기록이 AI demonstrate how RAG-based "
            "assistants can answer public records law questions accurately. "
            "Current limits: AI must augment, not replace, archivist judgment. Provenance of AI-generated classifications must itself be "
            "preserved as a record. Morocco can leapfrog by integrating AI at the system-design phase rather than retrofitting."
        ),
        "answer_ko": (
            "AI는 한국 기록관리를 5개 영역에서 재편하고 있다. ① **자동 분류**: ML 모델이 BRM 코드 자동 매핑 → 분류 병목 해소. "
            "② **OCR + RAG 검색**: 한글 손글씨와 고문서 한자 인식, 의미 기반 검색. ③ **진본성 검증**: 스캔 문서의 위변조 탐지 — "
            "**BankForensics**(소송 지원) 사례. ④ **기록 발견**: **IARNA**(지식그래프) · **KARDA**(다중 아카이브 관계 발견). "
            "⑤ **교육·확산**: @카일의_AI_기록관리 채널, **기록이 AI v11**(공공기록물법 RAG). **한계**: AI는 기록전문가 판단을 보조할 뿐 "
            "대체할 수 없으며, AI 산출 분류의 출처 자체가 기록으로 보존되어야 한다. **모로코 시사점**: 시스템 설계 단계부터 AI를 "
            "통합하면 후행 도입의 비용을 회피할 수 있다 — 한국이 못 한 leapfrog 기회."
        ),
        "followups": [
            ("AI 분류 정확도는?",
             "도메인에 따라 85–95%. 사람 최종 검토 필수. 학습 데이터 품질이 결정적."),
            ("어떤 AI 모델을 쓰는가?",
             "오픈소스 한국어 모델 + 자체 미세조정. 보안 기록은 로컬 추론. 클라우드 API는 비공개 기록에 사용 금지."),
            ("Morocco에서 추천 시작 영역은?",
             "OCR(아랍어/프랑스어 모두 성숙) → 자동 분류 → 진본성 검증 순. AI 거버넌스 정책 사전 수립이 핵심."),
        ],
    },
    {
        "title": "G. 시스템 개발: 내부 vs. 민간위탁",
        "weight": "★★★",
        "raisers": "#14 Sara · #15 Nouria",
        "answer_en": (
            "Korea uses a hybrid model: NAK defines standards, requirements, and architecture; private system-integration vendors build and "
            "operate the systems under contract; NAK internal staff conduct ongoing inspection, audit, and policy direction. The state "
            "owns the system; vendors own the labor. Procurement follows Korea's public IT contracting framework with mandatory open "
            "bidding above threshold values. "
            "On the question of centralization versus distribution, Korea uses a 'distributed-with-central-standards' model. Each public "
            "agency operates its own RMS, but all systems must conform to NAK's interoperability standards, metadata schema, and transfer "
            "protocols. The Central Archives Management System (CAMS) at NAK receives permanent records from all agencies through "
            "standardized transfer mechanisms. "
            "For Morocco, our recommendation is to separate strategic governance (which the Digital Development Agency can lead) from "
            "archival expertise (which the National Archives should retain). The DDA can drive digital infrastructure; the National "
            "Archives sets archival standards. The risk to avoid: letting IT contractors define archival policy by default."
        ),
        "answer_ko": (
            "한국은 **혼합 모델**이다 — NAK가 표준·요구사항·아키텍처를 정의, 민간 SI 업체가 구축·운영, NAK 내부 인력이 감리·정책 방향을 "
            "유지. 국가가 시스템을 소유하고 민간이 노동을 제공. 일정 금액 이상은 공개경쟁입찰 의무. **중앙집중 vs. 분산**은 \"분산 + "
            "중앙 표준\" 모델 — 기관별 자체 RMS + NAK의 메타데이터·상호운용성·이관 표준. CAMS가 모든 기관의 영구 기록을 표준 절차로 "
            "수합. **모로코 권장**: 전략 거버넌스(ADD가 주도)와 기록 전문성(NAK 측이 보유)을 분리. **피해야 할 위험**: IT 외주가 "
            "기록정책을 사실상 정의하는 상황."
        ),
        "followups": [
            ("외주 의존도가 높으면 위험하지 않나?",
             "그래서 표준·감리는 반드시 내부에. 운영 매뉴얼·소스코드 에스크로 의무화."),
            ("기관별 RMS 차이는 어떻게 통제하는가?",
             "표준 적합성 인증제 — NAK가 인증한 RMS만 공공기관 도입 가능."),
            ("Morocco의 분산 모델 도입 단계는?",
             "1단계 부처별 RMS 보유 의무화 → 2단계 표준 메타데이터 통일 → 3단계 ADD가 통합 이관 채널 구축."),
        ],
    },
    {
        "title": "H. 모범사례 벤치마킹 · 한국의 도전과제",
        "weight": "★★★",
        "raisers": "#4 Khadija · #12 Meriem · #15 Nouria",
        "answer_en": (
            "Korea's most exportable best practices are: standardized metadata across all public agencies, function-based BRM classification "
            "(not subject-based), separate legal regime for presidential records, mandatory transfer schedules with criminal penalties for "
            "destruction, a public citizen access portal, and a certified training track operated by this very Education Center. "
            "Current Korean challenges include: explosive growth of digital records (now measured in petabytes per year), capturing "
            "cloud and SaaS-resident records, defining authenticity for generative-AI outputs, persistent human resource shortages at "
            "agency-level RMS operation, and standardization gaps between agencies despite the NAK framework. "
            "For Morocco's application, we recommend three sequential priorities: first, complete the legal framework revision (Law 69.99) "
            "with criminal enforcement teeth; second, unify metadata standards across ministries before scaling digitization; third, build "
            "a training track modeled on this Education Center to produce a sustainable archival workforce. Technology should be the "
            "third priority, not the first."
        ),
        "answer_ko": (
            "한국의 수출 가능 모범사례: ① 전 공공기관 표준 메타데이터, ② 기능 기반 BRM 분류(주제 기반 아님), ③ 대통령기록 별도 법, "
            "④ 의무 이관 일정 + 폐기 처벌, ⑤ 시민 열람 포털, ⑥ 본 교육센터의 인증 교육 트랙. **한국의 현재 도전**: 페타바이트급 디지털 "
            "기록량, 클라우드·SaaS 기록 포착, 생성AI 산출물 진본성 정의, 기관 RMS 운영 인력 부족, 표준 적용의 기관별 편차. "
            "**모로코 적용 권장 — 3단계 순서**: ① 법 69.99 개정에 처벌 조항 명문화, ② 디지털화 확대 전에 부처별 메타데이터 통일, "
            "③ 본 교육센터 모델의 양성 트랙 구축. **기술은 3순위, 1순위가 아님.**"
        ),
        "followups": [
            ("가장 후회되는 결정은?",
             "디지털화 초기에 메타데이터 표준화를 늦춘 것 — 재작업 비용 발생."),
            ("Morocco는 어디서 시작해야 하나?",
             "법 개정 + 인력 양성 트랙 — 시스템은 그 다음."),
            ("성공의 핵심 지표는?",
             "이관율(공공기관이 NAK로 적시 이관한 비율) · 열람 만족도 · 처벌 적용 건수(억제 효과 측정)."),
        ],
    },
    {
        "title": "I. 시청각 · 물리 기록 보존",
        "weight": "★★★",
        "raisers": "#1 Lhassan",
        "answer_en": (
            "Audiovisual preservation in Korea follows a digitize-and-preserve dual strategy. Magnetic tapes — VHS, U-matic, Betacam, "
            "DAT — are migrated to BWF (Broadcast Wave Format) for audio and MXF (Material Exchange Format) for video, with redundant "
            "cold storage on LTO tape plus cloud backup. Original physical carriers are retained in climate-controlled storage at "
            "20°C and 50% relative humidity, even after digitization. "
            "For documentary archives, preservation rests on environmental control (climate, light, pollutants), acid-free housing, "
            "mold prevention, and integrated pest management. Restoration techniques include Japanese paper lining for tear repair, "
            "enzymatic treatment for starch and adhesive residues, and aqueous deacidification for acidic papers. The Daejeon "
            "Preservation Center, Korea's largest such facility, includes specialized laboratories where you will observe these "
            "techniques during the field visit."
        ),
        "answer_ko": (
            "시청각 보존은 **디지털화 + 원본 병행** 전략이다. 자기테이프(VHS, U-matic, Betacam, DAT)는 오디오는 BWF, 비디오는 MXF로 "
            "마이그레이션, LTO 테이프 콜드스토리지 + 클라우드 이중 백업. 디지털화 후에도 원본은 항온항습(20℃, 50%RH) 보관. "
            "**문서 기록**은 환경 제어·중성지 보존상자·곰팡이 방제·해충 관리가 기본. 복원 기법: 일본지 배접, 효소 처리(녹말·접착제), "
            "수성 탈산처리. **대전 기록보존센터**는 이 기법들을 실습으로 견학하실 예정."
        ),
        "followups": [
            ("LTO 테이프 수명은?",
             "30년 보장이지만 10년마다 마이그레이션 권장. 포맷 노후화가 매체 노후화보다 빠름."),
            ("산성지 책자 대량 처리는?",
             "대형 탈산처리 챔버 — 한 번에 수천 권 처리. NAK는 자체 챔버 운영."),
            ("Morocco 자료의 곰팡이 문제 대처는?",
             "분리 격리 → 동결처리 → 진공 세척 → 살균 → 재보존. 현장에서 시연 가능."),
        ],
    },
    {
        "title": "J. 기록관리 정책 수립 방법론",
        "weight": "★★★",
        "raisers": "#13 Siham",
        "answer_en": (
            "A records management policy is developed through six sequential phases. First, current-state assessment: catalog existing "
            "record types, volumes, custodians, and pain points. Second, legal foundation review: identify all statutes, regulations, and "
            "standards that constrain or empower archival practice. Third, stakeholder consultation: workshops with creators, custodians, "
            "users, and oversight bodies. Fourth, policy drafting: define scope, responsibilities, classification, retention, transfer, "
            "disposal, access, and security in clear language. Fifth, pilot implementation in one or two agencies to surface gaps. Sixth, "
            "organization-wide rollout with monitoring and biennial review. "
            "The essential elements every policy must contain: scope of application, roles and responsibilities, classification framework, "
            "retention schedule, transfer procedures, disposal authority and process, access conditions, security and confidentiality "
            "requirements, and review cycle. Reference standards: ISO 15489-1 and 15489-2, NAK NAK-S series, and Morocco's own Law 69.99 "
            "once enacted."
        ),
        "answer_ko": (
            "기록관리 정책은 **6단계**로 수립한다. ① **현황 진단**: 기록 유형·물량·관리자·애로사항 카탈로그화. ② **법적 근거 검토**: "
            "관련 법령·표준 전수. ③ **이해관계자 협의**: 생산자·관리자·이용자·감독기구 워크숍. ④ **정책 초안**: 범위·책임·분류·보유·이관·"
            "폐기·접근·보안을 명확한 언어로. ⑤ **시범 적용**(1–2개 기관) — 빈틈 도출. ⑥ **전사 시행 + 2년 주기 갱신**. **필수 요소**: "
            "적용범위·역할책임·분류체계·보유일정·이관절차·폐기권한·접근조건·보안요건·갱신주기. **참고 표준**: ISO 15489-1/2, NAK-S 시리즈, "
            "그리고 모로코 법 69.99(개정 후)."
        ),
        "followups": [
            ("정책 초안에 소요 기간은?",
             "기관 규모에 따라 3–9개월. 이해관계자 협의가 가장 오래 걸림."),
            ("실패의 가장 큰 원인은?",
             "현장 협의 부족 → 정책이 현실과 괴리. 시범 적용을 반드시 거칠 것."),
            ("Morocco용 1페이지 템플릿 받을 수 있나?",
             "수료 시 8종 산출물 패키지에 포함."),
        ],
    },
    {
        "title": "K. 교육 자원 · 온라인 학습 · 후속 연수",
        "weight": "★★",
        "raisers": "#3 El Houssain · #6 Khalid",
        "answer_en": (
            "Korea's National Archives operates the NAK Cyber Education Center, providing online courses primarily in Korean with growing "
            "English content. NAK's standard documents (NAK-S series, technical guidelines) are publicly downloadable from the NAK website. "
            "Internationally, the International Council on Archives (ICA) and the East Asian Regional Branch (EASTICA) offer training "
            "opportunities relevant to Korean practice. "
            "Beyond this program, possible continued engagement includes: KOICA-funded follow-up training, English-language reference "
            "materials and video lectures we will provide on USB at closure, and direct correspondence with this Education Center for "
            "specific questions. We will also share a curated list of English-available resources, marking which materials have been "
            "translated and which remain Korean-only — important for accurate planning."
        ),
        "answer_ko": (
            "한국 NAK는 **사이버교육원**을 운영해 온라인 강좌를 제공한다(한국어 위주, 영어 자료는 부분적). NAK 표준(NAK-S 시리즈, 기술 "
            "가이드라인)은 NAK 홈페이지에서 공개 다운로드. 국제적으로는 **ICA**(국제기록관리협의회)와 **EASTICA**(동아시아 지역) 연수 "
            "기회. **본 프로그램 이후**: KOICA 후속 연수, 수료 시 USB로 영문 자료·동영상 강의 제공, 본 교육센터와의 직접 서신 가능. "
            "**영문 가용 자료 인벤토리**를 따로 제공할 예정 — 어떤 자료가 번역됐고 어떤 게 한국어만 있는지 명시."
        ),
        "followups": [
            ("불어 자료는 있는가?",
             "현재 매우 제한적. 핵심 정책 1~2장만 불어 번역 예정 — 본 연수가 시발점."),
            ("개인 연락처를 받을 수 있나?",
             "본 교육센터 공식 이메일 + 카일 SNS 계정 공유 예정."),
            ("KOICA 연수 신청은?",
             "모로코 NAK 측을 통해 외교 채널로 신청. 본 연수 수료증이 가산점."),
        ],
    },
]

for c in clusters_full:
    md.append(f"### {c['title']}\n\n")
    md.append(f"- **중요도**: {c['weight']}\n")
    md.append(f"- **제기자**: {c['raisers']}\n\n")
    md.append("**Standard Answer (English, ~200 words)**\n\n")
    md.append(f"> {c['answer_en']}\n\n")
    md.append("**한국어 요약**\n\n")
    md.append(f"{c['answer_ko']}\n\n")
    md.append("**예상 후속 질문 & 응답 키워드**\n\n")
    for q, a in c["followups"]:
        md.append(f"- **Q**: {q}\n")
        md.append(f"  **A**: {a}\n")
    md.append("\n---\n\n")

# Part 3, 4, 5, 6은 다음 단계에서 작성
with open(OUT, 'w', encoding='utf-8') as f:
    f.write("".join(md))

print("Saved Part 0~2:", OUT, "—", len(open(OUT, encoding='utf-8').read()), "chars")
