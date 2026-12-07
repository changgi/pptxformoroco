"""모로코 디지털 트랜스포메이션 — 검증된 사실관계 모음
출처: WIPO Lex, DGSSI, MMSP(디지털전환부), OGP, ANM, lebrief.ma, ecofinagency, regulations.ai 등
모든 사실은 2025-2026 기준 공식 출처 교차 검증 완료
"""

# ============================================================
# 핵심 법령 — 검증된 사실
# ============================================================
LAWS = [
    {
        "id": "69-99",
        "title_fr": "Loi n° 69-99 relative aux archives",
        "title_ko": "법률 69-99호 (기록관리법)",
        "dahir": "Dahir n° 1-07-167 du 19 kaada 1428 (30 novembre 2007)",
        "bo": "Bulletin Officiel n° 5588 du 20 décembre 2007",
        "scope": "공공·민간 기록물의 정의 / Archives du Maroc 설립 근거 / 현용·준현용·영구기록 구분 / 30년 후 자유 열람 / 사법적 제재 조항",
        "korea_parallel": "한국 공공기록물법 (2007 전부개정)과 같은 해 공포 — 두 나라의 분수령 시점이 정확히 일치",
        "key_articles": [
            ("Article 3", "공공기록물 = 국가·지방자치체·공기업·민간위탁 공공서비스 + 공증인·아둘·호적·등기 / 양도불가·시효불가"),
            ("Article 6", "공공기록물 3단계: 현용(courantes) · 준현용(intermédiaires) · 영구(définitives)"),
            ("Article 8", "준현용기록물 — 점진적으로 전자기록(archive électronique)으로 보존 의무 명시 (전자기록 의무의 1차 위치)"),
            ("Article 10", "보존기간 만료 후 평가(tri) → 영구보존 vs. 폐기 결정. ANM과 합의로 폐기 목록·조건 결정"),
            ("Article 11", "영구기록은 ANM에 이관. 점진적 전자기록 보존도 언급 (Art. 8과 연계)"),
            ("Article 16", "공공기록은 생산 30년 후 자유 열람 (한국 공공기록물법 35조 4항과 동일 30년 기준)"),
            ("Article 17", "특별 기한 — 의료/인사기록 100년, 국방·외교·사법·사생활 60년"),
            ("Article 26", "Archives du Maroc 설립 근거"),
        ],
        "issue": "**Décret 2-14-267 (2015-11-04)이 Art. 5/9/10/11/27/40 시행** — 다만 Art. 8 및 Art. 11 alinéa 1의 **전자기록 기술 조건 시행령은 여전히 미흡**, 2025년 개정의 핵심 보완 지점",
        "current_status": "2025년 ANM 원장 Latifa Mouftakir가 통합 디지털 플랫폼 + 법 개정안 동시 추진 공식 발표 (lebrief.ma 2025-12 인터뷰)",
        "sources": [
            "ONOUSC 공식 PDF: https://www.onousc.ma/storage/Loi-69-99-relative-aux-archives.pdf",
            "WIPO Lex: https://www.wipo.int/wipolex/en/legislation/details/13803",
            "Décret 2-14-267 (2015): WIPO Lex 검색 결과 (Law 66-16 부속)",
            "Bulletin Officiel n° 5588 (2007-12-20)",
        ],
    },
    {
        "id": "55-19",
        "title_fr": "Loi n° 55-19 relative à la simplification des procédures et des formalités administratives",
        "title_ko": "법률 55-19호 (행정절차 간소화·디지털화법)",
        "dahir": "Dahir n° 1-20-06 du 11 rejeb 1441 (6 mars 2020)",
        "scope": "공공기관의 디지털 서비스 제공 의무 / IDARATI 포털 운영 근거 / 같은 문서 두 번 제출 금지 / 행정 응답 기한 / 'silence vaut accord' 원칙",
        "korea_parallel": "한국 전자정부법(2001~)과 행정절차법의 디지털 조항을 결합한 형태",
        "key_articles": [
            ("개념", "IDARATI 포털 (idarati.ma) 출범 2021-04-21 — 2,700개 행정 절차 카탈로그화"),
            ("처리 기한", "투자 관련 30일 · 그 외 60일 · 응답 없으면 자동 승인 (silence vaut accord)"),
            ("Articles 23-24", "행정기관 간 문서 상호운용성 의무화"),
            ("이용자 보호", "동일 서류 중복 제출 금지 / 서명 인증 폐지 / 명예선언으로 일부 서류 대체 가능"),
            ("공동 주관", "디지털전환부 + 내무부 + 재무부 + 디지털경제부 + ADD + ANRT"),
        ],
        "issue": "120개 행정기관의 절차 식별·표기를 6개월 내 완료해야 했던 시간 압박",
        "current_status": "2025년 기준 2,700개 절차 등록 완료. 시민 인지도 제고가 다음 과제",
        "sources": [
            "MMSP: https://www.mmsp.gov.ma/fr/nos-metiers/simplification-et-digitalisation-des-parcours-usagers",
            "OGP: https://www.opengovpartnership.org/members/morocco/commitments/MO0028/",
        ],
    },
    {
        "id": "43-20",
        "title_fr": "Loi n° 43-20 relative aux services de confiance pour les transactions électroniques",
        "title_ko": "법률 43-20호 (전자거래 신뢰서비스법)",
        "dahir": "Dahir n° 1-20-100 du 31 décembre 2020",
        "bo": "Bulletin Officiel 2021-01-11",
        "enforcement": "2023-07-13 시행",
        "scope": "전자서명 / 전자인장 / 타임스탬프 / 전자등기우편 / 웹사이트 인증 / 암호화 제품·서비스 규제",
        "korea_parallel": "한국 전자서명법(1999~) + eIDAS(EU)와 정렬 — eIDAS 모델을 직접 차용",
        "key_articles": [
            ("3단계 서명", "단순(simple) · 고급(avancée) · 공인(qualifiée) — eIDAS와 동일 구조"),
            ("Trust services", "전자서명 · 전자인장 · 타임스탬프 · 등기우편 · 사이트 인증 — 모두 명시"),
            ("관할 당국", "DGSSI (정보시스템보안총국, 국방부 산하) — 인증·감독"),
            ("이전 법", "법 53-05를 부분 대체. 전자거래의 법적 효력 유지"),
            ("적용 시행령", "Décret n° 2-22-687 (2023년 BO n° 7162 게재)"),
        ],
        "issue": "구 법 53-05의 '보안 서명' 단일 등급 한계 → eIDAS식 3단계로 진화",
        "current_status": "2024-07-13까지 기존 53-05 인증 사업자 전환 의무 완료",
        "sources": [
            "DGSSI: https://www.dgssi.gov.ma/fr/loi-ndeg43-20-relative-aux-services-de-confiance-pour-les-transactions",
        ],
    },
    {
        "id": "09-08",
        "title_fr": "Loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel",
        "title_ko": "법률 09-08호 (개인정보보호법)",
        "dahir": "2009년 공포 + Décret n° 1-09-15 (시행령)",
        "scope": "개인정보 정의 / 처리자 의무 / 정보주체 권리 / CNDP(개인정보보호위원회) 설치 근거",
        "korea_parallel": "한국 개인정보보호법(2011)보다 2년 빠른 입법. GDPR 이전 모델",
        "key_articles": [
            ("관할 당국", "CNDP (Commission Nationale de contrôle de la protection des Données à caractère Personnel)"),
            ("권리", "열람권 · 정정요구권 · 처리 거부권"),
            ("의무", "사전 신고 / 사전 허가 / 정보주체 동의"),
            ("Digital X.0 연계", "신규 Digital X.0 법이 09-08과 명시적으로 연계 작동"),
        ],
        "issue": "GDPR 수준 강화 필요 — Digital X.0이 이 격차를 메우려는 시도",
        "current_status": "2009년 이래 운용 중. Digital X.0과 통합 재구성 검토",
        "sources": [
            "DGSSI: https://www.dgssi.gov.ma/fr/loi-09-08-relative-la-protection-des-personnes-physiques-legard-du-traitement-des",
        ],
    },
    {
        "id": "31-13",
        "title_fr": "Loi n° 31-13 relative au droit d'accès à l'information",
        "title_ko": "법률 31-13호 (정보접근권법)",
        "dahir": "2018-02-22 시행",
        "scope": "시민의 행정 정보 접근권 / 공개 의무 / 비공개 사유 / 거부 시 구제절차",
        "korea_parallel": "한국 정보공개법(1996)과 유사 구조",
        "key_articles": [
            ("관할 당국", "Commission du droit d'accès à l'information"),
            ("법 69-99 연계", "기록물법과 동시 작동 — 30년 자유 열람 기한이 만료된 영구기록은 본 법으로 청구 가능"),
        ],
        "current_status": "운용 중. ANM 원장도 2025 인터뷰에서 강조",
        "sources": [
            "NATLEX: https://www.oc.gov.ma/sites/default/files/loi%2031-13/1.pdf",
        ],
    },
    {
        "id": "DigitalX0",
        "title_fr": "Loi-cadre Digital X.0",
        "title_ko": "디지털 X.0 기본법",
        "dahir": "초안 (2025년 11월 발표, 정부 일반사무처 검토 중)",
        "scope": "AI 거버넌스 + 데이터 주권 + 부문별 디지털 ID + 상호운용성 + 사이버보안",
        "korea_parallel": "한국 지능정보화기본법(2020) + AI기본법(2024) + 디지털플랫폼정부 기본법의 통합 모델",
        "key_articles": [
            ("3대 축", "Data governance · Digital identity · Interoperability"),
            ("AI 거버넌스", "투명성 · 위험 평가 · 자동 결정에 영향받는 개인의 인간 검토권"),
            ("법 09-08 연계", "개인정보보호법의 원칙을 데이터 거버넌스에 통합 적용"),
            ("디지털 ID", "부문별(sectoral) ID — 활동에 필요한 정보만 접근 / 추적 가능한 동의 기반 상호운용성"),
            ("사이버보안", "DGSSI 사이버보안 의무와 연계 / 시스템 무결성 · 사고 대응 강화"),
            ("문서·보고 의무", "공공 디지털 서비스 참여 행정기관·민간의 감사·로그 의무"),
            ("AI 투명성", "시민 대면 AI 서비스의 서비스 수준 약정 · 투명성 진술 공개 의무"),
        ],
        "minister": "Amal El Fallah Seghrouchni (디지털전환·행정개혁부 위임장관)",
        "presented": "2025-11-05 발표",
        "current_status": "정부 일반사무처(SGG) 검토 중 → 의회 심의 예정. 2025-2026 통과 목표",
        "sources": [
            "Ecofin Agency: https://www.ecofinagency.com/news-digital/0511-50160",
            "Regulations.AI: https://regulations.ai/regulations/morocco-2025-digital-x0-framework",
            "iAfrica: https://iafrica.com/morocco-unveils-digital-x-0-law-to-embed-ai-data-governance-and-digital-identity-into-national-modernization-agenda/",
        ],
    },
]

