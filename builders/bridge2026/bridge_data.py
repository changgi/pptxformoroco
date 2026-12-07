"""NAK-ANM Bridge 2026 — 한·모로코 디지털 기록관리 협력 트랙
프로젝트 데이터 모듈

출처:
- 모로코 컨텍스트: 본 마라톤 세션 (Loi 69-99, Décret 2-14-267, ANM 2025 등)
- 한국 컨텍스트: 카일 본업 (국가기록원 교육센터, @카일의_AI_기록관리)
- 외교/협력 사례: KOICA·KOFICE·NAK 국제협력 사업 일반 관행
"""

# ============================================================
# PROJECT IDENTITY
# ============================================================
PROJECT = {
    "name_ko": "NAK-ANM Bridge 2026",
    "name_fr": "Pont NAK-ANM 2026 — Initiative de coopération archivistique Corée-Maroc",
    "name_en": "NAK-ANM Bridge 2026 — Korea-Morocco Archival Cooperation Initiative",
    "tagline_ko": "한국이 19년에 걸쳐 누적한 시행착오와 결실을 모로코가 1-2년 안에 leapfrog",
    "tagline_fr": "Permettre au Maroc de faire un leapfrog des 19 années d'expérience coréenne",
    "tagline_en": "Enabling Morocco to leapfrog 19 years of Korean archival experience",
    "start": "2026-06",
    "horizon": "2027-12 (Year 1+2)",
    "lead_ko": "카일 · 국가기록원 기록관리교육센터",
    "lead_handle": "@카일의_AI_기록관리",
    "motto": "Soli Deo Gloria",
}

# ============================================================
# WHY NOW — 5가지 외부 모멘텀
# ============================================================
WHY_NOW = [
    {
        "title_ko": "모로코 ANM 개정 동력",
        "title_fr": "Dynamique de révision ANM",
        "detail_ko": "ANM 원장 Latifa Mouftakir가 2025년 12월 lebrief.ma 인터뷰에서 법 69-99 개정을 공식 추진 발표. 시행령 보완(Art. 8/11 전자기록 기술 조건)이 핵심 작업.",
        "evidence": "lebrief.ma 2025-12 Mouftakir 인터뷰",
    },
    {
        "title_ko": "Digital X.0 기본법 입법",
        "title_fr": "Loi-cadre Digital X.0 en cours",
        "detail_ko": "2025-11-05 디지털전환부 위임장관 Amal El Fallah Seghrouchni 발표. 데이터 거버넌스·디지털 ID·상호운용성 3축 + AI 거버넌스 통합. 2026 정부 일반사무처(SGG) 검토 중.",
        "evidence": "Maroc Digital 2030 · Digital X.0 초안",
    },
    {
        "title_ko": "모로코 디지털 KPI 도약 목표",
        "title_fr": "Objectifs KPI digital ambitieux",
        "detail_ko": "EGDI 113위(2022) → 50위(2030) · 인재 양성 8천→45천 명/년 · FTTH 5.6M 가구 + 5G 70% 인구 · 디지털 일자리 +24만",
        "evidence": "Maroc Digital 2030 정부 발표",
    },
    {
        "title_ko": "한국 NAK의 ODA/국제협력 기반",
        "title_fr": "Base ODA/coopération de NAK",
        "detail_ko": "행정안전부 산하 국가기록원은 KOICA·KOFICE와 별개로 국제기록관리이사회(ICA) 활동과 양자 협력 사례 다수 보유. ICA-CAR(아랍지역 분과)는 모로코를 포함.",
        "evidence": "NAK 국제협력 부서 활동, ICA-CAR 회원국 명단",
    },
    {
        "title_ko": "한·모 외교 양호 + 학술 트랙 가능",
        "title_fr": "Relations bilatérales favorables",
        "detail_ko": "한·모 1962년 수교 이후 안정 관계. 한국문화원 라바트 운영 중. 모로코 측의 한국 학습 관심 증가 (Hashtag Archives 등 모로코 기록학 학술지).",
        "evidence": "외교부 모로코 개황, 주한 모로코 대사관 활동",
    },
]

# ============================================================
# VISION & OBJECTIVES
# ============================================================
VISION = {
    "ko": "한·모로코 양국이 디지털 기록관리 정책·기술·인력 영역에서 상호 학습하는 1년+ 협력 트랙을 구축하여, 모로코 법 69-99 개정과 한국 공공기록물법 운영 경험을 양방향으로 환류시킨다.",
    "fr": "Établir un canal de coopération d'au moins un an entre la Corée et le Maroc dans les domaines de la politique, de la technologie et des ressources humaines de la gestion archivistique numérique, permettant un retour bidirectionnel entre la révision de la Loi 69-99 marocaine et l'expérience opérationnelle coréenne de la Loi sur les archives publiques.",
}

