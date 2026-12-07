"""모로코 디지털 트랜스포메이션 배경 보고서 — Markdown"""
import sys
sys.path.insert(0, '/home/claude/morocco')
from digital_morocco_data import (
    LAWS, STRATEGY_2030, ANM_2025,
    KOREA_MOROCCO_PARALLELS, KYLE_TRACKS_X0_MAPPING
)

OUT = '/home/claude/morocco/모로코연수단_디지털트랜스포메이션_배경보고서.md'

md = []

# Header
md.append("# 모로코 디지털 트랜스포메이션 — 배경 보고서\n\n")
md.append("> **연수 준비 자료 · 2025-2026년 법제·전략·기관 동향 통합**\n\n")
md.append("> 국가기록원 기록관리교육센터 | 카일 (@카일의_AI_기록관리) | 2026-05-12\n\n")
md.append("> 본 보고서는 모로코 연수단(15명)의 강의·면담·자료 준비를 위해 모로코의 디지털 트랜스포메이션 법제(6종)와 Maroc Digital 2030 전략, Archives du Maroc 2025 현황을 통합 정리한 자료다. 모든 사실은 WIPO Lex · DGSSI · MMSP · OGP · ANM 공식 자료를 교차 검증했다.\n\n")
md.append("---\n\n")

# ============================================================
# Executive Summary
# ============================================================
md.append("## Executive Summary\n\n")
md.append("### 3가지 핵심 발견\n\n")

md.append("**1. 모로코는 한국의 2007년 분수령에 정확히 와 있다**\n\n")
md.append("법 69-99 (기록관리법, 2007 공포)는 한국 공공기록물법 전부개정과 같은 해에 공포됐다. 그러나 **시행령 부재로 17년간 적용이 지연**됐고, 2025년에야 ANM 원장 Latifa Mouftakir가 통합 디지털 플랫폼 + 법 개정을 동시에 추진한다고 공식 발표했다. 한국의 2007년 시점 학습 경험은 모로코에 직접 자산이 된다.\n\n")

md.append("**2. Digital X.0은 한국 디지털플랫폼정부 + AI기본법의 통합 모델**\n\n")
md.append("2025년 11월 5일 디지털전환부 위임장관 **Amal El Fallah Seghrouchni**가 발표한 Digital X.0 기본법은 **3대 축 — 데이터 거버넌스 / 디지털 ID / 상호운용성** + AI 거버넌스 + 사이버보안을 통합한다. 이는 한국이 별도 입법으로 분리한 영역(지능정보화기본법 · AI기본법 · 디지털플랫폼정부)을 단일 프레임워크로 합치는 시도다.\n\n")

md.append("**3. 카일의 4 트랙은 Digital X.0의 핵심 요구에 정확히 정합한다**\n\n")
md.append("KARDA(상호운용성) · IARNA(데이터 거버넌스) · 기록이 AI(AI 투명성) · BankForensics(신뢰서비스)는 각각 X.0의 한 축에 직접 매핑된다. 본 연수의 Day 6 카일 직강과 ADD 1:1 면담은 **단순 시연이 아니라 X.0 구현 파트너로서의 한국 위상**을 보여주는 자리다.\n\n")

md.append("### 전략적 시사점\n\n")
md.append("> 본 연수는 정보 전달이 아니라 **한국이 17년에 걸쳐 누적한 시행착오와 결실을 모로코가 1-2년 내 leapfrog하는 데 필요한 정책 자산을 전수**하는 자리다. 특히 ADD(#15 Nouria)와의 1:1 면담은 Digital X.0 입법 단계에 맞춘 협력 트랙 합의의 기회다.\n\n")
md.append("---\n\n")

# ============================================================
# Part 1. 핵심 법령 6종
# ============================================================
md.append("## Part 1. 모로코 디지털 법제 6종 핵심 정리\n\n")
md.append("> 본 6종은 모로코 디지털 거버넌스의 법적 기반을 형성한다. 연수 기간 중 강의·면담에서 이 6종 법령은 반드시 언급된다.\n\n")

md.append("### 법령 한눈에 보기\n\n")
md.append("| 법령 | 영역 | 공포 시점 | 시행 현황 | 한국 대응 입법 |\n|---|---|---|---|---|\n")
for law in LAWS:
    enforcement = law.get('enforcement', law['dahir'].split('(')[-1].rstrip(')') if '(' in law['dahir'] else law['dahir'])
    korea = law.get('korea_parallel', '—').split(' — ')[0].replace('한국 ', '').replace('한국: ', '')
    md.append(f"| **법 {law['id']}** | {law['title_ko']} | {law['dahir']} | {law.get('current_status', '—')[:40]}{'...' if len(law.get('current_status', '')) > 40 else ''} | {korea[:50]} |\n")
