// 강사용 답변키트 v2 — DOCX
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  HeadingLevel, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, PageBreak
} = require('docx');

const FONT = 'Malgun Gothic';
const NAVY = '1F4E78';
const GOLD = 'BF9000';
const RED = 'C00000';
const GREEN = '2E7D32';
const GRAY = '7F7F7F';
const LIGHT_BG = 'F4F6FB';
const HEADER_FILL = '1F4E78';

// ===== Helpers =====
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 120, before: opts.before ?? 0, line: 320 },
    alignment: opts.align ?? AlignmentType.LEFT,
    children: [new TextRun({ text, font: FONT, size: opts.size ?? 22, bold: opts.bold, color: opts.color, italics: opts.italics })],
  });
}

function multi(runs, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 120, before: opts.before ?? 0, line: 320 },
    alignment: opts.align ?? AlignmentType.LEFT,
    children: runs.map(r => new TextRun({ font: FONT, size: r.size ?? 22, ...r })),
  });
}

function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 200 },
    children: [new TextRun({ text, font: FONT, size: 36, bold: true, color: NAVY })],
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 280, after: 160 },
    children: [new TextRun({ text, font: FONT, size: 28, bold: true, color: NAVY })],
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 120 },
    children: [new TextRun({ text, font: FONT, size: 24, bold: true, color: GOLD })],
  });
}
function h4(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_4,
    spacing: { before: 160, after: 100 },
    children: [new TextRun({ text, font: FONT, size: 22, bold: true, color: NAVY })],
  });
}

function bullet(text, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80, line: 300 },
    children: [new TextRun({ text, font: FONT, size: 22 })],
  });
}
function bulletRich(runs, level = 0) {
  return new Paragraph({
    numbering: { reference: 'bullets', level },
    spacing: { after: 80, line: 300 },
    children: runs.map(r => new TextRun({ font: FONT, size: 22, ...r })),
  });
}

function quote(text, color = '595959') {
  return new Paragraph({
    spacing: { before: 100, after: 160, line: 320 },
    indent: { left: 432 },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 8 } },
    children: [new TextRun({ text, font: FONT, size: 21, italics: true, color })],
  });
}

function quoteEnglish(text) {
  return new Paragraph({
    spacing: { before: 100, after: 160, line: 320 },
    indent: { left: 432 },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: NAVY, space: 8 } },
    children: [new TextRun({ text, font: 'Calibri', size: 21, color: '333333' })],
  });
}

const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function tcell(text, opts = {}) {
  return new TableCell({
    borders: cellBorders,
    width: { size: opts.w, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.align ?? AlignmentType.LEFT,
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text, font: opts.font ?? FONT, size: opts.size ?? 20, bold: opts.bold, color: opts.color, italics: opts.italics })],
    })],
  });
}

function table(rows, totalWidth = 9360) {
  const colCount = rows[0].cells.length;
  const firstRowWidths = rows[0].cells.map(c => c.w || Math.floor(totalWidth / colCount));
  return new Table({
    width: { size: totalWidth, type: WidthType.DXA },
    columnWidths: firstRowWidths,
    rows: rows.map((row, rowIdx) =>
      new TableRow({
        tableHeader: rowIdx === 0,
        children: row.cells.map((c, i) =>
          tcell(c.text, {
            w: firstRowWidths[i],
            fill: c.fill ?? (rowIdx === 0 ? HEADER_FILL : undefined),
            bold: c.bold ?? (rowIdx === 0),
            color: c.color ?? (rowIdx === 0 ? 'FFFFFF' : undefined),
            align: c.align ?? AlignmentType.LEFT,
            size: c.size ?? 20,
            font: c.font,
            italics: c.italics,
          })
        ),
      })
    ),
  });
}

const children = [];

// ============================================================
// 표지
// ============================================================
children.push(new Paragraph({
  spacing: { before: 1400, after: 200 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '모로코 국가기록원 연수단', font: FONT, size: 32, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 200 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '강사용 답변키트', font: FONT, size: 56, bold: true, color: NAVY })],
}));
children.push(new Paragraph({
  spacing: { after: 100 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Instructor Response Kit v2', font: 'Georgia', size: 24, italics: true, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 1000 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '시간표 · 모범 답변 · 개인 응대 · 시연 슬라이드 · 영·불 용어집 통합본', font: FONT, size: 18, color: GOLD })],
}));

children.push(new Table({
  width: { size: 6000, type: WidthType.DXA },
  columnWidths: [2000, 4000],
  alignment: AlignmentType.CENTER,
  rows: [
    new TableRow({ children: [tcell('발행', { w: 2000, fill: 'F2F2F2', bold: true }), tcell('국가기록원 기록관리교육센터', { w: 4000 })]}),
    new TableRow({ children: [tcell('작성', { w: 2000, fill: 'F2F2F2', bold: true }), tcell('카일 (@카일의_AI_기록관리)', { w: 4000 })]}),
    new TableRow({ children: [tcell('작성일', { w: 2000, fill: 'F2F2F2', bold: true }), tcell('2026-05-12', { w: 4000 })]}),
    new TableRow({ children: [tcell('적용 일정', { w: 2000, fill: 'F2F2F2', bold: true }), tcell('Day 1~7 구조 (실 일정에 매핑)', { w: 4000 })]}),
    new TableRow({ children: [tcell('분류', { w: 2000, fill: 'F2F2F2', bold: true }), tcell('대외 비공개 — 강사진·운영진 전용', { w: 4000 })]}),
  ],
}));

children.push(new Paragraph({
  spacing: { before: 1600 }, alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 20, italics: true, color: GRAY })],
}));
children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 0
// ============================================================
children.push(h1('Part 0. 한눈에 보기'));

children.push(h2('연수단 구성'));
children.push(bullet('15명 (남 4·여 11) / 출생 1966–1994 / 모로코 국가기록원(ANM) 13명 + 모로코 디지털개발청(ADD) 1명 + 통신·확산부 1명'));
children.push(bullet('부서: 수집·처리 6, 재무·회계 4, 인사 2, 기타 3'));
children.push(bullet('참가 이력: 신규 6 · 1차 3 · 1·2차 재방문 4 · 2차 1 · 다국 연수 이력자 다수'));

children.push(h2('강사 사전 인지 사항'));
children.push(table([
  { cells: [
    { text: '항목', w: 2000 },
    { text: '내용', w: 4400 },
    { text: '액션', w: 2960 },
  ]},
  { cells: [{ text: '⚠ 건강 배려', bold: true, color: RED }, { text: '#13 응답자 13 — 2025.5. 신장이식' }, { text: '식사 옵션, 휴식실, 체력 안배' }]},
  { cells: [{ text: '언어 배려', bold: true }, { text: '영어 11 · 불어 3 · 혼용 1' }, { text: '핵심 슬라이드 영·불 병기' }]},
  { cells: [{ text: '재방문 5명', bold: true }, { text: '#8, #9, #10, #11, #12' }, { text: '기초 반복 지양, 심화·실습' }]},
  { cells: [{ text: '상위 의전', bold: true }, { text: '#1 (비식별) (Head of Service)' }, { text: '좌장, 환영사·만찬 좌석' }]},
  { cells: [{ text: '⭐ 카운터파트', bold: true, color: RED }, { text: '#15 누리아 (ADD)' }, { text: '별도 1:1 면담 1시간 — MOU 단초' }]},
  { cells: [{ text: '무발화형', bold: true }, { text: '#2 (비식별)' }, { text: '중반 자유 Q&A에서 직접 호명' }]},
]));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 1. 시간표
// ============================================================
children.push(h1('Part 1. 일자별 운영 시간표 골격'));
children.push(p('7일 과정 가정 — 실제 일정 확정 시 모듈을 그대로 옮겨 사용. 사전 설문 응답 분석에서 도출된 시수 비중을 반영.', { italics: true, color: GRAY, size: 20 }));

