// 모로코 디지털 트랜스포메이션 배경 보고서 — DOCX
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel,
  BorderStyle, WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak
} = require('docx');

const FONT = 'Malgun Gothic';
const FONT_EN = 'Calibri';
const NAVY = '1F4E78';
const GOLD = 'BF9000';
const RED = 'C00000';
const GREEN = '2E7D32';
const GRAY = '7F7F7F';
const LIGHT_BG = 'F4F6FB';
const ALT_BG = 'FAFBFD';

const data = require('/home/claude/morocco/dt_report_data.json');

// ===== Helpers =====
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 120, before: opts.before ?? 0, line: 320 },
    alignment: opts.align ?? AlignmentType.LEFT,
    children: [new TextRun({ text, font: opts.font ?? FONT, size: opts.size ?? 22, bold: opts.bold, color: opts.color, italics: opts.italics })],
  });
}

function multi(runs, opts = {}) {
  return new Paragraph({
    spacing: { after: opts.after ?? 120, before: opts.before ?? 0, line: 320 },
    alignment: opts.align ?? AlignmentType.LEFT,
    children: runs.map(r => new TextRun({ font: r.font ?? FONT, size: r.size ?? 22, ...r })),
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

const thinBorder = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const cellBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };

function tcell(content, opts = {}) {
  return new TableCell({
    borders: cellBorders,
    width: { size: opts.w, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({
      alignment: opts.align ?? AlignmentType.LEFT,
      spacing: { after: 0, line: 280 },
      children: [new TextRun({
        text: content,
        font: opts.font ?? FONT,
        size: opts.size ?? 20,
        bold: opts.bold,
        color: opts.color,
        italics: opts.italics,
      })],
    })],
  });
}

const children = [];

// ============================================================
// 표지
// ============================================================
children.push(new Paragraph({
  spacing: { before: 1400, after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '모로코 국가기록원 연수단 — 강사 참고 자료', font: FONT, size: 28, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '모로코 디지털', font: FONT, size: 52, bold: true, color: NAVY })],
}));
children.push(new Paragraph({
  spacing: { after: 100 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '트랜스포메이션', font: FONT, size: 52, bold: true, color: NAVY })],
}));
children.push(new Paragraph({
  spacing: { after: 400 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '배경 보고서', font: FONT, size: 44, color: GOLD, bold: true })],
}));
children.push(new Paragraph({
  spacing: { after: 100 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Morocco Digital Transformation — Background Report', font: 'Georgia', size: 22, italics: true, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 1000 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '법령 6종  ·  Maroc Digital 2030  ·  ANM 2025  ·  카일 4 트랙 매핑', font: FONT, size: 18, color: GOLD })],
}));

children.push(new Table({
  width: { size: 6500, type: WidthType.DXA },
  columnWidths: [2200, 4300],
  alignment: AlignmentType.CENTER,
  rows: [
    new TableRow({ children: [tcell('발행', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('국가기록원 기록관리교육센터', { w: 4300, size: 20 })] }),
    new TableRow({ children: [tcell('작성', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('카일 (@카일의_AI_기록관리)', { w: 4300, size: 20 })] }),
    new TableRow({ children: [tcell('작성일', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('2026-05-12', { w: 4300, size: 20 })] }),
    new TableRow({ children: [tcell('검증 출처', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('WIPO Lex · DGSSI · MMSP · OGP · ANM · Regulations.AI', { w: 4300, size: 18 })] }),
    new TableRow({ children: [tcell('분류', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('대외 비공개 — 강사·운영진·연수생 전용', { w: 4300, size: 20, bold: true, color: RED })] }),
  ],
}));

children.push(new Paragraph({
  spacing: { before: 1400 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 20, italics: true, color: GRAY })],
}));
children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Executive Summary
// ============================================================
children.push(h1('Executive Summary'));

children.push(h2('3가지 핵심 발견'));

children.push(h3('1. 모로코는 한국의 2007년 분수령에 정확히 와 있다'));
children.push(multi([
  { text: '법 69-99', bold: true, color: NAVY },
  { text: ' (기록관리법, 2007 공포)는 한국 공공기록물법 전부개정과 같은 해에 공포됐다. 그러나 ' },
  { text: '시행령 부재로 17년간 적용이 지연', bold: true, color: RED },
  { text: '됐고, 2025년에야 ANM 원장 Latifa Mouftakir가 통합 디지털 플랫폼 + 법 개정을 동시에 추진한다고 공식 발표했다. 한국의 2007년 시점 학습 경험은 모로코에 직접 자산이 된다.' },
]));

children.push(h3('2. Digital X.0은 한국 디지털플랫폼정부 + AI기본법의 통합 모델'));
children.push(multi([
  { text: '2025년 11월 5일 디지털전환부 위임장관 ', },
  { text: 'Amal El Fallah Seghrouchni', bold: true, color: NAVY },
  { text: '가 발표한 Digital X.0 기본법은 ' },
  { text: '3대 축 — 데이터 거버넌스 / 디지털 ID / 상호운용성', bold: true, color: GOLD },
  { text: ' + AI 거버넌스 + 사이버보안을 통합한다. 이는 한국이 별도 입법으로 분리한 영역(지능정보화기본법 · AI기본법 · 디지털플랫폼정부)을 단일 프레임워크로 합치는 시도다.' },
]));

children.push(h3('3. 카일의 4 트랙은 Digital X.0의 핵심 요구에 정확히 정합한다'));
children.push(multi([
  { text: 'KARDA(상호운용성) · IARNA(데이터 거버넌스) · 기록이 AI(AI 투명성) · BankForensics(신뢰서비스)는 각각 X.0의 한 축에 직접 매핑된다. 본 연수의 Day 6 카일 직강과 ADD 1:1 면담은 ' },
  { text: '단순 시연이 아니라 X.0 구현 파트너로서의 한국 위상', bold: true, color: NAVY },
  { text: '을 보여주는 자리다.' },
]));

children.push(h2('전략적 시사점'));
children.push(new Paragraph({
  spacing: { before: 100, after: 200, line: 340 },
  indent: { left: 432 },
  border: { left: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 8 } },
  children: [new TextRun({
    text: '본 연수는 정보 전달이 아니라 한국이 17년에 걸쳐 누적한 시행착오와 결실을 모로코가 1-2년 내 leapfrog하는 데 필요한 정책 자산을 전수하는 자리다. 특히 ADD(#15 Nouria)와의 1:1 면담은 Digital X.0 입법 단계에 맞춘 협력 트랙 합의의 기회다.',
    font: FONT, size: 22, italics: true, color: NAVY, bold: true,
  })],
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 1. 법령 6종
// ============================================================
children.push(h1('Part 1. 모로코 디지털 법제 6종 핵심 정리'));
children.push(p('본 6종은 모로코 디지털 거버넌스의 법적 기반을 형성한다. 연수 기간 중 강의·면담에서 반드시 언급된다.', { italics: true, color: GRAY, size: 20 }));

children.push(h3('법령 한눈에 보기'));
const overviewRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('법령', { w: 1300, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('영역', { w: 2200, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('공포 시점', { w: 2400, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('한국 대응 입법', { w: 3460, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
  ]}),
];
data.laws.forEach((law, i) => {
  const fill = i % 2 === 1 ? ALT_BG : undefined;
  overviewRows.push(new TableRow({ children: [
    tcell(`법 ${law.id}`, { w: 1300, bold: true, color: NAVY, align: AlignmentType.CENTER, font: FONT_EN, fill }),
    tcell(law.title_ko, { w: 2200, size: 18, fill }),
    tcell(law.dahir.split(' du ')[1]?.split(' (')[0] || law.dahir, { w: 2400, size: 18, fill }),
    tcell(law.korea_parallel, { w: 3460, size: 17, color: GRAY, italics: true, fill }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1300, 2200, 2400, 3460],
  rows: overviewRows,
}));
children.push(p('', { after: 200 }));

// 각 법령 상세
data.laws.forEach(law => {
  children.push(h3(`법령 ${law.id}: ${law.title_ko}`));

  // 메타데이터 박스
  const metaRows = [
    new TableRow({ children: [
      tcell('공식 명칭', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(law.title_fr, { w: 7560, size: 17, italics: true, font: FONT_EN }),
    ]}),
    new TableRow({ children: [
      tcell('공포', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(law.dahir, { w: 7560, size: 17 }),
    ]}),
  ];
  if (law.bo) metaRows.push(new TableRow({ children: [
    tcell('B.O. 게재', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
    tcell(law.bo, { w: 7560, size: 17 }),
  ]}));
  if (law.enforcement) metaRows.push(new TableRow({ children: [
    tcell('시행', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
    tcell(law.enforcement, { w: 7560, size: 17, bold: true, color: GREEN }),
  ]}));
  metaRows.push(new TableRow({ children: [
    tcell('적용 범위', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
    tcell(law.scope, { w: 7560, size: 17 }),
  ]}));
  metaRows.push(new TableRow({ children: [
    tcell('한국 대응 입법', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
    tcell(law.korea_parallel, { w: 7560, size: 17, color: NAVY, bold: true }),
  ]}));
  if (law.minister) metaRows.push(new TableRow({ children: [
    tcell('소관 장관', { w: 1800, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
    tcell(law.minister, { w: 7560, size: 17, italics: true, color: GOLD }),
  ]}));
  children.push(new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [1800, 7560],
    rows: metaRows,
  }));
  children.push(p('', { after: 100 }));

  children.push(h4('핵심 조항 / 구성 요소'));
  law.key_articles.forEach(([art, desc]) => {
    children.push(bulletRich([
      { text: `${art}: `, bold: true, color: NAVY },
      { text: desc },
    ]));
  });

  if (law.issue) {
    children.push(multi([
      { text: '현재 쟁점: ', bold: true, color: RED },
      { text: law.issue, italics: true },
    ], { after: 100 }));
  }
  children.push(multi([
    { text: '현황: ', bold: true, color: GREEN },
    { text: law.current_status },
  ], { after: 100 }));

  children.push(h4('참고 자료'));
  law.sources.forEach(s => children.push(bullet(s)));
  children.push(p('', { after: 200 }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 2. Maroc Digital 2030
// ============================================================
children.push(h1(`Part 2. ${data.strategy.name_fr} 전략`));

children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [2000, 7360],
  rows: [
    new TableRow({ children: [
      tcell('발표', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.strategy.released, { w: 7360, size: 18 }),
    ]}),
    new TableRow({ children: [
      tcell('주관', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.strategy.ministry, { w: 7360, size: 18 }),
    ]}),
    new TableRow({ children: [
      tcell('위임장관', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.strategy.minister, { w: 7360, size: 18, bold: true, color: GOLD }),
    ]}),
    new TableRow({ children: [
      tcell('공식 비전', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(`« ${data.strategy.tagline} »`, { w: 7360, size: 18, italics: true, font: FONT_EN }),
    ]}),
    new TableRow({ children: [
      tcell('구조', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell('2개 전략축 + 3개 가속기 + 2개 횡적 레버', { w: 7360, size: 18 }),
    ]}),
  ],
}));
children.push(p('', { after: 200 }));

// 전략축
children.push(h2('전략축 (Strategic Axes)'));
data.strategy.axes.forEach(axis => {
  children.push(h3(`Axis ${axis.num}: ${axis.title_en}`));
  children.push(multi([{ text: '한국어: ', bold: true }, { text: axis.title_ko }]));
  children.push(multi([{ text: '비전: ', bold: true, color: NAVY }, { text: axis.vision }]));

  children.push(h4('핵심 KPI'));
  const kpiRows = [
    new TableRow({ tableHeader: true, children: [
      tcell('지표', { w: 3360, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
      tcell('2022', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
      tcell('2026', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
      tcell('2030', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    ]}),
  ];
  axis.targets_kpi.forEach((kpi, i) => {
    const fill = i % 2 === 1 ? ALT_BG : undefined;
    kpiRows.push(new TableRow({ children: [
      tcell(kpi[0], { w: 3360, bold: true, color: NAVY, size: 17, fill }),
      tcell(kpi[1], { w: 2000, align: AlignmentType.CENTER, size: 17, fill }),
      tcell(kpi[2], { w: 2000, align: AlignmentType.CENTER, size: 17, fill }),
      tcell(kpi[3], { w: 2000, align: AlignmentType.CENTER, bold: true, color: GOLD, size: 17, fill }),
    ]}));
  });
  children.push(new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3360, 2000, 2000, 2000],
    rows: kpiRows,
  }));

  if (axis.levers) {
    children.push(h4('전환 레버 (Levers for Transformation)'));
    axis.levers.forEach(l => children.push(bullet(l)));
  }
  if (axis.sub_pillars) {
    children.push(h4('하위 기둥 (Sub-pillars)'));
    axis.sub_pillars.forEach(([n, d]) => children.push(bulletRich([
      { text: `${n}: `, bold: true, color: NAVY },
      { text: d },
    ])));
  }
  children.push(p('', { after: 200 }));
});

// 가속기
children.push(h2('가속기 (Accelerators)'));
data.strategy.accelerators.forEach(acc => {
  children.push(h3(`Accelerator ${acc.num}: ${acc.title}`));

  if (acc.kpi) {
    children.push(h4('KPI'));
    const kpiRows = [
      new TableRow({ tableHeader: true, children: [
        tcell('지표', { w: 3360, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
        tcell('2022', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
        tcell('2026', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
        tcell('2030', { w: 2000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
      ]}),
    ];
    acc.kpi.forEach((kpi, i) => {
      const fill = i % 2 === 1 ? ALT_BG : undefined;
      kpiRows.push(new TableRow({ children: [
        tcell(kpi[0], { w: 3360, bold: true, color: NAVY, size: 17, fill }),
        tcell(kpi[1], { w: 2000, align: AlignmentType.CENTER, size: 17, fill }),
        tcell(kpi[2], { w: 2000, align: AlignmentType.CENTER, size: 17, fill }),
        tcell(kpi[3], { w: 2000, align: AlignmentType.CENTER, bold: true, color: GOLD, size: 17, fill }),
      ]}));
    });
    children.push(new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [3360, 2000, 2000, 2000],
      rows: kpiRows,
    }));
  }

  if (acc.key_points) {
    children.push(h4('핵심 요소'));
    acc.key_points.forEach(pt => children.push(bullet(pt)));
  }
  if (acc.milestone) {
    children.push(multi([
      { text: '최근 이정표: ', bold: true, color: GOLD },
      { text: acc.milestone },
    ]));
  }
  children.push(p('', { after: 200 }));
});

// 횡적 레버
children.push(h2('횡적 레버 (Transversal Levers)'));
data.strategy.transversal_levers.forEach(([n, d]) => children.push(bulletRich([
  { text: `${n}: `, bold: true, color: NAVY },
  { text: d },
])));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 3. ANM 2025
// ============================================================
children.push(h1('Part 3. Archives du Maroc 2025 현황'));

children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [2000, 7360],
  rows: [
    new TableRow({ children: [
      tcell('원장', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.anm.director, { w: 7360, size: 20, bold: true, color: NAVY }),
    ]}),
    new TableRow({ children: [
      tcell('직책', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.anm.title, { w: 7360, size: 18, italics: true }),
    ]}),
    new TableRow({ children: [
      tcell('최근 인터뷰', { w: 2000, fill: LIGHT_BG, bold: true, color: NAVY, size: 18 }),
      tcell(data.anm.interview_date, { w: 7360, size: 18 }),
    ]}),
  ],
}));
children.push(p('', { after: 200 }));

children.push(h3('2025년 공식 발표 6대 추진 사항'));
data.anm.announcements.forEach((ann, i) => {
  children.push(bulletRich([
    { text: `${i+1}. `, bold: true, color: GOLD, size: 22 },
    { text: ann },
  ]));
});

children.push(h3('기관 배경'));
data.anm.context.forEach(c => children.push(bullet(c)));

children.push(h3('강사·면담 시 활용 포인트'));
children.push(bulletRich([
  { text: '#15 Nouria(ADD)와의 면담에서: ', bold: true, color: NAVY },
  { text: 'ANM 원장이 "기록관리 시스템의 국제 표준 준수 통합 디지털 플랫폼 구축 중"이라고 한 발언을 한국 NAK의 CAMS 모델과 직접 비교 가능' },
]));
children.push(bulletRich([
  { text: '#7 Mohammed(법 개정 추진)와의 응대에서: ', bold: true, color: NAVY },
  { text: '본인 부처의 법 69-99 개정이 ANM 본부의 추진과 동기화되고 있음을 인지시키고, 한국의 2007 전부개정 시행착오를 직접 참고하도록 제안' },
]));
children.push(bulletRich([
  { text: '#11 Laila(시스템 설계)와의 응대에서: ', bold: true, color: NAVY },
  { text: '통합 플랫폼 구축 단계라는 점을 활용해 한국 SAE/CAMS 아키텍처 사례를 직접 비교 분석 가능' },
]));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 4. 한국-모로코 시점 비교
// ============================================================
children.push(h1('Part 4. 한국 — 모로코 디지털 거버넌스 타임라인'));
children.push(p('양국의 디지털 거버넌스 입법·실행 시점을 비교한 결과, 모로코는 한국의 약 5-10년 후행을 따라가되 일부 영역(개인정보·전자거래)에서는 거의 동시 진행 중이다.', { italics: true, color: GRAY, size: 20 }));

const timelineRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('연도', { w: 1200, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('한국', { w: 4080, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('모로코', { w: 4080, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
  ]}),
];
data.timeline.forEach(([year, kr, ma], i) => {
  const isWatershed = year === '2007' || year === '2025';
  const fill = isWatershed ? '#FFF4D6' : (i % 2 === 1 ? ALT_BG : undefined);
  timelineRows.push(new TableRow({ children: [
    tcell(year, { w: 1200, align: AlignmentType.CENTER, bold: true, color: isWatershed ? RED : NAVY, font: FONT_EN, fill }),
    tcell(kr, { w: 4080, size: 17, bold: isWatershed, fill }),
    tcell(ma, { w: 4080, size: 17, bold: isWatershed, fill }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1200, 4080, 4080],
  rows: timelineRows,
}));
children.push(p('', { after: 200 }));

children.push(h3('핵심 시사점'));
children.push(bulletRich([
  { text: '2007년 동기: ', bold: true, color: RED },
  { text: '두 나라가 같은 해 기록관리법 분수령을 맞이했음. 한국은 시행령 동시 통과로 17년 빨리 정착했고, 모로코는 지금 그 격차를 좁히는 중.' },
]));
children.push(bulletRich([
  { text: '모로코의 강점: ', bold: true, color: GREEN },
  { text: '개인정보보호법(2009)이 한국(2011)보다 2년 빠름. GDPR 이전 모델이지만 일찍 토대 마련.' },
]));
children.push(bulletRich([
  { text: '2025년 수렴: ', bold: true, color: GOLD },
  { text: 'Digital X.0(모로코)과 디지털플랫폼정부(한국)이 같은 시기에 가동. 양자 협력의 골든 윈도우.' },
]));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 5. 카일 4 트랙 매핑
// ============================================================
children.push(h1('Part 5. 카일 4 프로젝트 — Digital X.0 정합성 매핑'));
children.push(p('Day 6 카일 직강의 4개 프로젝트는 단순 시연이 아니라 Digital X.0의 핵심 요구사항에 직접 응답하는 솔루션이다.', { italics: true, color: GRAY, size: 20 }));

const trackRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('카일 프로젝트', { w: 1700, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('Digital X.0 축', { w: 2200, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('정합성 근거', { w: 2900, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('모로코 적용 목표', { w: 2560, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
  ]}),
];
data.tracks.forEach((t, i) => {
  const fill = i % 2 === 1 ? ALT_BG : undefined;
  trackRows.push(new TableRow({ children: [
    tcell(t.track, { w: 1700, bold: true, color: NAVY, align: AlignmentType.CENTER, font: FONT_EN, size: 18, fill }),
    tcell(t.x0_pillar, { w: 2200, bold: true, color: GOLD, size: 17, fill }),
    tcell(t.rationale, { w: 2900, size: 16, fill }),
    tcell(t.morocco_target, { w: 2560, size: 16, italics: true, color: GREEN, fill }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1700, 2200, 2900, 2560],
  rows: trackRows,
}));
children.push(p('', { after: 200 }));

children.push(h3('Day 6 ADD 1:1 면담 60분 어젠다 — 갱신본'));

const agendaRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('시간', { w: 1400, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('주제', { w: 4960, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('비고', { w: 3000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
  ]}),
];
const agenda = [
  ['00-05', '인사 + ANM 원장 Mouftakir 최근 발표 인용으로 도입', '본 보고서 Part 3 활용'],
  ['05-15', 'Digital X.0 3대 축에 한국 NAK 25년 경험 매핑', '한국 발전사 4단계 → X.0 단축 가능 영역'],
  ['15-30', '카일 4 트랙을 X.0 축별로 1개씩 소개 (각 3분)', '본 보고서 Part 5 표 그대로 사용'],
  ['30-40', 'ADD 측 우선순위 청취 — 어느 축이 가장 시급한가', '데이터·ID·상호운용성·AI 거버넌스 중 택일'],
  ['40-50', '6개월 단기 협력 합의안 도출', '양측 컨택 + 화상 워크숍 일정'],
  ['50-55', 'NAK 국제협력 부서 연결 약속 + MOU 단초 합의', '카운터파트 지명'],
  ['55-60', 'Mouftakir 원장과의 사후 컨택 합의', '본부 차원 양해각서 가능성'],
];
agenda.forEach(([time, topic, note], i) => {
  const fill = i % 2 === 1 ? ALT_BG : undefined;
  agendaRows.push(new TableRow({ children: [
    tcell(time, { w: 1400, align: AlignmentType.CENTER, bold: true, color: NAVY, font: FONT_EN, size: 18, fill }),
    tcell(topic, { w: 4960, size: 17, fill }),
    tcell(note, { w: 3000, size: 16, italics: true, color: GRAY, fill }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1400, 4960, 3000],
  rows: agendaRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// Part 6. 강사·운영진 권장 액션
// ============================================================
children.push(h1('Part 6. 강사·운영진 권장 액션'));

children.push(h2('강의 준비'));
[
  ['Day 2 Module 3 (NAK 발전사)에서 ', '한-모 시점 비교 슬라이드 1매', ' 추가 — 본 보고서 Part 4 표 활용'],
  ['Day 5 Module 9 (예산·재무)에서 ', '법 55-19의 \'silence vaut accord\' 원칙', ' 언급 — 한국 행정절차법 30일 처리와 비교'],
  ['Day 5 Module 11 (열람 vs. 개인정보)에서 ', '법 09-08 + 법 31-13', ' 직접 참조 — 한국 개보법·정보공개법과 교차 비교'],
  ['Day 6 Module 13 (카일 직강) 도입부 5분에 ', 'Digital X.0 3대 축', ' 화면 띄우고 4 트랙을 매핑하는 내러티브로 시작'],
  ['Day 7 라운드테이블에서 ', '법 69-99 시행령 부재 이슈', '를 토론 주제로 — "모로코가 시행령에서 어떤 우선순위를 잡아야 하는가"'],
].forEach(([pre, bold, post]) => children.push(bulletRich([
  { text: '☐  ', color: GRAY },
  { text: pre },
  { text: bold, bold: true, color: NAVY },
  { text: post },
])));

children.push(h2('자료 보강'));
[
  ['8종 산출물 패키지', '에 본 보고서를 9번째 산출물로 추가 (영문·불어 요약본 1페이지씩)'],
  ['법 69-99 영문 발췌', ' + 한국 공공기록물법 영문본 비교 1페이지'],
  ['Digital X.0 발표 자료', ' (El Fallah Seghrouchni 장관 발표 슬라이드) 카일 노트북에 사전 다운로드'],
  ['IDARATI 포털 시연용 책갈피', ' 추가 (idarati.ma)'],
  ['ANM Mouftakir 원장 인터뷰', ' (lebrief.ma 2025-12) 출력 1매'],
].forEach(([bold, post]) => children.push(bulletRich([
  { text: '☐  ', color: GRAY },
  { text: bold, bold: true, color: NAVY },
  { text: post },
])));

children.push(h2('면담 사전 준비'));
[
  ['#15 Nouria(ADD): ', 'Day 6 1:1 면담 어젠다(본 보고서 Part 5)를 NAK 측 동석자에게 사전 공유'],
  ['#7 Mohammed: ', '본인이 추진 중인 법 69-99 개정안의 영문본을 사전 입수 시도 — 모로코 의회 또는 ANM 공식 채널'],
  ['#11 Laila: ', '모로코 통합 디지털 플랫폼 진척 상황을 자연스럽게 청취 — "플랫폼 구축 일정이 어떻게 되시나요?" 류의 열린 질문'],
].forEach(([who, what]) => children.push(bulletRich([
  { text: '☐  ', color: RED },
  { text: who, bold: true, color: RED },
  { text: what },
])));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ============================================================
// 부록
// ============================================================
children.push(h1('부록: 검증 출처 목록'));
children.push(p('본 보고서의 모든 사실은 다음 공식 출처에서 교차 검증됨 (2025-2026 기준).', { italics: true, color: GRAY, size: 20 }));

children.push(h3('모로코 정부 공식 출처'));
[
  ['WIPO Lex', 'https://www.wipo.int/wipolex/en/legislation/details/13803', '법 69-99 공식 텍스트'],
  ['DGSSI (정보시스템보안총국)', 'https://www.dgssi.gov.ma', '법 43-20, 법 09-08'],
  ['MMSP (디지털전환·행정개혁부)', 'https://www.mmsp.gov.ma', '법 55-19, IDARATI, Maroc Digital 2030'],
  ['Archives du Maroc', 'https://www.archivesdumaroc.ma', '기관 공식 사이트'],
  ['CNDP (개인정보보호위원회)', 'https://www.cndp.ma', '법 09-08 운용'],
].forEach(([n, u, d]) => children.push(bulletRich([
  { text: `${n}: `, bold: true, color: NAVY },
  { text: u, font: FONT_EN, color: GOLD, size: 18 },
  { text: ` — ${d}`, color: GRAY, size: 18, italics: true },
])));

children.push(h3('국제 모니터링'));
[
  ['Open Government Partnership Morocco', 'https://www.opengovpartnership.org/members/morocco/'],
  ['Regulations.AI Morocco', 'https://regulations.ai/regulations/morocco-2025-digital-x0-framework'],
].forEach(([n, u]) => children.push(bulletRich([
  { text: `${n}: `, bold: true, color: NAVY },
  { text: u, font: FONT_EN, color: GOLD, size: 18 },
])));

children.push(h3('언론·분석'));
[
  ['Ecofin Agency (2025-11-05)', 'Morocco advances with Digital X.0 law'],
  ['iAfrica (2025-11-07)', 'Morocco unveils Digital X.0 law'],
  ['lebrief.ma (2025-12-01)', 'Archives du Maroc Director interview'],
  ['CADE (2025-11)', 'Morocco introduces Digital X.0'],
].forEach(([s, t]) => children.push(bulletRich([
  { text: `${s}: `, bold: true, color: NAVY },
  { text: t, italics: true },
])));

children.push(new Paragraph({
  spacing: { before: 600 },
  alignment: AlignmentType.CENTER,
  border: { top: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 8 } },
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 22, italics: true, color: GRAY })],
}));

// ===== Document =====
const doc = new Document({
  creator: '카일 (@카일의_AI_기록관리)',
  title: '모로코 디지털 트랜스포메이션 배경 보고서',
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
          children: [new TextRun({ text: '모로코 디지털 트랜스포메이션 배경 보고서', font: FONT, size: 18, color: GRAY, italics: true })],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: '국가기록원 기록관리교육센터  |  카일  |  ', font: FONT, size: 18, color: GRAY }),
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
  const out = '/home/claude/morocco/모로코연수단_디지털트랜스포메이션_배경보고서.docx';
  fs.writeFileSync(out, buf);
  console.log('Saved:', out);
});