md.append("\n")

# 각 법령 상세
for law in LAWS:
    md.append(f"### 법령 {law['id']}: {law['title_ko']}\n\n")
    md.append(f"**공식 명칭**: *{law['title_fr']}*\n\n")
    md.append(f"**공포**: {law['dahir']}\n\n")
    if law.get('bo'):
        md.append(f"**B.O. 게재**: {law['bo']}\n\n")
    if law.get('enforcement'):
        md.append(f"**시행**: {law['enforcement']}\n\n")
    md.append(f"**적용 범위**: {law['scope']}\n\n")
    md.append(f"**한국 대응 입법**: {law['korea_parallel']}\n\n")

    md.append("**핵심 조항 / 구성 요소**\n\n")
    for art, desc in law['key_articles']:
        md.append(f"- **{art}**: {desc}\n")
    md.append("\n")

    if law.get('minister'):
        md.append(f"**소관 장관**: {law['minister']}\n\n")
    if law.get('presented'):
        md.append(f"**발표**: {law['presented']}\n\n")
    if law.get('issue'):
        md.append(f"**현재 쟁점**: {law['issue']}\n\n")
    md.append(f"**현황**: {law['current_status']}\n\n")

    md.append("**참고 자료**\n\n")
    for s in law['sources']:
        md.append(f"- {s}\n")
    md.append("\n---\n\n")

# ============================================================
# Part 2. Maroc Digital 2030 전략
# ============================================================
md.append(f"## Part 2. {STRATEGY_2030['name_fr']} 전략 ({STRATEGY_2030['name_en']})\n\n")
md.append(f"**발표**: {STRATEGY_2030['released']}\n\n")
md.append(f"**주관**: {STRATEGY_2030['ministry']}\n\n")
md.append(f"**위임장관**: {STRATEGY_2030['minister']}\n\n")
md.append(f"**비전 (공식)**: « {STRATEGY_2030['tagline']} »\n\n")
md.append("**구조**: 2개 전략축 + 3개 가속기 + 2개 횡적 레버\n\n")
md.append("---\n\n")

md.append("### 전략축 (Strategic Axes)\n\n")
for axis in STRATEGY_2030['axes']:
    md.append(f"#### Axis {axis['num']}: {axis['title_en']}\n\n")
    md.append(f"**한국어**: {axis['title_ko']}\n\n")
    md.append(f"**비전**: {axis['vision']}\n\n")

    md.append("**핵심 KPI**\n\n")
    md.append("| 지표 | 2022 | 2026 | 2030 |\n|---|---|---|---|\n")
    for kpi in axis['targets_kpi']:
        md.append(f"| **{kpi[0]}** | {kpi[1]} | {kpi[2]} | {kpi[3]} |\n")
    md.append("\n")

    if axis.get('levers'):
        md.append("**전환 레버 (Levers for Transformation)**\n\n")
        for lever in axis['levers']:
            md.append(f"- {lever}\n")
        md.append("\n")

    if axis.get('sub_pillars'):
        md.append("**하위 기둥 (Sub-pillars)**\n\n")
        for name, desc in axis['sub_pillars']:
            md.append(f"- **{name}**: {desc}\n")
        md.append("\n")
    md.append("---\n\n")

md.append("### 가속기 (Accelerators)\n\n")
for acc in STRATEGY_2030['accelerators']:
    md.append(f"#### Accelerator {acc['num']}: {acc['title']}\n\n")

    if acc.get('kpi'):
        md.append("**KPI**\n\n")
        md.append("| 지표 | 2022 | 2026 | 2030 |\n|---|---|---|---|\n")
        for kpi in acc['kpi']:
            md.append(f"| **{kpi[0]}** | {kpi[1]} | {kpi[2]} | {kpi[3]} |\n")
        md.append("\n")

    if acc.get('key_points'):
        md.append("**핵심 요소**\n\n")
        for p in acc['key_points']:
            md.append(f"- {p}\n")
        md.append("\n")

    if acc.get('milestone'):
        md.append(f"**최근 이정표**: {acc['milestone']}\n\n")
    md.append("---\n\n")

md.append("### 횡적 레버 (Transversal Levers)\n\n")
for name, desc in STRATEGY_2030['transversal_levers']:
    md.append(f"- **{name}**: {desc}\n")
md.append("\n---\n\n")

# ============================================================
# Part 3. Archives du Maroc 2025
# ============================================================
md.append("## Part 3. Archives du Maroc 2025 현황\n\n")
md.append(f"**원장**: {ANM_2025['director']} ({ANM_2025['title']})\n\n")
md.append(f"**최근 인터뷰**: {ANM_2025['interview_date']}\n\n")
md.append("### 2025년 공식 발표 6대 추진 사항\n\n")
for i, ann in enumerate(ANM_2025['announcements'], 1):
    md.append(f"{i}. {ann}\n")