OBJECTIVES = [
    {
        "id": "O1",
        "title_ko": "정책 환류",
        "detail_ko": "모로코 법 69-99 개정(특히 Art. 8/11 전자기록 시행령) 과정에 한국 운영 경험(공공기록물법 시행령 + RMS/CAMS 19년) 자료·자문 제공",
        "metric": "ANM에 정책 의견서 ≥ 2건 제출",
    },
    {
        "id": "O2",
        "title_ko": "기술 교류",
        "detail_ko": "한국 RMS-CAMS 표준·BRM 분류·OAIS 적용 사례를 모로코 측에 공유. 역방향으로 모로코의 다언어(아랍어+프랑스어) 기록 자동화 노하우 확보",
        "metric": "공동 워크숍 ≥ 3회 (온라인·오프라인)",
    },
    {
        "id": "O3",
        "title_ko": "인력 양성",
        "detail_ko": "양국 기록연구사·실무자 간 단기 교환·연수 트랙. 한국 국가기록원 교육센터 과정을 모로코 측에 일부 개방, 모로코 측 ANM 단기 연수도 검토",
        "metric": "교환 인력 ≥ 5명",
    },
    {
        "id": "O4",
        "title_ko": "공동 산출",
        "detail_ko": "양국 기록관리 비교 연구 + 모로코 측 학술지 공동 기고 + AI 기록관리 도구 다국어화(Loi 69-99 Compagnon → 한국 기록물법 Compagnon 역방향)",
        "metric": "공동 논문/기사 ≥ 2편, AI 도구 다국어화 ≥ 1건",
    },
    {
        "id": "O5",
        "title_ko": "외교 자산",
        "detail_ko": "양국 기록관리 협력을 한·모 양자 디지털 협력의 모범 사례로 가시화. KOICA·MOFA 등 상위 외교 채널과의 접점 확보",
        "metric": "외부 발표/언론 노출 ≥ 3건",
    },
]

# ============================================================
# 4 TRACKS — 구체적 추진 트랙
# ============================================================
TRACKS = [
    {
        "id": "T1",
        "name_ko": "정책 트랙 (Policy)",
        "name_fr": "Volet politique",
        "color": "RED",  # Moroccan red
        "lead": "카일 + ANM 정책팀",
        "counterpart": "ANM Director Latifa Mouftakir + 법무팀",
        "activities": [
            "법 69-99 개정 동향 모니터링 (모로코 측 자료 정기 입수)",
            "한국 공공기록물법 시행령 비교 분석 자료 제공 (FR·EN 번역)",
            "Art. 8/11 전자기록 기술 조건 설계 협의 (한국 NEO·PDF/A 사례)",
            "정책 의견서 작성·제출 (요청 시 또는 정기)",
            "ANM 개정안 초안 검토 의견 (모로코 측 공식 요청 시)",
        ],
        "deliverables": [
            "정책 의견서 ≥ 2건",
            "한·모 법령 비교표 (Décret 2-14-267 vs 한국 시행령)",
        ],
    },
    {
        "id": "T2",
        "name_ko": "기술 트랙 (Technology)",
        "name_fr": "Volet technologie",
        "color": "NAVY",  # Indigo Maroc
        "lead": "카일 + NAK 기술팀",
        "counterpart": "ADD #15 응답자 15 + ANM 시스템팀",
        "activities": [
            "한국 RMS-CAMS 구조 설명 자료 (FR·EN)",
            "BRM 분류·OAIS 적용 사례 워크숍",
            "Loi 69-99 Compagnon v4 → 모로코 측 자체 운영 이관 지원",
            "한국 측 KARDA·IARNA·기록이 AI를 다국어로 확장 (불어·아랍어 지원)",
            "모로코 다언어(아랍어+프랑스어) 기록 자동화 노하우 역방향 학습",
        ],
        "deliverables": [
            "RMS-CAMS 가이드북 FR/EN",
            "Loi 69-99 Compagnon v5 (모로코 자체 호스팅 가능 버전)",
            "KARDA 모로코 컬렉션 확장 (NARA·TNA·JACAR + ANM)",
        ],
    },
    {
        "id": "T3",
        "name_ko": "교육 트랙 (Education)",
        "name_fr": "Volet formation",
        "color": "GOLD",  # Ochre
        "lead": "카일 + 국가기록원 교육센터",
        "counterpart": "ANM 교육담당 + INPT 학과",
        "activities": [
            "한국 국가기록원 교육센터 과정 일부 모로코 측 개방 (온라인 청강)",
            "모로코 측 신입 기록연구사 단기 한국 연수 (1-2주, 1-3명)",
            "한국 측 인사의 모로코 단기 강의 트랙 (Day 6 후속)",
            "공동 교재 개발 (한·불 병기 입문서)",
            "INPT(국립우편통신학교) 기록학과와 학술 연계 검토",
        ],
        "deliverables": [
            "공동 입문서 (한·불 또는 불·한·영)",
            "교환 연수 ≥ 5명",
            "양국 교육과정 비교 분석 보고서",
        ],
    },
    {
        "id": "T4",
        "name_ko": "학술·확산 트랙 (Academic & Outreach)",
        "name_fr": "Volet académique et diffusion",
        "color": "GREEN",  # Soft green
        "lead": "카일 + 류인태 박사 등 학계 네트워크",
        "counterpart": "Hashtag Archives Magazine + 모로코 학계",
        "activities": [
            "한·모 기록관리 비교 논문 공동 집필",
            "모로코 학술지 Hashtag Archives Magazine 기고",
            "한국 측 학술지(한국기록관리학회지 등) 공동 발표",
            "ICA-CAR(아랍지역 분과) 연계 활동 가능성 탐색",
            "@카일의_AI_기록관리 SNS 채널에 한·불 양언어 콘텐츠 정기 발행",
        ],
        "deliverables": [
            "공동 논문 ≥ 1편",
            "Hashtag Archives 기고 ≥ 1편",
            "SNS 한·불 양언어 콘텐츠 ≥ 12건/년",
        ],
    },
]

