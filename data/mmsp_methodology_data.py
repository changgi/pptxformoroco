"""MMSP (모로코 디지털전환부) 5단계 행정 간소화 방법론
출처: SimplificationLeaflet_Ang_24052024.pdf (MMSP 공식 발간, 2024-05)
법 55-19 시행: 2020-09-28
성과: 2,500+ 절차 문서화 / 시범 영역 45% 문서 감소
"""

MMSP_GUIDE = {
    "publisher": "Ministère de la Transition Numérique et de la Réforme de l'Administration (MMSP)",
    "publisher_ko": "모로코 디지털전환·행정개혁부",
    "published": "2024-05-24",
    "guide_title_en": "Summary of the simplification process and preparation for digitalisation of a User journey",
    "guide_title_ko": "사용자 여정 간소화·디지털화 준비 절차 요약 가이드",
    "minister": "Dr. Ghita MEZZOUR (당시) → 현재 Amal El Fallah Seghrouchni",
    "legal_basis": "법 55-19 (2020-09-28 시행)",
    "achievements": [
        "2,500+ 행정 절차·서식 문서화 완료 (1차 단계)",
        "시범 영역에서 사용자 제출 문서 45% 감소 달성",
        "법 55-19 시행 4년 차에 본격 2차 단계(간소화·디지털화) 진입",
    ],
    "key_concepts": [
        {
            "term_en": "User Journey",
            "term_ko": "사용자 여정",
            "term_fr": "Parcours usager",
            "definition": "사용자가 개인 프로젝트를 실현하기 위해 공공행정·민간 행위자와 거치는 모든 단계. 각 단계는 1개 이상의 행정 절차와 연결되며 특정 순서로 완료됨.",
            "korea_equiv": "한국 디지털플랫폼정부의 '국민 여정' 개념과 정확히 일치",
        },
        {
            "term_en": "Administrative Procedure",
            "term_ko": "행정 절차",
            "term_fr": "Procédure administrative",
            "definition": "법 55-19 제2조에 정의 — 사용자가 행정문서를 신청·발급받는 공식 경로",
            "korea_equiv": "한국 행정절차법의 처분·신청 개념",
        },
        {
            "term_en": "Simplification",
            "term_ko": "간소화",
            "term_fr": "Simplification",
            "definition": "사용자 경험 개선 + 백오피스 자원·관리 흐름 최적화 + 처리시간 단축의 통합 접근",
            "korea_equiv": "한국 정부혁신·규제개혁의 핵심 개념",
        },
    ],
    "objectives": [
        "Simple, seamless, personalized customer experience 제공",
        "행정 방문 횟수 감소",
        "사용자 불만(frustrations) 해결책 발굴",
        "절차 처리 비용·시간 단축",
        "필요 행정문서 수 감소",
        "행정의 디지털 전환 성과 활용",
    ],
}

