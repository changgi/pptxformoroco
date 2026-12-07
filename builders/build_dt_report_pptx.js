// 모로코 디지털 트랜스포메이션 배경 보고서 — PPTX
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const {
  FaGavel, FaBuilding, FaShieldAlt, FaUserShield, FaFlag, FaLandmark,
  FaCogs, FaProjectDiagram, FaRobot, FaSearchPlus, FaHandshake,
  FaArrowRight, FaCheckCircle, FaExclamationTriangle, FaLightbulb,
  FaChartLine, FaUsers, FaCloud, FaWifi, FaBrain, FaUniversity,
  FaBalanceScale, FaFileSignature, FaLock, FaIdCard, FaNetworkWired,
  FaCalendarAlt, FaBookOpen, FaCommentDots
} = require('react-icons/fa');

const data = require('/home/claude/morocco/dt_report_data.json');

const NAVY = '1E2761';
const ICE = 'CADCFC';
const WHITE = 'FFFFFF';
const GOLD = 'D4A017';
const RED = 'B71C1C';
const DARK = '0B1335';
const MUTED = '8893B8';
const LIGHT_BG = 'F4F6FB';
const GREEN = '2E7D32';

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
  pres.layout = 'LAYOUT_WIDE';
  pres.author = '카일';
  pres.title = 'Morocco Digital Transformation Background Report';

  const W = 13.3, H = 7.5;

  const icons = {
    gavel: await iconPng(FaGavel, '#D4A017'),
    building: await iconPng(FaBuilding, '#D4A017'),
    shield: await iconPng(FaShieldAlt, '#D4A017'),
    userShield: await iconPng(FaUserShield, '#D4A017'),
    flag: await iconPng(FaFlag, '#D4A017'),
    landmark: await iconPng(FaLandmark, '#D4A017'),
    cogs: await iconPng(FaCogs, '#D4A017'),
    proj: await iconPng(FaProjectDiagram, '#D4A017'),
    robot: await iconPng(FaRobot, '#D4A017'),
    search: await iconPng(FaSearchPlus, '#D4A017'),
    hands: await iconPng(FaHandshake, '#D4A017'),
    arrow: await iconPng(FaArrowRight, '#D4A017'),
    check: await iconPng(FaCheckCircle, '#2E7D32'),
    warn: await iconPng(FaExclamationTriangle, '#B71C1C'),
    bulb: await iconPng(FaLightbulb, '#D4A017'),
    chart: await iconPng(FaChartLine, '#D4A017'),
    users: await iconPng(FaUsers, '#D4A017'),
    cloud: await iconPng(FaCloud, '#D4A017'),
    wifi: await iconPng(FaWifi, '#D4A017'),
    brain: await iconPng(FaBrain, '#D4A017'),
    uni: await iconPng(FaUniversity, '#D4A017'),
    bal: await iconPng(FaBalanceScale, '#D4A017'),
    sig: await iconPng(FaFileSignature, '#D4A017'),
    lock: await iconPng(FaLock, '#D4A017'),
    id: await iconPng(FaIdCard, '#D4A017'),
    net: await iconPng(FaNetworkWired, '#D4A017'),
    cal: await iconPng(FaCalendarAlt, '#D4A017'),
    book: await iconPng(FaBookOpen, '#D4A017'),
    comm: await iconPng(FaCommentDots, '#D4A017'),
  };

  const TOTAL_SLIDES = 17;
  let pg = 0;

  function addFooter(slide) {
    slide.addText('모로코 디지털 트랜스포메이션 배경 보고서 · 국가기록원 기록관리교육센터 · 카일', {
      x: 0.5, y: H - 0.4, w: 9, h: 0.25,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, margin: 0,
    });
    slide.addText(`${pg} / ${TOTAL_SLIDES}`, {
      x: W - 1.3, y: H - 0.4, w: 1, h: 0.25,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, align: 'right', margin: 0,
    });
  }

  function pageTitle(slide, title, sub) {
    slide.addText(title, {
      x: 0.5, y: 0.35, w: W - 1, h: 0.7,
      fontSize: 28, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    slide.addShape(pres.shapes.OVAL, {
      x: 0.5, y: 1.05, w: 0.13, h: 0.13,
      fill: { color: GOLD }, line: { width: 0 },
    });
    if (sub) {
      slide.addText(sub, {
        x: 0.5, y: 1.2, w: W - 1, h: 0.4,
        fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
      });
    }
  }

  // ====================================================================
  // 1. COVER
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 3, y: -1.5, w: 5, h: 5, fill: { color: ICE, transparency: 80 }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 1.5, y: 1.2, w: 1.8, h: 1.8, fill: { color: GOLD, transparency: 65 }, line: { width: 0 } });

    s.addText('모로코 국가기록원 연수단 · 강사 참고 자료', {
      x: 0.9, y: 1.0, w: 11, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('Background Report', {
      x: 0.9, y: 1.4, w: 11, h: 0.5,
      fontSize: 18, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });

    s.addText('모로코 디지털', {
      x: 0.9, y: 2.4, w: 11, h: 0.9,
      fontSize: 52, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });
    s.addText('트랜스포메이션', {
      x: 0.9, y: 3.35, w: 11, h: 0.9,
      fontSize: 52, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });
    s.addText('배경 보고서', {
      x: 0.9, y: 4.4, w: 11, h: 0.7,
      fontSize: 36, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    // 4 chips
    const chips = [
      { label: '법령 6종', desc: '69-99 · 55-19 · 43-20 · 09-08 · 31-13 · X.0', x: 0.9 },
      { label: 'Maroc Digital 2030', desc: '2축 · 3가속기 · 240,000 일자리', x: 4.0 },
      { label: 'ANM 2025', desc: 'Mouftakir 원장 · 통합 플랫폼', x: 7.1 },
      { label: '카일 4 트랙', desc: 'X.0 정합성 매핑', x: 10.2 },
    ];
    chips.forEach(c => {
      s.addShape(pres.shapes.RECTANGLE, {
        x: c.x, y: 5.5, w: 2.8, h: 1.0,
        fill: { color: DARK }, line: { color: GOLD, width: 1.5 },
      });
      s.addText(c.label, {
        x: c.x, y: 5.55, w: 2.8, h: 0.45,
        fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', margin: 0,
      });
      s.addText(c.desc, {
        x: c.x, y: 6.0, w: 2.8, h: 0.45,
        fontSize: 9, fontFace: 'Georgia', italic: true, color: ICE, align: 'center', margin: 0,
      });
    });

    s.addText('카일 (@카일의_AI_기록관리) · 국가기록원 기록관리교육센터 · 2026-05-12', {
      x: 0.9, y: 6.85, w: 11, h: 0.3,
      fontSize: 10, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });
    s.addText('Soli Deo Gloria.', {
      x: 0.9, y: 7.15, w: 11, h: 0.3,
      fontSize: 10, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });
  }

  // ====================================================================
  // 2. AGENDA
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Today\'s Briefing', '6 parts · ~25 min · 2025-2026 검증 사실관계 기반');

    const sections = [
      { num: '01', title: 'Executive Summary', desc: '3가지 핵심 발견 + 전략적 시사점' },
      { num: '02', title: 'Part 1. 법령 6종', desc: '69-99 · 55-19 · 43-20 · 09-08 · 31-13 · Digital X.0' },
      { num: '03', title: 'Part 2. Maroc Digital 2030', desc: '2 전략축 · 3 가속기 · 2 횡적 레버' },
      { num: '04', title: 'Part 3. ANM 2025', desc: 'Mouftakir 원장의 6대 추진 사항' },
      { num: '05', title: 'Part 4. 한-모 타임라인', desc: '2007 분수령 → 2025 수렴' },
      { num: '06', title: 'Part 5. 카일 4 트랙 매핑', desc: 'Digital X.0 축별 정합성 + Day 6 면담 어젠다' },
    ];

    sections.forEach((sec, i) => {
      const y = 1.85 + i * 0.85;
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 1.0, h: 0.75,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(sec.num, {
        x: 0.5, y: y + 0.1, w: 1.0, h: 0.55,
        fontSize: 22, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', margin: 0,
      });

      s.addShape(pres.shapes.RECTANGLE, {
        x: 1.55, y, w: 11.25, h: 0.75,
        fill: { color: LIGHT_BG }, line: { color: ICE, width: 0.5 },
      });
      s.addText(sec.title, {
        x: 1.8, y: y + 0.08, w: 8, h: 0.35,
        fontSize: 15, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(sec.desc, {
        x: 1.8, y: y + 0.42, w: 10.5, h: 0.32,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 3. Executive Summary - 3 findings
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Executive Summary — 3가지 핵심 발견');

    const findings = [
      {
        num: '01',
        title: '모로코는 한국의 2007년 분수령에 정확히 와 있다',
        body: '법 69-99(2007)와 한국 공공기록물법 전부개정이 같은 해. 그러나 시행령 부재로 17년 적용 지연 → 2025년 ANM 원장이 통합 디지털 플랫폼 + 법 개정 동시 추진 공식 발표.',
        accent: RED,
      },
      {
        num: '02',
        title: 'Digital X.0 = 한국 디지털플랫폼정부 + AI기본법의 통합 모델',
        body: '2025-11-05 El Fallah Seghrouchni 장관 발표. 3대 축: 데이터 거버넌스 / 디지털 ID / 상호운용성 + AI 거버넌스 + 사이버보안. 한국이 별도 입법한 영역을 단일 프레임워크로 통합.',
        accent: NAVY,
      },
      {
        num: '03',
        title: '카일의 4 트랙은 Digital X.0의 핵심 요구에 정확히 정합한다',
        body: 'KARDA(상호운용성) · IARNA(데이터 거버넌스) · 기록이 AI(AI 투명성) · BankForensics(신뢰서비스). Day 6 직강과 ADD 면담은 X.0 구현 파트너로서의 한국 위상 시연.',
        accent: GOLD,
      },
    ];

    findings.forEach((f, i) => {
      const y = 1.85 + i * 1.65;
      // 좌측 번호 박스
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 1.5, h: 1.5,
        fill: { color: f.accent }, line: { width: 0 },
      });
      s.addText(f.num, {
        x: 0.5, y: y + 0.3, w: 1.5, h: 0.9,
        fontSize: 48, fontFace: 'Georgia', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0,
      });

      // 우측 콘텐츠
      s.addShape(pres.shapes.RECTANGLE, {
        x: 2.05, y, w: 10.75, h: 1.5,
        fill: { color: LIGHT_BG }, line: { color: f.accent, width: 1.5 },
      });
      s.addText(f.title, {
        x: 2.25, y: y + 0.15, w: 10.4, h: 0.45,
        fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(f.body, {
        x: 2.25, y: y + 0.6, w: 10.4, h: 0.85,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0,
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 4. Strategic Implication (Pull Quote)
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });

    s.addText('전략적 시사점', {
      x: 0.9, y: 0.8, w: 12, h: 0.6,
      fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });

    s.addShape(pres.shapes.LINE, { x: 0.9, y: 1.5, w: 2, h: 0, line: { color: GOLD, width: 2 } });

    s.addText('본 연수는 정보 전달이 아니라', {
      x: 0.9, y: 2.2, w: 12, h: 0.55,
      fontSize: 26, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('한국이 17년에 걸쳐 누적한 시행착오와 결실을', {
      x: 0.9, y: 2.8, w: 12, h: 0.55,
      fontSize: 26, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });
    s.addText('모로코가 1-2년 내 leapfrog하는 데 필요한', {
      x: 0.9, y: 3.4, w: 12, h: 0.55,
      fontSize: 26, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });
    s.addText('정책 자산을 전수하는 자리다.', {
      x: 0.9, y: 4.0, w: 12, h: 0.65,
      fontSize: 32, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    s.addText('특히 ADD(#15 Nouria)와의 1:1 면담은', {
      x: 0.9, y: 5.3, w: 12, h: 0.5,
      fontSize: 18, fontFace: 'Malgun Gothic', italic: true, color: ICE, margin: 0,
    });
    s.addText('Digital X.0 입법 단계에 맞춘 협력 트랙 합의의 기회다.', {
      x: 0.9, y: 5.8, w: 12, h: 0.5,
      fontSize: 18, fontFace: 'Malgun Gothic', italic: true, color: ICE, margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // 5. Laws Overview (Card Grid)
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 1. 모로코 디지털 법제 6종', '6개 법령이 디지털 거버넌스의 법적 기반 형성');

    const lawCards = [
      { id: '69-99', name: '기록관리법', year: '2007', icon: icons.book, accent: RED, status: '시행령 부재 → 2025 개정 추진' },
      { id: '55-19', name: '간소화·디지털화법', year: '2020', icon: icons.cogs, accent: GREEN, status: 'IDARATI 2,700개 절차' },
      { id: '43-20', name: '전자거래 신뢰서비스법', year: '2020', icon: icons.sig, accent: GREEN, status: '2023-07 시행 / eIDAS 정렬' },
      { id: '09-08', name: '개인정보보호법', year: '2009', icon: icons.userShield, accent: GREEN, status: '한국 개보법 2년 빠름' },
      { id: '31-13', name: '정보접근권법', year: '2018', icon: icons.uni, accent: GREEN, status: '69-99와 연계 작동' },
      { id: 'X.0', name: 'Digital X.0 기본법', year: '2025 초안', icon: icons.brain, accent: GOLD, status: '정부 일반사무처 검토 중' },
    ];

    lawCards.forEach((law, i) => {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const x = 0.5 + col * 4.15;
      const y = 1.85 + row * 2.45;

      // 카드
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 4.0, h: 2.25,
        fill: { color: LIGHT_BG }, line: { color: law.accent, width: 1.5 },
      });
      // 상단 액센트
      s.addShape(pres.shapes.RECTANGLE, {
        x, y, w: 4.0, h: 0.1, fill: { color: law.accent }, line: { width: 0 },
      });

      // 법령 ID
      s.addText(`법 ${law.id}`, {
        x: x + 0.2, y: y + 0.2, w: 2.6, h: 0.45,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      // 연도
      s.addText(law.year, {
        x: x + 2.7, y: y + 0.2, w: 1.1, h: 0.45,
        fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, align: 'right', margin: 0,
      });

      // 아이콘
      s.addImage({ data: law.icon, x: x + 0.2, y: y + 0.75, w: 0.55, h: 0.55 });

      // 이름
      s.addText(law.name, {
        x: x + 0.85, y: y + 0.75, w: 3.0, h: 0.55,
        fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: '333333', valign: 'middle', margin: 0,
      });

      // 현황
      s.addShape(pres.shapes.RECTANGLE, {
        x: x + 0.2, y: y + 1.45, w: 3.6, h: 0.65,
        fill: { color: WHITE }, line: { color: 'D9D9D9', width: 0.5 },
      });
      s.addText(law.status, {
        x: x + 0.3, y: y + 1.5, w: 3.4, h: 0.55,
        fontSize: 10, fontFace: 'Malgun Gothic', italic: true, color: law.accent, valign: 'middle', margin: 0,
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 6. Law 69-99 deep dive
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, '법 69-99: 기록관리법', 'Loi n° 69-99 relative aux archives · 모로코 기록관리의 근간');

    // 좌측: 메타데이터
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 6.0, h: 4.7, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 6.0, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });

    s.addImage({ data: icons.book, x: 0.75, y: 2.1, w: 0.7, h: 0.7 });
    s.addText('Law 69-99', { x: 1.55, y: 2.1, w: 4.8, h: 0.4, fontSize: 13, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('기록관리법', { x: 1.55, y: 2.45, w: 4.8, h: 0.5, fontSize: 22, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0 });

    s.addText([
      { text: '공포: ', options: { bold: true, color: GOLD, fontSize: 11, breakLine: true } },
      { text: '\nDahir n° 1-07-167 (30 nov. 2007)', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n\nB.O. 게재: ', options: { bold: true, color: GOLD, fontSize: 11, breakLine: true } },
      { text: '\nBulletin Officiel n° 5588', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n(20 décembre 2007)', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n\n한국 대응 입법: ', options: { bold: true, color: GOLD, fontSize: 11, breakLine: true } },
      { text: '\n한국 공공기록물법(2007 전부개정)과', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n같은 해 공포', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n— 두 나라의 분수령 시점 일치', options: { color: WHITE, fontSize: 11, bold: true } },
    ], { x: 0.75, y: 3.15, w: 5.6, h: 3.3, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    // 우측: 핵심 조항
    s.addText('핵심 조항', {
      x: 6.9, y: 1.95, w: 6.0, h: 0.45,
      fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });

    const articles = [
      ['Art. 3', '공공기록물 정의 + 양도불가·시효불가'],
      ['Art. 6', '3단계: 현용·준현용·영구'],
      ['Art. 10', '평가(tri) → 영구 vs. 폐기'],
      ['Art. 11', '⭐ 전자기록 점진적 보존 명시'],
      ['Art. 16', '30년 후 자유 열람 (한국 19조와 동일)'],
      ['Art. 26', 'Archives du Maroc 설립 근거'],
    ];
    articles.forEach((a, i) => {
      const y = 2.55 + i * 0.62;
      s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y, w: 1.3, h: 0.52, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(a[0], { x: 6.9, y, w: 1.3, h: 0.52, fontSize: 12, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addShape(pres.shapes.RECTANGLE, { x: 8.25, y, w: 4.65, h: 0.52, fill: { color: LIGHT_BG }, line: { color: ICE, width: 0.5 } });
      s.addText(a[1], { x: 8.35, y, w: 4.5, h: 0.52, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
    });

    // 하단 경고 (푸터 위쪽 공간)
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.7, w: 12.3, h: 0.3, fill: { color: RED }, line: { width: 0 } });
    s.addText('⚠ 현재 쟁점: 시행령 부재로 17년 적용 지연 — 2025년 ANM 원장 Mouftakir 개정안 동시 추진 발표', {
      x: 0.7, y: 6.7, w: 12.0, h: 0.3,
      fontSize: 10, fontFace: 'Malgun Gothic', italic: true, color: WHITE, bold: true, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // 7. Digital X.0 deep dive
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Digital X.0 기본법', '2025-11-05 발표 · El Fallah Seghrouchni 장관 · Maroc Digital 2030의 법적 토대');

    // 상단 인용
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 0.9, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 0.15, h: 0.9, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('"AI 거버넌스, 데이터 주권, 디지털 서비스를 단일 프레임워크로 통합하는 모로코 최초의 시도"', {
      x: 0.8, y: 1.85, w: 12, h: 0.9,
      fontSize: 14, fontFace: 'Malgun Gothic', italic: true, color: ICE, valign: 'middle', margin: 0,
    });

    // 3 pillars
    const pillars = [
      { num: '01', title: 'Data Governance', desc: '데이터 거버넌스 — 안전·윤리·법 09-08과 정합', icon: icons.shield },
      { num: '02', title: 'Digital Identity', desc: '디지털 ID — 부문별(sectoral), 활동에 필요한 정보만', icon: icons.id },
      { num: '03', title: 'Interoperability', desc: '상호운용성 — 추적 가능한 동의 기반', icon: icons.net },
    ];
    pillars.forEach((p, i) => {
      const x = 0.5 + i * 4.15;
      const y = 3.0;
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.0, h: 2.4, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1.5 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 4.0, h: 0.6, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(p.num, { x, y, w: 4.0, h: 0.6, fontSize: 18, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });

      s.addImage({ data: p.icon, x: x + 1.65, y: y + 0.85, w: 0.7, h: 0.7 });
      s.addText(p.title, {
        x: x + 0.1, y: y + 1.65, w: 3.8, h: 0.4,
        fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', margin: 0,
      });
      s.addText(p.desc, {
        x: x + 0.2, y: y + 2.05, w: 3.6, h: 0.35,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', align: 'center', margin: 0,
      });
    });

    // 하단: 추가 영역
    s.addText('+ AI 거버넌스 (투명성·위험평가·인간 검토권) · 사이버보안 (DGSSI) · 시스템 무결성 · AI 투명성 진술 의무', {
      x: 0.5, y: 5.7, w: 12.3, h: 0.6,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
    });

    // 현황 박스
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.4, w: 12.3, h: 0.55, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
    s.addImage({ data: icons.check, x: 0.7, y: 6.5, w: 0.35, h: 0.35 });
    s.addText('현황: 정부 일반사무처(SGG) 검토 중 → 의회 심의 예정 · 2025-2026 통과 목표', {
      x: 1.15, y: 6.4, w: 11.5, h: 0.55,
      fontSize: 12, fontFace: 'Malgun Gothic', color: NAVY, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // 8. Other 4 laws compact summary
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, '나머지 4개 법령 요약', '55-19 · 43-20 · 09-08 · 31-13');

    const otherLaws = [
      {
        id: '55-19', name: '간소화·디지털화법', icon: icons.cogs,
        points: ['IDARATI 포털 (2021-04-21 출범)', '2,700개 행정 절차 카탈로그화', '"silence vaut accord" 원칙 (30/60일)', 'Articles 23-24 상호운용성 의무'],
      },
      {
        id: '43-20', name: '전자거래 신뢰서비스법', icon: icons.sig,
        points: ['eIDAS와 정렬 (EU 모델)', '3단계 서명: simple/avancée/qualifiée', 'DGSSI 인증·감독', 'Décret 2-22-687 (2023-07 시행)'],
      },
      {
        id: '09-08', name: '개인정보보호법', icon: icons.userShield,
        points: ['2009년 공포 (한국 2011 → 2년 빠름)', 'CNDP 관할', 'Décret 1-09-15 시행령', 'Digital X.0 데이터 거버넌스와 연계'],
      },
      {
        id: '31-13', name: '정보접근권법', icon: icons.uni,
        points: ['2018-02-22 시행', '시민의 행정 정보 접근권 보장', 'Commission du droit d\'accès', '법 69-99의 30년 자유 열람과 연동'],
      },
    ];

    otherLaws.forEach((law, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = 0.5 + col * 6.25;
      const y = 1.85 + row * 2.45;

      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 6.05, h: 2.25, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.5, h: 2.25, fill: { color: NAVY }, line: { width: 0 } });

      s.addText(`법 ${law.id}`, { x, y: y + 0.3, w: 1.5, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', margin: 0 });
      s.addImage({ data: law.icon, x: x + 0.4, y: y + 0.95, w: 0.7, h: 0.7 });
      s.addText(law.name, {
        x, y: y + 1.7, w: 1.5, h: 0.5,
        fontSize: 11, fontFace: 'Malgun Gothic', color: ICE, align: 'center', valign: 'top', margin: 0,
      });

      law.points.forEach((pt, j) => {
        const py = y + 0.15 + j * 0.5;
        s.addImage({ data: icons.check, x: x + 1.7, y: py + 0.1, w: 0.25, h: 0.25 });
        s.addText(pt, {
          x: x + 2.05, y: py, w: 3.9, h: 0.45,
          fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0,
        });
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 9-10. Maroc Digital 2030 — overview
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 2. Maroc Digital 2030', '2024-09 발표 · El Fallah Seghrouchni 위임장관');

    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 0.85, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 0.15, h: 0.85, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('« Make Morocco a Digital Hub to accelerate the Kingdom\'s social and economic development »', {
      x: 0.8, y: 1.85, w: 12, h: 0.85,
      fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, valign: 'middle', margin: 0,
    });

    // 구조 다이어그램
    s.addText('전략축 (2)', { x: 0.5, y: 2.95, w: 6.0, h: 0.4, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', margin: 0 });
    s.addText('가속기 (3)', { x: 6.85, y: 2.95, w: 6.0, h: 0.4, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', margin: 0 });

    // 좌: 전략축
    const axes = [
      { num: 'Axis 1', title: 'Digitalization of Public Services', sub: 'EGDI 113위 → 50위 (2030)', icon: icons.chart },
      { num: 'Axis 2', title: 'Stimulating the Digital Economy', sub: '40B MAD 수출 · 270k 일자리 (2030)', icon: icons.users },
    ];
    axes.forEach((a, i) => {
      const y = 3.4 + i * 1.55;
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 6.0, h: 1.35, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1.5 } });
      s.addText(a.num, { x: 0.7, y: y + 0.1, w: 1.5, h: 0.35, fontSize: 11, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
      s.addImage({ data: a.icon, x: 5.0, y: y + 0.4, w: 0.7, h: 0.7 });
      s.addText(a.title, { x: 0.7, y: y + 0.45, w: 4.3, h: 0.45, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(a.sub, { x: 0.7, y: y + 0.9, w: 4.3, h: 0.4, fontSize: 11, fontFace: 'Malgun Gothic', italic: true, color: '333333', margin: 0 });
    });

    // 우: 가속기
    const accs = [
      { name: 'Digital Talents', sub: '8k → 45k/년 (2030)', icon: icons.users },
      { name: 'Cloud', sub: 'Sovereign + Public · Oracle $140M', icon: icons.cloud },
      { name: 'Connectivity', sub: 'FTTH 5.6M · 5G 70%', icon: icons.wifi },
    ];
    accs.forEach((a, i) => {
      const y = 3.4 + i * 1.05;
      s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y, w: 6.0, h: 0.9, fill: { color: NAVY }, line: { width: 0 } });
      s.addImage({ data: a.icon, x: 7.0, y: y + 0.15, w: 0.55, h: 0.55 });
      s.addText(a.name, { x: 7.7, y: y + 0.1, w: 3.5, h: 0.4, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0 });
      s.addText(a.sub, { x: 7.7, y: y + 0.45, w: 5.0, h: 0.4, fontSize: 11, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    });

    // 하단: 횡적 레버
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.55, w: 12.3, h: 0.45, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('+ 횡적 레버: AI (책임 있는 운영) · Inclusive Digital Use (장애인·원격지 포함)', {
      x: 0.5, y: 6.55, w: 12.3, h: 0.45,
      fontSize: 12, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // 10. KPIs detail
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Maroc Digital 2030 — 핵심 KPI', '2022 → 2026 → 2030 진척 목표');

    const kpis = [
      { name: 'EGDI OSI 세계 순위', y22: '113위', y26: '85위', y30: '50위', accent: NAVY },
      { name: '아프리카 순위', y22: '14위', y26: '6위', y30: '1위', accent: GOLD },
      { name: '디지털 수출 (MAD)', y22: '15.8B', y26: '25B', y30: '40B', accent: GREEN },
      { name: '디지털 일자리 (총)', y22: '130,000', y26: '190,000', y30: '270,000', accent: GREEN },
      { name: '신규 일자리 (목표)', y22: '—', y26: '—', y30: '240,000', accent: GOLD },
      { name: '인재 양성 (Initial)', y22: '8,000/년', y26: '20,000/년', y30: '45,000/년', accent: NAVY },
      { name: 'FTTH 가구', y22: '1.5M', y26: '4.4M', y30: '5.6M', accent: NAVY },
      { name: '5G 인구 커버', y22: '—', y26: '25%', y30: '70%', accent: NAVY },
    ];

    // 헤더
    const cols = [0.5, 5.5, 7.7, 9.9, 12.1];
    const colW = [5.0, 2.2, 2.2, 2.2];
    const headers = ['지표', '2022', '2026', '2030'];
    headers.forEach((h, i) => {
      s.addShape(pres.shapes.RECTANGLE, { x: cols[i], y: 1.85, w: colW[i] - 0.1, h: 0.5, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(h, { x: cols[i], y: 1.85, w: colW[i] - 0.1, h: 0.5, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    });

    kpis.forEach((k, i) => {
      const y = 2.4 + i * 0.55;
      const isAlt = i % 2 === 1;
      // 지표명
      s.addShape(pres.shapes.RECTANGLE, { x: cols[0], y, w: colW[0] - 0.1, h: 0.5, fill: { color: isAlt ? LIGHT_BG : WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(k.name, { x: cols[0] + 0.15, y, w: colW[0] - 0.25, h: 0.5, fontSize: 12, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0 });

      // 2022
      s.addShape(pres.shapes.RECTANGLE, { x: cols[1], y, w: colW[1] - 0.1, h: 0.5, fill: { color: isAlt ? LIGHT_BG : WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(k.y22, { x: cols[1], y, w: colW[1] - 0.1, h: 0.5, fontSize: 12, fontFace: 'Georgia', color: MUTED, align: 'center', valign: 'middle', margin: 0 });

      // 2026
      s.addShape(pres.shapes.RECTANGLE, { x: cols[2], y, w: colW[2] - 0.1, h: 0.5, fill: { color: isAlt ? LIGHT_BG : WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(k.y26, { x: cols[2], y, w: colW[2] - 0.1, h: 0.5, fontSize: 12, fontFace: 'Georgia', color: '333333', align: 'center', valign: 'middle', margin: 0 });

      // 2030
      s.addShape(pres.shapes.RECTANGLE, { x: cols[3], y, w: colW[3] - 0.1, h: 0.5, fill: { color: k.accent }, line: { width: 0 } });
      s.addText(k.y30, { x: cols[3], y, w: colW[3] - 0.1, h: 0.5, fontSize: 13, fontFace: 'Georgia', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // 11. ANM 2025 — Mouftakir
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 3. Archives du Maroc 2025', '원장 Latifa Mouftakir · 2025-12 lebrief.ma 인터뷰');

    // 좌: 인용 박스
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 5.5, h: 5.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 5.5, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });

    s.addImage({ data: icons.building, x: 0.75, y: 2.1, w: 0.7, h: 0.7 });
    s.addText('Latifa Mouftakir', {
      x: 1.55, y: 2.1, w: 4.3, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });
    s.addText('Directrice, Archives du Maroc', {
      x: 1.55, y: 2.5, w: 4.3, h: 0.4,
      fontSize: 11, fontFace: 'Georgia', italic: true, color: ICE, margin: 0,
    });

    s.addShape(pres.shapes.LINE, { x: 0.75, y: 3.0, w: 5.0, h: 0, line: { color: GOLD, width: 1 } });

    s.addText('2025년 공식 발표', {
      x: 0.75, y: 3.15, w: 5.0, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    s.addText([
      { text: '⭐ 디지털화 본격 착수', options: { color: WHITE, bold: true, fontSize: 12, breakLine: true } },
      { text: '\n  종이 기록물 전체 처리 · 취약 자료 우선', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n⭐ 통합 디지털 플랫폼 구축', options: { color: WHITE, bold: true, fontSize: 12, breakLine: true } },
      { text: '\n  국제 표준 준수 · 데이터·개인정보 보호', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n', options: { color: ICE, fontSize: 10, breakLine: true } },
      { text: '\n⭐ 법 69-99 개정 추진', options: { color: WHITE, bold: true, fontSize: 12, breakLine: true } },
      { text: '\n  기탁자 권리 + 굿거버넌스 적응', options: { color: ICE, fontSize: 10 } },
    ], { x: 0.75, y: 3.6, w: 5.0, h: 3.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    // 우: 추가 추진사항 + 활용 포인트
    s.addText('추가 추진 사항', {
      x: 6.4, y: 1.95, w: 6.4, h: 0.45,
      fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });

    const extras = [
      '전자기록 통제·후속 관리 강화 (생산부터 보존까지)',
      '지역 기록관(archives régionales) 역할 강화',
      '공공서비스 내 기록 문화 정착 (양성 교육 + 가이드)',
    ];
    extras.forEach((e, i) => {
      const y = 2.55 + i * 0.55;
      s.addImage({ data: icons.check, x: 6.4, y: y + 0.05, w: 0.3, h: 0.3 });
      s.addText(e, {
        x: 6.85, y, w: 6.05, h: 0.5,
        fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0,
      });
    });

    // 활용 포인트
    s.addShape(pres.shapes.RECTANGLE, { x: 6.4, y: 4.5, w: 6.4, h: 2.35, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1.5 } });
    s.addText('강사·면담 활용 포인트', {
      x: 6.55, y: 4.6, w: 6.1, h: 0.4,
      fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    const tips = [
      ['#15 Nouria 면담:', '"국제 표준 통합 플랫폼" 발언 ↔ NAK CAMS'],
      ['#7 Mohammed:', '본 부처 개정과 ANM 본부 추진 동기화 인지'],
      ['#11 Laila:', '통합 플랫폼 일정 청취 — 한국 SAE 비교'],
    ];
    tips.forEach((t, i) => {
      const y = 5.05 + i * 0.55;
      s.addText(t[0], { x: 6.55, y, w: 1.85, h: 0.45, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0 });
      s.addText(t[1], { x: 8.45, y, w: 4.3, h: 0.45, fontSize: 10, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // 12. Korea-Morocco Timeline
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 4. 한국 — 모로코 디지털 거버넌스 타임라인', '2007 분수령 → 2025 수렴');

    const timeline = data.timeline;

    const colTime = 0.5, colKR = 2.0, colMA = 7.7;
    const colTimeW = 1.4, colKRW = 5.6, colMAW = 5.1;

    // 헤더
    s.addShape(pres.shapes.RECTANGLE, { x: colTime, y: 1.85, w: colTimeW, h: 0.45, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('연도', { x: colTime, y: 1.85, w: colTimeW, h: 0.45, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: colKR, y: 1.85, w: colKRW, h: 0.45, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('🇰🇷 한국', { x: colKR, y: 1.85, w: colKRW, h: 0.45, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });
    s.addShape(pres.shapes.RECTANGLE, { x: colMA, y: 1.85, w: colMAW, h: 0.45, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('🇲🇦 모로코', { x: colMA, y: 1.85, w: colMAW, h: 0.45, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: WHITE, align: 'center', valign: 'middle', margin: 0 });

    timeline.forEach((row, i) => {
      const y = 2.35 + i * 0.52;
      const year = row[0];
      const isWatershed = year === '2007' || year === '2025';
      const bgYear = isWatershed ? GOLD : (i % 2 === 1 ? LIGHT_BG : WHITE);
      const textYearColor = isWatershed ? WHITE : NAVY;
      const bg = isWatershed ? '#FFF4D6' : (i % 2 === 1 ? LIGHT_BG : WHITE);

      // 연도
      s.addShape(pres.shapes.RECTANGLE, { x: colTime, y, w: colTimeW, h: 0.5, fill: { color: bgYear }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(year, { x: colTime, y, w: colTimeW, h: 0.5, fontSize: 14, fontFace: 'Georgia', bold: true, color: textYearColor, align: 'center', valign: 'middle', margin: 0 });

      // 한국
      s.addShape(pres.shapes.RECTANGLE, { x: colKR, y, w: colKRW, h: 0.5, fill: { color: bg }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(row[1], { x: colKR + 0.1, y, w: colKRW - 0.2, h: 0.5, fontSize: 10, fontFace: 'Malgun Gothic', bold: isWatershed, color: '333333', valign: 'middle', margin: 0 });

      // 모로코
      s.addShape(pres.shapes.RECTANGLE, { x: colMA, y, w: colMAW, h: 0.5, fill: { color: bg }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(row[2], { x: colMA + 0.1, y, w: colMAW - 0.2, h: 0.5, fontSize: 10, fontFace: 'Malgun Gothic', bold: isWatershed, color: isWatershed ? RED : '333333', valign: 'middle', margin: 0 });
    });

    // 하단 시사점
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.7, w: 12.3, h: 0.4, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('핵심: 2007년 두 나라 동시 분수령 · 2025년 다시 수렴 → 양자 협력의 골든 윈도우', {
      x: 0.5, y: 6.7, w: 12.3, h: 0.4,
      fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: GOLD, align: 'center', valign: 'middle', bold: true, margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // 13. Kyle Tracks × Digital X.0 Mapping
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 5. 카일 4 트랙 × Digital X.0', '단순 시연이 아니라 X.0 핵심 요구에 정합하는 솔루션');

    data.tracks.forEach((t, i) => {
      const y = 1.85 + i * 1.2;
      const trackIcons = [icons.proj, icons.brain, icons.robot, icons.shield];

      // 카드
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 12.3, h: 1.1, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1 } });

      // 좌측 아이콘 박스
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 1.5, h: 1.1, fill: { color: NAVY }, line: { width: 0 } });
      s.addImage({ data: trackIcons[i], x: 0.85, y: y + 0.2, w: 0.8, h: 0.8 });

      // 트랙명
      s.addText(t.track, {
        x: 2.1, y: y + 0.1, w: 2.3, h: 0.45,
        fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      // X.0 축
      s.addText(t.x0_pillar, {
        x: 2.1, y: y + 0.55, w: 2.3, h: 0.5,
        fontSize: 10, fontFace: 'Georgia', italic: true, color: GOLD, valign: 'top', margin: 0,
      });

      // 화살표
      s.addImage({ data: icons.arrow, x: 4.5, y: y + 0.35, w: 0.4, h: 0.4 });

      // 정합성 근거
      s.addText(t.rationale, {
        x: 5.0, y: y + 0.1, w: 4.5, h: 0.95,
        fontSize: 10, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0,
      });

      // 화살표 2
      s.addImage({ data: icons.arrow, x: 9.6, y: y + 0.35, w: 0.4, h: 0.4 });

      // 모로코 목표
      s.addShape(pres.shapes.RECTANGLE, { x: 10.1, y: y + 0.15, w: 2.65, h: 0.85, fill: { color: WHITE }, line: { color: GREEN, width: 1 } });
      s.addText(t.morocco_target, {
        x: 10.2, y: y + 0.18, w: 2.55, h: 0.8,
        fontSize: 9, fontFace: 'Malgun Gothic', color: GREEN, bold: true, valign: 'top', margin: 0,
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 14. Day 6 ADD Meeting Agenda (Updated)
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Day 6 ADD 1:1 면담 60분 어젠다 — 갱신본', '#15 응답자 15 · ADD · MOU 단초');

    // 상단 강조
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 1.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 0.12, fill: { color: GOLD }, line: { width: 0 } });
    s.addImage({ data: icons.hands, x: 0.7, y: 2.05, w: 0.65, h: 0.65 });
    s.addText('⭐ Day 6 오찬 — ADD 카운터파트 1:1 면담 (60분)', {
      x: 1.5, y: 1.95, w: 11, h: 0.5,
      fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: GOLD, valign: 'middle', margin: 0,
    });
    s.addText('NAK 부장급 + 카일 동석 · Digital X.0 구현 협력 트랙 합의 목표', {
      x: 1.5, y: 2.45, w: 11, h: 0.4,
      fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: ICE, valign: 'middle', margin: 0,
    });

    const agenda = [
      ['00-05', '인사 + Mouftakir 원장 최근 발표 인용 도입', '본 보고서 Part 3 활용'],
      ['05-15', 'X.0 3대 축에 한국 NAK 25년 경험 매핑', '한국 발전사 4단계 → X.0 단축'],
      ['15-30', '카일 4 트랙을 X.0 축별 1개씩 소개 (각 3분)', 'Part 5 표 그대로 사용'],
      ['30-40', 'ADD 측 우선순위 청취 — 가장 시급한 축은?', '데이터·ID·상호운용성·AI 중 택'],
      ['40-50', '6개월 단기 협력 합의안 도출', '컨택 + 화상 워크숍 일정'],
      ['50-55', 'NAK 국제협력 연결 + MOU 단초 합의', '카운터파트 지명'],
      ['55-60', 'Mouftakir 원장과의 사후 컨택 합의', '본부 차원 MOU 가능성'],
    ];

    agenda.forEach((row, i) => {
      const y = 3.05 + i * 0.55;
      // 시간 박스
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 1.4, h: 0.5, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(row[0], { x: 0.5, y, w: 1.4, h: 0.5, fontSize: 12, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      // 주제
      s.addShape(pres.shapes.RECTANGLE, { x: 1.95, y, w: 7.5, h: 0.5, fill: { color: i % 2 ? LIGHT_BG : WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(row[1], { x: 2.1, y, w: 7.3, h: 0.5, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
      // 비고
      s.addShape(pres.shapes.RECTANGLE, { x: 9.5, y, w: 3.3, h: 0.5, fill: { color: i % 2 ? LIGHT_BG : WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
      s.addText(row[2], { x: 9.65, y, w: 3.1, h: 0.5, fontSize: 10, fontFace: 'Malgun Gothic', italic: true, color: MUTED, valign: 'middle', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // 15. Recommended Actions
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Part 6. 강사·운영진 권장 액션');

    // 3개 영역
    const areas = [
      {
        title: '강의 준비',
        icon: icons.book,
        items: [
          'Day 2 Module 3: 한-모 시점 비교 슬라이드 1매 추가',
          'Day 5 Module 9: 법 55-19 "silence vaut accord" 언급',
          'Day 5 Module 11: 법 09-08 + 31-13 직접 참조',
          'Day 6 카일 직강: X.0 3대 축 매핑 도입부 5분',
          'Day 7 라운드테이블: 법 69-99 시행령 우선순위 토론',
        ],
      },
      {
        title: '자료 보강',
        icon: icons.cogs,
        items: [
          '8종 산출물 패키지에 본 보고서 추가 (9번째)',
          '법 69-99 영문 발췌 + 한국법 비교 1페이지',
          'Digital X.0 발표 자료 카일 노트북 사전 다운로드',
          'IDARATI 포털 책갈피 추가 (idarati.ma)',
          'ANM Mouftakir 인터뷰 출력 1매',
        ],
      },
      {
        title: '면담 사전 준비',
        icon: icons.hands,
        items: [
          '#15 Nouria: Day 6 어젠다 NAK 측 동석자 공유',
          '#7 Mohammed: 법 69-99 개정안 영문본 입수 시도',
          '#11 Laila: 통합 디지털 플랫폼 일정 자연스럽게 청취',
        ],
      },
    ];

    areas.forEach((a, i) => {
      const x = 0.5 + i * 4.27;
      // 카드
      s.addShape(pres.shapes.RECTANGLE, { x, y: 1.85, w: 4.05, h: 5.2, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
      // 상단 타이틀 박스
      s.addShape(pres.shapes.RECTANGLE, { x, y: 1.85, w: 4.05, h: 0.85, fill: { color: NAVY }, line: { width: 0 } });
      s.addImage({ data: a.icon, x: x + 0.2, y: 1.95, w: 0.65, h: 0.65 });
      s.addText(a.title, {
        x: x + 0.95, y: 1.95, w: 3.0, h: 0.65,
        fontSize: 17, fontFace: 'Malgun Gothic', bold: true, color: GOLD, valign: 'middle', margin: 0,
      });

      a.items.forEach((it, j) => {
        const y = 3.0 + j * 0.8;
        s.addShape(pres.shapes.RECTANGLE, { x: x + 0.2, y: y + 0.05, w: 0.25, h: 0.25, fill: { color: WHITE }, line: { color: NAVY, width: 1 } });
        s.addText(it, {
          x: x + 0.55, y, w: 3.4, h: 0.7,
          fontSize: 10, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0,
        });
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // 16. Verified Sources
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, '부록: 검증 출처', '모든 사실은 2025-2026 공식 출처 교차 검증');

    s.addText('모로코 정부 공식 출처', {
      x: 0.5, y: 1.85, w: 12, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    const govSources = [
      ['WIPO Lex', 'wipo.int/wipolex/en/legislation/details/13803', '법 69-99 공식 텍스트'],
      ['DGSSI', 'dgssi.gov.ma', '법 43-20 / 법 09-08'],
      ['MMSP (디지털전환부)', 'mmsp.gov.ma', '법 55-19 / IDARATI / Maroc Digital 2030'],
      ['Archives du Maroc', 'archivesdumaroc.ma', '기관 공식 사이트'],
      ['CNDP', 'cndp.ma', '법 09-08 운용'],
    ];
    govSources.forEach((src, i) => {
      const y = 2.3 + i * 0.4;
      s.addText(src[0], { x: 0.7, y, w: 2.8, h: 0.35, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0 });
      s.addText(src[1], { x: 3.6, y, w: 5.2, h: 0.35, fontSize: 10, fontFace: 'Calibri', color: GOLD, italic: true, valign: 'middle', margin: 0 });
      s.addText(src[2], { x: 8.9, y, w: 3.9, h: 0.35, fontSize: 10, fontFace: 'Malgun Gothic', color: MUTED, italic: true, valign: 'middle', margin: 0 });
    });

    s.addText('국제 모니터링 + 언론', {
      x: 0.5, y: 4.45, w: 12, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0,
    });

    const intlSources = [
      ['OGP Morocco', 'opengovpartnership.org/members/morocco/'],
      ['Regulations.AI', 'regulations.ai/regulations/morocco-2025-digital-x0-framework'],
      ['Ecofin Agency (2025-11-05)', 'Morocco advances with Digital X.0 law'],
      ['iAfrica (2025-11-07)', 'Morocco unveils Digital X.0 law'],
      ['lebrief.ma (2025-12-01)', 'Archives du Maroc Director interview (Mouftakir)'],
    ];
    intlSources.forEach((src, i) => {
      const y = 4.9 + i * 0.4;
      s.addText(src[0], { x: 0.7, y, w: 3.5, h: 0.35, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0 });
      s.addText(src[1], { x: 4.3, y, w: 8.5, h: 0.35, fontSize: 10, fontFace: 'Calibri', color: GOLD, italic: true, valign: 'middle', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // 17. Thank You / Closing
  // ====================================================================
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 3, y: -1, w: 5, h: 5, fill: { color: ICE, transparency: 85 }, line: { width: 0 } });

    s.addText('한국 기록관리의 25년 경험이', {
      x: 0.9, y: 1.8, w: 11, h: 0.6,
      fontSize: 22, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('모로코 Digital X.0의 출발선이 된다.', {
      x: 0.9, y: 2.4, w: 11, h: 0.8,
      fontSize: 32, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0,
    });

    s.addShape(pres.shapes.LINE, { x: 0.9, y: 3.4, w: 3, h: 0, line: { color: GOLD, width: 2 } });

    s.addText('Korea\'s 25-year archival experience becomes', {
      x: 0.9, y: 3.7, w: 11, h: 0.5,
      fontSize: 18, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });
    s.addText('the starting line for Morocco\'s Digital X.0.', {
      x: 0.9, y: 4.2, w: 11, h: 0.5,
      fontSize: 18, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });

    s.addText('Shukran  ·  Merci  ·  감사합니다', {
      x: 0.9, y: 5.5, w: 11, h: 0.6,
      fontSize: 26, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });

    s.addText('카일 (@카일의_AI_기록관리)  |  국가기록원 기록관리교육센터  |  2026', {
      x: 0.9, y: 6.4, w: 11, h: 0.3,
      fontSize: 11, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });
    s.addText('Soli Deo Gloria.', {
      x: 0.9, y: 6.75, w: 11, h: 0.3,
      fontSize: 12, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });
  }

  // Done
  await pres.writeFile({ fileName: '/home/claude/morocco/모로코연수단_디지털트랜스포메이션_배경보고서.pptx' });
  console.log('Saved:', '/home/claude/morocco/모로코연수단_디지털트랜스포메이션_배경보고서.pptx');
  console.log('Total slides:', pg);
})();