# ============================================================
# 18-MONTH ROADMAP (Quarterly)
# ============================================================
ROADMAP = [
    {
        "quarter": "Q0",
        "label": "2026-05 (Day 6 직전)",
        "phase": "Foundation",
        "milestones": [
            "Day 6 직강 + ADD Nouria 1:1 면담 성사",
            "Mouftakir 원장 인사 + 후속 의사 전달",
            "현장에서 받은 명함·이메일 정리",
        ],
        "status": "진행 중",
    },
    {
        "quarter": "Q1",
        "label": "2026-06 ~ 2026-08",
        "phase": "Launch · 출범",
        "milestones": [
            "Day 6 회고 + 모로코 측 응답 정리",
            "v3.1 보고서 영문·불문 Exec Brief 4쪽 작성",
            "Mouftakir 원장 앞 공식 영문 서한 (협력 제안)",
            "T1 정책 트랙 첫 의견서 (Décret 2-14-267 보완 권고)",
            "T4 첫 SNS 콘텐츠 (한·불 병기)",
        ],
        "deliverables": [
            "Mouftakir 서한 (한·영·불 3종)",
            "NAK-ANM Bridge 영문 Exec Brief 4p",
        ],
        "risk": "모로코 측 응답 의무 없음 — 일방 추진 가능성",
    },
    {
        "quarter": "Q2",
        "label": "2026-09 ~ 2026-11",
        "phase": "Activate · 활성화",
        "milestones": [
            "첫 화상 워크숍 (RMS-CAMS 소개, 한국 측 발표)",
            "Loi 69-99 Compagnon v5 (모로코 자체 호스팅 검토)",
            "T3 교환 연수 1차 (모로코 1-2명 한국 1주)",
            "Hashtag Archives 첫 기고 발송",
        ],
        "deliverables": [
            "워크숍 ≥ 1회 실시",
            "교환 연수 ≥ 1차 완료",
        ],
        "risk": "양측 일정 조율 + 예산 확보",
    },
    {
        "quarter": "Q3",
        "label": "2026-12 ~ 2027-02",
        "phase": "Deepen · 심화",
        "milestones": [
            "T1 두 번째 정책 의견서 (Art. 8/11 전자기록 시행령 권고)",
            "공동 논문 초고 (한·모 기록관리법 비교)",
            "ICA-CAR 분과 연계 시도",
            "@카일의_AI_기록관리 한·불 콘텐츠 정기 발행",
        ],
        "deliverables": [
            "공동 논문 초고",
            "정책 의견서 2건",
        ],
        "risk": "학술 일정상 논문은 12-18개월 소요",
    },
    {
        "quarter": "Q4",
        "label": "2027-03 ~ 2027-05",
        "phase": "Consolidate · 정착",
        "milestones": [
            "Year 1 성과 회고 + Year 2 계획",
            "한국 측 1주년 보고서 작성 (기관 보고)",
            "모로코 측 공식 후속 의사 확인",
            "교환 연수 2차 (한국 측 인사 모로코 방문)",
        ],
        "deliverables": [
            "Year 1 Report (한·영·불 3종)",
            "Year 2 계획안",
        ],
        "risk": "지속 가능성 — 카일 본업 부담 누적",
    },
    {
        "quarter": "Q5+",
        "label": "2027-06 이후",
        "phase": "Sustain · 지속",
        "milestones": [
            "공동 논문 출판",
            "Year 2 트랙 4종 본격 가동",
            "ICA 차원 양국 사례 발표 검토",
            "KOICA·MOFA 등 상위 외교 채널 접점 확보",
        ],
        "deliverables": [
            "출판 논문 ≥ 1편",
            "양자 협정 MOU 가능성 검토",
        ],
        "risk": "조직 의사결정 필요 — 카일 단독 한계",
    },
]

