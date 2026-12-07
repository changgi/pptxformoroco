"""모로코 디지털 정책 생태계 2025 — 추가 검증 사실관계
출처:
- OGP MO0028 (Open Government Partnership · Morocco Action Plan 2021-2023 IRM Results Report)
- DPA Digital Digest: Morocco 2025 Edition (Maria Buza, Sherif Taha · April 2025)
- St. Gallen Endowment for Prosperity Through Trade
"""

# ============================================================
# 정정 사항 — v2 보고서의 오류·미진 부분
# ============================================================
CORRECTIONS = [
    {
        "topic": "법 55-19 시행 일정",
        "v2_stated": "Dahir 1-20-06 (2020-03-06 공포)",
        "corrected": "Dahir 1-20-06 (2020-03-06 공포) → 시행 2020-09-28 (5년 단계 시행) · Décret d'application 2-20-260 (2020-09-18)",
        "source": "OGP MO0028 IRM Results Report 2021-2023",
    },
    {
        "topic": "IDARATI 절차 카탈로그 추이",
        "v2_stated": "2,700개 절차 (시점 불명)",
        "corrected": "2021-04 출범 시 1,700개 → 2023년 말 2,700개. (대조: 이전 service-public.ma는 2021년까지 900개에 머묾)",
        "source": "OGP MO0028 IRM End of Term Status Summary",
    },
    {
        "topic": "45% 문서 감소의 정확한 출처",
        "v2_stated": "시범 영역 45% 감소 (출처 불명)",
        "corrected": "**투자 부문 22개 행정 결정 간소화 + 12개 지역 투자 센터(CRI) 협업** 결과 cri-invest.ma 포털 가동 → 투자자 제출 서류 45% 감소. La Vie ECO 2023-04-11 보도 / CGEM 2023-02-27 공식 확인.",
        "source": "OGP MO0028 · La Vie ECO · CGEM",
    },
]

# ============================================================
# 모로코 디지털 지표 (DPA 2025 기준)
# ============================================================
MOROCCO_DIGITAL_KPI_2024 = [
    ("EGDI Ranking", "57위 (글로벌)", "디지털전환지수 2024"),
    ("EGDI Africa", "4위", "아프리카 디지털전환지수 2024"),
    ("인터넷 보급률", "103.45%", "2024년 모로코 디지털전환부"),
    ("인터넷 가입자", "3,830만 명", "2024년 모로코 디지털전환부"),
    ("Maroc Digital 2030 GDP 목표", "+10%", "디지털 이니셔티브로 GDP 10% 증대"),
    ("World Bank 지원", "USD 5억", "금융·디지털 포용 개혁 지원 (2024 승인)"),
    ("부패인식지수 (Transparency 2023)", "97위 / 180국 (38/100점)", "2018 정점 43점에서 감소세"),
    ("IDARATI 만족도 (3737 콜센터)", "60% 긍정 응답률", "2022 표본 조사 (개선 여지 명시)"),
]

