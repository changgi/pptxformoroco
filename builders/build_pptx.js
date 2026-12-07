// 모로코 연수단 사전 질문 종합 분석 — 발표용 PPTX
// 컬러 팔레트: Midnight Executive (Navy 주조 + 골드 액센트)
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const {
  FaUsers, FaGlobeAfrica, FaChartBar, FaQuestionCircle,
  FaCheckCircle, FaExclamationTriangle, FaHandshake,
  FaCogs, FaUniversity, FaBookOpen, FaPalette,
  FaUserMd, FaCommentDots, FaLightbulb, FaArrowRight, FaStar,
  FaBalanceScale, FaMicroscope, FaBrain, FaRoute
} = require('react-icons/fa');

// === Color palette: Midnight Executive ===
const NAVY = '1E2761';
const ICE  = 'CADCFC';
const WHITE = 'FFFFFF';
const GOLD = 'D4A017';
const RED  = 'B71C1C';
const DARK = '0B1335';
const MUTED = '8893B8';
const LIGHT_BG = 'F4F6FB';
const GREEN_CHIP = '2E7D32';

// === Icon helper ===
function renderIconSvg(IconComponent, color = '#000000', size = 256) {
  return ReactDOMServer.renderToStaticMarkup(
    React.createElement(IconComponent, { color, size: String(size) })
  );
}
async function iconPng(IconComponent, color, size = 256) {
  const svg = renderIconSvg(IconComponent, color, size);
  const buf = await sharp(Buffer.from(svg)).png().toBuffer();
  return 'image/png;base64,' + buf.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_WIDE';   // 13.3 x 7.5
  pres.author = '카일';
  pres.title = '모로코 연수단 사전 질문 종합 분석';

  const W = 13.3, H = 7.5;

  // 자주 쓰는 아이콘 미리 로드
  const icons = {
    users:   await iconPng(FaUsers, '#FFFFFF', 256),
    usersGold: await iconPng(FaUsers, '#D4A017', 256),
    globe:   await iconPng(FaGlobeAfrica, '#D4A017', 256),
    chart:   await iconPng(FaChartBar, '#D4A017', 256),
    question:await iconPng(FaQuestionCircle, '#D4A017', 256),
    check:   await iconPng(FaCheckCircle, '#2E7D32', 256),
    warn:    await iconPng(FaExclamationTriangle, '#B71C1C', 256),
    hands:   await iconPng(FaHandshake, '#D4A017', 256),
    cogs:    await iconPng(FaCogs, '#D4A017', 256),
    uni:     await iconPng(FaUniversity, '#D4A017', 256),
    book:    await iconPng(FaBookOpen, '#D4A017', 256),
    palette: await iconPng(FaPalette, '#D4A017', 256),
    med:     await iconPng(FaUserMd, '#B71C1C', 256),
    comment: await iconPng(FaCommentDots, '#D4A017', 256),
    bulb:    await iconPng(FaLightbulb, '#D4A017', 256),
    arrow:   await iconPng(FaArrowRight, '#D4A017', 256),
    star:    await iconPng(FaStar, '#D4A017', 256),
    balance: await iconPng(FaBalanceScale, '#D4A017', 256),
    micro:   await iconPng(FaMicroscope, '#D4A017', 256),
    brain:   await iconPng(FaBrain, '#D4A017', 256),
    route:   await iconPng(FaRoute, '#D4A017', 256),
  };

  // === Footer helper for content slides ===
  function addFooter(slide, pageNum, totalPages) {
    slide.addText('모로코 연수단 사전 질문 종합 분석', {
      x: 0.5, y: H - 0.45, w: 8, h: 0.3,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, margin: 0,
    });
    slide.addText(`${pageNum} / ${totalPages}`, {
      x: W - 1.5, y: H - 0.45, w: 1, h: 0.3,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, align: 'right', margin: 0,
    });
  }

  // === Title (h2-style) helper ===
  function addPageTitle(slide, text, opts = {}) {
    slide.addText(text, {
      x: 0.5, y: 0.4, w: W - 1, h: 0.7,
      fontSize: 28, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      ...opts,
    });
    // 액센트 점 (제목 옆)
    slide.addShape(pres.shapes.OVAL, {
      x: 0.5, y: 1.05, w: 0.14, h: 0.14,
      fill: { color: GOLD }, line: { color: GOLD, width: 0 },
    });
  }

  const TOTAL = 18;
  let pg = 0;

  // ============================================================
  // Slide 1: Cover
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };

    // 배경 액센트 (좌측 두꺼운 골드 띠)
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0, y: 0, w: 0.25, h: H,
      fill: { color: GOLD }, line: { color: GOLD, width: 0 },
    });
    // 우상단 옅은 원 모티프
    s.addShape(pres.shapes.OVAL, {
      x: W - 2.5, y: -1.5, w: 4, h: 4,
      fill: { color: ICE, transparency: 80 }, line: { width: 0 },
    });
    s.addShape(pres.shapes.OVAL, {
      x: W - 1.2, y: 0.6, w: 1.6, h: 1.6,
      fill: { color: GOLD, transparency: 70 }, line: { width: 0 },
    });

    // 라벨
    s.addText('국가기록원 기록관리교육센터', {
      x: 0.9, y: 1.0, w: 10, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('Pre-Training Questionnaire Analysis', {
      x: 0.9, y: 1.4, w: 10, h: 0.4,
      fontSize: 13, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });

    // 메인 타이틀
    s.addText('모로코 국가기록원 연수단', {
      x: 0.9, y: 2.2, w: 11, h: 0.7,
      fontSize: 32, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('사전 질문 종합 분석', {
      x: 0.9, y: 2.95, w: 11, h: 1.1,
      fontSize: 54, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });

    // 부제
    s.addText('연수생 15명 · 사전 설문 응답 15건 · 4영역 다층 분석', {
      x: 0.9, y: 4.3, w: 11, h: 0.4,
      fontSize: 16, fontFace: 'Malgun Gothic', color: MUTED, margin: 0,
    });

    // 메타 칩 (3개)
    const meta = [
      { label: '연수생', value: '15명', x: 0.9 },
      { label: '분석 응답', value: '15건', x: 3.2 },
      { label: '주제 클러스터', value: '15개', x: 5.5 },
    ];
    meta.forEach(m => {
      s.addShape(pres.shapes.RECTANGLE, {
        x: m.x, y: 5.1, w: 2.0, h: 0.9,
        fill: { color: DARK }, line: { color: GOLD, width: 1.5 },
      });
      s.addText(m.value, {
        x: m.x, y: 5.15, w: 2.0, h: 0.5,
        fontSize: 24, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', margin: 0,
      });
      s.addText(m.label, {
        x: m.x, y: 5.6, w: 2.0, h: 0.3,
        fontSize: 10, fontFace: 'Malgun Gothic', color: ICE, align: 'center', margin: 0,
      });
    });

    // 하단 메타
    s.addText('카일 (@카일의_AI_기록관리)  |  2026-05-12  |  강사·운영진 회람용', {
      x: 0.9, y: 6.7, w: 11, h: 0.3,
      fontSize: 11, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });
    s.addText('Soli Deo Gloria.', {
      x: 0.9, y: 7.0, w: 11, h: 0.3,
      fontSize: 10, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });
  }

  // ============================================================
  // Slide 2: Agenda
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, 'Agenda');

    const sections = [
      { num: '00', title: 'Executive Summary',          desc: '3대 메가 트렌드와 전략적 함의' },
      { num: '01', title: 'Q1 분석 — 연수 목표',         desc: '키워드 빈도 + 4가지 동기 유형' },
      { num: '02', title: 'Q2 분석 — 한국에 묻는 것',    desc: '빈도×강도 매트릭스 + 부서별 패턴' },
      { num: '03', title: '교차 분석',                  desc: '일관형 vs. 분기형 + 숨겨진 우선순위' },
      { num: '04', title: '연수 설계 권장',              desc: '시수 배분 + 8종 산출물 + 의전' },
      { num: '05', title: '전략적 의미',                desc: '한–모 협력의 정책적 출발점' },
    ];

    sections.forEach((sec, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = 0.7 + col * 6.1;
      const y = 1.6 + row * 1.65;

      // 번호 박스
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 1.1, h: 1.4,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(sec.num, {
        x, y: y + 0.35, w: 1.1, h: 0.7,
        fontSize: 32, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', margin: 0,
      });

      // 타이틀 + 설명
      s.addText(sec.title, {
        x: x + 1.3, y: y + 0.15, w: 4.6, h: 0.5,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(sec.desc, {
        x: x + 1.3, y: y + 0.75, w: 4.6, h: 0.5,
        fontSize: 12, fontFace: 'Malgun Gothic', color: MUTED, margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 3: Executive Summary — 3 Mega Trends
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '00. Executive Summary — 3대 메가 트렌드');

    s.addText('모로코 기록관리 현장이 마주한 정책 전환 시점이 응답 전체를 가로지른다', {
      x: 0.5, y: 1.3, w: W - 1, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    const trends = [
      {
        icon: icons.cogs, num: '1',
        title: '디지털 전환의 임계점',
        desc: '200만 건 디지털화 + 정보시스템 구축 + 법 69.99 개정 진행 중',
        tag: '한국의 2005~2010년과 정확히 겹침',
      },
      {
        icon: icons.balance, num: '2',
        title: '거버넌스 모델 선택의 시급성',
        desc: '내부 vs. 위탁 / 분산 vs. 중앙 / 모델 선택 배경 명시적 질문',
        tag: '단순 기술 학습이 아닌 "국가 모델 벤치마킹"',
      },
      {
        icon: icons.usersGold, num: '3',
        title: '부서별 분화된 관심사',
        desc: 'Budget 4명 → 예산·보안 / Collection 6명 → 복원·SAE / ADD → 거버넌스',
        tag: '단일 트랙으로 만족 불가한 다층 청중',
      },
    ];

    trends.forEach((t, i) => {
      const x = 0.5 + i * 4.15;
      const y = 1.9;
      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 3.95, h: 4.2,
        fill: { color: LIGHT_BG }, line: { color: ICE, width: 1 },
      });
      // 좌측 골드 액센트
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 0.1, h: 4.2,
        fill: { color: GOLD }, line: { width: 0 },
      });

      // 아이콘 + 번호 영역
      s.addImage({ data: t.icon, x: x + 0.4, y: y + 0.4, w: 0.7, h: 0.7 });
      s.addText(t.num, {
        x: x + 3.0, y: y + 0.3, w: 0.8, h: 1.0,
        fontSize: 56, fontFace: 'Georgia', bold: true, color: ICE, align: 'right', margin: 0,
      });

      // 타이틀
      s.addText(t.title, {
        x: x + 0.4, y: y + 1.4, w: 3.4, h: 0.7,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });

      // 설명
      s.addText(t.desc, {
        x: x + 0.4, y: y + 2.2, w: 3.4, h: 1.2,
        fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });

      // 태그
      s.addShape(pres.shapes.RECTANGLE, {
        x: x + 0.4, y: y + 3.45, w: 3.4, h: 0.55,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(t.tag, {
        x: x + 0.4, y: y + 3.45, w: 3.4, h: 0.55,
        fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
      });
    });

    // 핵심 인용
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: 6.4, w: 0.08, h: 0.7,
      fill: { color: GOLD }, line: { width: 0 },
    });
    s.addText('본 연수는 단순 기술 이전이 아닌 "정책 결정자–실무자 동시 교육"으로 설계되어야 한다.', {
      x: 0.75, y: 6.4, w: 12, h: 0.7,
      fontSize: 14, fontFace: 'Malgun Gothic', italic: true, color: NAVY, valign: 'middle', margin: 0,
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 4: 연수단 구성 한눈에
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '연수단 구성 한눈에');

    // 좌측: 큰 숫자 4개
    const stats = [
      { num: '15', label: '명 총원', x: 0.5, y: 1.6 },
      { num: '11', label: '명 여성', x: 0.5, y: 3.7 },
      { num: '4',  label: '명 남성', x: 3.0, y: 1.6 },
      { num: '6',  label: '명 신규', x: 3.0, y: 3.7 },
    ];
    stats.forEach(st => {
      s.addShape(pres.shapes.RECTANGLE, {
        x: st.x, y: st.y, w: 2.2, h: 1.85,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(st.num, {
        x: st.x, y: st.y + 0.2, w: 2.2, h: 1.0,
        fontSize: 60, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', margin: 0,
      });
      s.addText(st.label, {
        x: st.x, y: st.y + 1.25, w: 2.2, h: 0.5,
        fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, align: 'center', margin: 0,
      });
    });

    // 우측 상단: 부서 분포 차트
    s.addText('소속 부서 분포', {
      x: 5.6, y: 1.4, w: 7, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    s.addChart(pres.charts.BAR, [{
      name: '인원',
      labels: ['Collection & Processing', 'Budget & Accounting', 'HR Service', '기타', 'Central Admin', 'Comm & Diffusion', 'ADD (디지털개발청)'],
      values: [6, 4, 2, 1, 1, 1, 1],
    }], {
      x: 5.6, y: 1.85, w: 7.2, h: 2.8,
      barDir: 'bar',
      chartColors: [NAVY],
      chartArea: { fill: { color: WHITE } },
      catAxisLabelColor: '333333',
      valAxisLabelColor: '333333',
      catAxisLabelFontFace: 'Malgun Gothic',
      valAxisLabelFontFace: 'Malgun Gothic',
      catAxisLabelFontSize: 9,
      valAxisLabelFontSize: 9,
      valGridLine: { color: 'E2E8F0', size: 0.5 },
      catGridLine: { style: 'none' },
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelColor: NAVY,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 10,
      showLegend: false,
    });

    // 우측 하단: 참가 이력 차트
    s.addText('참가 이력', {
      x: 5.6, y: 4.85, w: 7, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    s.addChart(pres.charts.PIE, [{
      name: '참가이력',
      labels: ['신규', '1·2차 재방문', '1차 참가', '2차 참가', '다국 연수'],
      values: [6, 4, 3, 1, 1],
    }], {
      x: 5.6, y: 5.2, w: 7.2, h: 1.95,
      chartColors: [NAVY, GOLD, ICE, MUTED, '6B7CB2'],
      chartArea: { fill: { color: WHITE } },
      showLegend: true,
      legendPos: 'r',
      legendFontFace: 'Malgun Gothic',
      legendFontSize: 9,
      showPercent: true,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 9,
      dataLabelColor: WHITE,
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 5: 사전 인지 필수 사항
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '⚠ 사전 인지가 필요한 사항');

    const alerts = [
      { icon: icons.med,  title: '건강 배려 — #13 응답자 13',
        body: '2025년 5월 신장이식 수술. 식사 옵션 사전 확인, 체력 안배, 휴식실 동선 확보', color: RED },
      { icon: icons.comment, title: '언어 — 불어 응답 4명',
        body: '#1, #4, #5, #15 모두 불어 사고. 핵심 슬라이드 1~2장 불어 병기 또는 통역 동선 확정', color: NAVY },
      { icon: icons.hands, title: '재방문 인원 5명 — 기초 반복 지양',
        body: '#8 (비식별)(2022년 한국 초청 이력), #9, #10, #11, #12 → 심화·실습 중심 응대', color: NAVY },
      { icon: icons.star, title: '⭐ ADD 카운터파트 — #15 누리아',
        body: '모로코 디지털 전환의 컨트롤타워. 별도 1:1 면담 1시간 확보 — MOU 단초 가능', color: GOLD },
      { icon: icons.uni, title: '좌장 의전 — #1 (비식별)',
        body: 'Head of Service ·  · 최연장자. 환영사·만찬 좌석 배치 우선', color: NAVY },
    ];

    alerts.forEach((a, i) => {
      const y = 1.5 + i * 1.05;
      // 좌측 색띠
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 0.1, h: 0.95,
        fill: { color: a.color }, line: { width: 0 },
      });
      // 카드 본체
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.6, y, w: 12.2, h: 0.95,
        fill: { color: LIGHT_BG }, line: { color: ICE, width: 0.5 },
      });
      // 아이콘
      s.addImage({ data: a.icon, x: 0.85, y: y + 0.2, w: 0.55, h: 0.55 });
      // 타이틀
      s.addText(a.title, {
        x: 1.6, y: y + 0.12, w: 11, h: 0.4,
        fontSize: 15, fontFace: 'Malgun Gothic', bold: true, color: a.color, margin: 0,
      });
      // 본문
      s.addText(a.body, {
        x: 1.6, y: y + 0.52, w: 11, h: 0.4,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 6: Q1 키워드 빈도 차트
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '01. Q1 키워드 빈도 — 무엇을 배우고 싶은가');

    s.addText('Q1 응답 15건에서 추출한 핵심 개념 빈도', {
      x: 0.5, y: 1.3, w: 8, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    s.addChart(pres.charts.BAR, [{
      name: '등장 횟수',
      labels: [
        'knowledge / 지식 (60%)',
        'restoration / 복원 (47%)',
        'management / 관리 (47%)',
        'experience sharing (33%)',
        'digital / numérique (33%)',
        'practice / workshop (27%)',
        'collaboration (20%)',
        'preservation (20%)',
        'values / inspiration (7%)',
      ],
      values: [9, 7, 7, 5, 5, 4, 3, 3, 1],
    }], {
      x: 0.5, y: 1.8, w: 8.2, h: 5.2,
      barDir: 'bar',
      chartColors: [NAVY],
      chartArea: { fill: { color: WHITE } },
      catAxisLabelColor: '333333',
      valAxisLabelColor: '333333',
      catAxisLabelFontFace: 'Malgun Gothic',
      valAxisLabelFontFace: 'Malgun Gothic',
      catAxisLabelFontSize: 10,
      valAxisLabelFontSize: 10,
      valGridLine: { color: 'E2E8F0', size: 0.5 },
      catGridLine: { style: 'none' },
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelColor: NAVY,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 11,
      showLegend: false,
    });

    // 우측 인사이트 박스
    s.addShape(pres.shapes.RECTANGLE, {
      x: 9.0, y: 1.8, w: 3.8, h: 5.2,
      fill: { color: NAVY }, line: { width: 0 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 9.0, y: 1.8, w: 3.8, h: 0.08,
      fill: { color: GOLD }, line: { width: 0 },
    });
    s.addText('핵심 인사이트', {
      x: 9.2, y: 2.0, w: 3.4, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText([
      { text: '\"knowledge\"', options: { bold: true, color: GOLD, fontSize: 12, breakLine: true } },
      { text: '\n학습 의지 60% — 가장 보편적 동기.', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n\n복원(47%) · 관리(47%) · 디지털(33%) 비등 → 실무 3축', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n\n협력(20%) · 보존(20%) · 영감(7%)은 소수지만,', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '#15 ADD의 정책 지향 응답이 여기 숨어 있음.', options: { color: GOLD, fontSize: 11, italic: true } },
    ], {
      x: 9.2, y: 2.5, w: 3.4, h: 4.4,
      fontFace: 'Malgun Gothic', margin: 0, valign: 'top',
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 7: Q1 동기 4가지 유형
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '01. Q1 동기 4가지 유형');

    const types = [
      {
        letter: 'A', title: 'Skill-Acquisition',
        ko: '기능적 스킬 획득형',
        members: '#3 (비식별) · #6 (비식별) · #13 시함 · #14 사라',
        action: '핸즈온 워크숍 우선 배치',
        x: 0.5, y: 1.5, accent: ICE,
      },
      {
        letter: 'B', title: 'Deep-Expertise',
        ko: '전문 역량 심화형',
        members: '#7 파티 · #9 (비식별) · #10 (비식별) · #12 (비식별)',
        action: '기초 반복 지양 / 한국 특수성·고급 기법',
        x: 6.9, y: 1.5, accent: ICE,
      },
      {
        letter: 'C', title: 'Cooperation-Network',
        ko: '국제 협력·네트워킹형',
        members: '#2 (비식별) · #8 (비식별) · #12 (비식별)',
        action: '만찬·라운드테이블·연락처 교환 세션',
        x: 0.5, y: 4.4, accent: ICE,
      },
      {
        letter: 'D', title: 'Policy-Strategy ⭐',
        ko: '정책 설계·전략형 (최대 ROI)',
        members: '#4 (비식별) · #5 (비식별) · #7 파티 · #15 누리아',
        action: '정책 비교표·법령 영역본·거버넌스 다이어그램',
        x: 6.9, y: 4.4, accent: GOLD,
      },
    ];

    types.forEach(t => {
      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x: t.x, y: t.y, w: 6.0, h: 2.7,
        fill: { color: LIGHT_BG }, line: { color: t.accent, width: t.accent === GOLD ? 2.5 : 1 },
      });
      // 좌측 큰 글자
      s.addShape(pres.shapes.RECTANGLE, {
        x: t.x, y: t.y, w: 1.3, h: 2.7,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(t.letter, {
        x: t.x, y: t.y + 0.4, w: 1.3, h: 1.4,
        fontSize: 72, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', margin: 0,
      });
      s.addText('유형', {
        x: t.x, y: t.y + 1.85, w: 1.3, h: 0.4,
        fontSize: 10, fontFace: 'Malgun Gothic', color: ICE, align: 'center', margin: 0,
      });

      // 우측 내용
      s.addText(t.title, {
        x: t.x + 1.5, y: t.y + 0.2, w: 4.3, h: 0.4,
        fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
      });
      s.addText(t.ko, {
        x: t.x + 1.5, y: t.y + 0.55, w: 4.3, h: 0.5,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(t.members, {
        x: t.x + 1.5, y: t.y + 1.15, w: 4.3, h: 0.5,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
      // 액션 라벨
      s.addShape(pres.shapes.RECTANGLE, {
        x: t.x + 1.5, y: t.y + 1.85, w: 4.3, h: 0.65,
        fill: { color: t.accent === GOLD ? GOLD : NAVY }, line: { width: 0 },
      });
      s.addText('▶ ' + t.action, {
        x: t.x + 1.5, y: t.y + 1.85, w: 4.3, h: 0.65,
        fontSize: 11, fontFace: 'Malgun Gothic', bold: true,
        color: t.accent === GOLD ? NAVY : GOLD, valign: 'middle', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 8: Q2 빈도 × 강도 매트릭스 (차트)
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '02. Q2 — 주제별 인원 분포');

    s.addText('15개 주제 클러스터 · 빈도순', {
      x: 0.5, y: 1.3, w: 8, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    s.addChart(pres.charts.BAR, [{
      name: '제기 인원',
      labels: [
        '디지털 장기보존·진본성',
        '예산·재무 거버넌스',
        'NAK 발전사·정책 결정',
        '공공열람 vs. 개인정보',
        '시스템 개발: 내부 vs. 위탁',
        '모범사례 벤치마킹',
        '하이브리드 통합',
        '교육 자원·온라인 학습',
        'AI · 기술 활용',
        '기록관리 정책 수립',
        '시청각 기록 보존',
        '한국의 도전과제',
        '분산 vs. 집중',
        '모델 선택의 배경',
        'NAK 도입 어려움',
      ],
      values: [4, 4, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1],
    }], {
      x: 0.5, y: 1.8, w: 8.5, h: 5.2,
      barDir: 'bar',
      chartColors: [NAVY],
      chartArea: { fill: { color: WHITE } },
      catAxisLabelColor: '333333',
      valAxisLabelColor: '333333',
      catAxisLabelFontFace: 'Malgun Gothic',
      valAxisLabelFontFace: 'Malgun Gothic',
      catAxisLabelFontSize: 9,
      valAxisLabelFontSize: 9,
      valGridLine: { color: 'E2E8F0', size: 0.5 },
      catGridLine: { style: 'none' },
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelColor: NAVY,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 10,
      showLegend: false,
    });

    // 우측 강도 별점 가이드
    s.addShape(pres.shapes.RECTANGLE, {
      x: 9.3, y: 1.8, w: 3.5, h: 5.2,
      fill: { color: NAVY }, line: { width: 0 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 9.3, y: 1.8, w: 3.5, h: 0.08,
      fill: { color: GOLD }, line: { width: 0 },
    });
    s.addText('★★★★★ 최우선', {
      x: 9.5, y: 2.0, w: 3.2, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText([
      { text: '디지털 장기보존', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: 'NAK 발전사', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '모델 선택 배경', options: { color: ICE, fontSize: 11 } },
    ], { x: 9.5, y: 2.4, w: 3.2, h: 1.0, fontFace: 'Malgun Gothic', margin: 0 });

    s.addText('★★★★ 정책 함의', {
      x: 9.5, y: 3.5, w: 3.2, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText([
      { text: '예산·재무 거버넌스', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '공공열람 vs. 개인정보', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '내부 vs. 위탁', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: 'AI·기술', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '기록관리 정책 수립', options: { color: ICE, fontSize: 11 } },
    ], { x: 9.5, y: 3.9, w: 3.2, h: 1.5, fontFace: 'Malgun Gothic', margin: 0 });

    s.addText('★★★ 실무 구체', {
      x: 9.5, y: 5.5, w: 3.2, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText([
      { text: '하이브리드 통합', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '시청각 보존', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '한국의 도전과제', options: { color: ICE, fontSize: 11 } },
    ], { x: 9.5, y: 5.9, w: 3.2, h: 1.0, fontFace: 'Malgun Gothic', margin: 0 });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 9: 부서가 질문을 결정한다
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '02. 부서가 질문을 결정한다');

    s.addText('소속 부서와 질문 내용 사이의 강한 상관관계', {
      x: 0.5, y: 1.3, w: W - 1, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    const depts = [
      { name: 'Budget & Accounting (4명)',     focus: '예산 · 재무 · 보안',         action: '별도 30~40분 미니 세션',  who: '#3·#4·#5·#6' },
      { name: 'Collection & Processing (6명)', focus: '복원 · SAE · 디지털화',     action: '대전 견학 + 복원실 핸즈온', who: '#8·#9·#10·#11·#12·#13' },
      { name: 'HR Service (2명)',               focus: '경험 흡수 · 관망',           action: '#1 좌장, #2 중반 발화 유도', who: '#1·#2' },
      { name: 'Comm & Diffusion (1명)',         focus: 'NAK 발전사 · 정책 결정',     action: '발전사 60분 강의 + 사후 자료', who: '#7' },
      { name: 'Central Admin Archives (1명)',  focus: '내부 vs. 위탁',              action: 'GFS·CAMS 다이어그램 1매', who: '#14' },
      { name: '⭐ Digital Development Agency',   focus: '국가 모델 · 거버넌스 전체', action: '⭐ 별도 1:1 면담 1시간', who: '#15 (ADD)' },
    ];

    depts.forEach((d, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = 0.5 + col * 6.25;
      const y = 1.85 + row * 1.75;
      const isHero = d.name.startsWith('⭐');

      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 6.05, h: 1.55,
        fill: { color: isHero ? NAVY : LIGHT_BG },
        line: { color: isHero ? GOLD : ICE, width: isHero ? 2 : 1 },
      });

      // 부서명
      s.addText(d.name, {
        x: x + 0.2, y: y + 0.1, w: 4.4, h: 0.4,
        fontSize: 13, fontFace: 'Malgun Gothic', bold: true,
        color: isHero ? GOLD : NAVY, margin: 0,
      });
      // 명단
      s.addText(d.who, {
        x: x + 4.6, y: y + 0.1, w: 1.4, h: 0.4,
        fontSize: 11, fontFace: 'Malgun Gothic', italic: true,
        color: isHero ? ICE : MUTED, align: 'right', margin: 0,
      });
      // 관심사
      s.addText([
        { text: '관심: ', options: { bold: true, color: isHero ? GOLD : NAVY, fontSize: 11 } },
        { text: d.focus, options: { color: isHero ? ICE : '333333', fontSize: 11 } },
      ], { x: x + 0.2, y: y + 0.55, w: 5.7, h: 0.4, fontFace: 'Malgun Gothic', margin: 0 });
      // 응대
      s.addText([
        { text: '응대: ', options: { bold: true, color: isHero ? GOLD : NAVY, fontSize: 11 } },
        { text: d.action, options: { color: isHero ? ICE : '333333', fontSize: 11 } },
      ], { x: x + 0.2, y: y + 0.95, w: 5.7, h: 0.4, fontFace: 'Malgun Gothic', margin: 0 });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 10: 응답 언어가 보여주는 단서
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '02. 응답 언어가 보여주는 단서');

    // 좌측: 도넛 차트
    s.addText('설문 작성 언어 분포', {
      x: 0.5, y: 1.3, w: 6, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    s.addChart(pres.charts.DOUGHNUT, [{
      name: '언어',
      labels: ['English (11명)', 'Français (3명)', 'EN/FR 혼용 (1명)'],
      values: [11, 3, 1],
    }], {
      x: 0.5, y: 1.8, w: 5.5, h: 4.5,
      chartColors: [NAVY, GOLD, MUTED],
      chartArea: { fill: { color: WHITE } },
      showLegend: true,
      legendPos: 'b',
      legendFontFace: 'Malgun Gothic',
      legendFontSize: 11,
      showPercent: true,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 11,
      dataLabelColor: WHITE,
      holeSize: 60,
    });

    // 우측: 인사이트
    const insights = [
      { en: 'English (11명)', body: '문장이 짧고 실무적. 한국 측 영어 자료에 익숙해질 의향.' },
      { en: 'Français (3명)', body: '#1, #4, #5 — 문장이 길고 정교, 모국어 사고가 그대로.' },
      { en: '#15 Nouria의 영어', body: '불어식 영어 = 프랑스 행정 문어체 = 외교·정책적 사고.' },
      { en: '#11 Laila — 혼용', body: '한국 SAE는 영어로, 모로코 시스템 설계는 불어로. 자국 맥락은 불어로 더 정확.' },
    ];

    insights.forEach((ins, i) => {
      const y = 1.8 + i * 1.0;
      s.addShape(pres.shapes.RECTANGLE, {
        x: 6.7, y, w: 0.08, h: 0.85,
        fill: { color: GOLD }, line: { width: 0 },
      });
      s.addText(ins.en, {
        x: 6.9, y, w: 6.0, h: 0.35,
        fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(ins.body, {
        x: 6.9, y: y + 0.4, w: 6.0, h: 0.5,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
    });

    // 결론 박스
    s.addShape(pres.shapes.RECTANGLE, {
      x: 6.7, y: 6.0, w: 6.1, h: 1.0,
      fill: { color: NAVY }, line: { width: 0 },
    });
    s.addText('함의', {
      x: 6.9, y: 6.08, w: 5.9, h: 0.3,
      fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText('핵심 정책 슬라이드 1~2장은 불어 병기 권장 — 사고 깊이가 드러남', {
      x: 6.9, y: 6.4, w: 5.9, h: 0.55,
      fontSize: 12, fontFace: 'Malgun Gothic', color: ICE, italic: true, margin: 0,
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 11: Q1 × Q2 교차 — 일관/분기/무발화
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '03. Q1 × Q2 교차 — 일관형 vs. 분기형');

    const types = [
      {
        title: '강한 일관형',
        sub: '목표 = 질문',
        members: [
          { id: '#1', body: '시청각 보존 ↔ 시청각 보존' },
          { id: '#5', body: '보존 프로세스 ↔ 방법론·AI·균형' },
          { id: '#8', body: '국제협력+모범사례 ↔ SAE·진본성·하이브리드' },
          { id: '#15', body: '거버넌스 ↔ 모델 선택·집중/분산·구현' },
        ],
        color: NAVY,
      },
      {
        title: '분기형',
        sub: '목표는 넓고 질문은 좁다',
        members: [
          { id: '#7', body: '폭넓은 학습 ↔ 정책 결정 교훈에 집중' },
          { id: '#4', body: '기법 학습 ↔ 보안·비교에 집중' },
        ],
        color: GOLD,
      },
      {
        title: '무발화형',
        sub: '관망 — 발화 유도 필요',
        members: [
          { id: '#2', body: '풍부한 Q1 ↔ \"질문 없음\" — 중반 자유 Q&A에서 활성화' },
        ],
        color: MUTED,
      },
    ];

    types.forEach((t, i) => {
      const x = 0.5 + i * 4.27;
      // 헤더
      s.addShape(pres.shapes.RECTANGLE, {
        x, y: 1.5, w: 4.1, h: 0.9,
        fill: { color: t.color }, line: { width: 0 },
      });
      s.addText(t.title, {
        x, y: 1.55, w: 4.1, h: 0.45,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true,
        color: t.color === GOLD ? NAVY : WHITE, align: 'center', margin: 0,
      });
      s.addText(t.sub, {
        x, y: 2.0, w: 4.1, h: 0.4,
        fontSize: 11, fontFace: 'Malgun Gothic',
        color: t.color === GOLD ? NAVY : ICE, align: 'center', italic: true, margin: 0,
      });
      // 본문
      s.addShape(pres.shapes.RECTANGLE, {
        x, y: 2.4, w: 4.1, h: 4.4,
        fill: { color: LIGHT_BG }, line: { color: t.color, width: 1 },
      });
      t.members.forEach((m, j) => {
        const y = 2.6 + j * 1.0;
        s.addShape(pres.shapes.OVAL, {
          x: x + 0.2, y: y + 0.05, w: 0.5, h: 0.5,
          fill: { color: t.color }, line: { width: 0 },
        });
        s.addText(m.id, {
          x: x + 0.2, y: y + 0.05, w: 0.5, h: 0.5,
          fontSize: 11, fontFace: 'Malgun Gothic', bold: true,
          color: t.color === GOLD ? NAVY : WHITE, align: 'center', valign: 'middle', margin: 0,
        });
        s.addText(m.body, {
          x: x + 0.85, y: y + 0.05, w: 3.1, h: 0.85,
          fontSize: 10, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0,
        });
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 12: 숨겨진 우선순위 (Q2 첫 번째 질문)
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '03. 숨겨진 우선순위 — Q2 첫 번째 질문');

    s.addText('Q2의 첫 번째 질문 = 응답자의 가장 절실한 관심사', {
      x: 0.5, y: 1.3, w: W - 1, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    // 테이블
    const rows = [
      [{ text: '#', options: { bold: true, color: GOLD, fontSize: 11, fill: { color: NAVY }, align: 'center', valign: 'middle' } },
       { text: '응답자', options: { bold: true, color: GOLD, fontSize: 11, fill: { color: NAVY }, valign: 'middle' } },
       { text: '첫 번째 질문', options: { bold: true, color: GOLD, fontSize: 11, fill: { color: NAVY }, valign: 'middle' } },
       { text: '추정 \"진짜 관심사\"', options: { bold: true, color: GOLD, fontSize: 11, fill: { color: NAVY }, valign: 'middle' } }],
      ...[
        ['#1',  '(비식별)',          '오래된 시청각 보존',           '본인이 가장 어려워하는 매체'],
        ['#3',  'El Houssain',     '강의 DB 보유 여부',            '연수 후 지속 학습 채널'],
        ['#4',  'Khadija',         '재무 기록 보안',               '본인 부서의 즉시 적용 답'],
        ['#5',  'Kawtar',          '투명성 vs. 사생활 균형',       '모로코 사회의 민감 이슈'],
        ['#6',  'Khalid',          '다른 연수 프로그램 접근성',     '본 연수 이후 진로 확장'],
        ['#7',  'Mohammed',        'NAK 주요 단계·정책 결정',      '모로코 법 개정 참고'],
        ['#8',  'Loubna',          '디지털 장기보존·진본성',        '가장 전문성 있는 영역'],
        ['#9·#10','(비식별) / (비식별)',  'NAK 예산',                    '부서 공식 질의 가능성'],
        ['#11', 'Laila',           '디지털 기록 실무',             '본인 업무 즉시 적용'],
        ['#12', 'Meriem',          '한국의 main challenge',        '협력 가능성 탐색용 \"열린 질문\"'],
        ['#13', 'Siham',           'RM Policy 수립',               '신규 진입자 \"근본 원리\" 요구'],
        ['#14', 'Sara',            '시스템 개발 주체',             '모로코 ANM 현재 결정 사안'],
        ['#15', 'Nouria',          '한국의 모델 선택 배경',         'ADD 모로코 모델 설계 중'],
      ].map((r, idx) => r.map((c, ci) => ({
        text: c,
        options: {
          fontSize: 10, fontFace: 'Malgun Gothic',
          fill: { color: idx % 2 === 0 ? WHITE : LIGHT_BG },
          color: '333333', valign: 'middle',
          align: ci === 0 ? 'center' : 'left',
          bold: ci === 0,
        }
      })))
    ];

    s.addTable(rows, {
      x: 0.5, y: 1.85, w: 12.3,
      colW: [1.0, 1.8, 4.5, 5.0],
      rowH: 0.35,
      border: { pt: 0.5, color: 'D9D9D9' },
      fontFace: 'Malgun Gothic',
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 13: 시간 배분 권장
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '04. 연수 시간 배분 권장');

    s.addText('총 시수 100% 기준 — 응답 분포에서 도출한 비중', {
      x: 0.5, y: 1.3, w: 8, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    s.addChart(pres.charts.PIE, [{
      name: '시간 배분',
      labels: [
        '디지털 기록관리 (25%)',
        '복원 실습+견학 (20%)',
        '한국 발전사·정책 (15%)',
        '예산·재무 미니세션 (10%)',
        'AI·기술 (카일) (10%)',
        '정책·법제·열람 (10%)',
        '자유 토론·네트워킹 (10%)',
      ],
      values: [25, 20, 15, 10, 10, 10, 10],
    }], {
      x: 0.3, y: 1.8, w: 6.8, h: 5.4,
      chartColors: [NAVY, GOLD, '1A4D8C', '6B7CB2', 'A89058', ICE, MUTED],
      chartArea: { fill: { color: WHITE } },
      showLegend: true,
      legendPos: 'b',
      legendFontFace: 'Malgun Gothic',
      legendFontSize: 9,
      showPercent: false,
      showValue: true,
      dataLabelFontFace: 'Malgun Gothic',
      dataLabelFontSize: 10,
      dataLabelColor: WHITE,
    });

    // 우측 근거표
    s.addText('비중 근거', {
      x: 7.5, y: 1.85, w: 5.3, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    const reasons = [
      { p: '25%', m: '디지털 기록관리', r: '4명 강한 질문 + 모로코 진행 프로젝트' },
      { p: '20%', m: '복원 실습',      r: '6명 명시 요구 + 재방문자 다수' },
      { p: '15%', m: '한국 발전사',    r: '★★★★★급 전략 질문' },
      { p: '10%', m: '예산·재무',      r: '부서 4명 집중' },
      { p: '10%', m: 'AI·기술',        r: '모로코 디지털 전환 직결' },
      { p: '10%', m: '정책·법제',      r: '모로코 법 69.99 개정' },
      { p: '10%', m: '자유 토론',      r: '협력 지향 + #2 발화 유도' },
    ];
    reasons.forEach((rs, i) => {
      const y = 2.35 + i * 0.65;
      s.addShape(pres.shapes.RECTANGLE, {
        x: 7.5, y, w: 0.85, h: 0.55,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(rs.p, {
        x: 7.5, y, w: 0.85, h: 0.55,
        fontSize: 14, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
      });
      s.addText(rs.m, {
        x: 8.45, y, w: 1.8, h: 0.55,
        fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0,
      });
      s.addText(rs.r, {
        x: 10.3, y, w: 2.6, h: 0.55,
        fontSize: 10, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 14: 8종 산출물 패키지
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '04. 연수단에 줄 8종 산출물');

    s.addText('"가져갈 수 있는 것" — 응답 분석에서 도출한 핵심 자료 패키지', {
      x: 0.5, y: 1.3, w: W - 1, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    const items = [
      { n: '①', icon: icons.book,    title: 'NAK 발전사 요약 (영/불 10p)',     req: '#7·#15' },
      { n: '②', icon: icons.balance, title: '공공기록물법 핵심 조항 영문',     req: '#5·#7' },
      { n: '③', icon: icons.cogs,    title: 'SAE/CAMS 아키텍처 다이어그램',    req: '#8·#11·#13' },
      { n: '④', icon: icons.chart,   title: 'NAK 예산서 영문 샘플',           req: '#4·#5·#9·#10' },
      { n: '⑤', icon: icons.palette, title: 'RM Policy 한국 템플릿+영문',      req: '#13' },
      { n: '⑥', icon: icons.route,   title: '시스템 개발 거버넌스 1매',        req: '#14·#15' },
      { n: '⑦', icon: icons.globe,   title: '온라인 학습 자원 링크 모음',      req: '#3·#6' },
      { n: '⑧', icon: icons.brain,   title: 'AI 활용 데모 (카일 프로젝트)',    req: '#5' },
    ];

    items.forEach((it, i) => {
      const row = Math.floor(i / 4);
      const col = i % 4;
      const x = 0.5 + col * 3.13;
      const y = 1.9 + row * 2.5;

      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 2.98, h: 2.3,
        fill: { color: LIGHT_BG }, line: { color: ICE, width: 1 },
      });
      // 번호 좌상단
      s.addText(it.n, {
        x: x + 0.2, y: y + 0.1, w: 0.8, h: 0.5,
        fontSize: 24, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0,
      });
      // 아이콘
      s.addImage({ data: it.icon, x: x + 2.05, y: y + 0.2, w: 0.7, h: 0.7 });
      // 타이틀
      s.addText(it.title, {
        x: x + 0.2, y: y + 1.0, w: 2.6, h: 0.85,
        fontSize: 12, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'top', margin: 0,
      });
      // 요청자
      s.addShape(pres.shapes.RECTANGLE, {
        x: x + 0.2, y: y + 1.85, w: 2.6, h: 0.35,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText('요청: ' + it.req, {
        x: x + 0.2, y: y + 1.85, w: 2.6, h: 0.35,
        fontSize: 10, fontFace: 'Malgun Gothic', color: GOLD, align: 'center', valign: 'middle', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 15: 의전·예우 체크리스트
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '04. 의전 · 예우 체크리스트');

    const items = [
      { icon: icons.uni,    head: '좌장',             body: '#1 (비식별) (Head of Service, , 최연장자) — 환영사·만찬 좌석' },
      { icon: icons.star,   head: '⭐ 별도 1:1 면담',  body: '#15 응답자 15 (ADD) — 한국 NAK 부장급 + 카일 동석. MOU 단초 가능', red: true },
      { icon: icons.hands,  head: '재방문 환영',      body: '#8 (비식별)(2022 한국 초청), #9·#10·#11·#12 (1·2차 참가)' },
      { icon: icons.med,    head: '⚠ 건강 배려',      body: '#13 응답자 13 — 2025.5. 신장이식. 식사·체력·휴식 동선 사전 확인', red: true },
      { icon: icons.comment, head: '언어 배려',        body: '불어 4명 (#1, #4, #5, #15) — 핵심 슬라이드 1~2장 불어 병기 또는 통역' },
      { icon: icons.check,  head: '#2 (비식별) 발화 유도', body: '첫 회기 \"질문 없음\" → 중반 자유 Q&A 시 직접 호명 권장' },
    ];

    items.forEach((it, i) => {
      const y = 1.5 + i * 0.92;
      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 12.3, h: 0.82,
        fill: { color: it.red ? '2A0F12' : LIGHT_BG },
        line: { color: it.red ? RED : ICE, width: it.red ? 1.5 : 0.5 },
      });
      // 아이콘
      s.addImage({ data: it.icon, x: 0.8, y: y + 0.13, w: 0.55, h: 0.55 });
      // 헤드
      s.addText(it.head, {
        x: 1.55, y: y + 0.08, w: 10.8, h: 0.35,
        fontSize: 14, fontFace: 'Malgun Gothic', bold: true,
        color: it.red ? GOLD : NAVY, margin: 0,
      });
      // 바디
      s.addText(it.body, {
        x: 1.55, y: y + 0.43, w: 10.8, h: 0.4,
        fontSize: 11, fontFace: 'Malgun Gothic',
        color: it.red ? ICE : '333333', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 16: 결론 — 본 연수의 전략적 의미
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '05. 결론 — 본 연수의 전략적 의미');

    // 메인 메시지
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: 1.4, w: 12.3, h: 1.1,
      fill: { color: NAVY }, line: { width: 0 },
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: 1.4, w: 0.15, h: 1.1,
      fill: { color: GOLD }, line: { width: 0 },
    });
    s.addText('단순한 기술 이전 프로그램이 아니라', {
      x: 0.85, y: 1.5, w: 11.8, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: ICE, margin: 0,
    });
    s.addText('한–모 기록관리 협력의 정책적 출발점이 될 가능성', {
      x: 0.85, y: 1.85, w: 11.8, h: 0.55,
      fontSize: 22, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    // 근거 3가지
    const reasons = [
      { num: '01', title: '정책 카운터파트의 존재',
        body: '유형 D 4명 + #15가 ADD(디지털전환 컨트롤타워) 소속 — ADD와 NAK 두 핵심 기관 동시 접점 형성 기회' },
      { num: '02', title: '동시대적 정책 전환점',
        body: '200만 건 디지털화 + 정보시스템 구축 + 법 69.99 개정 = 한국의 2007년 공공기록물법 전부개정과 동등한 전환' },
      { num: '03', title: '장기 학습 파트너십 신호',
        body: '재방문 5명 + 다국 연수 이력자 2명 — 모로코는 한국을 장기 학습 파트너로 위치 지음. 다년 단위 협력 가능' },
    ];

    reasons.forEach((r, i) => {
      const y = 2.85 + i * 1.4;
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 1.2, h: 1.2,
        fill: { color: GOLD }, line: { width: 0 },
      });
      s.addText(r.num, {
        x: 0.5, y: y + 0.3, w: 1.2, h: 0.65,
        fontSize: 30, fontFace: 'Georgia', bold: true, color: NAVY, align: 'center', valign: 'middle', margin: 0,
      });
      s.addText(r.title, {
        x: 1.9, y: y + 0.1, w: 10.9, h: 0.45,
        fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(r.body, {
        x: 1.9, y: y + 0.6, w: 10.9, h: 0.6,
        fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 17: 카일 권장 액션 4가지
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    addPageTitle(s, '카일 권장 액션');

    const actions = [
      { num: '①', title: '사후 보고서 신설 절',
        body: '"한–모 기록관리 협력 잠재 트랙" 절을 본 연수 사후 보고서에 별도 추가' },
      { num: '②', title: 'ADD 면담 결과 공유',
        body: 'NAK 국제협력 담당 부서로 즉시 공유 — MOU·기관 협력 단초 활용' },
      { num: '③', title: '법 69.99 영문본 사전 입수',
        body: '모로코 법 개정안 영문본을 강의 자료에 사전 반영 — 즉응성 확보' },
      { num: '④', title: 'IARNA / KARDA 영문 1매',
        body: '@카일의_AI_기록관리 채널 + AI 프로젝트를 1페이지로 정리해 #5·#15에 전달' },
    ];

    actions.forEach((a, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = 0.5 + col * 6.25;
      const y = 1.5 + row * 2.45;

      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 6.05, h: 2.25,
        fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1.5 },
      });
      // 좌측 번호
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 1.3, h: 2.25,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(a.num, {
        x, y: y + 0.45, w: 1.3, h: 1.3,
        fontSize: 76, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
      });
      // 본문
      s.addText(a.title, {
        x: x + 1.5, y: y + 0.35, w: 4.4, h: 0.5,
        fontSize: 17, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(a.body, {
        x: x + 1.5, y: y + 0.9, w: 4.4, h: 1.2,
        fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
    });

    // 하단 핵심 인용 (푸터와 겹치지 않도록 위로 올림)
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0.5, y: 6.65, w: 0.08, h: 0.4,
      fill: { color: GOLD }, line: { width: 0 },
    });
    s.addText('모로코는 한국의 \"기술\"이 아니라 \"기록관리 국가 모델\"을 벤치마킹하려 한다.', {
      x: 0.75, y: 6.6, w: 12, h: 0.45,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, italic: true, color: NAVY, valign: 'middle', margin: 0,
    });

    addFooter(s, pg, TOTAL);
  }

  // ============================================================
  // Slide 18: Closing
  // ============================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };

    // 골드 좌측 띠
    s.addShape(pres.shapes.RECTANGLE, {
      x: 0, y: 0, w: 0.25, h: H,
      fill: { color: GOLD }, line: { width: 0 },
    });

    // 우상단 원 모티프
    s.addShape(pres.shapes.OVAL, {
      x: W - 3, y: -1, w: 5, h: 5,
      fill: { color: ICE, transparency: 85 }, line: { width: 0 },
    });

    s.addText('Thank You', {
      x: 0.9, y: 2.4, w: 11, h: 1.5,
      fontSize: 78, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0,
    });
    s.addText('감사합니다.', {
      x: 0.9, y: 3.8, w: 11, h: 0.7,
      fontSize: 24, fontFace: 'Malgun Gothic', color: GOLD, margin: 0,
    });

    // 구분선
    s.addShape(pres.shapes.LINE, {
      x: 0.9, y: 4.8, w: 3, h: 0,
      line: { color: GOLD, width: 2 },
    });

    s.addText('국가기록원 기록관리교육센터', {
      x: 0.9, y: 5.1, w: 11, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('카일 (@카일의_AI_기록관리)  ·  2026-05-12', {
      x: 0.9, y: 5.5, w: 11, h: 0.4,
      fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });

    s.addText('Soli Deo Gloria.', {
      x: 0.9, y: 6.7, w: 11, h: 0.4,
      fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });
  }

  // ============================================================
  await pres.writeFile({ fileName: '/home/claude/morocco/모로코연수단_사전질문_종합분석.pptx' });
  console.log('Saved:', '/home/claude/morocco/모로코연수단_사전질문_종합분석.pptx');
})();