# ============================================================
# KEY COUNTERPARTS — 모로코 측 핵심 인물 (마라톤 세션 자료 기반)
# ============================================================
COUNTERPARTS = [
    {
        "priority": 1,
        "name": "Latifa Mouftakir",
        "title_ko": "원장",
        "title_fr": "Directrice",
        "org": "Archives du Maroc (ANM)",
        "value": "법 69-99 개정 추진의 결정권자. 2025-12 lebrief.ma 인터뷰로 외부 신호 발신 완료.",
        "approach": "공식 영문 서한 → 화상 회의 → 워크숍 → 정책 자문",
        "contact_hint": "ANM 공식 채널 + 라바트 한국문화원 경유",
    },
    {
        "priority": 1,
        "name": "응답자 15 (#15)",
        "title_ko": "디지털개발청 담당관",
        "title_fr": "Responsable, ADD",
        "org": "Agence de Développement du Digital (ADD)",
        "value": "Day 6 카일 1:1 면담 대상. Digital X.0 입법 트랙 실무자. 한국 측 카운터파트 후보 1순위.",
        "approach": "Day 6 후속 이메일 → 정기 비공식 교신 → 워크숍 공동 진행",
        "contact_hint": "Day 6 면담 시 직접 명함 교환 예정",
    },
    {
        "priority": 2,
        "name": "Mohammed (#7)",
        "title_ko": "법령 개정 추진 담당",
        "title_fr": "Responsable révision législative",
        "org": "(소속 미정 — Day 6에서 확인)",
        "value": "법 69-99 개정 실무 주도. 정책 트랙 T1의 일선 카운터파트.",
        "approach": "Day 6 후속 이메일 → 비교 법령 자료 제공",
        "contact_hint": "Day 6 면담 시 명함 + 짧은 협력 의사 타진",
    },
    {
        "priority": 2,
        "name": "Laila (#11)",
        "title_ko": "통합 플랫폼 담당",
        "title_fr": "Responsable plateforme intégrée",
        "org": "(소속 미정)",
        "value": "통합 디지털 플랫폼 추진. 한국 SAE(전자기록통합플랫폼) 사례 비교 관심.",
        "approach": "기술 트랙 T2 워크숍 초청",
        "contact_hint": "Day 6 명함 + Module 13 시연 시 SAE 언급",
    },
    {
        "priority": 3,
        "name": "MMSP (행정개혁부)",
        "title_ko": "디지털 행정 간소화팀",
        "title_fr": "Équipe Simplification Numérique",
        "org": "Ministère de la Modernisation des Services Publics",
        "value": "법 55-19 IDARATI 운영 + 5단계 간소화 방법론. 기록관리법 연계 가능.",
        "approach": "이메일 (secretariat-simplification@mmsp.gov.ma) → 정보 교환",
        "contact_hint": "+212 5 37 67 98 15 · MMSP 가이드 PDF 입수 완료",
    },
    {
        "priority": 3,
        "name": "Hashtag Archives Magazine",
        "title_ko": "모로코 기록학 학술지",
        "title_fr": "Revue marocaine d'archivistique",
        "org": "Hashtag Archives",
        "value": "학술 트랙 T4 기고 채널. 모로코 기록학계 가시화.",
        "approach": "기고 제안 → 편집위원 접촉 → 한·모 비교 기사 발행",
        "contact_hint": "공식 웹사이트 경유",
    },
]