# ============================================================
# Part 7. 모로코 디지털 정책 생태계 2025 (신규 4개 도메인)
# ============================================================
DIGITAL_POLICY_ECOSYSTEM = [
    {
        "num": "1",
        "domain_ko": "사이버보안 — 데이터 주권의 법적 토대",
        "domain_en": "Cybersecurity — Legal foundation of data sovereignty",
        "main_law": "Cybersecurity Law (2020-07 시행)",
        "decree": "Décret PM 2021-07 (정보시스템 분류 의무)",
        "regulator": "DGSSI (Direction Générale de la Sécurité des Systèmes d'Information · 국방부 산하)",
        "key_features": [
            ("정보시스템 4단급 분류", "Class A (very grave) · Class B · Class C · Class D (minimal)"),
            ("데이터 4등급 분류", "Very secret · Secret · Confidential · Restricted"),
            ("데이터 주권 의무", "\"Very secret\"·\"Secret\" 등급 데이터는 **반드시 모로코 영토 내** 저장"),
            ("Critical Infrastructure", "vital sectors의 민감 데이터는 모로코 국내 저장 의무"),
            ("ANRT 도메인 규칙 (2024-02)", "도메인 등록 서비스는 모로코 내 서버 1대 이상 운영 필수"),
            ("Cloud 규제 (2024-11)", "critical entities의 클라우드 사용 보안·감독 기준"),
            ("Incident Management", "DGSSI 2023-01 사이버 사고 6단계 대응 + 신고 의무"),
            ("Application Security", "2020-01 14개 감사 주제 + 286개 통제 항목"),
        ],
        "korea_connection": "한국 정보통신기반보호법 + 클라우드 보안 인증(CSAP) + 전자정부 SI 보안과 직접 비교 가능. 카일 BankForensics는 DGSSI 표준과 정렬 가능.",
        "kyle_track": "BankForensics",
    },
    {
        "num": "2",
        "domain_ko": "AI 거버넌스 — 국가 AI 청 신설 입법",
        "domain_en": "AI Governance — National AI Agency establishment",
        "main_law": "Bill on National Agency for AI Governance (2024-04 도입)",
        "decree": "—",
        "regulator": "Digital X.0 + 신설 예정 국가 AI 청",
        "key_features": [
            ("국가 AI 청 (NAIA)", "AI 활동 감독 · 국가 전략 수립 · 윤리·개인정보 준수 보장"),
            ("청 권한", "라이선스 요건 설정 · 표준 수립 · AI 혁신 정책 채택"),
            ("Digital X.0 횡적 레버", "AI는 Maroc Digital 2030의 'transversal lever'"),
            ("고부가 영역 AI 포지셔닝", "Outsourcing·디지털 수출 허브의 핵심 차별화 요소"),
            ("국제 협력 (2025-02)", "Paris AI Action Summit 'Inclusive and Sustainable AI' 성명 채택"),
            ("DCO 협력 (2024-01)", "Digital Cooperation Organization 생성형 AI 이니셔티브 참여"),
            ("African Union AI", "Continental AI Strategy + AI for Sustainable Youth Development"),
        ],
        "korea_connection": "한국 AI기본법(2024 통과)과 거의 동시 진행. 한국 AI 윤리 가이드 + 알고리즘 영향평가 경험 직접 이전 가능.",
        "kyle_track": "기록이 AI",
    },
    {
        "num": "3",
        "domain_ko": "디지털 경제 세제 — VAT 20%와 외국기업 의무",
        "domain_en": "Digital Economy Taxation",
        "main_law": "Finance Law No. 55 (2024-01 시행)",
        "decree": "General Tax Directorate Circular (2024-02)",
        "regulator": "General Tax Directorate (재무부)",
        "key_features": [
            ("E-commerce·디지털 서비스 VAT", "20% 부가가치세 부과 (수입품·디지털서비스)"),
            ("대상 서비스", "웹 호스팅 · 디지털 콘텐츠 · VOD · 소프트웨어 제공·유지보수"),
            ("비거주 사업자 의무", "모로코 VAT 등록 + 세금 수집·송금 시스템 구현 필수"),
            ("B2C vs B2B", "B2C 직접 VAT 부과 / B2B는 역과세 (reverse charge)"),
            ("기록 보관 의무", "거래 기록 **10년 보관** + 당국 요청 시 제출"),
            ("매입세액 공제 불가", "비거주 원격 서비스 제공자는 매입세액 공제 청구 불가"),
        ],
        "korea_connection": "한국 부가가치세법(전자적 용역 공급 외국 사업자 등록 제도, 2015~)과 정확히 동일 모델. 한국이 10년 먼저 시행한 사례 직접 비교 가능.",
        "kyle_track": "—",
    },
    {
        "num": "4",
        "domain_ko": "가상자산·CBDC — 합법화·중앙은행 디지털화폐",
        "domain_en": "Digital Currencies",
        "main_law": "가상자산 합법화 법안 초안 (2024-11 재무부 제출)",
        "decree": "—",
        "regulator": "Bank Al-Maghrib (모로코 중앙은행)",
        "key_features": [
            ("이전 입장 (2017-11)", "외환관리청 가상화폐 거래 전면 금지 (사기·세탁·테러금융 위험)"),
            ("법안 전환 (2024-11)", "중앙은행이 가상자산 합법화·규제 법안 초안 작성 → 재무부 제출"),
            ("CBDC 위원회 (2021-02)", "중앙은행 디지털화폐 도입 가능성 검토 위원회 설립"),
            ("위원회 임무", "기술·사이버 회복력 검토 + CBDC 파일럿 프로젝트 제안"),
        ],
        "korea_connection": "한국 가상자산이용자보호법(2024 시행) + 한국은행 CBDC 모의실험 사례 직접 비교. 카일의 진본성 검증(BankForensics)이 CBDC 거래 추적에 적용 가능.",
        "kyle_track": "BankForensics",
    },
]