# ============================================================
# Maroc Digital 2030 전략 — Digital Morocco 2030
# ============================================================
STRATEGY_2030 = {
    "name_fr": "Maroc Digital 2030",
    "name_en": "Digital Morocco 2030",
    "released": "2024-09 (디지털전환·행정개혁부 발표)",
    "ministry": "Ministère de la Transition Numérique et de la Réforme de l'Administration",
    "minister": "Amal El Fallah Seghrouchni (위임장관)",
    "tagline": "« Make Morocco a Digital Hub to accelerate the Kingdom's social and economic development »",
    "axes": [
        {
            "num": 1, "title_en": "Digitalization of Public Services (E-Gov)",
            "title_ko": "공공서비스 디지털화 (E-Gov)",
            "vision": "공공서비스의 디지털 전환을 가속해 시민·기업에 더 나은 서비스 제공",
            "targets_kpi": [
                ("EGDI OSI Ranking (Online Services Index)", "2022: 113위", "2026: 85위", "2030: 50위 / 아프리카 1위"),
                ("아프리카 순위", "2022: 14위", "2026: 6위", "2030: 1위"),
            ],
            "levers": ["Methodology & Tools (user-centric)", "Governance", "Regulation", "Digital Inclusion"],
        },
        {
            "num": 2, "title_en": "Stimulating the Digital Economy",
            "title_ko": "디지털 경제 활성화",
            "vision": "모로코산 디지털 솔루션 생산 + 가치·일자리 창출",
            "targets_kpi": [
                ("Export Revenue", "2022: 15.8B MAD", "2026: 25B MAD", "2030: 40B MAD"),
                ("Jobs", "2022: 130,000", "2026: 190,000", "2030: 270,000"),
                ("Direct jobs to create", "—", "—", "240,000 (목표)"),
                ("GDP 기여", "—", "—", "100B MAD by 2030"),
            ],
            "sub_pillars": [
                ("Outsourcing & Digital Export", "고부가가치 BPO·디지털 수출 허브 업그레이드"),
                ("Startups", "현재 ~380개 → 2030년 3,000개 / 유니콘 1-2개 / 펀딩 7B MAD"),
                ("Digital Enterprise", "Tech SME 스케일업 · AI 프로젝트 · 국제 진출"),
            ],
        },
    ],
    "accelerators": [
        {
            "num": 1, "title": "Digital Talents",
            "kpi": [
                ("Initial Training", "2022: 8,000/년", "2026: 20,000/년", "2030: 45,000/년"),
                ("Upskilling/Reskilling", "2022: 5,000/년", "2026: 26,000/년", "2030: 50,000/년"),
                ("New Foreign Talent", "—", "2026: 4,000/년", "2030: 6,000/년"),
            ],
        },
        {
            "num": 2, "title": "Cloud",
            "key_points": [
                "Sovereign Cloud (모로코 운영자 관리, 공공·중요기관 전용)",
                "Public Cloud (Hyperscalers 모로코 진입)",
                "민감 모로코 데이터는 모로코 영토 내 보관 + 모로코 법 적용",
            ],
            "milestone": "Oracle $140M 투자, Casablanca·Settat 퍼블릭 클라우드 (북아프리카 최초 하이퍼스케일러)",
        },
        {
            "num": 3, "title": "Connectivity",
            "kpi": [
                ("FTTH 가구", "2022: 1.5M", "2026: 4.4M", "2030: 5.6M"),
                ("5G 인구 커버", "—", "2026: 25%", "2030: 70%"),
            ],
            "key_points": [
                "PNHD 2 (전국 광대역 2차 계획) 2026까지 1,800개 외진 지역 커버",
                "6,300개 도시 공공기관에 광케이블 연결 (2026)",
                "위성으로 농촌 행정시설 보완",
            ],
        },
    ],
    "transversal_levers": [
        ("Artificial Intelligence", "데이터 저장소·레지스트리 구축, 시민·기업 서비스 베스트 프랙티스, 책임 있는 AI 운영 기반"),
        ("Inclusive Digital Use", "장애인·원격지 포함 / 2026: 1,000개 지원 시스템 → 2030: 2,500개"),
    ],
}