# ============================================================
# KOREAN COUNTERPARTS — 한국 측 협력 후보
# ============================================================
KR_COUNTERPARTS = [
    {
        "name": "국가기록원 교육센터",
        "role": "카일 소속. 교육 트랙 T3 본진. 신입 양성·세미나 운영.",
        "value": "기존 교육 자원 활용 + 모로코 측 교환 연수 호스팅 가능.",
    },
    {
        "name": "국가기록원 국제협력 부서",
        "role": "공식 양자 협력 통로. ICA-CAR 활동 연결.",
        "value": "조직 차원 추진 시 결정적. 협정 MOU 가능성.",
    },
    {
        "name": "한국기록관리학회",
        "role": "학술 트랙 T4 채널. 학회지 발표 가능.",
        "value": "양국 비교 연구의 한국 측 학술 정착.",
    },
    {
        "name": "류인태 박사 (또는 유사 연구자)",
        "role": "학술 협업 파트너 후보.",
        "value": "기존 KARDA 프로젝트 관련 학술 자문 라인.",
    },
    {
        "name": "주한 모로코 대사관",
        "role": "외교 채널.",
        "value": "공식 행사·서한 전달의 외교적 경로.",
    },
    {
        "name": "라바트 한국문화원",
        "role": "현지 외교 채널.",
        "value": "모로코 측 인사와의 비공식 접촉 + 행사 호스팅.",
    },
]

# ============================================================
# BUDGET & RESOURCES — 추정 (개인 vs 조직 시나리오)
# ============================================================
BUDGET_PERSONAL = {
    "name_ko": "개인 트랙 시나리오",
    "scope": "카일 개인 시간 + 기존 자산 활용",
    "items": [
        ("카일 시간 투입", "월 5-10시간 (저강도)", "본업 외 추가 부담"),
        ("Anthropic API 비용", "월 10-30 USD", "Loi 69-99 Compagnon 운영"),
        ("화상 회의·번역 도구", "월 10-20 USD", "Zoom, DeepL 등"),
        ("출장비 (Year 2 모로코 재방문)", "약 300만 원", "교환 연수 차원"),
        ("학술지 기고비", "건당 0-20만 원", "Hashtag Archives 등"),
    ],
    "total_year1": "약 100-200만 원 (개인 부담)",
}

BUDGET_ORGANIZATIONAL = {
    "name_ko": "조직 차원 시나리오",
    "scope": "국가기록원 공식 사업화",
    "items": [
        ("정규 인력 투입 (카일 + 1-2명)", "월 40-80시간", "조직 의사결정 필요"),
        ("교환 연수 호스팅", "1인당 약 500만 원/주", "Year 1에 1-2명"),
        ("한국 측 모로코 방문", "1인당 약 300-500만 원", "Year 2 워크숍 등"),
        ("공동 출판물 제작", "약 500-1000만 원", "한·불 양언어 입문서"),
        ("외교·번역 지원", "약 200만 원/년", "공식 서한, 발표 자료"),
        ("AI 도구 운영 (Loi 69-99 Compagnon)", "약 100만 원/년", "API + 호스팅"),
    ],
    "total_year1": "약 2,000-3,500만 원 (조직 예산)",
    "funding_hint": "행안부 국제협력 예산 + ODA 연계 가능성 + KOICA 협력 사업화",
}