# ============================================================
# 5단계 방법론 상세
# ============================================================
MMSP_5_STEPS = [
    {
        "num": "01",
        "title_en": "Preparation of prerequisites for simplification and preparation for digitalization",
        "title_ko": "사전 준비 — 간소화·디지털화 사전 요건",
        "description": "간소화·디지털화 프로젝트 착수에 필요한 모든 요건 확보. 거버넌스·위원회 구성 중심.",
        "tags": ["Project Management", "Simplification Approach", "Degree of Simplification", "Stakeholders Involvement"],
        "objectives": [
            "간소화·디지털화 준비 프로젝트의 착수 준비",
            "사용자 여정의 간소화·디지털화를 위한 전략적 출발점 설정",
        ],
        "stakeholders": [
            "간소화 프로젝트를 주관하는 행정기관",
            "관련 모든 행정기관",
            "프로젝트 팀",
        ],
        "activities": [
            ("우선순위 사용자 여정 선정", "간소화할 우선 절차의 여정 개발"),
            ("간소화 범위 식별", "행정 목표·과제에 따른 간소화 방식·수준 결정"),
            ("이해관계자 식별·동원", "여정에 관여하는 행정기관·실체 결정 및 참여"),
            ("거버넌스 모드 정의", "효과적 의사결정을 위한 기구·역할·참여자 정의"),
            ("프로젝트 팀 구성·교육", "다학제 팀 구성 + 프로젝트 매니저 지명"),
        ],
        "tools": [
            ("Journey identity sheet", "여정의 핵심 요소를 명확·간결하게 요약하는 문서"),
            ("Prioritization matrix", "복잡도·중요도 2축으로 절차 우선순위를 매기는 도구"),
        ],
        "kyle_track": "BankForensics",
        "kyle_role": "Governance 단계의 신뢰성 확보 — 어떤 절차를 우선 간소화할지 결정할 때 진본성 검증 가능 여부가 기준 중 하나",
    },
    {
        "num": "02",
        "title_en": "Description and mapping of user journeys",
        "title_ko": "기술·매핑 — 사용자 여정 기술과 매핑",
        "description": "프론트오피스(사용자 상호작용)와 백오피스(행정 내부 처리)를 모두 전사(transcribe)하여 현재 여정을 가시화.",
        "tags": ["Front office", "Back office", "Literal Transcription", "Schematic Transcription"],
        "objectives": [
            "간소화할 사용자 여정 탐색·분석 준비",
            "사용자 여정·행정 프로세스의 투명화",
            "여정에 대한 더 나은 이해 확립",
        ],
        "stakeholders": [
            "연구 대상 여정의 행정문서 발급 담당 업무팀",
            "프로젝트 팀",
        ],
        "activities": [
            ("프론트오피스 전사", "사용자가 여정 중 겪는 실제 상호작용을 상세 기술"),
            ("백오피스 전사", "행정이 결정·응답을 내리기 위한 처리 단계 상세 기술"),
            ("여정 아이덴티티 시트 작성", "준비 단계에서 합의된 간소화 범위 요약"),
            ("전사 워크숍 조직", "프론트·백 양 관점을 모두 반영한 참여형 워크숍"),
        ],
        "tools": [
            ("IDARATI Transcription Template", "IDARATI 모델에 따른 행정행위 전사 구조화 템플릿"),
            ("Front office transcription diagram", "사용자 관점의 여정 단계 시각화 다이어그램"),
            ("Literal transcription table (back office)", "백오피스 파일 처리 기술 문서"),
            ("Design thinking method", "복잡한 문제 해결을 위한 인간 중심 혁신 접근"),
        ],
        "kyle_track": "IARNA",
        "kyle_role": "백오피스 전사(transcription)를 지식그래프로 시각화 — 행정기관 간 관계·문서 흐름·권위 레코드를 그래프로 직접 매핑",
    },
    {
        "num": "03",
        "title_en": "Detailed analysis of user journeys",
        "title_ko": "상세 분석 — 사용자 여정 심층 분석",
        "description": "여정을 해부하여 이상점·통점·사용자 좌절·비부가가치 활동을 식별. 국내외 모범사례 벤치마킹으로 보강.",
        "tags": ["Capacities and Constraints", "Non-Value-Added Activity", "Pain Points", "Benchmarking"],
        "objectives": [
            "사용자가 보고하는 통점 평가·분류",
            "내부 처리의 비부가가치 활동 식별",
            "상호운용성·인터페이싱 역량·제약 평가 / 데이터 레지스트리·행정행위의 디지털 성숙도 분석",
        ],
        "stakeholders": [
            "프로젝트 팀",
            "사용자 대표",
            "행정행위 발급 담당 업무·기능 팀",
        ],
        "activities": [
            ("벤치마킹 활동", "국내외 프로세스 모범사례 식별"),
            ("프론트오피스 분석", "사용자·이해관계자 목소리 청취 워크숍"),
            ("백오피스 분석", "처리 기여 이해관계자 참여 워크숍"),
            ("처리시간 샘플 분석", "단계별 처리시간 평가 + 지연 원인 식별"),
        ],
        "tools": [
            ("Benchmarking process", "타 실체와 비교를 통한 개선 발굴"),
            ("Analysis of processing times", "단계별 처리시간 평가"),
            ("Analysis of pain points", "단계별 통점 분석 다이어그램"),
            ("Emotional curves", "사용자 감정 변화 다이어그램"),
            ("Focus group / User listening", "사용자 피드백·기대 수집 방법"),
            ("Persona sheet", "사용자 유형의 상세 프로필"),
            ("Analysis of documents and pieces", "필요 문서 평가 + 비부가가치 활동 식별"),
        ],
        "kyle_track": "KARDA",
        "kyle_role": "Benchmarking 단계의 핵심 도구 — 다국적 아카이브 검색으로 한국·국제 모범사례를 자동 발굴",
    },
    {
        "num": "04",
        "title_en": "Measures of Simplification and digitalization readiness",
        "title_ko": "간소화·디지털화 조치 — 간소화 측정 및 디지털화 준비",
        "description": "사용자 불만 해결과 행정 내부 처리 최적화를 위한 간소화 조치·디지털화 솔루션 정의.",
        "tags": ["Simplification Measures", "Organizational Evolution", "Interoperability and Interface", "Target Digital Journey"],
        "objectives": [
            "여정의 간소화 조치·디지털화 솔루션 식별·우선순위화",
            "목표 디지털 여정 개발",
        ],
        "stakeholders": ["프로젝트 팀", "관련 모든 행정기관"],
        "activities": [
            ("필요 문서 목록·사용자 조건 검토", "사용자가 충족해야 할 조건 재검토"),
            ("파일 검토 담당자 업무의 조직 진화", "백오피스 인력 업무 재설계"),
            ("디지털 플랫폼 구현", "통합 디지털 플랫폼 구축"),
            ("플랫폼 간 데이터 교환", "여정 관련 디지털 플랫폼 간 데이터 상호운용성"),
            ("행정행위 법적 기반 조정·문서 갱신", "법적 근거 수정 + 각종 매체 업데이트"),
            ("변화관리·역량 강화", "조직 구성원 역량 강화 및 변화 적응"),
            ("기관 차원 의사소통", "새 사용자 여정 배포에 동반한 공식 커뮤니케이션"),
            ("사용자 지원 모델 공식화", "사용자 지원 모달리티 정립"),
            ("생태계 거버넌스 프레임워크 구현", "이해관계자 간 거버넌스 체계 구축"),
        ],
        "tools": [
            ("Simplification Measures", "행정 절차 간소화를 위한 행동 모음"),
            ("Document standardization levers", "행정문서 분류·관리 간소화 기법"),
            ("Organizational/decentralization levers", "조직 구조 간소화·권한 분산"),
            ("Expected gains sheet", "간소화 조치 시행에 따른 기대 이익 평가 문서"),
            ("Document-metadata correspondence table", "간소화 과정의 문서 신규 분류 시각화 도구"),
        ],
        "kyle_track": "기록이 AI",
        "kyle_role": "디지털 플랫폼 구현 + 법적 기반 조정 동시 지원 — 법령 RAG가 행정 직원에게 실시간 법령 자문 제공",
    },
    {
        "num": "05",
        "title_en": "Definition of the deployment plan and preparation of implementation modalities",
        "title_ko": "배포 계획 — 배포 계획 정의와 실행 모달리티 준비",
        "description": "식별된 간소화 조치를 실행 가능한 운영 행동으로 변환. 로드맵·프로젝트 시트·PMO 체계 정립.",
        "tags": ["Deployment Plan", "Project Sheet", "Roadmap", "PMO"],
        "objectives": [
            "여정의 간소화·디지털화 실행 로드맵 + 관련 프로젝트 시트 개발",
            "간소화 프로젝트 실행에 필요한 자원 추정",
            "배포 계획의 모니터링 프레임워크 개발 (PMO 구조와 활동)",
        ],
        "stakeholders": ["프로젝트 팀", "관련 모든 행정기관"],
        "activities": [
            ("배포 계획 공식화", "식별 조치를 프로젝트로 묶고, 프로젝트 시트 작성, 실행 반복(iteration) 식별"),
            ("배포 계획 모니터링 모달리티 준비", "PMO 프레임워크 구조화로 배포 진척 추적"),
        ],
        "tools": [
            ("Project sheet", "핵심 프로젝트 정보 종합 문서"),
            ("Short/medium/long-term scenario table", "솔루션 배포의 시간대별 시각화"),
            ("PMO project monitoring template", "프로젝트 진척 추적 시각 대시보드"),
            ("IDARATI target transcription", "법적·절차적 요소의 구조화 전사 템플릿 (목표 상태)"),
            ("Change management", "신규 프로세스·도구로의 전환 지원 행동 모음"),
        ],
        "kyle_track": "BankForensics",
        "kyle_role": "PMO 모니터링 시 진본성 검증 — 배포 결과 산출물·증거의 신뢰성·진본성 자동 보장",
    },
]