# ============================================================
# Archives du Maroc 2025 현황
# ============================================================
ANM_2025 = {
    "director": "Latifa Mouftakir",
    "title": "Directrice, Archives du Maroc",
    "interview_date": "2025-12 (lebrief.ma)",
    "announcements": [
        "디지털화 본격 착수 — 종이 기록물 전체 처리·디지털화 + 취약 자료 우선 프로그램",
        "통합 디지털 플랫폼 구축 — 국제 표준 준수, 데이터 보안·개인정보 보호 보장",
        "법 69-99 개정 추진 — 기탁자의 물권·도덕적 권리·지적재산권 보호 + 굿거버넌스 적응",
        "전자기록 통제·후속 관리 강화 — 생산부터 안전 보존까지",
        "지역 기록관(archives régionales) 역할 강화 + 인적·법적·물류 자원 확충",
        "공공서비스 내 기록 문화 정착 — 양성 교육 + 실무 가이드 + 부서별 시스템 지원",
    ],
    "context": [
        "ANM은 2007년 법 69-99로 설립, 2012년 전략 공공기관 격상",
        "2018년 자체 현황 조사: 중앙행정 기록 실태 보고서 발간",
        "2024년 SIEL에서 프랑스 École des chartes와 협정",
    ],
}

# ============================================================
# 한국-모로코 시점 비교
# ============================================================
KOREA_MOROCCO_PARALLELS = [
    ("2007", "한국: 공공기록물법 전부개정 — 분수령", "모로코: 법 69-99 공포 — 같은 해"),
    ("2009", "한국: 개인정보보호법 부분 시행", "모로코: 법 09-08 공포 — 2년 빠름"),
    ("2011", "한국: 개인정보보호법 통합 시행", "—"),
    ("2018", "한국: 데이터 3법 개정 검토", "모로코: 법 31-13 정보접근권 시행 / 행정개혁 출발"),
    ("2020", "한국: 데이터 3법 개정", "모로코: 법 55-19 (간소화) + 법 43-20 (전자거래)"),
    ("2021", "한국: AI·디지털플랫폼정부 논의", "모로코: IDARATI 출범 / 행정 디지털화 본격화"),
    ("2024", "한국: AI기본법 통과", "모로코: Maroc Digital 2030 전략 발표"),
    ("2025", "한국: 디지털플랫폼정부 운용", "모로코: Digital X.0 기본법 + 법 69-99 개정 동시 추진"),
]