const dayPlans = [
  {
    day: 'Day 1 — Welcome · Orientation · Foundation',
    rows: [
      ['09:30–10:30', '환영식', 'NAK 원장 + 좌장 인사 (#1 (비식별))', '영·불 자막'],
      ['10:30–11:00', '휴식', '—', '#13 휴식실'],
      ['11:00–12:30', 'Module 1', '한국 기록관리 체계 개관', '영문 슬라이드'],
      ['12:30–14:00', '오찬', '자기소개 라운드', '#13 식사 옵션 확인'],
      ['14:00–15:30', 'Module 2', '공공기록물법 핵심 조항', '영문본 + 불문 키워드'],
      ['15:30–17:00', 'Q&A 1', '자유 질의응답 + 자기 목표 발표', '#2 발화 유도'],
    ],
  },
  {
    day: 'Day 2 — 한국 기록관리 발전사 · 정책 결정',
    rows: [
      ['09:30–11:00', 'Module 3', 'NAK 발전사 1962→현재', '#7·#15 직접 요청'],
      ['11:00–11:20', '휴식', '—', '—'],
      ['11:20–12:30', 'Module 4', '정책 시행착오와 교훈', '스토리텔링'],
      ['12:30–14:00', '오찬', '—', '—'],
      ['14:00–15:30', 'Module 5', 'SAE/RMS/CAMS 3단계 아키텍처', '다이어그램 + 데모'],
      ['15:30–17:00', '워크숍 1', '모로코 법 69.99 vs. 한국법 비교', '#7 중심'],
    ],
  },
  {
    day: 'Day 3 — 디지털 기록관리 · 장기보존 · 진본성',
    rows: [
      ['09:30–11:00', 'Module 6', '디지털 장기보존 · OAIS', '#8 핵심'],
      ['11:00–11:20', '휴식', '—', '—'],
      ['11:20–12:30', 'Module 7', '진본성·신뢰성·무결성·이용가능성', '전자서명·해시 데모'],
      ['12:30–14:00', '오찬', '—', '—'],
      ['14:00–15:30', 'Module 8', '디지털·물리 통합 관리', '#8·#11 요청'],
      ['15:30–17:00', 'Q&A 2', 'SAE 구축 라운드테이블', '#11·#13 RM Policy'],
    ],
  },
  {
    day: 'Day 4 — 대전 기록보존센터 견학 · 복원 실습',
    rows: [
      ['08:00', '출발', '서울→대전 (KTX/버스)', '#13 좌석 배려'],
      ['10:30–12:00', '견학', '보존시설·서고·실험실', '영·불 가이드'],
      ['12:00–13:30', '오찬', '대전 현지', '—'],
      ['13:30–16:30', '복원 실습', '종이 복원·일본지 배접·탈산처리', 'Collection 6명 중심'],
      ['16:30–17:00', '정리·이동', '복귀', '—'],
    ],
  },
  {
    day: 'Day 5 — 예산·재무 · 공공열람 vs. 개인정보',
    rows: [
      ['09:30–10:30', 'Module 9', 'NAK 예산 편성·집행·결산', '#4·#5·#9·#10'],
      ['10:30–11:00', '휴식', '—', '—'],
      ['11:00–12:30', 'Module 10', '재무 기록 보안·접근권한·감사', '#4 직접 요청'],
      ['12:30–14:00', '오찬', '—', '—'],
      ['14:00–15:30', 'Module 11', '비공개 7가지 사유 · 부분공개', '#5 직접 요청'],
      ['15:30–17:00', 'Module 12', '개인정보보호법 교차 적용', '#4·#5 합동'],
    ],
  },
  {
    day: 'Day 6 — AI · 기술 (카일 직강) · 시청각 · 거버넌스',
    rows: [
      ['09:30–11:00', 'Module 13', 'AI 기록관리 패러다임 (카일)', 'KARDA · IARNA · 기록이'],
      ['11:00–11:20', '휴식', '—', '—'],
      ['11:20–12:30', 'Module 14', '자동분류 · OCR · 진본성 AI (카일)', 'BankForensics 사례'],
      ['12:30–14:00', '오찬', '⭐ #15 누리아 1:1 면담 시작', 'NAK 부장+카일 MOU 논의'],
      ['14:00–15:30', 'Module 15', '시청각 보존 (BWF·MXF)', '#1 직접 요청'],
      ['15:30–17:00', '워크숍 2', '시스템 거버넌스 (자체 vs. 위탁)', '#14·#15 직접 요청'],
    ],
  },
  {
    day: 'Day 7 — 종합 토론 · 협력 트랙 · 수료',
    rows: [
      ['09:30–11:00', 'Module 16', '한국 도전과제 · 모로코 적용', '#12·#15 요청'],
      ['11:00–11:20', '휴식', '—', '—'],
      ['11:20–12:30', '라운드테이블', '한–모 협력 잠재 트랙', '8종 산출물 배포'],
      ['12:30–14:00', '만찬', '수료 만찬', '원장 · #1 좌장'],
      ['14:00–15:30', '수료식', '수료증·사진', '원장'],
      ['15:30–17:00', '마무리', '연락처·USB·사이버교육원 ID', '운영진'],
    ],
  },
];

dayPlans.forEach(d => {
  children.push(h3(d.day));
  const rows = [
    { cells: [
      { text: '시간', w: 1500, align: AlignmentType.CENTER },
      { text: '모듈', w: 1700 },
      { text: '내용', w: 4000 },
      { text: '비고', w: 2160 },
    ]},
    ...d.rows.map(r => ({ cells: [
      { text: r[0], align: AlignmentType.CENTER, bold: true, color: NAVY },
      { text: r[1], bold: true },
      { text: r[2] },
      { text: r[3], italics: true, color: GRAY },
    ]})),
  ];
  children.push(table(rows));
  children.push(p('', { after: 80 }));
});