# ============================================================
# MMSP 현장 라인 — 직접 컨택 가능 인사
# ============================================================
MMSP_FIELD_CONTACTS = [
    {
        "name_en": "Latifa Mouftakir",
        "name_role": "Directrice, Archives du Maroc",
        "lane": "본부 — ANM",
        "rank": "원장급",
        "approach": "Day 6 면담에서 카운터파트 Nouria(ADD)에게 \"본부 차원 MOU 가능성\" 제안 시 언급. 직접 컨택은 NAK 부장급 → 라바트 ANM 본부 공식 채널.",
        "leverage": "2025-12 lebrief.ma 인터뷰에서 통합 디지털 플랫폼 + 법 69-99 개정안 동시 추진 발표 → 한국 NAK 25년 경험에 가장 관심 높음",
    },
    {
        "name_en": "Ikram Himmi",
        "name_role": "Head of Standardization and Simplification of Procedures Department, MMSP",
        "lane": "현장 — MMSP",
        "rank": "부서장급",
        "approach": "secretariat-simplification@mmsp.gov.ma 또는 +212 5 37 67 98 15 직접 연락 가능. 카일 4 트랙의 MMSP 5단계 적용 시 현장 협업 파트너.",
        "leverage": "OGP IRM 인터뷰(2023-11) 응답자 — 외부 협력에 개방적. 120개 행정기관 6개월 내 절차 식별의 한계 직접 발언 → 한국 협력 의지 존재.",
    },
    {
        "name_en": "Mohammed Mejahdi",
        "name_role": "President, Regional Observatory for Access to Information (ORDI)",
        "lane": "시민사회 — 감시기관",
        "rank": "기관장급",
        "approach": "IDARATI 평가의 외부 목소리. 직접 협업 대상은 아니나 카일 4 트랙 도입 시 시민사회 검증 라인으로 활용.",
        "leverage": "OGP IRM 인터뷰(2024-03)에서 \"플랫폼 인지도 부족이 핵심 문제\"라고 발언 → 한국의 디지털플랫폼정부 홍보 경험 이전 영역.",
    },
    {
        "name_en": "Respondent 15",
        "name_role": "ADD (Agence de Développement du Digital)",
        "lane": "본부 — ADD",
        "rank": "고위급 (본 연수단 #15)",
        "approach": "Day 6 1:1 면담 — 60분 어젠다 갱신본 적용 (본 보고서 Part 5).",
        "leverage": "본 연수단 직접 참가자. ADD는 MMSP·ANM과 함께 IDARATI 운영 3개 부처 중 하나. 면담 즉시 MOU 단초 합의 가능.",
    },
    {
        "name_en": "MMSP Simplification Secretariat",
        "name_role": "Bureau secretariat-simplification@mmsp.gov.ma",
        "lane": "사무국 — MMSP",
        "rank": "기관 공식 채널",
        "approach": "이메일 + 3개 직통 (+212 5 37 67 98 15 / 89 / 90)",
        "leverage": "MMSP 가이드 공식 다운로드 + 한국 협력 제안서 사전 공유 채널. Day 6 면담 이후 후속용.",
    },
]

# ============================================================
# 출처 추가
# ============================================================
ADDITIONAL_SOURCES = [
    ("OGP Morocco MO0028", "Digitalization of Administrative Acts and Procedures (IRM Results Report 2021-2023)",
     "https://www.opengovpartnership.org/members/morocco/commitments/MO0028/"),
    ("DPA Digital Digest: Morocco 2025 Edition", "Maria Buza, Sherif Taha · April 2025 · St. Gallen Endowment",
     "https://digitalpolicyalert.org/digest/dpa-digital-digest-morocco"),
    ("La Vie ECO (2023-04-11)", "Simplification des procédures: documents requis pour l'investissement réduits de 45%",
     "https://www.lavieeco.com/au-royaume/simplification-des-procedures-les-documents-requis-pour-linvestissement-reduits-de-45/"),
    ("CGEM (2023-02-27)", "Investment: Simplification of 22 Administrative Decisions",
     "https://cgem.ma/investissement-simplification-de-22-decisions-administratives/"),
    ("CRI Invest Morocco", "Regional Investment Center National Portal",
     "https://www.cri-invest.ma"),
]


if __name__ == "__main__":
    print(f"정정 사항: {len(CORRECTIONS)}")
    print(f"디지털 지표: {len(MOROCCO_DIGITAL_KPI_2024)}")
    print(f"정책 도메인: {len(DIGITAL_POLICY_ECOSYSTEM)}")
    print(f"MMSP 컨택: {len(MMSP_FIELD_CONTACTS)}")
    print(f"추가 출처: {len(ADDITIONAL_SOURCES)}")