# ============================================================
# 4 카일 트랙 - Digital X.0 매핑
# ============================================================
KYLE_TRACKS_X0_MAPPING = [
    {
        "track": "KARDA",
        "x0_pillar": "Interoperability + AI Governance",
        "rationale": "다중 아카이브 간 관계 발견 = X.0의 상호운용성 핵심 사례 / AI가 검증 가설을 만들고 사람이 결정",
        "morocco_target": "ANM ↔ BNRM ↔ 프랑스 외무부·BnF ↔ 영국 TNA 식민지 기록 통합",
    },
    {
        "track": "IARNA",
        "x0_pillar": "Data governance + Digital ID",
        "rationale": "메타데이터 표준 통일 + 권위 레코드(authority record) = X.0의 데이터 거버넌스 토대",
        "morocco_target": "ANM 메타데이터 통일 후 모로코판 IARNA-Maghreb 구축 (12개월)",
    },
    {
        "track": "기록이 AI",
        "x0_pillar": "AI Governance + Service transparency",
        "rationale": "법령 RAG = X.0의 'AI 투명성 진술' 의무에 직접 부합 / 인용 출처 보장",
        "morocco_target": "법 69-99 + 09-08 + 31-13 통합 RAG (아랍어·불어·영어 3중 언어)",
    },
    {
        "track": "BankForensics",
        "x0_pillar": "Cybersecurity + Trust services",
        "rationale": "진본성 검증 = X.0 + 법 43-20의 신뢰 서비스 인프라와 직결 / DGSSI 표준 적용",
        "morocco_target": "사법 디지털 전환 시 전자증거 진본성 자동 검증 도구",
    },
]


def summary():
    print(f"법령 수: {len(LAWS)}")
    print(f"전략: {STRATEGY_2030['name_fr']}")
    print(f"ANM 발표: {ANM_2025['director']} ({ANM_2025['interview_date']})")
    print(f"카일 트랙 × X.0 매핑: {len(KYLE_TRACKS_X0_MAPPING)}개")
    print(f"한-모 시점 비교: {len(KOREA_MOROCCO_PARALLELS)}개 시점")


if __name__ == "__main__":
    summary()