children.push(h3('핵심 운영 원칙'));
children.push(bullet('재방문 5명 우선 배려: Day 3·4 심화 세션에서 추가 질문 권한 부여'));
children.push(bulletRich([{ text: '⭐ Day 6 오찬 동시 ADD 면담: ', bold: true, color: RED }, { text: '누리아(#15) 1:1 면담을 일정에 명시적으로 박아둠 — 운영진 사전 협의 필수' }]));
children.push(bullet('#13 건강 동선: Day 4 대전 이동·견학에서 좌석·휴식 배려 필수, 본인 의향에 따라 견학 일부 면제 가능'));
children.push(bullet('Day 1 Q&A 1 시점에 #2 (비식별)에게 "What would you most like to learn this week?" 직접 호명'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 2. 11개 클러스터 모범 답변
// ============================================================
children.push(h1('Part 2. 11개 클러스터별 모범 답변'));
children.push(p('각 클러스터마다: (1) 영문 표준 답변 200단어 (통역사·강사진 공통 활용), (2) 한국어 요약, (3) 예상 후속 질문 3개와 응답 키워드.', { italics: true, color: GRAY, size: 20 }));

const clustersData = [
  {
    title: 'A. 디지털 장기보존 · 진본성 · SAE/RMS ⭐',
    weight: '★★★★★ (최우선)',
    raisers: '#8 Loubna · #11 Laila · #13 Siham · #15 Nouria',
    en: "Korea ensures long-term preservation and authenticity of born-digital records through a four-pillar approach: legal foundation, tiered systems, standardized formats, and proactive obsolescence management. Legally, the 2007 Public Records Management Act mandates four core principles—authenticity, reliability, integrity, and usability—for all electronic records throughout their lifecycle. Systemically, records flow through a three-tier architecture: agency-level RMS at the creation point, intermediate records centers, and the Central Archives Management System (CAMS) at NAK. Each tier preserves provenance metadata and chain-of-custody evidence. Format-wise, Korea standardizes on PDF/A for documents and a custom XML-based NEO format for structured records, with mandatory long-term preservation formats. Authenticity is technically guaranteed through digital signatures, RFC 3161 timestamping, and hash-value verification at every transfer. To address format obsolescence, NAK operates a format registry, conducts periodic migration cycles, and maintains emulation environments for legacy formats. The OAIS reference model underpins the entire preservation strategy.",
    ko: '한국은 법적 기반·계층적 시스템·표준화 포맷·노후화 선제 대응의 4축으로 디지털 원본기록의 장기보존과 진본성을 보장한다. 공공기록물법(2007 전부개정)이 진본성·신뢰성·무결성·이용가능성 4대 원칙을 명문화했으며, 시스템은 처리과 RMS → 기록관 → CAMS(영구) 3단계로 구성된다. 포맷은 PDF/A와 XML 기반 NEO를 표준으로 채택하고, 전자서명·타임스탬프·해시값으로 진본성을 기술적으로 보장한다. 포맷 노후화에는 포맷 레지스트리·주기적 마이그레이션·에뮬레이션으로 대응하며, 전체 보존전략은 OAIS 참조모델 기반이다.',
    fu: [
      ['얼마나 자주 포맷 마이그레이션을 수행하는가?', '포맷 위험도 등급에 따라 5–10년 주기. NAK 포맷 레지스트리에서 지원 종료 예정 포맷을 사전 식별 → 단계적 변환.'],
      ['클라우드 기록은 어떻게 다루는가?', '이관 시점에 SaaS API로 추출 → 표준 포맷 변환 → NEO/PDF/A로 저장. 단, 클라우드 원본의 진본성 입증은 현재 도전과제 중 하나.'],
      ['진본성 검증 실패 시 절차는?', '해시 불일치 발견 시 즉시 격리 → 원본 재이관 요청 → 감사 로그 기록. 위·변조 의심 시 디지털 포렌식 의뢰.'],
    ],
  },
  {
    title: 'B. NAK 발전사 · 정책 의사결정',
    weight: '★★★★★ (전략 중요)',
    raisers: '#7 Mohammed · #15 Nouria',
    en: "Korea's archival modernization unfolded in four major phases. Phase 1 (1962–1998): the Government Records Preservation Office operated as a custodial body without comprehensive legal mandate. Phase 2 (1999–2006): the first Public Records Management Act established a national framework but suffered from weak enforcement and fragmented agency practice. Phase 3 (2007–2019) marked the watershed: the Act's full revision separated presidential records into a distinct law, criminalized record destruction, and mandated digital records management at every public agency. Phase 4 (2020–present): full digital transition, AI-assisted classification, and the emerging challenge of cloud and generative-AI records. Key successful decisions: tiered RMS-CAMS architecture, BRM classification, and dedicated presidential records protection. Abandoned ideas: a single nationwide uniform classification scheme (replaced by agency-level BRM autonomy) and rigid paper-disposal schedules (relaxed to allow risk-based assessment). Today's frontier challenges are SNS records, generative-AI outputs, and inter-agency interoperability.",
    ko: '한국 기록관리 현대화는 4단계로 전개됐다. 1단계(1962–98)는 정부기록보존소 시기로 통합 법제가 부재했다. 2단계(1999–2006)는 첫 공공기록물법이 도입됐으나 집행이 약했다. 3단계(2007–19)가 분수령 — 전부개정으로 대통령기록을 분리 입법하고 폐기를 범죄화했으며 모든 공공기관의 전자기록관리를 의무화했다. 4단계(2020–)는 전면 디지털, AI 자동분류, 클라우드·생성AI 산출물 대응의 시기다. 성공한 결정: RMS–CAMS 계층, BRM 분류, 대통령기록 별도 보호. 폐기된 아이디어: 전국 단일 분류체계(→ 기관별 BRM 자율로 전환), 일률적 종이폐기 일정(→ 위험기반 평가로 완화). 현재 도전과제: SNS·생성AI 기록, 기관 간 상호운용성.',
    fu: [
      ['법 전부개정의 가장 큰 정치적 장애물은?', '기관별 자율성과 폐기 권한 축소에 대한 부처 반발 → 강제 이관 + 처벌 조항으로 돌파.'],
      ['어떤 정책이 가장 큰 실패였나?', '초기 통일 분류체계 — 기관별 업무 현실을 반영하지 못해 BRM 자율로 전환. 단, 표준 메타데이터는 유지.'],
      ['어떤 정책이 가장 결실을 맺었나?', '대통령기록 별도 입법 — 정권 교체에도 기록의 연속성 확보. 모로코에도 시사점.'],
    ],
  },
  {
    title: 'C. 디지털 · 물리 기록의 통합 관리 (하이브리드)',
    weight: '★★★★',
    raisers: '#8 Loubna · #11 Laila',
    en: "Korea manages digital and physical records within a single conceptual and metadata framework, regardless of medium. Classification follows the Business Reference Model (BRM), which is function-based and medium-agnostic — paper, electronic, and audiovisual records all receive the same BRM code. Metadata applies ISAD(G) and NAK domestic standards uniformly. In CAMS, each record carries both a logical identifier and physical location attributes; for paper records, the box number, shelf, and stack location are tracked alongside the digital surrogate. Lifecycle events (transfer, appraisal, disposal) are triggered by the same retention schedule whether the record is electronic or physical. Access conditions, including the seven categories of restricted disclosure under Article 19 of the Public Records Management Act, apply identically. The system enables a single search interface that returns hybrid result sets, and digitized surrogates are linked to their physical originals via metadata. The result: archivists work with information, not media.",
    ko: '한국은 매체와 무관하게 하나의 분류·메타데이터 체계로 디지털·물리 기록을 통합 관리한다. 분류는 BRM(Business Reference Model)을 사용해 기능 기반·매체 중립이며, 종이·전자·시청각 모두 같은 BRM 코드를 받는다. 메타데이터는 ISAD(G)와 NAK 표준을 통일 적용. CAMS는 논리 식별자와 물리 위치(상자번호·서가·랙)를 함께 추적하고, 생애주기 이벤트는 동일한 보존기간표로 작동한다. 공공기록물법 19조 비공개 7가지 사유도 동일 적용. 결과: 기록전문가는 매체가 아니라 정보를 다룬다.',
    fu: [
      ['종이 기록을 디지털화한 경우 둘 다 보존하는가?', '원칙적으로 원본 보존. 디지털 사본은 열람용. 단, 보존조건 미달 종이 기록은 디지털화 후 평가 폐기 가능.'],
      ['종이 기록의 위치 정보는 누가 갱신하는가?', '기록관 운영 인력이 이관 시점에 입력 → CAMS에 자동 반영. 정기 재고조사로 검증.'],
      ['하이브리드 검색 결과는 사용자에게 어떻게 표시되나?', '단일 결과 목록에 매체 아이콘만 다르게 표시 — 디지털은 즉시 열람, 종이는 신청 후 열람.'],
    ],
  },
  {
    title: 'D. 예산 · 재무 거버넌스',
    weight: '★★★★ (Budget & Accounting 4명 집중)',
    raisers: '#4 Khadija · #5 Kawtar · #9 Meryeme · #10 Oumayma',
    en: "NAK's annual budget operates within Korea's central government finance framework. The budget structure separates the general account from special accounts. The planning cycle begins each spring with departmental needs assessment, consolidates into NAK's annual plan, undergoes Ministry of Economy and Finance review, parliamentary approval, and quarterly execution with year-end settlement. Major budget lines reflect strategic priorities: preservation facilities, digitization programs, human resources, and R&D. Financial records themselves are managed under multiple legal regimes: the Public Records Management Act ensures preservation, while the Personal Information Protection Act and procurement laws restrict access. Role-based access control limits visibility to approved personnel, and the Board of Audit and Inspection conducts annual external audits supplementing NAK's own records management compliance checks. For Morocco, the key lesson: digitization budgets should include not just scanning, but format migration reserves and trained personnel for at least a decade.",
    ko: 'NAK 연간 예산은 중앙정부 재정 체계 안에서 운영된다. 일반회계(운영·인력·정기사업)와 특별회계(시설·디지털화·R&D)로 구분되며, 봄에 부서별 수요조사 → NAK 종합 → 기재부 심의 → 국회 의결 → 분기 집행 → 결산의 사이클이다. 주요 항목: 보존시설·디지털화(현재 최대 항목)·인력·R&D. 재무 기록 자체는 공공기록물법·개인정보보호법·계약법이 교차 적용되며, 역할 기반 접근제어와 감사원 외부감사 + NAK 자체 점검이 이중으로 작동한다. 모로코 시사점: 디지털화 예산은 스캔뿐 아니라 포맷 마이그레이션 예비비 + 10년 이상의 전담 인력을 포함해야 한다.',
    fu: [
      ['재무 기록의 비공개 기간은?', '원칙적으로 30년 비공개 후 재검토. 개인 식별 정보 포함 부분은 별도 처리.'],
      ['디지털화 예산은 전체의 몇 %인가?', '최근 5년 평균 약 25–30%. 모로코 200만 건 디지털화 시 유사 비율 권장.'],
      ['예산 부족 시 우선순위는?', '법적 의무(보존) > 진행 중 디지털화 > 신규 시스템 > 연구 순. 모로코 동일 우선순위 권장.'],
    ],
  },
  {
    title: 'E. 공공열람 vs. 개인정보 보호',
    weight: '★★★★',
    raisers: '#4 Khadija · #5 Kawtar',
    en: "Korea balances transparency and privacy through a layered legal regime. Article 19 of the Public Records Management Act enumerates seven grounds for non-disclosure: national security, foreign relations, ongoing judicial proceedings, criminal investigation, personal information, corporate trade secrets, and matters significantly impairing government operations. Each restriction is time-bound — typically 30 years for security-related restrictions, shorter for others. Partial disclosure is the default response when only segments warrant protection: sensitive portions are redacted while the remainder is released. After the restriction period, automatic reclassification triggers full disclosure unless review extends protection. The Personal Information Protection Act intersects with Article 19: where 'personal information' is the sole restriction ground, the record may be released after pseudonymization or anonymization. External oversight comes from the Records Disclosure Review Committee, which adjudicates contested non-disclosure decisions, preventing unilateral suppression by agencies. The balance is dynamic, not static — every record's accessibility is periodically re-evaluated.",
    ko: '한국은 다층적 법제로 투명성과 사생활을 균형 잡는다. 공공기록물법 19조의 비공개 7대 사유: 국가안보·외교·재판진행·범죄수사·개인정보·기업영업비밀·국정운영 현저 지장. 각 사유는 기한이 정해져 있어 만료 시 자동 공개 전환된다. 부분공개가 기본 — 민감 부분만 가리고 나머지는 공개. 개인정보보호법과 교차해, 개인정보가 유일 사유라면 가명·익명 처리 후 공개한다. 기록물공개심의회가 외부 감독 기구로 작동해 비공개 결정의 일방성을 견제한다.',
    fu: [
      ['외국 정부 기록과의 관계는?', '외교부와 협의 → 상대국 동의 필요. 외교 관계 손상 우려 시 비공개 연장 가능.'],
      ['AI 가명처리의 신뢰성은?', '초안만 AI 생성, 최종 검토는 사람. 가명처리 결과는 별도 메타데이터로 추적.'],
      ['심의회 위원 구성은?', '법조·언론·시민단체·학계 외부 위원 중심. 정부 위원은 소수.'],
    ],
  },
  {
    title: 'F. AI · 기술 활용 ⭐⭐ (카일 직강)',
    weight: '★★★ (카일 전문 영역)',
    raisers: '#5 Kawtar',
    en: "AI is reshaping Korean archival practice across five domains. First, automatic classification: machine learning models map incoming records to BRM codes. Second, OCR and entity recognition: handwritten Korean and historical Chinese characters are now machine-readable, enabling semantic search via retrieval-augmented generation. Third, authenticity verification: AI models flag possible tampering in scanned financial documents — demonstrated in our BankForensics platform for litigation support. Fourth, archival discovery: knowledge-graph systems like IARNA and multi-archive relationship engines like KARDA surface hidden connections across NARA, TNA, JACAR, and Korean collections. Fifth, education and public outreach: the @카일의_AI_기록관리 channel and 기록이 AI demonstrate how RAG-based assistants can answer public records law questions accurately. Current limits: AI must augment, not replace, archivist judgment. Provenance of AI-generated classifications must itself be preserved as a record. Morocco can leapfrog by integrating AI at the system-design phase rather than retrofitting.",
    ko: 'AI는 한국 기록관리를 5개 영역에서 재편하고 있다. ① 자동 분류 — ML 모델이 BRM 코드 자동 매핑. ② OCR + RAG 검색 — 한글 손글씨와 고문서 한자 인식, 의미 기반 검색. ③ 진본성 검증 — 스캔 문서의 위변조 탐지 (BankForensics 사례). ④ 기록 발견 — IARNA(지식그래프) · KARDA(다중 아카이브). ⑤ 교육·확산 — @카일의_AI_기록관리, 기록이 AI v11. 한계: AI는 기록전문가 판단을 보조할 뿐 대체할 수 없으며, AI 산출 분류의 출처 자체가 기록으로 보존되어야 한다. 모로코 시사점: 시스템 설계 단계부터 AI를 통합하면 후행 도입의 비용을 회피할 수 있다 — 한국이 못 한 leapfrog 기회.',
    fu: [
      ['AI 분류 정확도는?', '도메인에 따라 85–95%. 사람 최종 검토 필수. 학습 데이터 품질이 결정적.'],
      ['어떤 AI 모델을 쓰는가?', '오픈소스 한국어 모델 + 자체 미세조정. 보안 기록은 로컬 추론. 클라우드 API는 비공개 기록에 사용 금지.'],
      ['Morocco에서 추천 시작 영역은?', 'OCR(아랍어/프랑스어 모두 성숙) → 자동 분류 → 진본성 검증 순. AI 거버넌스 정책 사전 수립이 핵심.'],
    ],
  },
  {
    title: 'G. 시스템 개발: 내부 vs. 민간위탁',
    weight: '★★★',
    raisers: '#14 Sara · #15 Nouria',
    en: "Korea uses a hybrid model: NAK defines standards, requirements, and architecture; private system-integration vendors build and operate the systems under contract; NAK internal staff conduct ongoing inspection, audit, and policy direction. The state owns the system; vendors own the labor. Procurement follows Korea's public IT contracting framework with mandatory open bidding above threshold values. On centralization versus distribution, Korea uses a 'distributed-with-central-standards' model. Each public agency operates its own RMS, but all systems must conform to NAK's interoperability standards, metadata schema, and transfer protocols. CAMS at NAK receives permanent records from all agencies through standardized transfer mechanisms. For Morocco, we recommend separating strategic governance (which the Digital Development Agency can lead) from archival expertise (which the National Archives should retain). The DDA can drive digital infrastructure; the National Archives sets archival standards. The risk to avoid: letting IT contractors define archival policy by default.",
    ko: '한국은 혼합 모델이다 — NAK가 표준·요구사항·아키텍처를 정의, 민간 SI 업체가 구축·운영, NAK 내부 인력이 감리·정책 방향을 유지. 국가가 시스템을 소유하고 민간이 노동을 제공. 일정 금액 이상은 공개경쟁입찰 의무. 중앙집중 vs. 분산은 "분산 + 중앙 표준" 모델 — 기관별 자체 RMS + NAK의 메타데이터·상호운용성·이관 표준. CAMS가 모든 기관의 영구 기록을 표준 절차로 수합. 모로코 권장: 전략 거버넌스(ADD가 주도)와 기록 전문성(NAK 측이 보유)을 분리. 피해야 할 위험: IT 외주가 기록정책을 사실상 정의하는 상황.',
    fu: [
      ['외주 의존도가 높으면 위험하지 않나?', '그래서 표준·감리는 반드시 내부에. 운영 매뉴얼·소스코드 에스크로 의무화.'],
      ['기관별 RMS 차이는 어떻게 통제하는가?', '표준 적합성 인증제 — NAK가 인증한 RMS만 공공기관 도입 가능.'],
      ['Morocco의 분산 모델 도입 단계는?', '1단계 부처별 RMS 보유 의무화 → 2단계 표준 메타데이터 통일 → 3단계 ADD가 통합 이관 채널 구축.'],
    ],
  },
  {
    title: 'H. 모범사례 벤치마킹 · 한국의 도전과제',
    weight: '★★★',
    raisers: '#4 Khadija · #12 Meriem · #15 Nouria',
    en: "Korea's most exportable best practices: standardized metadata across all public agencies, function-based BRM classification (not subject-based), separate legal regime for presidential records, mandatory transfer schedules with criminal penalties for destruction, a public citizen access portal, and a certified training track operated by this very Education Center. Current Korean challenges: explosive growth of digital records (petabytes per year), capturing cloud and SaaS-resident records, defining authenticity for generative-AI outputs, persistent human resource shortages at agency-level RMS operation, and standardization gaps between agencies despite the NAK framework. For Morocco's application, we recommend three sequential priorities: first, complete the legal framework revision (Law 69.99) with criminal enforcement teeth; second, unify metadata standards across ministries before scaling digitization; third, build a training track modeled on this Education Center to produce a sustainable archival workforce. Technology should be the third priority, not the first.",
    ko: '한국의 수출 가능 모범사례: ① 전 공공기관 표준 메타데이터, ② 기능 기반 BRM 분류(주제 기반 아님), ③ 대통령기록 별도 법, ④ 의무 이관 일정 + 폐기 처벌, ⑤ 시민 열람 포털, ⑥ 본 교육센터의 인증 교육 트랙. 한국의 현재 도전: 페타바이트급 디지털 기록량, 클라우드·SaaS 기록 포착, 생성AI 산출물 진본성 정의, 기관 RMS 운영 인력 부족, 표준 적용의 기관별 편차. 모로코 적용 권장 — 3단계 순서: ① 법 69.99 개정에 처벌 조항 명문화, ② 디지털화 확대 전에 부처별 메타데이터 통일, ③ 본 교육센터 모델의 양성 트랙 구축. 기술은 3순위, 1순위가 아님.',
    fu: [
      ['가장 후회되는 결정은?', '디지털화 초기에 메타데이터 표준화를 늦춘 것 — 재작업 비용 발생.'],
      ['Morocco는 어디서 시작해야 하나?', '법 개정 + 인력 양성 트랙 — 시스템은 그 다음.'],
      ['성공의 핵심 지표는?', '이관율(공공기관이 NAK로 적시 이관한 비율) · 열람 만족도 · 처벌 적용 건수(억제 효과 측정).'],
    ],
  },
  {
    title: 'I. 시청각 · 물리 기록 보존',
    weight: '★★★',
    raisers: '#1 Lhassan',
    en: "Audiovisual preservation in Korea follows a digitize-and-preserve dual strategy. Magnetic tapes — VHS, U-matic, Betacam, DAT — are migrated to BWF (Broadcast Wave Format) for audio and MXF (Material Exchange Format) for video, with redundant cold storage on LTO tape plus cloud backup. Original physical carriers are retained in climate-controlled storage at 20°C and 50% relative humidity, even after digitization. For documentary archives, preservation rests on environmental control, acid-free housing, mold prevention, and integrated pest management. Restoration techniques include Japanese paper lining for tear repair, enzymatic treatment for starch and adhesive residues, and aqueous deacidification for acidic papers. The Daejeon Preservation Center, Korea's largest such facility, includes specialized laboratories where you will observe these techniques during the field visit.",
    ko: '시청각 보존은 디지털화 + 원본 병행 전략이다. 자기테이프(VHS, U-matic, Betacam, DAT)는 오디오는 BWF, 비디오는 MXF로 마이그레이션, LTO 테이프 콜드스토리지 + 클라우드 이중 백업. 디지털화 후에도 원본은 항온항습(20℃, 50%RH) 보관. 문서 기록은 환경 제어·중성지 보존상자·곰팡이 방제·해충 관리가 기본. 복원 기법: 일본지 배접, 효소 처리(녹말·접착제), 수성 탈산처리. 대전 기록보존센터는 이 기법들을 실습으로 견학.',
    fu: [
      ['LTO 테이프 수명은?', '30년 보장이지만 10년마다 마이그레이션 권장. 포맷 노후화가 매체 노후화보다 빠름.'],
      ['산성지 책자 대량 처리는?', '대형 탈산처리 챔버 — 한 번에 수천 권 처리. NAK는 자체 챔버 운영.'],
      ['Morocco 자료의 곰팡이 문제 대처는?', '분리 격리 → 동결처리 → 진공 세척 → 살균 → 재보존. 현장에서 시연 가능.'],
    ],
  },
  {
    title: 'J. 기록관리 정책 수립 방법론',
    weight: '★★★',
    raisers: '#13 Siham',
    en: "A records management policy is developed through six sequential phases. First, current-state assessment: catalog existing record types, volumes, custodians, and pain points. Second, legal foundation review: identify all statutes, regulations, and standards. Third, stakeholder consultation: workshops with creators, custodians, users, and oversight bodies. Fourth, policy drafting: define scope, responsibilities, classification, retention, transfer, disposal, access, and security. Fifth, pilot implementation in one or two agencies. Sixth, organization-wide rollout with monitoring and biennial review. Essential elements every policy must contain: scope, roles, classification framework, retention schedule, transfer procedures, disposal authority, access conditions, security requirements, and review cycle. Reference standards: ISO 15489-1 and 15489-2, NAK NAK-S series, and Morocco's own Law 69.99 once enacted.",
    ko: '기록관리 정책은 6단계로 수립한다. ① 현황 진단 — 기록 유형·물량·관리자·애로사항 카탈로그화. ② 법적 근거 검토 — 관련 법령·표준 전수. ③ 이해관계자 협의 — 생산자·관리자·이용자·감독기구 워크숍. ④ 정책 초안 — 범위·책임·분류·보유·이관·폐기·접근·보안. ⑤ 시범 적용(1–2개 기관). ⑥ 전사 시행 + 2년 주기 갱신. 필수 요소: 적용범위·역할책임·분류체계·보유일정·이관절차·폐기권한·접근조건·보안요건·갱신주기. 참고 표준: ISO 15489-1/2, NAK-S 시리즈, 그리고 모로코 법 69.99(개정 후).',
    fu: [
      ['정책 초안에 소요 기간은?', '기관 규모에 따라 3–9개월. 이해관계자 협의가 가장 오래 걸림.'],
      ['실패의 가장 큰 원인은?', '현장 협의 부족 → 정책이 현실과 괴리. 시범 적용을 반드시 거칠 것.'],
      ['Morocco용 1페이지 템플릿 받을 수 있나?', '수료 시 8종 산출물 패키지에 포함.'],
    ],
  },
  {
    title: 'K. 교육 자원 · 온라인 학습 · 후속 연수',
    weight: '★★',
    raisers: '#3 El Houssain · #6 Khalid',
    en: "Korea's National Archives operates the NAK Cyber Education Center, providing online courses primarily in Korean with growing English content. NAK's standard documents (NAK-S series, technical guidelines) are publicly downloadable from the NAK website. Internationally, the International Council on Archives (ICA) and the East Asian Regional Branch (EASTICA) offer relevant training opportunities. Beyond this program, possible continued engagement includes KOICA-funded follow-up training, English reference materials and video lectures provided on USB at closure, and direct correspondence with this Education Center. We will also share a curated list of English-available resources, marking which materials are translated and which remain Korean-only.",
    ko: '한국 NAK는 사이버교육원을 운영해 온라인 강좌를 제공한다(한국어 위주, 영어 자료는 부분적). NAK 표준(NAK-S 시리즈, 기술 가이드라인)은 NAK 홈페이지에서 공개 다운로드. 국제적으로는 ICA(국제기록관리협의회)와 EASTICA(동아시아 지역) 연수 기회. 본 프로그램 이후: KOICA 후속 연수, 수료 시 USB로 영문 자료·동영상 강의 제공, 본 교육센터와의 직접 서신 가능. 영문 가용 자료 인벤토리를 따로 제공할 예정.',
    fu: [
      ['불어 자료는 있는가?', '현재 매우 제한적. 핵심 정책 1~2장만 불어 번역 예정 — 본 연수가 시발점.'],
      ['개인 연락처를 받을 수 있나?', '본 교육센터 공식 이메일 + 카일 SNS 계정 공유 예정.'],
      ['KOICA 연수 신청은?', '모로코 NAK 측을 통해 외교 채널로 신청. 본 연수 수료증이 가산점.'],
    ],
  },
];

clustersData.forEach(c => {
  children.push(h3(c.title));
  children.push(multi([
    { text: '중요도: ', bold: true },
    { text: c.weight + '  |  ' },
    { text: '제기자: ', bold: true },
    { text: c.raisers },
  ]));
  children.push(h4('Standard Answer (English, ~200 words)'));
  children.push(quoteEnglish(c.en));
  children.push(h4('한국어 요약'));
  children.push(p(c.ko));
  children.push(h4('예상 후속 질문 & 응답 키워드'));
  c.fu.forEach(([q, a]) => {
    children.push(multi([{ text: 'Q. ', bold: true, color: NAVY }, { text: q, bold: true }]));
    children.push(multi([{ text: 'A. ', bold: true, color: GOLD }, { text: a }]));
  });
  children.push(p('', { after: 200 }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 3. 개인 응대 카드
// ============================================================
children.push(h1('Part 3. 연수생 15명 개인 응대 카드'));
children.push(p('각 카드: 좌석 권장 · 영어 환영 인사 · 본인 질문 응답 전략 · 강사 유의사항', { italics: true, color: GRAY, size: 20 }));

// Personal notes data
const personalNotes = {
  1: { seat: '좌장석 (Day 1 환영식)', greeting: 'Welcome, Director (비식별). Your continuing leadership over Morocco\'s archival chain has shaped this delegation. We are honored to host you.', firstResp: 'Audio-visual preservation deserves a dedicated session. Day 6 Module 15 will address exactly your question — magnetic tape migration, BWF/MXF formats, and the Daejeon laboratory.', watch: '프랑스어 답변 — 불어 통역 가까이.  최연장자, 좌장으로 활용.' },
  2: { seat: '중앙 좌석', greeting: 'Mr. El (비식별), your openness to learn from NAK\'s values is appreciated. We hope our practice inspires yours.', firstResp: '[Day 1 Q&A 1에서 직접 호명] "Mr. El (비식별), you mentioned wanting to be inspired by NAK\'s values. Which value do you find most relevant to Morocco\'s HR records management?"', watch: '초기 "질문 없음" → 중반 발화 유도 필수. 직접 호명.' },
  3: { seat: '재무 그룹', greeting: 'Mr. (비식별), document classification and restoration are foundational. We have prepared concrete examples.', firstResp: 'On classification: Korea uses BRM, function-based. On restoration: Day 4 Daejeon visit includes hands-on session. On online courses: yes, we will share Cyber Education access credentials at closure.', watch: '기초·실무 지향 — 이론보다 시범 우선. 영어 단문 응답 선호.' },
  4: { seat: '재무 그룹', greeting: 'Madame (비식별), the intersection of financial control and archival security is exactly where Day 5 will focus.', firstResp: 'Financial records security combines three legal regimes in Korea. Day 5 Module 10 covers exactly this. We will share a one-page English summary of NAK\'s budget document for your reference.', watch: '불어 응답 — 불어 통역 동선. 정책·비교 관심 (실제로는 유형 D).' },
  5: { seat: '재무 그룹', greeting: 'Madame (비식별), the balance between transparency and privacy, and the use of AI in archiving — Day 5 and Day 6 address both directly.', firstResp: 'Three concerns, three sessions: Day 5 Module 11 for transparency vs. privacy, Day 6 Module 13 for AI applications (Kyle\'s session), and Day 5 Module 9 for document management methods.', watch: '불어 응답 + 카일 직강 핵심 청중. KARDA·IARNA 시연 시 우선 시선 확보.' },
  6: { seat: '재무 그룹', greeting: 'Mr. (비식별), building foundational skills and finding paths for continued learning — both are central to our design.', firstResp: 'On accessing other programs: yes, KOICA pathways exist. On online courses: NAK Cyber Education credentials at closure. On the database: a curated link package is in your USB.', watch: '현재 staff(technician) — 기초 실무 지향. 단문 응답 선호.' },
  7: { seat: 'Communication 그룹', greeting: 'Mr. (비식별), your three-pronged Moroccan transformation — 2 million documents, information system, Law 69.99 — is precisely the scale Korea navigated. Day 2 is built for you.', firstResp: 'Day 2 Module 3 covers NAK\'s four major phases. Module 4 covers abandoned ideas and fruitful policies. We will follow up with a one-page memo comparing your Law 69.99 revisions to Korea\'s 2007 full revision.', watch: '전략 정책 카운터파트. ★★★★★급 질문. 본 연수의 핵심 청중 중 1인.' },
  8: { seat: 'Collection 그룹 (선임)', greeting: 'Madame (비식별), welcome back to Korea. Your 2022 visit and your deep work on SAE place you in a special position in this delegation.', firstResp: 'Three questions, three modules: Module 6 for long-term preservation, Module 7 for SAE/RMS architecture, Module 8 for hybrid management. Given your prior expertise, we welcome your interventions during sessions.', watch: '2022년 한국 초청 이력. 재방문 환영 + 선임 대우. 발언 기회 부여.' },
  9: { seat: 'Collection 그룹', greeting: 'Madame (비식별), welcome back. Your continued interest in restoration is gratifying.', firstResp: 'On NAK\'s budget: Day 5 has a 30-minute mini-session designed for the four Budget & Accounting colleagues. You\'re welcome to join.', watch: '재방문. 짧은 질문 — 부서 공식 질의 가능성. 복원 실습이 핵심 동기.' },
  10: { seat: 'Collection 그룹', greeting: 'Madame El (비식별), welcome back. The restoration workshops are designed with you in mind.', firstResp: 'NAK\'s annual budget question is shared with your colleagues. Day 5 covers it. The annual figure is approximately [예산 수치], with about 25–30% on digitization.', watch: '재방문. #9와 거의 동일 답변. 그룹 단위 응답 가능.' },
  11: { seat: 'Collection 그룹', greeting: 'Madame (비식별), the methodology of building an integrated Morocco archives management system is the kind of question that earns full sessions.', firstResp: 'Your four-part question maps directly to Day 3. Modules 6–8 cover practices and access conditions for digital archives. Module 5 (Day 2) and Workshop 1 cover SAE construction methodology and integrated system design.', watch: '혼용 언어. 한국 SAE를 모로코 시스템 설계에 직접 적용하려는 의도 명확. 카일 시연 세션에서 #5와 함께 우선.' },
  12: { seat: 'Collection 그룹', greeting: 'Madame (비식별), your focus on collaboration with Korean experts is exactly the spirit of this program.', firstResp: 'Korea\'s main current challenge is the explosion of digital records and capturing cloud/SaaS-resident records. Day 7\'s roundtable will explore where Morocco–Korea collaboration could address this together.', watch: '단일 질문, 협력 의도. 만찬·라운드테이블 등 비공식 자리에서 연락처 교환 적극.' },
  13: { seat: 'Collection 그룹 (휴식실 근접)', greeting: 'Madame (비식별), we understand you have recently undergone surgery. Please use the rest room whenever needed. We have flexible options for the Daejeon visit.', firstResp: 'On records management policy formulation, Korea uses a six-phase methodology. We will provide a Korean template translated into English for your direct adaptation. Day 7\'s roundtable can address Morocco-specific application.', watch: '⚠ 신장이식 수술 — 휴식실 안내. 식사 옵션 사전 확인. Day 4 견학 부분 면제 옵션 사전 안내. 본인 의향 존중.' },
  14: { seat: 'Central Admin 좌석', greeting: 'Madame (비식별), the question of who builds the system — NAK staff or external vendors — is one Morocco must answer soon.', firstResp: 'Korea uses a hybrid model. NAK defines standards and conducts oversight; external SI vendors build and operate; NAK retains policy authority. Day 6 Workshop 2 covers governance models in detail.', watch: '모로코 ANM의 현재 결정 사안 가능성. ADD(누리아 #15)와 함께 응대 시너지.' },
  15: { seat: 'ADD 좌석 (정책 카운터파트)', greeting: 'Madame (비식별), ADD\'s leadership of Morocco\'s digital transformation places you in a unique position. We have set aside a dedicated 1:1 meeting on Day 6 to discuss potential cooperation tracks.', firstResp: 'Your three questions speak to Korea\'s full journey. The model selection (Day 2 Module 3), centralized vs. distributed governance (Day 6 Workshop 2), and implementation difficulties (Day 2 Module 4) are all on the program. The 1:1 meeting will go deeper.', watch: '⭐⭐⭐ 본 연수의 최대 ROI. Day 6 오찬 시 NAK 부장급 + 카일 1:1 면담 사전 확정. MOU·기관 협력 단초.' },
};

// roster data (mirror of data.py)
const roster = [
  [1,'응답자 1','응답자 1','M',1966,'AFA (HR Management Service)','Head of the Service','1차 참가'],
  [2,'응답자 2','응답자 2','M',1987,'AFA (HR Management Service)','HR Manager','신규'],
  [3,'응답자 3','응답자 3','M',1985,'AFA (Budget and Accounting)','Expense / Accounting Manager','1차 참가'],
  [4,'응답자 4','응답자 4','F',1977,'AFA (Budget and Accounting)','Budget Controller','신규'],
  [5,'응답자 5','응답자 5','F',1980,'AFA (Budget and Accounting)','Expense / Accounting Manager','신규'],
  [6,'응답자 6','응답자 6','M',1990,'AFA (Budget and Accounting)','Staff (technician)','신규'],
  [7,'응답자 7','응답자 7','M',1994,'Communication and Diffusion (추정)','International Cooperation Officer','7개국 참가(2024)'],
  [8,'응답자 8','응답자 8','F',1981,'Collection and Processing','Restorer Archivist','1·2차 참가 / 2022 한국 초청'],
  [9,'응답자 9','응답자 9','F',1993,'Collection and Processing','Restorer Archivist','1·2차 참가 / 7개국 참가(2024)'],
  [10,'응답자 10','응답자 10','F',1993,'Collection and Processing','Restorer Archivist','1·2차 참가'],
  [11,'응답자 11','응답자 11','F',1991,'Collection and Processing','Archivist','2차 참가'],
  [12,'응답자 12','응답자 12','F',1991,'Collection and Processing','Archivist','1·2차 참가'],
  [13,'응답자 13','응답자 13','F',1990,'Collection and Processing','Archivist','⚠ 신규 / 2025.5. 신장이식'],
  [14,'응답자 14','응답자 14','F',1991,'Central Admin Archives','Archivist','1차 참가'],
  [15,'응답자 15','응답자 15','F',1992,'모로코 디지털개발청(ADD)','PR, Communication & Events Officer','⭐ 신규 (ADD 카운터파트)'],
];

roster.forEach(([no, ko, en, gender, birth, org, title, remark]) => {
  const age = 2026 - birth;
  const g = gender === 'M' ? '남' : '여';
  children.push(h3(`#${no}. ${ko} (${en})`));
  children.push(multi([
    { text: '인적사항: ', bold: true },
    { text: `${g} · ${birth}년생(만 ${age}세) · ${title}` },
  ]));
  children.push(multi([
    { text: '소속: ', bold: true },
    { text: org },
  ]));
  children.push(multi([
    { text: '참가 이력 / 비고: ', bold: true },
    { text: remark, color: remark.includes('⚠') || remark.includes('⭐') ? RED : undefined, bold: remark.includes('⚠') || remark.includes('⭐') },
  ]));

  const n = personalNotes[no];
  if (n) {
    children.push(multi([{ text: '좌석 권장: ', bold: true, color: NAVY }, { text: n.seat }]));
    children.push(h4('환영 인사 (영어 스크립트)'));
    children.push(quoteEnglish(n.greeting));
    children.push(h4('본인 질문에 대한 첫 응답 전략'));
    children.push(quoteEnglish(n.firstResp));
    children.push(multi([{ text: '강사 유의사항: ', bold: true, color: GOLD }, { text: n.watch }]));
  }
  children.push(p('', { after: 120 }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 4. 카일 시연 슬라이드 골격
// ============================================================
children.push(h1('Part 4. 카일 시연 슬라이드 골격'));
children.push(p('Day 6 Module 13~14 (3시간)에 활용할 카일 직강 슬라이드 골격. 각 프로젝트마다 1-line pitch, 시연 흐름, 모로코 시사점.', { italics: true, color: GRAY, size: 20 }));

const demos = [
  {
    title: 'Demo 1. KARDA — Korean Archival Relation Discovery Agent',
    pitchEn: 'An AI agent that discovers hidden relationships between Korean and foreign archival collections (NARA, TNA, JACAR).',
    pitchKo: '한국 기록과 NARA·TNA·JACAR 등 외국 아카이브 사이의 숨겨진 관계를 발견하는 AI 에이전트.',
    flow: [
      'Slide 1: 문제 정의 — 단일 아카이브 검색의 한계 ("한 곳에 있는 기록은 다른 곳의 기록을 모른다")',
      'Slide 2: KARDA 아키텍처 — 다중 소스 입력 → 개체명 추출 → 지식그래프 → 관계 가설 → 학자 검증',
      'Slide 3: 실제 사례 — "독립운동가 X의 NARA 문서와 JACAR 문서의 교차점"',
      'Slide 4: 라이브 시연 — 검색어 입력 → 3개 아카이브 동시 가설 표시',
      'Slide 5: 모로코 시사점 — 모로코 식민지 기록은 프랑스국립도서관·영국TNA에 분산. 동일 모델 적용 가능.',
    ],
    morocco: '프랑스 식민지 시기 기록(1912–1956)이 프랑스 국립도서관·영국 TNA·NARA 등에 분산. KARDA 같은 다중 아카이브 검색 에이전트는 모로코에 즉시 유용. ADD와의 협력 트랙으로 직접 연결 가능.',
  },
  {
    title: 'Demo 2. IARNA — 지식그래프 기반 한국 기록 발견 플랫폼',
    pitchEn: 'A knowledge-graph platform (Cloud Spanner + MCP + Obsidian) for archival discovery in Korean public records.',
    pitchKo: 'Cloud Spanner + MCP + Obsidian 기반의 한국 공공기록 지식그래프 발견 플랫폼.',
    flow: [
      'Slide 1: 왜 지식그래프인가 — 키워드 검색의 한계, 관계 기반 발견의 가치',
      'Slide 2: IARNA 아키텍처 — 데이터 인입 → 개체·관계 추출 → Cloud Spanner 그래프 → MCP 노출 → Obsidian 시각화',
      'Slide 3: 한 화면 시연 — 인물 노드 클릭 → 관련 기록·기관·사건 동시 표시',
      'Slide 4: 메타데이터 표준과의 정합성 — ISAD(G) · NAK 표준 매핑',
      'Slide 5: 모로코 시사점 — 메타데이터 표준이 갖춰지면 그래프 구축은 빠르다. 표준화가 선행 조건.',
    ],
    morocco: '모로코는 부처별 메타데이터 표준 통일이 선행 과제. 표준이 통일된 뒤에는 IARNA 모델로 신속한 그래프 구축 가능. ADD와의 디지털 거버넌스 협력 영역.',
  },
  {
    title: 'Demo 3. 기록이 AI — 공공기록물법 RAG 어시스턴트',
    pitchEn: 'A retrieval-augmented chatbot that answers Korean public records law questions with provenance citations.',
    pitchKo: '공공기록물법 질의에 출처와 함께 답하는 RAG 챗봇.',
    flow: [
      'Slide 1: 왜 RAG인가 — LLM 환각의 위험, 법령 답변에 출처 필수',
      'Slide 2: 기록이 AI v11 아키텍처 — 법령·표준·판례 인덱싱 → 사용자 질문 → 임베딩 검색 → 출처 인용 답변',
      'Slide 3: 실시간 시연 — "비공개 사유 7가지를 알려줘" 입력 → 19조 인용 답변 출력',
      'Slide 4: 정확도 검증 — 95.1% 정확도 (ArchiveArena 벤치마크)',
      'Slide 5: 모로코 시사점 — 법 69.99 개정 후 본 모델을 모로코어/불어/아랍어로 확장 가능. 카일 협력 가능.',
    ],
    morocco: '법 69.99 개정 후 모로코 RAG 챗봇을 다중언어(아랍어·불어·영어)로 구축할 수 있음. ANM 내부용 + 시민용 두 트랙. 카일 협력 트랙으로 즉시 제안 가능.',
  },
  {
    title: 'Demo 4. BankForensics — AI 진본성 검증 (위·변조 탐지)',
    pitchEn: 'A forensic AI platform for verifying authenticity of financial records — built for litigation support.',
    pitchKo: '재무 기록의 진본성을 검증하는 포렌식 AI 플랫폼 — 소송 지원용으로 개발.',
    flow: [
      'Slide 1: 문제 정의 — 스캔된 재무 기록의 위·변조를 어떻게 탐지하는가',
      'Slide 2: BankForensics v7.0 — 픽셀 수준 위·변조 흔적 + 메타데이터 무결성 + 거래 패턴 이상 탐지',
      'Slide 3: 실제 소송 사례 — 이혼 소송 K-Bank 거래 데이터 분석',
      'Slide 4: 정확도와 법적 증거능력',
      'Slide 5: 모로코 시사점 — 재무 기록 보안 질문(#4 Khadija)에 직접 연결. 모로코 사법 디지털 전환에도 응용 가능.',
    ],
    morocco: '#4 Khadija의 "재무 기록 보안·기밀성" 질문에 직접 응답. 모로코 사법 디지털 전환에서 증거능력 확보 도구로 응용 가능.',
  },
  {
    title: 'Closing. 모로코–카일 협력 트랙 제안',
    pitchEn: 'Concrete cooperation tracks proposed to Morocco delegation.',
    pitchKo: '모로코 대표단에 제안할 구체적 협력 트랙.',
    flow: [
      'Slide 1: 4가지 협력 트랙 — ① 다중 아카이브 검색(KARDA) ② 지식그래프(IARNA) ③ 다국어 RAG(기록이) ④ 진본성 검증(BankForensics)',
      'Slide 2: 단기 (6개월): 영문 1매 정리본 + 1회 화상 워크숍',
      'Slide 3: 중기 (1–2년): 모로코 데이터 파일럿 + 카일 방문 워크숍',
      'Slide 4: 장기 (3년+): 공동 연구·논문·MOU',
      'Slide 5: Next Step — Day 6 ADD 1:1 면담에서 구체화',
    ],
    morocco: 'Day 6 누리아(#15) 1:1 면담에서 직접 제안. NAK 국제협력 담당과 사전 협의 필수.',
  },
];

demos.forEach(d => {
  children.push(h3(d.title));
  children.push(multi([{ text: '1-line pitch (EN): ', bold: true, color: NAVY }, { text: d.pitchEn, italics: true }]));
  children.push(multi([{ text: '한국어: ', bold: true, color: NAVY }, { text: d.pitchKo }]));
  children.push(h4('슬라이드 흐름 (5장)'));
  d.flow.forEach(s => children.push(bullet(s)));
  children.push(multi([{ text: '모로코 시사점: ', bold: true, color: GOLD }, { text: d.morocco }]));
  children.push(p('', { after: 120 }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 5. 영·불·한 용어집 50선
// ============================================================
children.push(h1('Part 5. 영·불·한 용어집 50선'));
children.push(p('통역·자료 작성·강사 발화 시 표준 어휘. 불어 4명 응답자가 사용한 실제 어휘를 우선 반영.', { italics: true, color: GRAY, size: 20 }));

const glossary = [
  ['Records management', '기록관리', 'Gestion des archives', '포괄 용어'],
  ['Archives', '기록물 / 아카이브', 'Archives', '장기 보존 가치'],
  ['Record', '기록', 'Document / Archive', '단일 단위'],
  ['Records center', '기록관', 'Centre de pré-archivage', '준현용 단계'],
  ['National Archives', '국가기록원', 'Archives nationales', 'NAK / ANM'],
  ['Public records', '공공기록물', 'Archives publiques', '공공기관 생산'],
  ['Lifecycle', '생애주기', 'Cycle de vie', '생산→보존/폐기'],
  ['Current records', '현용 기록', 'Archives courantes', '업무 활용'],
  ['Semi-current / Intermediate', '준현용 기록', 'Archives intermédiaires', '#13 사용'],
  ['Historical / Permanent records', '역사기록 / 영구기록', 'Archives historiques / définitives', '#11 사용'],
  ['Classification', '분류', 'Classement', 'BRM 기반'],
  ['Appraisal', '평가', 'Évaluation / Tri', '보존가치 판단'],
  ['Retention schedule', '보존기간표', 'Calendrier de conservation', '필수 정책 요소'],
  ['Disposal / Disposition', '처분', 'Élimination / Versement', '처벌 부착'],
  ['Transfer', '이관', 'Versement', '기관→NAK'],
  ['Accession', '수집·등록', 'Acquisition / Entrée', '접수 시점'],
  ['Disposition authority', '처분 권한', 'Autorité de tri', '법적 근거'],
  ['RMS', '기록관리시스템', 'Système de gestion (SGA)', '처리과 단위'],
  ['EAS / SAE', '전자기록관리시스템', "Système d'archivage électronique (SAE)", '#8·#11 핵심'],
  ['CAMS', '영구기록관리시스템', 'Système central de gestion', 'NAK CAMS'],
  ['Digitization', '디지털화', 'Numérisation', '200만 건 대상'],
  ['Digital preservation', '디지털 보존', 'Préservation numérique', 'OAIS 기반'],
  ['Long-term preservation', '장기보존', 'Conservation à long terme', '포맷 대응'],
  ['Format migration', '포맷 마이그레이션', 'Migration de format', '5–10년 주기'],
  ['Format obsolescence', '포맷 노후화', 'Obsolescence des formats', '#8 언급'],
  ['Born-digital records', '원본 디지털 기록', 'Documents nativement numériques', '#8 언급'],
  ['Interoperability', '상호운용성', 'Interopérabilité', '#8 언급'],
  ['Metadata', '메타데이터', 'Métadonnées', 'ISAD(G)'],
  ['Authenticity', '진본성', 'Authenticité', '4대 원칙'],
  ['Reliability', '신뢰성', 'Fiabilité', '4대 원칙'],
  ['Integrity', '무결성', 'Intégrité', '4대 원칙'],
  ['Usability', '이용가능성', 'Utilisabilité', '4대 원칙'],
  ['Chain of custody', '관리 연속성', 'Chaîne de conservation', '이관·열람'],
  ['Digital signature', '전자서명', 'Signature électronique', 'RFC 3161'],
  ['Timestamp', '타임스탬프', 'Horodatage', '법적 효력'],
  ['Hash value', '해시값', 'Empreinte / Hachage', '무결성 검증'],
  ['Access / Disclosure', '열람 / 공개', 'Accès / Communicabilité', '19조'],
  ['Non-disclosure', '비공개', 'Non-communicabilité', '7가지 사유'],
  ['Partial disclosure', '부분공개', 'Communication partielle', '기본 옵션'],
  ['Reclassification', '재분류', 'Reclassement', '30년 후'],
  ['Personal information', '개인정보', 'Données à caractère personnel', '개보법'],
  ['Anonymization / Pseudonymization', '익명·가명 처리', 'Anonymisation / Pseudonymisation', '공개 전'],
  ['Privacy', '사생활 보호', 'Vie privée', '#5 언급'],
  ['Transparency', '투명성', 'Transparence', '#5 언급'],
  ['Restoration / Conservation treatment', '복원 / 보존 처리', 'Restauration', '#1 핵심'],
  ['Deacidification', '탈산처리', 'Désacidification', '산성지'],
  ['Mold prevention', '곰팡이 방제', 'Prévention des moisissures', '온습도'],
  ['Audio-visual records', '시청각 기록', 'Archives audiovisuelles', '#1 언급'],
  ['Records management policy', '기록관리 정책', 'Politique de gestion des archives', '#13 요청'],
  ['Standards / Norms', '표준', 'Normes', 'ISO 15489'],
  ['Best practices', '모범 사례', 'Bonnes pratiques', '#4·#15 언급'],
];

const glossRows = [
  { cells: [
    { text: 'EN', w: 2400 },
    { text: '한국어', w: 2300 },
    { text: 'Français', w: 2500 },
    { text: '비고', w: 2160 },
  ]},
  ...glossary.map(([en, ko, fr, note]) => ({ cells: [
    { text: en, bold: true, color: NAVY, font: 'Calibri' },
    { text: ko },
    { text: fr, italics: true, color: GOLD, font: 'Calibri' },
    { text: note, color: GRAY, size: 18 },
  ]})),
];
children.push(table(glossRows));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 6. 체크리스트
// ============================================================
children.push(h1('Part 6. 강사 사전 체크리스트'));

children.push(h2('자료 준비'));
['핵심 슬라이드 1~2장 영·불 병기 (Module 3, 5, 11에 우선)',
 '공공기록물법 영문본 + 불문 키워드 글로사리',
 'NAK 예산서 1페이지 영문 샘플 (Day 5)',
 'CAMS 데모 영상 또는 화면 캡처 (Day 3)',
 '카일 시연 환경: KARDA · IARNA · 기록이 AI · BankForensics 라이브 작동 점검',
 '영·불·한 용어집 50선 인쇄본 (운영진 + 통역사)',
 '8종 산출물 패키지 USB 15부 (Day 7 배포)',
 '대전 견학 사전 예약 (Day 4) — 복원실 핸즈온 슬롯 확정',
].forEach(t => children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: t }])));

children.push(h2('인사·예우 (Day별)'));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: 'Day 1: ', bold: true }, { text: '#1 (비식별) 좌장 의전 — 환영사 발언 기회. #2 (비식별) Q&A에서 직접 호명.' }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: 'Day 4: ', bold: true }, { text: '#13 시함 좌석·휴식·견학 부분 참여 옵션 본인 확인.' }]));
children.push(bulletRich([{ text: '☐  ', color: RED }, { text: 'Day 6 오찬: ', bold: true, color: RED }, { text: '⭐⭐⭐ #15 누리아 1:1 면담 1시간 사전 확정 — NAK 부장급 + 카일.', bold: true }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: 'Day 6 만찬: ', bold: true }, { text: '재방문 5명(#8·#9·#10·#11·#12) 환영 인사.' }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: 'Day 7: ', bold: true }, { text: '모든 연수생 연락처 교환, 사이버교육원 ID 발급.' }]));

children.push(h2('질문 응대 (질문 클러스터 → 대응 모듈)'));
[['디지털 장기보존 / SAE / 진본성', 'Day 3 전체'],
 ['NAK 발전사 / 모델 선택', 'Day 2'],
 ['예산·재무 / 보안', 'Day 5'],
 ['공공열람 vs. 개인정보', 'Day 5'],
 ['AI · 기술 활용', 'Day 6 카일 직강'],
 ['시청각 보존', 'Day 6 Module 15'],
 ['시스템 거버넌스', 'Day 6 Workshop 2'],
 ['RM Policy 수립', 'Day 7 라운드테이블'],
].forEach(([cluster, day]) => children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: cluster + ' → ', bold: true }, { text: day, color: NAVY }])));