# ============================================================
# 카일 4 트랙 × MMSP 5단계 정합성 매트릭스
# ============================================================
KYLE_X_MMSP_MATRIX = [
    {
        "step": "01 사전 준비",
        "primary": "BankForensics",
        "primary_role": "Governance 신뢰성 (어떤 절차의 진본성 검증이 어려운지 우선순위에 반영)",
        "secondary": "—",
        "korea_example": "한국 국가기록원 전부개정(2007) 시 거버넌스 위원회 구성 시행착오 공유",
    },
    {
        "step": "02 기술·매핑",
        "primary": "IARNA",
        "primary_role": "백오피스 전사를 지식그래프로 시각화 (Front+Back 통합 매핑)",
        "secondary": "KARDA (다부처 매핑)",
        "korea_example": "한국 BRM(기능별 분류기준표) 구축 경험 — 전 부처 업무 분류 통일",
    },
    {
        "step": "03 상세 분석",
        "primary": "KARDA",
        "primary_role": "Benchmarking 핵심 도구 — 한국·국제 사례 자동 발굴",
        "secondary": "기록이 AI (legal compliance 분석)",
        "korea_example": "한국 행정안전부의 '국민 비서' 서비스 분석 사례 직접 비교 제공",
    },
    {
        "step": "04 간소화 조치",
        "primary": "기록이 AI",
        "primary_role": "디지털 플랫폼 + 법적 기반 조정 동시 지원 RAG",
        "secondary": "IARNA (메타데이터 표준화)",
        "korea_example": "한국 전자정부 통합 플랫폼 구축 + 법령 자동 매핑 사례",
    },
    {
        "step": "05 배포 계획",
        "primary": "BankForensics",
        "primary_role": "PMO 진본성 검증 (배포 산출물 신뢰성 자동 보장)",
        "secondary": "—",
        "korea_example": "한국 NIA(한국지능정보사회진흥원)의 디지털 사업 사후 검증 체계",
    },
]