md.append("\n")

md.append("### 기관 배경\n\n")
for c in ANM_2025['context']:
    md.append(f"- {c}\n")
md.append("\n")

md.append("### 강사·면담 시 활용 포인트\n\n")
md.append("- **#15 Nouria(ADD)와의 면담에서**: ANM 원장이 \"기록관리 시스템의 국제 표준 준수 통합 디지털 플랫폼 구축 중\"이라고 한 발언을 한국 NAK의 CAMS 모델과 직접 비교 가능\n")
md.append("- **#7 Mohammed(법 개정 추진)와의 응대에서**: 본인 부처의 법 69-99 개정이 ANM 본부의 추진과 동기화되고 있음을 인지시키고, 한국의 2007 전부개정 시행착오를 직접 참고하도록 제안\n")
md.append("- **#11 Laila(시스템 설계)와의 응대에서**: 통합 플랫폼 구축 단계라는 점을 활용해 한국 SAE/CAMS 아키텍처 사례를 직접 비교 분석 가능\n\n")
md.append("---\n\n")

# ============================================================
# Part 4. 한국-모로코 시점 비교
# ============================================================
md.append("## Part 4. 한국 - 모로코 디지털 거버넌스 타임라인\n\n")
md.append("> 양국의 디지털 거버넌스 입법·실행 시점을 비교한 결과, 모로코는 한국의 약 5-10년 후행을 따라가되 일부 영역(개인정보·전자거래)에서는 거의 동시 진행 중이다.\n\n")
md.append("| 연도 | 한국 | 모로코 |\n|---|---|---|\n")
for year, kr, ma in KOREA_MOROCCO_PARALLELS:
    md.append(f"| **{year}** | {kr} | {ma} |\n")
md.append("\n")

md.append("### 핵심 시사점\n\n")
md.append("- **2007년 동기**: 두 나라가 같은 해 기록관리법 분수령을 맞이했음. 한국은 시행령 동시 통과로 17년 빨리 정착했고, 모로코는 지금 그 격차를 좁히는 중.\n")
md.append("- **모로코의 강점**: 개인정보보호법(2009)이 한국(2011)보다 2년 빠름. GDPR 이전 모델이지만 일찍 토대 마련.\n")
md.append("- **2025년 수렴**: Digital X.0(모로코)과 디지털플랫폼정부(한국)이 같은 시기에 가동. 양자 협력의 골든 윈도우.\n\n")
md.append("---\n\n")

# ============================================================
# Part 5. 카일 4 트랙 - Digital X.0 매핑
# ============================================================
md.append("## Part 5. 카일 4 프로젝트 - Digital X.0 정합성 매핑\n\n")
md.append("> Day 6 카일 직강의 4개 프로젝트는 단순 시연이 아니라 Digital X.0의 핵심 요구사항에 직접 응답하는 솔루션이다.\n\n")

md.append("| 카일 프로젝트 | Digital X.0 축 | 정합성 근거 | 모로코 적용 목표 |\n|---|---|---|---|\n")
for t in KYLE_TRACKS_X0_MAPPING:
    md.append(f"| **{t['track']}** | {t['x0_pillar']} | {t['rationale']} | {t['morocco_target']} |\n")
md.append("\n")

md.append("### Day 6 ADD 1:1 면담 60분 어젠다 — 갱신본\n\n")
md.append("| 시간 | 주제 | 비고 |\n|---|---|---|\n")
md.append("| 00-05 | 인사 + ANM 원장 Mouftakir 최근 발표 인용으로 도입 | 본 보고서 Part 3 활용 |\n")
md.append("| 05-15 | Digital X.0 3대 축에 한국 NAK 25년 경험 매핑 | 한국 발전사 4단계 → X.0 단축 가능 영역 |\n")
md.append("| 15-30 | 카일 4 트랙을 X.0 축별로 1개씩 소개 (각 3분) | 본 보고서 Part 5 표 그대로 사용 |\n")
md.append("| 30-40 | ADD 측 우선순위 청취 — 어느 축이 가장 시급한가 | 데이터·ID·상호운용성·AI 거버넌스 중 택일 |\n")
md.append("| 40-50 | 6개월 단기 협력 합의안 도출 | 양측 컨택 + 화상 워크숍 일정 |\n")
md.append("| 50-55 | NAK 국제협력 부서 연결 약속 + MOU 단초 합의 | 카운터파트 지명 |\n")
md.append("| 55-60 | Mouftakir 원장과의 사후 컨택 합의 | 본부 차원 양해각서 가능성 |\n\n")
md.append("---\n\n")

