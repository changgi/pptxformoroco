// 강사용 답변키트 v2 — 카일 시연 슬라이드 골격 (Day 6 Module 13~14)
// KARDA / IARNA / 기록이 AI / BankForensics / Closing — 각 5장 × 5섹션 + 표지·섹션표지·종료 = 약 30장
const pptxgen = require('pptxgenjs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const {
  FaProjectDiagram, FaBrain, FaRobot, FaSearchPlus, FaShieldAlt, FaHandshake,
  FaArrowRight, FaCheckCircle, FaExclamationTriangle, FaLightbulb, FaGlobeAfrica,
  FaUniversity, FaBalanceScale, FaDatabase, FaNetworkWired, FaCogs,
  FaPlayCircle, FaCommentDots, FaUsers, FaFlag, FaFileAlt, FaCertificate, FaCode
} = require('react-icons/fa');

// Midnight Executive palette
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
  pres.title = 'KAIL Demo Deck — Korea–Morocco Archival AI';

  const W = 13.3, H = 7.5;

  const icons = {
    proj: await iconPng(FaProjectDiagram, '#D4A017', 256),
    brain: await iconPng(FaBrain, '#D4A017', 256),
    robot: await iconPng(FaRobot, '#D4A017', 256),
    search: await iconPng(FaSearchPlus, '#D4A017', 256),
    shield: await iconPng(FaShieldAlt, '#D4A017', 256),
    hands: await iconPng(FaHandshake, '#D4A017', 256),
    arrow: await iconPng(FaArrowRight, '#D4A017', 256),
    check: await iconPng(FaCheckCircle, '#2E7D32', 256),
    warn: await iconPng(FaExclamationTriangle, '#D4A017', 256),
    bulb: await iconPng(FaLightbulb, '#D4A017', 256),
    globe: await iconPng(FaGlobeAfrica, '#D4A017', 256),
    uni: await iconPng(FaUniversity, '#D4A017', 256),
    bal: await iconPng(FaBalanceScale, '#D4A017', 256),
    db: await iconPng(FaDatabase, '#D4A017', 256),
    net: await iconPng(FaNetworkWired, '#D4A017', 256),
    cogs: await iconPng(FaCogs, '#D4A017', 256),
    play: await iconPng(FaPlayCircle, '#D4A017', 256),
    comm: await iconPng(FaCommentDots, '#D4A017', 256),
    users: await iconPng(FaUsers, '#D4A017', 256),
    flag: await iconPng(FaFlag, '#D4A017', 256),
    file: await iconPng(FaFileAlt, '#D4A017', 256),
    cert: await iconPng(FaCertificate, '#D4A017', 256),
    code: await iconPng(FaCode, '#D4A017', 256),
  };

  const TOTAL_SLIDES = 28;
  let pg = 0;

  // ===== helpers =====
  function addFooter(slide) {
    slide.addText('Kyle · KAIL — Demo Deck for Morocco Delegation', {
      x: 0.5, y: H - 0.4, w: 8, h: 0.25,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, margin: 0,
    });
    slide.addText(`${pg} / ${TOTAL_SLIDES}`, {
      x: W - 1.3, y: H - 0.4, w: 1, h: 0.25,
      fontSize: 9, fontFace: 'Malgun Gothic', color: MUTED, align: 'right', margin: 0,
    });
  }

  function pageTitle(slide, title, sub) {
    slide.addText(title, {
      x: 0.5, y: 0.35, w: W - 1, h: 0.65,
      fontSize: 26, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });
    slide.addShape(pres.shapes.OVAL, {
      x: 0.5, y: 1.0, w: 0.13, h: 0.13,
      fill: { color: GOLD }, line: { width: 0 },
    });
    if (sub) {
      slide.addText(sub, {
        x: 0.5, y: 1.15, w: W - 1, h: 0.35,
        fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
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
    s.addShape(pres.shapes.OVAL, { x: W - 2.5, y: -1.5, w: 4, h: 4, fill: { color: ICE, transparency: 80 }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 1.2, y: 0.6, w: 1.6, h: 1.6, fill: { color: GOLD, transparency: 70 }, line: { width: 0 } });

    s.addText('Day 6 · Module 13~14 · Kyle Live Demo', {
      x: 0.9, y: 1.0, w: 11, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('AI for Archival Practice', {
      x: 0.9, y: 1.4, w: 11, h: 0.5,
      fontSize: 18, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0,
    });

    s.addText('한국 기록관리 AI의 현재', {
      x: 0.9, y: 2.4, w: 11, h: 0.7,
      fontSize: 32, fontFace: 'Malgun Gothic', color: ICE, margin: 0,
    });
    s.addText('and What Morocco Can Leapfrog', {
      x: 0.9, y: 3.15, w: 11, h: 1.1,
      fontSize: 48, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0,
    });

    s.addText('KARDA  ·  IARNA  ·  기록이 AI  ·  BankForensics  ·  Cooperation Track', {
      x: 0.9, y: 4.6, w: 11, h: 0.4,
      fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, margin: 0,
    });

    // 4 demo chips
    const chips = [
      { label: 'KARDA', desc: 'Multi-archive', x: 0.9 },
      { label: 'IARNA', desc: 'Knowledge Graph', x: 4.0 },
      { label: '기록이 AI', desc: 'Law RAG', x: 7.1 },
      { label: 'BankForensics', desc: 'Authenticity', x: 10.2 },
    ];
    chips.forEach(c => {
      s.addShape(pres.shapes.RECTANGLE, {
        x: c.x, y: 5.3, w: 2.8, h: 1.0,
        fill: { color: DARK }, line: { color: GOLD, width: 1.5 },
      });
      s.addText(c.label, {
        x: c.x, y: 5.35, w: 2.8, h: 0.5,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', margin: 0,
      });
      s.addText(c.desc, {
        x: c.x, y: 5.85, w: 2.8, h: 0.4,
        fontSize: 11, fontFace: 'Georgia', italic: true, color: ICE, align: 'center', margin: 0,
      });
    });

    s.addText('카일 (@카일의_AI_기록관리)  |  국가기록원 기록관리교육센터  |  2026', {
      x: 0.9, y: 6.7, w: 11, h: 0.3,
      fontSize: 11, fontFace: 'Malgun Gothic', italic: true, color: MUTED, margin: 0,
    });
    s.addText('Soli Deo Gloria.', {
      x: 0.9, y: 7.0, w: 11, h: 0.3,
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
    pageTitle(s, 'Today\'s Demo Flow', '5 demos · ~90 min · live walkthrough + Morocco implications');

    const sections = [
      { num: '01', title: 'KARDA',          desc: 'Multi-Archive Relation Discovery',  time: '15 min' },
      { num: '02', title: 'IARNA',          desc: 'Knowledge Graph for Korean Records', time: '15 min' },
      { num: '03', title: '기록이 AI',       desc: 'Records Act RAG Assistant',           time: '15 min' },
      { num: '04', title: 'BankForensics',  desc: 'AI Authenticity Verification',        time: '15 min' },
      { num: '05', title: 'Cooperation',    desc: 'Korea–Morocco Track Proposal',         time: '20 min' },
    ];

    sections.forEach((sec, i) => {
      const y = 1.85 + i * 1.05;
      s.addShape(pres.shapes.RECTANGLE, {
        x: 0.5, y, w: 1.0, h: 0.95,
        fill: { color: NAVY }, line: { width: 0 },
      });
      s.addText(sec.num, {
        x: 0.5, y: y + 0.15, w: 1.0, h: 0.65,
        fontSize: 28, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', margin: 0,
      });

      s.addShape(pres.shapes.RECTANGLE, {
        x: 1.55, y, w: 11.25, h: 0.95,
        fill: { color: LIGHT_BG }, line: { color: ICE, width: 0.5 },
      });
      s.addText(sec.title, {
        x: 1.8, y: y + 0.12, w: 8, h: 0.4,
        fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
      });
      s.addText(sec.desc, {
        x: 1.8, y: y + 0.52, w: 8, h: 0.4,
        fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0,
      });
      s.addText(sec.time, {
        x: 11.0, y: y + 0.27, w: 1.6, h: 0.4,
        fontSize: 14, fontFace: 'Georgia', bold: true, color: GOLD, align: 'right', margin: 0,
      });
    });

    addFooter(s);
  }

  // ====================================================================
  // ===== DEMO 1: KARDA =====
  // ====================================================================
  // 3. Section divider
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: DARK };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 4, y: H - 3, w: 6, h: 6, fill: { color: NAVY, transparency: 30 }, line: { width: 0 } });

    s.addText('Demo 01', { x: 0.9, y: 2.2, w: 12, h: 0.7, fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('KARDA', { x: 0.9, y: 2.9, w: 12, h: 1.3, fontSize: 80, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0 });
    s.addText('Korean Archival Relation Discovery Agent', { x: 0.9, y: 4.4, w: 12, h: 0.6, fontSize: 22, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    s.addText('한국 기록과 NARA · TNA · JACAR 사이의 숨겨진 관계를 발견하는 AI 에이전트', { x: 0.9, y: 5.0, w: 12, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    addFooter(s);
  }

  // 4. KARDA — Problem
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'The Problem', 'A single archive does not know what other archives hold');

    // 큰 인용
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.7, w: 0.15, h: 1.2, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('"한 곳에 있는 기록은 다른 곳의 기록을 모른다."', {
      x: 0.8, y: 1.7, w: 12, h: 1.2,
      fontSize: 28, fontFace: 'Malgun Gothic', italic: true, color: NAVY, valign: 'middle', margin: 0,
    });

    // 3 fragments
    const frags = [
      { archive: 'NARA', country: 'United States', records: '독립운동가 X의 OSS 문건' },
      { archive: 'TNA', country: 'United Kingdom', records: '동일 인물의 영국 외교 전문' },
      { archive: 'JACAR', country: 'Japan', records: '동일 인물의 일제 감시 기록' },
    ];
    frags.forEach((f, i) => {
      const x = 0.5 + i * 4.25;
      s.addShape(pres.shapes.RECTANGLE, { x, y: 3.3, w: 4.05, h: 2.3, fill: { color: LIGHT_BG }, line: { color: ICE, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y: 3.3, w: 4.05, h: 0.55, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(f.archive, { x, y: 3.3, w: 4.05, h: 0.55, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addText(f.country, { x, y: 4.0, w: 4.05, h: 0.4, fontSize: 11, fontFace: 'Georgia', italic: true, color: MUTED, align: 'center', margin: 0 });
      s.addText(f.records, { x: x + 0.2, y: 4.5, w: 3.65, h: 1.0, fontSize: 13, fontFace: 'Malgun Gothic', color: '333333', align: 'center', valign: 'top', margin: 0 });
    });

    // bottom callout
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.05, w: 12.3, h: 0.85, fill: { color: NAVY }, line: { width: 0 } });
    s.addImage({ data: icons.warn, x: 0.7, y: 6.2, w: 0.55, h: 0.55 });
    s.addText('결과: 동일 인물·사건의 기록이 3개 대륙에 분산되어 있지만 검색은 한 번에 한 곳뿐.', {
      x: 1.4, y: 6.05, w: 11.2, h: 0.85,
      fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 5. KARDA — Architecture
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'KARDA Architecture', '5-stage pipeline: ingest → extract → graph → hypothesize → validate');

    const stages = [
      { num: '①', label: 'Multi-Source Ingest', sub: 'NARA · TNA · JACAR · 한국DB' },
      { num: '②', label: 'Entity Extraction',   sub: '인물·장소·사건·날짜' },
      { num: '③', label: 'Knowledge Graph',     sub: 'Cloud Spanner · Neo4j' },
      { num: '④', label: 'Hypothesis Engine',   sub: 'LLM + 관계 추론' },
      { num: '⑤', label: 'Scholar Validation',  sub: '류인태 박사 외 검증' },
    ];

    stages.forEach((st, i) => {
      const x = 0.5 + i * 2.55;
      // box
      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.2, w: 2.3, h: 3.0, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1.5 } });
      // top number
      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.2, w: 2.3, h: 0.8, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(st.num, { x, y: 2.2, w: 2.3, h: 0.8, fontSize: 32, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });

      s.addText(st.label, { x: x + 0.1, y: 3.15, w: 2.1, h: 0.8, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', valign: 'top', margin: 0 });
      s.addText(st.sub, { x: x + 0.1, y: 4.0, w: 2.1, h: 1.0, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', align: 'center', valign: 'top', margin: 0 });

      // arrow
      if (i < stages.length - 1) {
        s.addImage({ data: icons.arrow, x: x + 2.35, y: 3.4, w: 0.2, h: 0.4 });
      }
    });

    // bottom note
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 5.7, w: 0.1, h: 1.0, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('핵심: 사람이 가설 검증의 최종 단계에 반드시 들어간다. AI는 발견자, 학자는 결정자.', {
      x: 0.75, y: 5.7, w: 12, h: 1.0,
      fontSize: 14, fontFace: 'Malgun Gothic', italic: true, color: NAVY, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 6. KARDA — Live demo placeholder
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Live Demo', 'Search a name → 3 archives respond with hypotheses');

    // 좌측: 검색 박스 모형
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.8, w: 5.5, h: 1.1, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1.5 } });
    s.addText('Query', { x: 0.7, y: 1.85, w: 5, h: 0.3, fontSize: 11, fontFace: 'Georgia', italic: true, color: MUTED, margin: 0 });
    s.addText('"안중근"', { x: 0.7, y: 2.15, w: 5, h: 0.6, fontSize: 28, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0 });

    s.addImage({ data: icons.arrow, x: 6.2, y: 2.2, w: 0.5, h: 0.4 });

    // 우측: 3개 결과 카드
    const results = [
      { src: 'NARA', count: '47건', desc: 'OSS 보고서, 사진 자료, 외교 전문' },
      { src: 'TNA',  count: '12건', desc: 'British FO records, Hong Kong route' },
      { src: 'JACAR', count: '208건', desc: '일제 감시·재판 기록, 사형 집행 문서' },
    ];
    results.forEach((r, i) => {
      const x = 7.0 + (i % 2) * 3.0;
      const y = 1.8 + Math.floor(i / 2) * 1.3 + (i === 2 ? 1.3 : 0);
    });
    // 단일 컬럼으로 다시 배치
    results.forEach((r, i) => {
      const y = 1.8 + i * 1.4;
      s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y, w: 5.8, h: 1.2, fill: { color: WHITE }, line: { color: ICE, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y, w: 0.12, h: 1.2, fill: { color: GOLD }, line: { width: 0 } });
      s.addText(r.src, { x: 7.2, y: y + 0.1, w: 1.8, h: 0.4, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(r.count, { x: 8.8, y: y + 0.05, w: 1.4, h: 0.5, fontSize: 22, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0 });
      s.addText(r.desc, { x: 7.2, y: y + 0.55, w: 5.4, h: 0.6, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', margin: 0 });
    });

    // hypothesis callout
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.2, w: 6.0, h: 0.8, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('가설 1', { x: 0.7, y: 6.25, w: 5.6, h: 0.3, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0 });
    s.addText('NARA 1909.10 외교전문 ↔ JACAR 1909.10 체포기록 동일 사건', { x: 0.7, y: 6.55, w: 5.6, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });

    addFooter(s);
  }

  // 7. KARDA — Morocco implication
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Morocco Implication', '모로코 식민지 기록은 이미 분산되어 있다');

    // 좌측 인용
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.8, w: 6.0, h: 5.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.8, w: 6.0, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });
    s.addImage({ data: icons.flag, x: 0.8, y: 2.1, w: 0.7, h: 0.7 });
    s.addText('프랑스 보호령 시기 1912–1956', { x: 1.7, y: 2.2, w: 4.6, h: 0.5, fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('모로코 기록의 세 분기점', { x: 0.8, y: 3.0, w: 5.4, h: 0.5, fontSize: 20, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0 });

    s.addText([
      { text: '① 모로코 국가기록원(ANM)', options: { bold: true, color: GOLD, fontSize: 13, breakLine: true } },
      { text: '\n현지 보관 기록 — 행정 문서 중심', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n② 프랑스 국립도서관 / 외교부 기록보관소', options: { bold: true, color: GOLD, fontSize: 13, breakLine: true } },
      { text: '\n보호령 본국 측 보고·정책 결정 기록', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n③ 영국 TNA · NARA · 스페인 기록보관소', options: { bold: true, color: GOLD, fontSize: 13, breakLine: true } },
      { text: '\n탕헤르 국제지대·전후 외교 기록', options: { color: ICE, fontSize: 12 } },
    ], { x: 0.8, y: 3.6, w: 5.4, h: 3.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    // 우측 활용방안
    s.addText('KARDA 모로코 적용', {
      x: 6.9, y: 1.85, w: 6.0, h: 0.5,
      fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0,
    });

    const apps = [
      { icon: icons.check, title: '즉시 가능', body: '메타데이터 표준만 통일되면 그래프 구축은 빠르다' },
      { icon: icons.bulb, title: '카일 협력', body: 'KARDA 코드베이스 영문화·아랍어 OCR 통합' },
      { icon: icons.hands, title: 'ADD 트랙', body: '디지털개발청 주도, ANM 표준 정합성' },
    ];
    apps.forEach((a, i) => {
      const y = 2.5 + i * 1.4;
      s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y, w: 6.0, h: 1.2, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1 } });
      s.addImage({ data: a.icon, x: 7.05, y: y + 0.25, w: 0.6, h: 0.6 });
      s.addText(a.title, { x: 7.85, y: y + 0.1, w: 5.0, h: 0.4, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(a.body, { x: 7.85, y: y + 0.5, w: 5.0, h: 0.65, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // ===== DEMO 2: IARNA =====
  // ====================================================================
  // 8. Section divider
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: DARK };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 4, y: H - 3, w: 6, h: 6, fill: { color: NAVY, transparency: 30 }, line: { width: 0 } });

    s.addText('Demo 02', { x: 0.9, y: 2.2, w: 12, h: 0.7, fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('IARNA', { x: 0.9, y: 2.9, w: 12, h: 1.3, fontSize: 80, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0 });
    s.addText('Knowledge Graph Platform for Korean Records', { x: 0.9, y: 4.4, w: 12, h: 0.6, fontSize: 22, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    s.addText('Cloud Spanner + MCP + Obsidian 기반 한국 공공기록 지식그래프', { x: 0.9, y: 5.0, w: 12, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    addFooter(s);
  }

  // 9. IARNA — Why graph
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Why a Knowledge Graph?', '키워드 검색은 "있는 것"만 보여준다 — 관계는 못 보여준다');

    // 좌: 키워드 검색의 한계
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 5.8, h: 5.0, fill: { color: LIGHT_BG }, line: { color: ICE, width: 1 } });
    s.addText('키워드 검색', { x: 0.7, y: 2.0, w: 5.4, h: 0.5, fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: MUTED, margin: 0 });
    s.addText([
      { text: '"광주" → ', options: { color: '333333', fontSize: 13, breakLine: true } },
      { text: '\n광주시 행정문서 47건', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n광주민주화운동 기록 12건', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n광주서 발간 책자 8건', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n→ 동음이의·유관 인물·연속 사건은?', options: { color: MUTED, fontSize: 12, italic: true } },
    ], { x: 0.8, y: 2.7, w: 5.2, h: 4.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    // 우: 그래프 검색의 가치
    s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y: 1.85, w: 5.8, h: 5.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.0, y: 1.85, w: 5.8, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('지식그래프 검색', { x: 7.2, y: 2.0, w: 5.4, h: 0.5, fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0 });
    s.addText([
      { text: '"광주" 노드 클릭 →', options: { color: ICE, fontSize: 13, breakLine: true } },
      { text: '\n• 동일 사건의 4개 관련 인물', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• 전후 시계열 7개 사건', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• 발화 기관 12곳', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• 외국 아카이브 교차 3건', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n→ 관계가 검색의 첫 번째 결과', options: { color: GOLD, fontSize: 12, italic: true, bold: true } },
    ], { x: 7.2, y: 2.7, w: 5.4, h: 4.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    addFooter(s);
  }

  // 10. IARNA Architecture
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'IARNA Stack', 'Cloud Spanner · MCP · Obsidian — 표준 기반의 가벼운 아키텍처');

    const stack = [
      { layer: 'Visualization', tech: 'Obsidian + Custom Plugin', color: GOLD, icon: icons.search },
      { layer: 'Interface',     tech: 'MCP (Model Context Protocol)', color: NAVY, icon: icons.net },
      { layer: 'Graph Store',   tech: 'Cloud Spanner Graph + Vertex',  color: NAVY, icon: icons.db },
      { layer: 'Extraction',    tech: 'LLM + 개체·관계 추출 파이프라인', color: NAVY, icon: icons.brain },
      { layer: 'Source',        tech: 'NAK CAMS · 외부 API · 사용자 업로드', color: NAVY, icon: icons.cogs },
    ];
    stack.forEach((l, i) => {
      const y = 1.9 + i * 0.95;
      s.addShape(pres.shapes.RECTANGLE, { x: 1.0, y, w: 11.3, h: 0.85, fill: { color: i === 0 ? GOLD : LIGHT_BG }, line: { color: i === 0 ? GOLD : NAVY, width: 1 } });
      s.addImage({ data: l.icon, x: 1.2, y: y + 0.15, w: 0.55, h: 0.55 });
      s.addText(l.layer, { x: 2.0, y: y + 0.1, w: 3.5, h: 0.65, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: i === 0 ? NAVY : NAVY, valign: 'middle', margin: 0 });
      s.addText(l.tech, { x: 5.7, y: y + 0.1, w: 6.5, h: 0.65, fontSize: 12, fontFace: 'Malgun Gothic', color: i === 0 ? NAVY : '333333', valign: 'middle', margin: 0 });
    });

    // bottom note
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.7, w: 0.1, h: 0.45, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('핵심: MCP가 표준 인터페이스 — 다른 클라이언트(웹·CLI·Claude)에서도 동일하게 호출 가능.', {
      x: 0.75, y: 6.65, w: 12.2, h: 0.5,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: NAVY, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 11. IARNA Live demo
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Live Demo', '노드 하나에서 출발해 6단계까지 관계 확장');

    // 중앙 노드
    s.addShape(pres.shapes.OVAL, { x: 5.8, y: 3.3, w: 1.8, h: 1.8, fill: { color: GOLD }, line: { color: NAVY, width: 3 } });
    s.addText('광주', { x: 5.8, y: 3.3, w: 1.8, h: 1.8, fontSize: 22, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', valign: 'middle', margin: 0 });

    // 주변 노드 6개 + 연결선
    const around = [
      { label: '5·18', x: 2.5, y: 2.0 },
      { label: '인물 7명', x: 8.5, y: 1.8 },
      { label: '12개 기관', x: 10.5, y: 3.6 },
      { label: '前後 사건', x: 9.0, y: 5.5 },
      { label: 'NARA 교차', x: 4.0, y: 5.8 },
      { label: '法令 변경', x: 1.5, y: 4.0 },
    ];
    around.forEach(a => {
      // line
      s.addShape(pres.shapes.LINE, {
        x: 6.7, y: 4.2, w: a.x + 0.7 - 6.7, h: a.y + 0.35 - 4.2,
        line: { color: NAVY, width: 1.5, dashType: 'dash' },
      });
      // node
      s.addShape(pres.shapes.OVAL, { x: a.x, y: a.y, w: 1.4, h: 0.7, fill: { color: NAVY }, line: { color: GOLD, width: 1.5 } });
      s.addText(a.label, { x: a.x, y: a.y, w: 1.4, h: 0.7, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
    });

    // 좌측 박스: 입력
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.45, w: 12.3, h: 0.5, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('한 번의 클릭으로 6개 차원의 관계가 동시에 펼쳐진다.', { x: 0.5, y: 6.45, w: 12.3, h: 0.5, fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });

    addFooter(s);
  }

  // 12. IARNA Morocco
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Morocco Implication', '메타데이터 통일 → 그래프는 따라온다');

    // 좌측: 선행 조건
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 5.9, h: 5.0, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
    s.addText('선행 조건 — 모로코 측 작업', { x: 0.7, y: 2.0, w: 5.5, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });

    const pre = [
      '부처별 메타데이터 표준 통일 (Dublin Core or ISAD(G) 기반)',
      '인물·기관·장소 권위 레코드 구축',
      'OCR 파이프라인 (아랍어·불어·영어)',
      '식별자 영구 부여 정책 (PID)',
    ];
    pre.forEach((t, i) => {
      const y = 2.7 + i * 0.85;
      s.addImage({ data: icons.check, x: 0.8, y: y + 0.05, w: 0.4, h: 0.4 });
      s.addText(t, { x: 1.4, y: y, w: 4.8, h: 0.7, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
    });

    // 우측: IARNA 모로코 버전
    s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.85, w: 5.9, h: 5.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.85, w: 5.9, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('IARNA-Maghreb', { x: 7.1, y: 2.0, w: 5.5, h: 0.5, fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0 });

    s.addText([
      { text: '카일 협력 트랙', options: { color: GOLD, bold: true, fontSize: 13, breakLine: true } },
      { text: '\n• 한국 IARNA 코드베이스 공개', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• 아랍어 RTL UI 추가', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• 다국어 개체명 정규화', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• ADD가 중앙 그래프 서비스 호스팅', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n• ANM이 권위 레코드·콘텐츠 담당', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n\n예상 기간: 12개월 (파일럿 6 + 본격 6)', options: { color: GOLD, fontSize: 12, italic: true } },
    ], { x: 7.1, y: 2.7, w: 5.5, h: 4.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    addFooter(s);
  }

  // ====================================================================
  // ===== DEMO 3: 기록이 AI =====
  // ====================================================================
  // 13. Section divider
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: DARK };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 4, y: H - 3, w: 6, h: 6, fill: { color: NAVY, transparency: 30 }, line: { width: 0 } });

    s.addText('Demo 03', { x: 0.9, y: 2.2, w: 12, h: 0.7, fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('기록이 AI', { x: 0.9, y: 2.9, w: 12, h: 1.3, fontSize: 70, fontFace: 'Malgun Gothic', bold: true, color: WHITE, margin: 0 });
    s.addText('Records Act RAG Assistant — v11 PLATINUM', { x: 0.9, y: 4.4, w: 12, h: 0.6, fontSize: 22, fontFace: 'Georgia', italic: true, color: ICE, margin: 0 });
    s.addText('공공기록물법 질의에 출처와 함께 답하는 RAG 챗봇 · 95.1% 정확도', { x: 0.9, y: 5.0, w: 12, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    addFooter(s);
  }

  // 14. Why RAG
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Why RAG, Not Just LLM', '법령 답변에는 \"출처\"가 필수다');

    // 좌: 일반 LLM의 문제
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 5.9, h: 5.0, fill: { color: LIGHT_BG }, line: { color: RED, width: 2 } });
    s.addText('일반 LLM 답변', { x: 0.7, y: 2.0, w: 5.5, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: RED, margin: 0 });

    s.addShape(pres.shapes.RECTANGLE, { x: 0.7, y: 2.7, w: 5.5, h: 1.6, fill: { color: WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
    s.addText('"비공개 사유는 5가지 정도 있는 것 같습니다..."', {
      x: 0.85, y: 2.8, w: 5.2, h: 1.4,
      fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: '333333', valign: 'top', margin: 0,
    });

    s.addImage({ data: icons.warn, x: 0.7, y: 4.5, w: 0.5, h: 0.5 });
    s.addText('• 정확한 조항·항목 모름', { x: 1.3, y: 4.5, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: RED, margin: 0 });
    s.addText('• 환각 가능 — 사실 조작', { x: 1.3, y: 4.9, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: RED, margin: 0 });
    s.addText('• 검증 불가능 — 출처 없음', { x: 1.3, y: 5.3, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: RED, margin: 0 });
    s.addText('• 법령 개정 반영 불가', { x: 1.3, y: 5.7, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: RED, margin: 0 });

    // 우: RAG의 해결
    s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.85, w: 5.9, h: 5.0, fill: { color: LIGHT_BG }, line: { color: GREEN, width: 2 } });
    s.addText('RAG 기반 답변', { x: 7.1, y: 2.0, w: 5.5, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: GREEN, margin: 0 });

    s.addShape(pres.shapes.RECTANGLE, { x: 7.1, y: 2.7, w: 5.5, h: 1.6, fill: { color: WHITE }, line: { color: 'D9D9D9', width: 0.5 } });
    s.addText([
      { text: '"비공개 사유는 7가지입니다."', options: { color: NAVY, fontSize: 12, bold: true, breakLine: true } },
      { text: '\n공공기록물법 제19조 제1항 ①~⑦', options: { color: '333333', fontSize: 11, italic: true } },
    ], {
      x: 7.25, y: 2.8, w: 5.2, h: 1.4,
      fontFace: 'Malgun Gothic', valign: 'top', margin: 0,
    });

    s.addImage({ data: icons.check, x: 7.1, y: 4.5, w: 0.5, h: 0.5 });
    s.addText('• 정확한 법 조항 인용', { x: 7.7, y: 4.5, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: GREEN, margin: 0 });
    s.addText('• 출처 표시 — 검증 가능', { x: 7.7, y: 4.9, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: GREEN, margin: 0 });
    s.addText('• 환각 거의 0 (95.1% 정확)', { x: 7.7, y: 5.3, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: GREEN, margin: 0 });
    s.addText('• 법령 갱신 시 인덱스만 교체', { x: 7.7, y: 5.7, w: 5.0, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: GREEN, margin: 0 });

    addFooter(s);
  }

  // 15. RAG architecture
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, '기록이 AI v11 Architecture', '5-step pipeline · 모든 답변에 출처 자동 부착');

    const steps = [
      { num: '①', label: '문서 인덱싱', sub: '법령·표준·판례·NAK 가이드' },
      { num: '②', label: '청크 + 임베딩', sub: '의미 단위 분할, 벡터 변환' },
      { num: '③', label: '사용자 질의', sub: '한국어·영어 자연어 입력' },
      { num: '④', label: '유사도 검색', sub: 'Top-K 관련 청크 추출' },
      { num: '⑤', label: '인용 포함 답변', sub: 'LLM이 청크 기반 답변 생성' },
    ];
    steps.forEach((st, i) => {
      const x = 0.5 + i * 2.55;
      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.2, w: 2.3, h: 3.0, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1.5 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.2, w: 2.3, h: 0.8, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(st.num, { x, y: 2.2, w: 2.3, h: 0.8, fontSize: 32, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addText(st.label, { x: x + 0.1, y: 3.15, w: 2.1, h: 0.6, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: NAVY, align: 'center', margin: 0 });
      s.addText(st.sub, { x: x + 0.1, y: 3.8, w: 2.1, h: 1.2, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', align: 'center', valign: 'top', margin: 0 });
      if (i < steps.length - 1) s.addImage({ data: icons.arrow, x: x + 2.35, y: 3.4, w: 0.2, h: 0.4 });
    });

    // metric
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 5.7, w: 12.3, h: 1.2, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('ArchiveArena 벤치마크 결과', { x: 0.7, y: 5.8, w: 5, h: 0.4, fontSize: 11, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    s.addText('95.1%', { x: 0.7, y: 6.15, w: 3, h: 0.65, fontSize: 36, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0 });
    s.addText('정확도', { x: 3.5, y: 6.25, w: 2, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, valign: 'middle', margin: 0 });
    s.addText('200+ 공공기록물법 질의 셋, 사람 평가자 3인 교차검증', {
      x: 6.0, y: 6.0, w: 6.5, h: 0.8, fontSize: 12, fontFace: 'Malgun Gothic', italic: true, color: ICE, valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 16. RAG Live
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Live Demo', '"비공개 사유 7가지를 알려줘"');

    // 사용자 입력 박스
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 0.9, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1.5 } });
    s.addImage({ data: icons.users, x: 0.7, y: 2.0, w: 0.6, h: 0.6 });
    s.addText('User: 비공개 사유 7가지를 알려줘', { x: 1.5, y: 1.85, w: 11.0, h: 0.9, fontSize: 16, fontFace: 'Malgun Gothic', color: NAVY, valign: 'middle', margin: 0 });

    // AI 답변 박스 (높이 확장 - 출처 줄까지 박스 안)
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 2.95, w: 12.3, h: 4.1, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 2.95, w: 12.3, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });
    s.addImage({ data: icons.robot, x: 0.7, y: 3.15, w: 0.55, h: 0.55 });
    s.addText('기록이 AI', { x: 1.35, y: 3.1, w: 3, h: 0.5, fontSize: 13, fontFace: 'Malgun Gothic', bold: true, color: GOLD, valign: 'middle', margin: 0 });

    s.addText([
      { text: '공공기록물법 제19조 제1항이 정한 비공개 사유는 다음 7가지입니다:', options: { color: ICE, fontSize: 12, breakLine: true } },
      { text: '\n  ① 국가안보 — 국방·통일·외교 관련', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ② 외교관계 — 상대국과의 신뢰', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ③ 재판 진행 — 공정한 재판 보장', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ④ 범죄 수사 — 수사 절차 보호', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ⑤ 개인정보 — 사생활 보호', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ⑥ 영업비밀 — 기업의 정당한 이익', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n  ⑦ 국정운영 — 의사결정 과정 보호', options: { color: ICE, fontSize: 11, breakLine: true } },
      { text: '\n\n출처: 공공기록물 관리에 관한 법률 제19조 제1항 (2020.5.26. 개정)', options: { color: GOLD, fontSize: 10, italic: true } },
    ], { x: 1.4, y: 3.55, w: 11.2, h: 3.2, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    addFooter(s);
  }

  // 17. RAG Morocco
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Morocco Implication', '법 69.99 개정 후 — 다국어 RAG의 첫 사례');

    // 상단 메인 메시지
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.7, w: 12.3, h: 0.9, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.7, w: 0.15, h: 0.9, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('모로코는 한국이 12년에 걸쳐 만든 \"법령 RAG\" 모델을 1년 안에 구축할 수 있다.', {
      x: 0.8, y: 1.7, w: 12, h: 0.9,
      fontSize: 14, fontFace: 'Malgun Gothic', italic: true, color: GOLD, valign: 'middle', margin: 0,
    });

    // 3 트랙
    const tracks = [
      { num: '01', title: '내부용 (ANM)', body: '기록전문가 일상 질의 응대. 아랍어·불어 우선.' },
      { num: '02', title: '시민용 (Portal)', body: '시민 열람 신청 가이드. 다국어 음성도 가능.' },
      { num: '03', title: '국제 협력용', body: 'NARA·TNA·NAK와 공유 가능한 영문 인터페이스.' },
    ];
    tracks.forEach((t, i) => {
      const x = 0.5 + i * 4.15;
      s.addShape(pres.shapes.RECTANGLE, { x, y: 3.0, w: 4.0, h: 2.6, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1.5 } });
      s.addText(t.num, { x: x + 0.3, y: 3.15, w: 1.5, h: 0.6, fontSize: 22, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0 });
      s.addText(t.title, { x: x + 0.3, y: 3.85, w: 3.4, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(t.body, { x: x + 0.3, y: 4.45, w: 3.4, h: 1.1, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0 });
    });

    // 카일 협력 트랙
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 5.95, w: 12.3, h: 1.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addImage({ data: icons.hands, x: 0.75, y: 6.15, w: 0.6, h: 0.6 });
    s.addText('카일 협력 트랙', { x: 1.5, y: 5.95, w: 4, h: 0.4, fontSize: 11, fontFace: 'Malgun Gothic', bold: true, color: GOLD, valign: 'top', margin: 0 });
    s.addText('한국 기록이 AI 코드베이스 + 아랍어·불어 임베딩 모델 통합 워크숍 (1주, 화상)', {
      x: 1.5, y: 6.35, w: 11.0, h: 0.55, fontSize: 13, fontFace: 'Malgun Gothic', color: ICE, valign: 'top', margin: 0,
    });

    addFooter(s);
  }

  // ====================================================================
  // ===== DEMO 4: BankForensics =====
  // ====================================================================
  // 18. Section divider
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: DARK };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 4, y: H - 3, w: 6, h: 6, fill: { color: NAVY, transparency: 30 }, line: { width: 0 } });

    s.addText('Demo 04', { x: 0.9, y: 2.2, w: 12, h: 0.7, fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('BankForensics', { x: 0.9, y: 2.9, w: 12, h: 1.4, fontSize: 64, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0 });
    s.addText('AI Authenticity Verification — v7.0', { x: 0.9, y: 4.4, w: 12, h: 0.6, fontSize: 22, fontFace: 'Georgia', italic: true, color: ICE, margin: 0 });
    s.addText('재무 기록의 진본성을 검증하는 포렌식 AI — 소송 지원용으로 개발', { x: 0.9, y: 5.0, w: 12, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    addFooter(s);
  }

  // 19. Problem
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'The Problem', '스캔된 재무 기록의 위·변조를 어떻게 탐지하는가');

    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 12.3, h: 1.1, fill: { color: LIGHT_BG }, line: { color: RED, width: 1.5 } });
    s.addImage({ data: icons.warn, x: 0.75, y: 2.05, w: 0.7, h: 0.7 });
    s.addText('이혼·상속·법인 소송에서 한 쪽이 제출한 \"은행 거래 내역서\"가 변조됐다면?', {
      x: 1.65, y: 1.85, w: 11.0, h: 1.1,
      fontSize: 15, fontFace: 'Malgun Gothic', bold: true, color: NAVY, valign: 'middle', margin: 0,
    });

    // 3가지 위변조 유형
    const types = [
      { title: '픽셀 수준 변조', body: '숫자 0→8 픽셀 덧칠. 압축 흔적 불일치.', icon: icons.search },
      { title: '메타데이터 조작', body: 'PDF 작성 시각·소프트웨어 정보 위조.', icon: icons.file },
      { title: '거래 패턴 이상', body: '시계열·금액 분포의 통계적 비정상.', icon: icons.bal },
    ];
    types.forEach((t, i) => {
      const x = 0.5 + i * 4.15;
      s.addShape(pres.shapes.RECTANGLE, { x, y: 3.4, w: 4.0, h: 2.6, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x, y: 3.4, w: 4.0, h: 0.6, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(t.title, { x, y: 3.4, w: 4.0, h: 0.6, fontSize: 14, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addImage({ data: t.icon, x: x + 1.65, y: 4.2, w: 0.7, h: 0.7 });
      s.addText(t.body, { x: x + 0.2, y: 5.0, w: 3.6, h: 0.95, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', align: 'center', valign: 'top', margin: 0 });
    });

    // 결론
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.3, w: 12.3, h: 0.65, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('AI는 사람 눈에 보이지 않는 흔적을 3가지 차원에서 동시에 검사한다.', {
      x: 0.5, y: 6.3, w: 12.3, h: 0.65, fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 20. Architecture
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'BankForensics v7.0 Stack', '3-tier authenticity engine');

    const tiers = [
      { name: 'Pixel Forensics', tech: 'CNN 기반 변조 흔적 탐지 · ELA · noise residual analysis', icon: icons.search },
      { name: 'Metadata Audit',  tech: 'PDF/이미지 메타 추출 · 생성 시각·SW 일관성 검증',          icon: icons.file },
      { name: 'Pattern Anomaly', tech: '거래 시계열·금액 분포 · Benford\'s Law · LSTM',            icon: icons.bal },
    ];
    tiers.forEach((t, i) => {
      const y = 1.9 + i * 1.4;
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 12.3, h: 1.2, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 0.12, h: 1.2, fill: { color: GOLD }, line: { width: 0 } });
      s.addImage({ data: t.icon, x: 0.85, y: y + 0.25, w: 0.7, h: 0.7 });
      s.addText(t.name, { x: 1.8, y: y + 0.15, w: 4, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(t.tech, { x: 1.8, y: y + 0.65, w: 10.5, h: 0.5, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0 });
    });

    // 결합 점수
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 6.3, w: 12.3, h: 0.65, fill: { color: NAVY }, line: { width: 0 } });
    s.addText('3개 점수를 가중 합산 → 0–100 진본성 지수 · 70 미만 시 정밀 분석 권고', {
      x: 0.5, y: 6.3, w: 12.3, h: 0.65, fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
    });

    addFooter(s);
  }

  // 21. Case
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Real Case', 'K-Bank 거래 데이터 분석 — 이혼 소송 지원');

    // 좌측: 사례 요약
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.85, w: 6.0, h: 5.0, fill: { color: LIGHT_BG }, line: { color: NAVY, width: 1 } });
    s.addText('사례 개요', { x: 0.7, y: 2.0, w: 5.6, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });

    s.addText([
      { text: '의뢰: ', options: { bold: true, color: NAVY, fontSize: 12, breakLine: true } },
      { text: '\n변호인단', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n\n쟁점: ', options: { bold: true, color: NAVY, fontSize: 12, breakLine: true } },
      { text: '\n상대측이 제출한 24개월 거래 내역 PDF의 일부 금액 변조 의심', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n\n방법: ', options: { bold: true, color: NAVY, fontSize: 12, breakLine: true } },
      { text: '\nBankForensics 3-tier 분석 + 사람 검토', options: { color: '333333', fontSize: 12, breakLine: true } },
      { text: '\n\n결과: ', options: { bold: true, color: NAVY, fontSize: 12, breakLine: true } },
      { text: '\n7건 변조 식별 — 픽셀 흔적 5건 + 메타데이터 2건', options: { color: NAVY, fontSize: 12, bold: true } },
    ], { x: 0.7, y: 2.6, w: 5.6, h: 4.0, fontFace: 'Malgun Gothic', margin: 0, valign: 'top' });

    // 우측: 결과 지표
    s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.85, w: 5.9, h: 5.0, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 6.9, y: 1.85, w: 5.9, h: 0.1, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('분석 지표', { x: 7.1, y: 2.0, w: 5.5, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: GOLD, margin: 0 });

    const metrics = [
      { val: '7', label: '변조 의심 거래 발견' },
      { val: '42 / 100', label: '진본성 지수 (정밀분석 권고)' },
      { val: '12시간', label: '분석 소요 (사람 단독 시 80시간 추정)' },
    ];
    metrics.forEach((m, i) => {
      const y = 2.7 + i * 1.3;
      s.addText(m.val, { x: 7.1, y, w: 5.5, h: 0.7, fontSize: 32, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0 });
      s.addText(m.label, { x: 7.1, y: y + 0.7, w: 5.5, h: 0.4, fontSize: 12, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    });

    addFooter(s);
  }

  // 22. Morocco implication
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Morocco Implication', '#4 Khadija의 \"재무 기록 보안\" 질문 + 사법 디지털 전환');

    // 상단
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.7, w: 12.3, h: 0.85, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.7, w: 0.15, h: 0.85, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('재무 기록은 \"보관\"보다 \"증거 능력 입증\"이 본질 — AI가 그 입증을 자동화한다.', {
      x: 0.8, y: 1.7, w: 12, h: 0.85,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: GOLD, valign: 'middle', margin: 0,
    });

    // 4 도메인
    const domains = [
      { title: '재무 기록 검증', body: '#4 Khadija의 보안 질문에 직접 응답. ANM 내부 감사 도구로 활용.', icon: icons.bal },
      { title: '사법 디지털 전환', body: '모로코 법원의 전자증거 도입 — 진본성 입증 표준 도구화.', icon: icons.uni },
      { title: '식민지 시기 문서', body: '오래된 스캔본의 위변조 식별 — 역사 연구 정확도 향상.', icon: icons.file },
      { title: '행정 부패 방지', body: '계약·예산 문서의 변조 탐지 — 투명성 도구.', icon: icons.shield },
    ];
    domains.forEach((d, i) => {
      const row = Math.floor(i / 2);
      const col = i % 2;
      const x = 0.5 + col * 6.25;
      const y = 2.8 + row * 1.95;
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 6.05, h: 1.75, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1 } });
      s.addImage({ data: d.icon, x: x + 0.2, y: y + 0.3, w: 0.7, h: 0.7 });
      s.addText(d.title, { x: x + 1.1, y: y + 0.15, w: 4.8, h: 0.5, fontSize: 15, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(d.body, { x: x + 1.1, y: y + 0.65, w: 4.8, h: 1.0, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0 });
    });

    addFooter(s);
  }

  // ====================================================================
  // ===== CLOSING =====
  // ====================================================================
  // 23. Closing section divider
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: DARK };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 4, y: H - 3, w: 6, h: 6, fill: { color: NAVY, transparency: 30 }, line: { width: 0 } });

    s.addText('Closing', { x: 0.9, y: 2.2, w: 12, h: 0.7, fontSize: 24, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
    s.addText('Korea–Morocco', { x: 0.9, y: 2.9, w: 12, h: 1.0, fontSize: 56, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0 });
    s.addText('Cooperation Track Proposal', { x: 0.9, y: 4.0, w: 12, h: 0.9, fontSize: 44, fontFace: 'Georgia', bold: true, color: GOLD, margin: 0 });
    s.addText('Day 6 ADD 1:1 면담에서 구체화될 협력 트랙 제안', { x: 0.9, y: 5.1, w: 12, h: 0.5, fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    addFooter(s);
  }

  // 24. 4 tracks overview
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, '4 Cooperation Tracks', '오늘 시연한 4개 시스템이 모두 모로코 협력 후보');

    const tracks = [
      { num: '01', name: 'KARDA',          tag: 'Multi-Archive',     body: '프랑스 식민지 기록 → 다국 아카이브 검색', icon: icons.proj },
      { num: '02', name: 'IARNA-Maghreb',  tag: 'Knowledge Graph',   body: '메타데이터 통일 후 12개월 그래프 구축',     icon: icons.brain },
      { num: '03', name: '기록이-MA',       tag: 'Multi-lingual RAG', body: '법 69.99 + 아랍어·불어 RAG',                icon: icons.robot },
      { num: '04', name: 'BankForensics',  tag: 'Authenticity',      body: '재무·법정 증거 진본성 자동 검증',           icon: icons.shield },
    ];
    tracks.forEach((t, i) => {
      const x = 0.5 + (i % 2) * 6.25;
      const y = 1.85 + Math.floor(i / 2) * 2.55;
      // 카드
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 6.05, h: 2.35, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1.5 } });
      // 번호 박스
      s.addShape(pres.shapes.RECTANGLE, { x, y, w: 1.5, h: 2.35, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(t.num, { x, y: y + 0.45, w: 1.5, h: 1.0, fontSize: 56, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addImage({ data: t.icon, x: x + 0.4, y: y + 1.55, w: 0.7, h: 0.7 });

      // 콘텐츠
      s.addText(t.tag, { x: x + 1.7, y: y + 0.2, w: 4.2, h: 0.4, fontSize: 11, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
      s.addText(t.name, { x: x + 1.7, y: y + 0.55, w: 4.2, h: 0.65, fontSize: 22, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(t.body, { x: x + 1.7, y: y + 1.3, w: 4.2, h: 0.95, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', valign: 'top', margin: 0 });
    });

    addFooter(s);
  }

  // 25. Timeline
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Timeline', '단기 · 중기 · 장기 3단계');

    const phases = [
      { phase: '단기', term: '6개월', items: ['영문 1매 정리본 4종', 'KARDA·IARNA 코드 GitHub 공개', '화상 워크숍 1회 (4시간)', '카일–ANM·ADD 정기 채널 개설'], color: ICE, textColor: NAVY },
      { phase: '중기', term: '1–2년', items: ['모로코 데이터 파일럿 (KARDA)', 'IARNA-Maghreb 메타데이터 합의', '기록이-MA 알파 버전', '카일 모로코 방문 워크숍'], color: GOLD, textColor: NAVY },
      { phase: '장기', term: '3년+',  items: ['공동 연구·논문 발표', 'NAK–ANM MOU 체결', '한–모 기록관리 정례 학술회의', '4트랙 통합 운영 단계'], color: NAVY, textColor: GOLD },
    ];
    phases.forEach((p, i) => {
      const x = 0.5 + i * 4.27;
      s.addShape(pres.shapes.RECTANGLE, { x, y: 1.85, w: 4.05, h: 0.85, fill: { color: p.color }, line: { width: 0 } });
      s.addText(p.phase, { x, y: 1.9, w: 4.05, h: 0.4, fontSize: 18, fontFace: 'Malgun Gothic', bold: true, color: p.textColor, align: 'center', margin: 0 });
      s.addText(p.term, { x, y: 2.3, w: 4.05, h: 0.35, fontSize: 12, fontFace: 'Georgia', italic: true, color: p.textColor, align: 'center', margin: 0 });

      s.addShape(pres.shapes.RECTANGLE, { x, y: 2.8, w: 4.05, h: 4.0, fill: { color: LIGHT_BG }, line: { color: p.color, width: 1 } });
      p.items.forEach((it, j) => {
        const yy = 3.0 + j * 0.85;
        s.addImage({ data: icons.check, x: x + 0.2, y: yy + 0.1, w: 0.35, h: 0.35 });
        s.addText(it, { x: x + 0.7, y: yy, w: 3.3, h: 0.7, fontSize: 11, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
      });
    });

    addFooter(s);
  }

  // 26. ROI / Why now
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Why Now?', '모로코는 leapfrog의 기회를 가진 드문 위치');

    const why = [
      { num: '01', title: '시점의 일치', body: '모로코의 법 69.99 개정 + 200만 건 디지털화 = 한국 2007년 시점과 정확히 겹침' },
      { num: '02', title: '기술의 성숙', body: 'RAG·지식그래프·CNN 변조 탐지 — 모두 오픈소스 + 한국 사례 검증 완료' },
      { num: '03', title: '카운터파트의 존재', body: 'ADD = 디지털 컨트롤타워. 한국의 행정안전부/디플정에 해당 — 카일이 직접 채널 보유' },
      { num: '04', title: '비용의 비대칭', body: '한국이 10년에 걸쳐 만든 자산 → 모로코는 1–2년에 활용 가능' },
    ];
    why.forEach((w, i) => {
      const y = 1.85 + i * 1.2;
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 12.3, h: 1.05, fill: { color: LIGHT_BG }, line: { color: GOLD, width: 1 } });
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 1.0, h: 1.05, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(w.num, { x: 0.5, y, w: 1.0, h: 1.05, fontSize: 26, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addText(w.title, { x: 1.7, y: y + 0.1, w: 11.0, h: 0.45, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });
      s.addText(w.body, { x: 1.7, y: y + 0.55, w: 11.0, h: 0.5, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', margin: 0 });
    });

    addFooter(s);
  }

  // 27. Next Step
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: WHITE };
    pageTitle(s, 'Next Step', 'Day 6 ADD 1:1 면담에서 구체화');

    // 중앙 핵심
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.8, w: 12.3, h: 1.4, fill: { color: NAVY }, line: { width: 0 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 1.8, w: 12.3, h: 0.15, fill: { color: GOLD }, line: { width: 0 } });
    s.addText('⭐ Day 6 오찬 시간 — #15 응답자 15 (ADD) 1:1 면담', {
      x: 0.5, y: 1.9, w: 12.3, h: 0.6,
      fontSize: 20, fontFace: 'Malgun Gothic', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0,
    });
    s.addText('한국 NAK 부장급 + 카일 동석 · 4개 트랙 중 최우선 1개 합의 목표', {
      x: 0.5, y: 2.5, w: 12.3, h: 0.5,
      fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: ICE, align: 'center', valign: 'middle', margin: 0,
    });

    // 회의 어젠다
    s.addText('1:1 면담 어젠다 (60분)', { x: 0.5, y: 3.5, w: 12.3, h: 0.5, fontSize: 16, fontFace: 'Malgun Gothic', bold: true, color: NAVY, margin: 0 });

    const agenda = [
      { time: '00–10', topic: '인사 · 본 연수 소회 · ADD 우선순위 확인' },
      { time: '10–25', topic: '한국 4개 트랙 핵심 가치 제안 (카일)' },
      { time: '25–40', topic: '모로코 측 응답 — 우선순위 선택 + 제약조건' },
      { time: '40–55', topic: '6개월 단기 실행 합의 (양측 컨택 + 화상 워크숍 일정)' },
      { time: '55–60', topic: '후속 채널 확정 + 카운터파트 지명' },
    ];
    agenda.forEach((a, i) => {
      const y = 4.1 + i * 0.55;
      s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y, w: 1.6, h: 0.45, fill: { color: NAVY }, line: { width: 0 } });
      s.addText(a.time, { x: 0.5, y, w: 1.6, h: 0.45, fontSize: 12, fontFace: 'Georgia', bold: true, color: GOLD, align: 'center', valign: 'middle', margin: 0 });
      s.addShape(pres.shapes.RECTANGLE, { x: 2.2, y, w: 10.6, h: 0.45, fill: { color: LIGHT_BG }, line: { color: ICE, width: 0.5 } });
      s.addText(a.topic, { x: 2.4, y, w: 10.4, h: 0.45, fontSize: 12, fontFace: 'Malgun Gothic', color: '333333', valign: 'middle', margin: 0 });
    });

    addFooter(s);
  }

  // 28. Thank you
  pg++;
  {
    const s = pres.addSlide();
    s.background = { color: NAVY };
    s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 0.25, h: H, fill: { color: GOLD }, line: { width: 0 } });
    s.addShape(pres.shapes.OVAL, { x: W - 3, y: -1, w: 5, h: 5, fill: { color: ICE, transparency: 85 }, line: { width: 0 } });

    s.addText('Thank You', { x: 0.9, y: 2.2, w: 11, h: 1.5, fontSize: 78, fontFace: 'Georgia', bold: true, color: WHITE, margin: 0 });
    s.addText('Shukran · Merci · 감사합니다', { x: 0.9, y: 3.7, w: 11, h: 0.7, fontSize: 24, fontFace: 'Malgun Gothic', color: GOLD, margin: 0 });
    s.addShape(pres.shapes.LINE, { x: 0.9, y: 4.7, w: 3, h: 0, line: { color: GOLD, width: 2 } });

    s.addText('Kyle  |  국가기록원 기록관리교육센터', { x: 0.9, y: 5.0, w: 11, h: 0.4, fontSize: 14, fontFace: 'Malgun Gothic', color: ICE, margin: 0 });
    s.addText('@카일의_AI_기록관리  ·  2026', { x: 0.9, y: 5.4, w: 11, h: 0.4, fontSize: 12, fontFace: 'Georgia', italic: true, color: MUTED, margin: 0 });

    s.addText('"모로코는 한국의 \'기술\'이 아니라 \'기록관리 국가 모델\'을 벤치마킹하려 한다."', {
      x: 0.9, y: 6.2, w: 11.5, h: 0.5, fontSize: 13, fontFace: 'Malgun Gothic', italic: true, color: ICE, margin: 0,
    });
    s.addText('Soli Deo Gloria.', { x: 0.9, y: 6.95, w: 11, h: 0.4, fontSize: 14, fontFace: 'Georgia', italic: true, color: GOLD, margin: 0 });
  }

  // Done
  await pres.writeFile({ fileName: '/home/claude/morocco/모로코연수단_강사용_시연슬라이드.pptx' });
  console.log('Saved:', '/home/claude/morocco/모로코연수단_강사용_시연슬라이드.pptx');
})();