# ============================================================
# MMSP 공식 채널 (Day 6 이후 후속용)
# ============================================================
MMSP_CONTACTS = {
    "main_email": "secretariat-simplification@mmsp.gov.ma",
    "phones": ["+212 5 37 67 98 15", "+212 5 37 67 98 89", "+212 5 37 67 98 90"],
    "portals": [
        ("www.mmsp.gov.ma", "디지털전환·행정개혁부 공식 사이트"),
        ("www.idarati.ma", "행정 절차·서식 국가 포털 (2,500+ 절차)"),
        ("www.chikaya.ma", "민원·고충 처리 국가 포털"),
        ("www.chafafiya.ma", "투명성·정보접근권 포털"),
        ("www.emploi-public.ma", "공공부문 채용 포털"),
    ],
    "guide_location": "MMSP 공식 사이트 'Studies and Reports' 섹션에서 다운로드 가능",
}


if __name__ == "__main__":
    print(f"MMSP 가이드 발행: {MMSP_GUIDE['published']}")
    print(f"5단계: {len(MMSP_5_STEPS)}")
    print(f"키 컨셉: {len(MMSP_GUIDE['key_concepts'])}")
    print(f"카일 4 트랙 × 5단계 매트릭스: {len(KYLE_X_MMSP_MATRIX)}")
    print(f"포털: {len(MMSP_CONTACTS['portals'])}")