children.push(h2('위험·민감 사안'));
children.push(bulletRich([{ text: '☐  ', color: RED }, { text: '#13 건강 — 의료기관 연락처 사전 확보', color: RED }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: '정치·종교 관련 질문 회피 가이드 (모로코는 입헌군주제·이슬람 국가)' }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: '사진·녹화 동의: 단체사진 외 개별 사진은 본인 동의 후' }]));
children.push(bulletRich([{ text: '☐  ', color: GRAY }, { text: '식이 제한 사전 조사 — 할랄·채식 옵션 확보' }]));

children.push(new Paragraph({
  spacing: { before: 600 }, alignment: AlignmentType.CENTER, border: { top: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 8 } },
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 22, italics: true, color: GRAY })],
}));

// ===== Document =====
const doc = new Document({
  creator: '카일 (@카일의_AI_기록관리)',
  title: '모로코 연수단 강사용 답변키트 v2',
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: FONT, color: NAVY },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: FONT, color: NAVY },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
      { id: 'Heading3', name: 'Heading 3', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 24, bold: true, font: FONT, color: GOLD },
        paragraph: { spacing: { before: 200, after: 120 }, outlineLevel: 2 } },
      { id: 'Heading4', name: 'Heading 4', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 22, bold: true, font: FONT, color: NAVY },
        paragraph: { spacing: { before: 160, after: 100 }, outlineLevel: 3 } },
    ],
  },
  numbering: {
    config: [
      { reference: 'bullets', levels: [
        { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } } },
        { level: 1, format: LevelFormat.BULLET, text: '◦', alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 1440, hanging: 360 } } } },
      ]},
    ]
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: '모로코 연수단 강사용 답변키트 v2', font: FONT, size: 18, color: GRAY, italics: true })],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: '국가기록원 기록관리교육센터  |  ', font: FONT, size: 18, color: GRAY }),
            new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 18, color: GRAY }),
            new TextRun({ text: ' / ', font: FONT, size: 18, color: GRAY }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: 18, color: GRAY }),
          ],
        })],
      }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buf => {
  const out = '/home/claude/morocco/모로코연수단_강사용_답변키트_v2.docx';
  fs.writeFileSync(out, buf);
  console.log('Saved:', out);
});