# ============================================================
# RISKS & MITIGATIONS
# ============================================================
RISKS = [
    {
        "risk": "모로코 측 응답 의무 없음 — 일방 추진 한계",
        "impact": "높음",
        "likelihood": "중간",
        "mitigation": "Day 6 직후 즉시 Mouftakir·Nouria에 비공식 후속 의사 타진. 조직 차원 공식 서한은 응답 신호 확인 후 진행.",
    },
    {
        "risk": "카일 본업 시간 부담 누적",
        "impact": "높음",
        "likelihood": "높음",
        "mitigation": "Year 1은 저강도(월 5-10시간) 유지. Year 2 이후 조직 사업화 검토. AI 도구로 작업 자동화 (번역, 자료 정리).",
    },
    {
        "risk": "양국 외교·관료 관행 충돌",
        "impact": "중간",
        "likelihood": "중간",
        "mitigation": "라바트 한국문화원 + 주한 모로코 대사관을 통한 비공식 경로 우선. 공식 MOU는 Year 2+ 검토.",
    },
    {
        "risk": "언어 장벽 (아랍어·프랑스어)",
        "impact": "중간",
        "likelihood": "높음",
        "mitigation": "Loi 69-99 Compagnon v4의 3중 언어 응답 활용. DeepL/Claude 번역 + 모로코 측 영어 가능 인사 중심 접촉. 핵심 문서는 한·불·영 3종 작성.",
    },
    {
        "risk": "지속 가능성 — 카일 인사 이동 시 단절",
        "impact": "높음",
        "likelihood": "낮음",
        "mitigation": "Year 1 후반부터 조직 사업화 시도. 후임 양성 가능한 형태로 문서·도구·네트워크 정리. 디지털 자산(Compagnon, 보고서)은 카일 부재 시에도 작동.",
    },
    {
        "risk": "법령 사실관계 오류로 신뢰 손상",
        "impact": "높음",
        "likelihood": "낮음",
        "mitigation": "v3.1 정정 완료 (Décret 2-14-267, Art. 8/11, 60/100년). 신규 자료마다 ONOUSC PDF 재확인. 챗봇 정정 모달 항상 노출.",
    },
]

# ============================================================
# SUCCESS METRICS — Year 1 측정 지표
# ============================================================
SUCCESS_METRICS = [
    ("정책 의견서 제출", "≥ 2건", "T1 트랙"),
    ("화상 워크숍 실시", "≥ 1회", "T2 트랙"),
    ("교환 연수", "≥ 1명 (한국 호스팅)", "T3 트랙"),
    ("공동 논문/기사", "≥ 1편 (초고)", "T4 트랙"),
    ("SNS 한·불 콘텐츠", "≥ 12건/년", "T4 트랙"),
    ("Loi 69-99 Compagnon 운영", "월 1회 이상 시연/배포", "T2 자산"),
    ("외부 발표/언론 노출", "≥ 2건", "O5 외교 자산"),
    ("Mouftakir·Nouria 정기 교신", "분기 1회 이상", "관계 유지"),
]

# ============================================================
# DELIVERABLES MAPPING — 산출물 (Year 1)
# ============================================================
DELIVERABLES = [
    {"id": "D1", "name_ko": "Mouftakir 원장 공식 영문 서한", "track": "T1", "due": "2026-07"},
    {"id": "D2", "name_ko": "NAK-ANM Bridge Exec Brief (FR·EN·KO 3종)", "track": "T1+T4", "due": "2026-07"},
    {"id": "D3", "name_ko": "Décret 2-14-267 보완 권고 의견서", "track": "T1", "due": "2026-08"},
    {"id": "D4", "name_ko": "한국 RMS-CAMS 가이드북 (FR·EN)", "track": "T2", "due": "2026-09"},
    {"id": "D5", "name_ko": "Loi 69-99 Compagnon v5 (모로코 자체 호스팅)", "track": "T2", "due": "2026-10"},
    {"id": "D6", "name_ko": "한·모 기록관리법 비교표", "track": "T1+T2", "due": "2026-10"},
    {"id": "D7", "name_ko": "한·모 공동 입문서 초안 (불·한)", "track": "T3", "due": "2026-12"},
    {"id": "D8", "name_ko": "Hashtag Archives 기고 1편", "track": "T4", "due": "2026-11"},
    {"id": "D9", "name_ko": "Art. 8/11 전자기록 시행령 권고", "track": "T1", "due": "2027-01"},
    {"id": "D10", "name_ko": "공동 논문 초고 (한·모 기록관리법)", "track": "T4", "due": "2027-02"},
    {"id": "D11", "name_ko": "Year 1 Report (FR·EN·KO 3종)", "track": "All", "due": "2027-05"},
    {"id": "D12", "name_ko": "Year 2 계획안", "track": "All", "due": "2027-05"},
]


if __name__ == "__main__":
    print(f"프로젝트: {PROJECT['name_ko']}")
    print(f"기간: {PROJECT['start']} - {PROJECT['horizon']}")
    print(f"트랙 수: {len(TRACKS)}")
    print(f"분기 마일스톤: {len(ROADMAP)}")
    print(f"모로코 카운터파트: {len(COUNTERPARTS)}명/조직")
    print(f"한국 카운터파트: {len(KR_COUNTERPARTS)}곳")
    print(f"리스크 항목: {len(RISKS)}")
    print(f"Year 1 산출물: {len(DELIVERABLES)}")
    print(f"성공 지표: {len(SUCCESS_METRICS)}")