# ============================================================
# Part 6. 강사·운영진 권장 액션
# ============================================================
md.append("## Part 6. 강사·운영진 권장 액션\n\n")

md.append("### 강의 준비\n\n")
md.append("- [ ] Day 2 Module 3 (NAK 발전사)에서 **한-모 시점 비교 슬라이드 1매** 추가 — 본 보고서 Part 4 표 활용\n")
md.append("- [ ] Day 5 Module 9 (예산·재무)에서 **법 55-19의 'silence vaut accord' 원칙** 언급 — 한국 행정절차법 30일 처리와 비교\n")
md.append("- [ ] Day 5 Module 11 (열람 vs. 개인정보)에서 **법 09-08 + 법 31-13** 직접 참조 — 한국 개보법·정보공개법과 교차 비교\n")
md.append("- [ ] Day 6 Module 13 (카일 직강) 도입부 5분에 **Digital X.0 3대 축** 화면 띄우고 4 트랙을 매핑하는 내러티브로 시작\n")
md.append("- [ ] Day 7 라운드테이블에서 **법 69-99 시행령 부재 이슈**를 토론 주제로 — \"모로코가 시행령에서 어떤 우선순위를 잡아야 하는가\"\n\n")

md.append("### 자료 보강\n\n")
md.append("- [ ] **8종 산출물 패키지**에 본 보고서를 9번째 산출물로 추가 (영문·불어 요약본 1페이지씩)\n")
md.append("- [ ] **법 69-99 영문 발췌** + 한국 공공기록물법 영문본 비교 1페이지\n")
md.append("- [ ] **Digital X.0 발표 자료** (En Fallah Seghrouchni 장관 발표 슬라이드) 카일 노트북에 사전 다운로드\n")
md.append("- [ ] **IDARATI 포털** 시연용 책갈피 추가 (`https://www.idarati.ma`)\n")
md.append("- [ ] **ANM Mouftakir 원장 인터뷰** (lebrief.ma 2025-12) 출력 1매\n\n")

md.append("### 면담 사전 준비\n\n")
md.append("- [ ] **#15 Nouria(ADD)**: Day 6 1:1 면담 어젠다(본 보고서 Part 5)를 NAK 측 동석자에게 사전 공유\n")
md.append("- [ ] **#7 Mohammed**: 본인이 추진 중인 법 69-99 개정안의 영문본을 사전 입수 시도 — 모로코 의회 또는 ANM 공식 채널\n")
md.append("- [ ] **#11 Laila**: 모로코 통합 디지털 플랫폼 진척 상황을 자연스럽게 청취 — \"플랫폼 구축 일정이 어떻게 되시나요?\" 류의 열린 질문\n\n")

md.append("---\n\n")

md.append("## 부록: 검증 출처 목록\n\n")
md.append("본 보고서의 모든 사실은 다음 공식 출처에서 교차 검증됨 (2025-2026 기준).\n\n")
md.append("**모로코 정부 공식 출처**\n\n")
md.append("- WIPO Lex: https://www.wipo.int/wipolex/en/legislation/details/13803 (법 69-99 공식 텍스트)\n")
md.append("- DGSSI (정보시스템보안총국): https://www.dgssi.gov.ma (법 43-20, 법 09-08)\n")
md.append("- MMSP (디지털전환·행정개혁부): https://www.mmsp.gov.ma (법 55-19, IDARATI, Maroc Digital 2030)\n")
md.append("- Archives du Maroc: https://www.archivesdumaroc.ma\n")
md.append("- CNDP (개인정보보호위원회): https://www.cndp.ma\n\n")
md.append("**국제 모니터링**\n\n")
md.append("- Open Government Partnership Morocco: https://www.opengovpartnership.org/members/morocco/\n")
md.append("- Regulations.AI Morocco: https://regulations.ai/regulations/morocco-2025-digital-x0-framework\n\n")
md.append("**언론·분석**\n\n")
md.append("- Ecofin Agency (2025-11-05): Morocco advances with Digital X.0 law\n")
md.append("- iAfrica (2025-11-07): Morocco unveils Digital X.0 law\n")
md.append("- lebrief.ma (2025-12-01): Archives du Maroc Director interview\n")
md.append("- CADE (2025-11): Morocco introduces Digital X.0\n\n")

md.append("---\n\n")
md.append("**Soli Deo Gloria.**\n")

with open(OUT, 'w', encoding='utf-8') as f:
    f.write("".join(md))

print(f"Saved: {OUT}")
print(f"Size: {len(open(OUT, encoding='utf-8').read())} chars")
