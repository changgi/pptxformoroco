// NAK-ANM Bridge 2026 — 프로젝트 기획안 DOCX 빌더
// v3.1 배경보고서와 동일 디자인 (Malgun Gothic + Navy/Gold/Red)

const fs = require('fs');
const path = require('path');

// 데이터 모듈 — JSON 파일에서 로드
const data = JSON.parse(fs.readFileSync('/home/claude/morocco/bridge2026/bridge_data.json', 'utf-8'));

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  TabStopType, TabStopPosition, BorderStyle, WidthType, ShadingType,
  VerticalAlign, PageNumber, PageBreak, HeadingLevel
} = require('docx');

// === 색상 ===
const NAVY = '1F3864';        // 짙은 남색 (Indigo Maroc)
const NAVY_DEEP = '0F1F3A';
const GOLD = 'BF9000';        // 황토 (Ochre)
const GOLD_LIGHT = 'D9B061';
const RED = 'C00000';         // 모로코 적색
const GREEN = '2E7D32';
const GRAY = '595959';
const MUTED = '8893B8';
const PAPER = 'FBF7EE';
const CREAM = 'F5EFE0';
const ROSE = 'FAEBE8';

const FONT = 'Malgun Gothic';
const FONT_EN = 'Cambria';    // 영문·불문용 세리프

// === 헬퍼 함수 ===
function p(text, opts = {}) {
  const o = Object.assign({}, opts);
  return new Paragraph({
    spacing: { before: o.before || 0, after: o.after !== undefined ? o.after : 120, line: o.line || 300 },
    alignment: o.align || AlignmentType.LEFT,
    indent: o.indent,
    children: [new TextRun({
      text: text,
      font: o.font || FONT,
      size: o.size || 22,
      bold: o.bold,
      italics: o.italics,
      color: o.color || '1A1A1A',
    })],
  });
}

function multi(runs, opts = {}) {
  return new Paragraph({
    spacing: { before: opts.before || 0, after: opts.after !== undefined ? opts.after : 120, line: opts.line || 300 },
    alignment: opts.align || AlignmentType.LEFT,
    indent: opts.indent,
    children: runs.map(r => new TextRun({
      text: r.text,
      font: r.font || FONT,
      size: r.size || 22,
      bold: r.bold,
      italics: r.italics,
      color: r.color || '1A1A1A',
      underline: r.underline ? {} : undefined,
    })),
  });
}

function h1(text, opts = {}) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 480, after: 240 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 4 },
    },
    children: [new TextRun({ text, font: FONT, size: 36, bold: true, color: NAVY_DEEP })],
  });
}

function h2(text, opts = {}) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text, font: FONT, size: 28, bold: true, color: NAVY })],
  });
}

function h3(text, opts = {}) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 220, after: 100 },
    children: [new TextRun({ text, font: FONT, size: 24, bold: true, color: NAVY }), new TextRun({ text: '', font: FONT, size: 24 })],
  });
}

function bullet(text, opts = {}) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: opts.level || 0 },
    spacing: { after: 80, line: 300 },
    children: [new TextRun({
      text, font: FONT, size: 22, color: '1A1A1A',
      bold: opts.bold, italics: opts.italics, ...opts,
    })],
  });
}

function bulletRich(runs, opts = {}) {
  return new Paragraph({
    numbering: { reference: 'bullets', level: opts.level || 0 },
    spacing: { after: 80, line: 300 },
    children: runs.map(r => new TextRun({
      text: r.text, font: r.font || FONT, size: r.size || 22,
      bold: r.bold, italics: r.italics, color: r.color || '1A1A1A',
    })),
  });
}

function tcell(text, opts = {}) {
  const cellOpts = {
    width: { size: opts.w || 2000, type: WidthType.DXA },
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    verticalAlign: opts.valign || VerticalAlign.TOP,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 4, color: opts.borderColor || 'D5D2C5' },
      bottom: { style: BorderStyle.SINGLE, size: 4, color: opts.borderColor || 'D5D2C5' },
      left: { style: BorderStyle.SINGLE, size: 4, color: opts.borderColor || 'D5D2C5' },
      right: { style: BorderStyle.SINGLE, size: 4, color: opts.borderColor || 'D5D2C5' },
    },
    children: [],
  };
  if (opts.fill) {
    cellOpts.shading = { fill: opts.fill, type: ShadingType.CLEAR };
  }
  if (Array.isArray(text)) {
    cellOpts.children = text.map(t => typeof t === 'string'
      ? new Paragraph({
          alignment: opts.align || AlignmentType.LEFT,
          spacing: { after: 40, line: 280 },
          children: [new TextRun({
            text: t, font: opts.font || FONT, size: opts.size || 20,
            bold: opts.bold, color: opts.color || '1A1A1A', italics: opts.italics,
          })],
        })
      : t);
  } else {
    cellOpts.children = [new Paragraph({
      alignment: opts.align || AlignmentType.LEFT,
      spacing: { after: 40, line: 280 },
      children: [new TextRun({
        text: text || '', font: opts.font || FONT, size: opts.size || 20,
        bold: opts.bold, color: opts.color || '1A1A1A', italics: opts.italics,
      })],
    })];
  }
  return new TableCell(cellOpts);
}

function spacer(after = 200) {
  return new Paragraph({ spacing: { before: 0, after }, children: [new TextRun('')] });
}

function quote(text, opts = {}) {
  return new Paragraph({
    spacing: { before: 120, after: 200, line: 340 },
    indent: { left: 432 },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 8 } },
    children: [new TextRun({
      text, font: FONT, size: 22, italics: true, color: NAVY, bold: true,
    })],
  });
}

// === 문서 본문 ===
const children = [];

// =========================================================================
// COVER (Title Page)
// =========================================================================
children.push(new Paragraph({
  spacing: { before: 1200, after: 0 },
  alignment: AlignmentType.LEFT,
  children: [new TextRun({
    text: '프로젝트 기획안',
    font: FONT, size: 22, italics: true, color: GOLD,
  })],
}));
children.push(new Paragraph({
  spacing: { before: 60, after: 0 },
  alignment: AlignmentType.LEFT,
  children: [new TextRun({
    text: 'NAK-ANM Bridge 2026',
    font: FONT_EN, size: 64, bold: true, color: NAVY_DEEP,
  })],
}));
children.push(new Paragraph({
  spacing: { before: 60, after: 0 },
  alignment: AlignmentType.LEFT,
  children: [new TextRun({
    text: '한·모로코 디지털 기록관리 협력 트랙',
    font: FONT, size: 28, color: NAVY,
  })],
}));
children.push(new Paragraph({
  spacing: { before: 12, after: 240 },
  alignment: AlignmentType.LEFT,
  children: [new TextRun({
    text: 'Initiative de coopération archivistique Corée-Maroc',
    font: FONT_EN, size: 22, italics: true, color: GRAY,
  })],
}));

// 황금 디바이더
children.push(new Paragraph({
  spacing: { before: 80, after: 320 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 18, color: GOLD, space: 1 } },
  children: [new TextRun('')],
}));

// 태그라인
children.push(quote(data.PROJECT.tagline_ko));
children.push(new Paragraph({
  spacing: { before: 0, after: 480 },
  indent: { left: 432 },
  children: [new TextRun({
    text: data.PROJECT.tagline_fr,
    font: FONT_EN, size: 20, italics: true, color: GRAY,
  })],
}));

// 메타 정보
const metaTable = new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [2200, 7160],
  rows: [
    new TableRow({ children: [
      tcell('기간', { w: 2200, font: FONT, bold: true, color: NAVY, size: 20 }),
      tcell(`${data.PROJECT.start} ~ ${data.PROJECT.horizon}`, { w: 7160, size: 20 }),
    ]}),
    new TableRow({ children: [
      tcell('주관', { w: 2200, font: FONT, bold: true, color: NAVY, size: 20 }),
      tcell(data.PROJECT.lead_ko, { w: 7160, size: 20 }),
    ]}),
    new TableRow({ children: [
      tcell('SNS', { w: 2200, font: FONT, bold: true, color: NAVY, size: 20 }),
      tcell(data.PROJECT.lead_handle, { w: 7160, size: 20 }),
    ]}),
    new TableRow({ children: [
      tcell('파트너', { w: 2200, font: FONT, bold: true, color: NAVY, size: 20 }),
      tcell('Archives du Maroc (ANM) · Agence de Développement du Digital (ADD) · MMSP', { w: 7160, size: 20 }),
    ]}),
    new TableRow({ children: [
      tcell('문서 일자', { w: 2200, font: FONT, bold: true, color: NAVY, size: 20 }),
      tcell('2026-05-14 (Day 6 직전 작성)', { w: 7160, size: 20 }),
    ]}),
  ],
});
children.push(metaTable);
children.push(spacer(800));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { before: 600 },
  children: [new TextRun({
    text: data.PROJECT.motto,
    font: FONT_EN, size: 18, italics: true, color: GOLD,
  })],
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Executive Summary
// =========================================================================
children.push(h1('Executive Summary'));
children.push(spacer(120));

children.push(h2('한 문장 요약'));
children.push(quote('Day 6 모로코 직강을 시작점으로, 2026-2027 1년+ 동안 한·모로코 양국이 디지털 기록관리 정책·기술·인력 영역에서 상호 학습하는 협력 트랙을 4개 갈래로 운영한다.'));
children.push(spacer(120));

children.push(h2('5가지 핵심 메시지'));
const summary5 = [
  ['Why Now', '모로코 ANM 원장 Mouftakir의 법 69-99 개정 동력 + Digital X.0 입법 + 한국 NAK의 19년 운영 경험이 2026년에 정확히 수렴'],
  ['Vision', '"모로코가 한국 19년 경험을 1-2년에 leapfrog하도록 돕는 정책·기술·인력 파이프라인"'],
  ['4 Tracks', '정책(T1) + 기술(T2) + 교육(T3) + 학술·확산(T4) — 각 트랙별 카운터파트 + 산출물 명시'],
  ['12 Deliverables', '서한·의견서·가이드북·공동 논문·교환 연수 등 Year 1 산출물 12종'],
  ['Two Scenarios', '개인 트랙(년 100-200만 원) vs 조직 사업화(년 2,000-3,500만 원) 병기 — 단계별 전환'],
];
summary5.forEach(([label, content]) => {
  children.push(multi([
    { text: `${label}: `, bold: true, color: NAVY, size: 22 },
    { text: content, size: 22 },
  ], { after: 100 }));
});
children.push(spacer(120));

children.push(h2('1년 후 성공의 모습'));
children.push(p('2027년 5월, 카일은 다음 3가지를 손에 갖고 Year 2를 설계할 수 있다.', { after: 100 }));
const success = [
  '✓ ANM 원장 또는 ADD와 분기 1회 정기 교신하는 관계',
  '✓ Mouftakir가 추진한 법 69-99 개정에 한국 의견서가 인용 또는 반영된 흔적',
  '✓ 한·모 비교 논문 1편 (초고 또는 게재) + Hashtag Archives 기고 1편',
];
success.forEach(s => children.push(p(s, { after: 80, color: GREEN, bold: true })));
children.push(spacer(400));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 1. Why Now — 외부 모멘텀
// =========================================================================
children.push(h1('Part 1. Why Now — 2026년의 5가지 외부 모멘텀'));
children.push(p('본 프로젝트는 카일 개인의 의지가 아니라 5가지 외부 동력이 한 해에 수렴한 결과로 출범한다.', { after: 240, italics: true, color: GRAY, size: 20 }));

data.WHY_NOW.forEach((w, i) => {
  children.push(h3(`${i+1}. ${w.title_ko}`));
  children.push(multi([
    { text: w.detail_ko, size: 22 },
  ], { after: 60 }));
  children.push(multi([
    { text: '근거: ', italics: true, color: GRAY, size: 19 },
    { text: w.evidence, italics: true, color: GRAY, size: 19 },
  ], { after: 160 }));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 2. Vision & Objectives
// =========================================================================
children.push(h1('Part 2. Vision & Objectives'));
children.push(spacer(120));

children.push(h2('Vision'));
children.push(quote(data.VISION.ko));
children.push(new Paragraph({
  spacing: { before: 0, after: 240 },
  indent: { left: 432 },
  children: [new TextRun({
    text: data.VISION.fr,
    font: FONT_EN, size: 20, italics: true, color: GRAY,
  })],
}));

children.push(h2('5대 목표'));

const objRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('ID', { w: 800, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('목표', { w: 2400, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('내용', { w: 4760, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('측정', { w: 1400, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
  ],
})];
data.OBJECTIVES.forEach(o => {
  objRows.push(new TableRow({ children: [
    tcell(o.id, { w: 800, bold: true, color: GOLD, align: AlignmentType.CENTER, size: 20 }),
    tcell(o.title_ko, { w: 2400, bold: true, color: NAVY, size: 20 }),
    tcell(o.detail_ko, { w: 4760, size: 19 }),
    tcell(o.metric, { w: 1400, color: GREEN, bold: true, align: AlignmentType.CENTER, size: 19 }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [800, 2400, 4760, 1400],
  rows: objRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 3. 4 Tracks
// =========================================================================
children.push(h1('Part 3. 4개 추진 트랙'));
children.push(p('각 트랙은 카운터파트가 명확하고 산출물이 측정 가능한 단위로 설계된다.', { after: 240, italics: true, color: GRAY, size: 20 }));

const trackColors = { RED, NAVY, GOLD, GREEN };
data.TRACKS.forEach((t, i) => {
  const color = trackColors[t.color] || NAVY;
  children.push(new Paragraph({
    spacing: { before: 360, after: 100 },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: color, space: 8 } },
    indent: { left: 200 },
    children: [
      new TextRun({ text: `${t.id}. ${t.name_ko}`, font: FONT, size: 28, bold: true, color: color }),
      new TextRun({ text: '  '}),
      new TextRun({ text: `· ${t.name_fr}`, font: FONT_EN, size: 22, italics: true, color: GRAY }),
    ],
  }));

  children.push(multi([
    { text: '한국 측 책임: ', bold: true, color: NAVY, size: 20 },
    { text: t.lead, size: 20 },
  ], { after: 60, indent: { left: 200 } }));
  children.push(multi([
    { text: '모로코 측 카운터파트: ', bold: true, color: color, size: 20 },
    { text: t.counterpart, size: 20 },
  ], { after: 160, indent: { left: 200 } }));

  children.push(p('활동:', { bold: true, color: NAVY, size: 21, after: 80, indent: { left: 200 } }));
  t.activities.forEach(a => children.push(bullet(a, { after: 60 })));

  children.push(p('산출물:', { bold: true, color: NAVY, size: 21, after: 80, before: 80, indent: { left: 200 } }));
  t.deliverables.forEach(d => children.push(bulletRich([
    { text: '◆ ', color: GOLD, bold: true, size: 22 },
    { text: d, size: 22 },
  ], { after: 60 })));
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 4. 18-Month Roadmap
// =========================================================================
children.push(h1('Part 4. 18개월 로드맵'));
children.push(p('Day 6 직강 직전(Q0)부터 2027년 2분기(Q4)까지 6단계 분기 로드맵.', { after: 240, italics: true, color: GRAY, size: 20 }));

const rmRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('분기', { w: 1000, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('기간', { w: 1800, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('단계', { w: 1700, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('마일스톤', { w: 4860, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
  ],
})];
data.ROADMAP.forEach(q => {
  rmRows.push(new TableRow({ children: [
    tcell(q.quarter, { w: 1000, bold: true, color: GOLD, align: AlignmentType.CENTER, size: 22 }),
    tcell(q.label, { w: 1800, color: NAVY, size: 19, align: AlignmentType.CENTER }),
    tcell(q.phase, { w: 1700, bold: true, color: NAVY, align: AlignmentType.CENTER, size: 19 }),
    tcell(q.milestones.map(m => '• ' + m).join('\n'), { w: 4860, size: 18 }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1000, 1800, 1700, 4860],
  rows: rmRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 5. Counterparts
// =========================================================================
children.push(h1('Part 5. 핵심 카운터파트'));

children.push(h2('5.1 모로코 측 카운터파트'));
children.push(p('Day 6 면담을 통해 카일이 직접 접촉 가능한 인사·기관 6곳.', { after: 200, italics: true, color: GRAY, size: 20 }));

data.COUNTERPARTS.forEach(c => {
  const priorityIcon = c.priority === 1 ? '🔴' : c.priority === 2 ? '🟡' : '🟢';
  const priorityLabel = c.priority === 1 ? '최우선' : c.priority === 2 ? '우선' : '보조';
  children.push(new Paragraph({
    spacing: { before: 200, after: 60 },
    border: { left: { style: BorderStyle.SINGLE, size: 18, color: c.priority === 1 ? RED : c.priority === 2 ? GOLD : GRAY, space: 8 } },
    indent: { left: 200 },
    children: [
      new TextRun({ text: `${priorityIcon}  `, size: 22 }),
      new TextRun({ text: c.name, font: FONT, size: 24, bold: true, color: NAVY_DEEP }),
      new TextRun({ text: `  ·  ${c.title_ko}`, font: FONT, size: 21, color: GRAY }),
    ],
  }));
  children.push(multi([
    { text: c.org, italics: true, color: GRAY, size: 20 },
    { text: `   [${priorityLabel}]`, color: c.priority === 1 ? RED : NAVY, bold: true, size: 19 },
  ], { after: 60, indent: { left: 200 } }));
  children.push(multi([
    { text: '가치: ', bold: true, color: NAVY, size: 20 },
    { text: c.value, size: 20 },
  ], { after: 40, indent: { left: 200 } }));
  children.push(multi([
    { text: '접근법: ', bold: true, color: NAVY, size: 20 },
    { text: c.approach, size: 20 },
  ], { after: 40, indent: { left: 200 } }));
  children.push(multi([
    { text: '컨택 단서: ', bold: true, color: GRAY, size: 19 },
    { text: c.contact_hint, italics: true, color: GRAY, size: 19 },
  ], { after: 60, indent: { left: 200 } }));
});

children.push(h2('5.2 한국 측 협력 후보'));
children.push(p('카일 본인 외에 협력 가능한 한국 측 기관·인사 6곳.', { after: 200, italics: true, color: GRAY, size: 20 }));

const krRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('기관/인사', { w: 2800, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('역할', { w: 3200, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('가치', { w: 3360, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
  ],
})];
data.KR_COUNTERPARTS.forEach(k => {
  krRows.push(new TableRow({ children: [
    tcell(k.name, { w: 2800, bold: true, color: NAVY, size: 19 }),
    tcell(k.role, { w: 3200, size: 19 }),
    tcell(k.value, { w: 3360, color: GREEN, size: 19, italics: true }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [2800, 3200, 3360],
  rows: krRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 6. Budget — 2 Scenarios
// =========================================================================
children.push(h1('Part 6. 예산 및 자원 (2가지 시나리오)'));
children.push(p('카일 개인 트랙으로 시작 가능하며, Year 1 후반부터 조직 사업화 검토.', { after: 240, italics: true, color: GRAY, size: 20 }));

[
  { name: 'A. 개인 트랙 시나리오', data: data.BUDGET_PERSONAL, color: GOLD },
  { name: 'B. 조직 차원 시나리오', data: data.BUDGET_ORGANIZATIONAL, color: NAVY },
].forEach(s => {
  children.push(h2(s.name));
  children.push(p('범위: ' + s.data.scope, { after: 160, italics: true, color: GRAY, size: 20 }));

  const bRows = [new TableRow({
    tableHeader: true,
    children: [
      tcell('항목', { w: 3000, fill: s.color, color: 'FFFFFF', bold: true, size: 20 }),
      tcell('규모', { w: 2400, fill: s.color, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
      tcell('비고', { w: 3960, fill: s.color, color: 'FFFFFF', bold: true, size: 20 }),
    ],
  })];
  s.data.items.forEach(([item, scale, note]) => {
    bRows.push(new TableRow({ children: [
      tcell(item, { w: 3000, bold: true, color: NAVY, size: 19 }),
      tcell(scale, { w: 2400, align: AlignmentType.CENTER, color: GOLD, bold: true, size: 19 }),
      tcell(note, { w: 3960, italics: true, color: GRAY, size: 19 }),
    ]}));
  });
  children.push(new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [3000, 2400, 3960],
    rows: bRows,
  }));
  children.push(multi([
    { text: 'Year 1 합산: ', bold: true, color: NAVY, size: 22 },
    { text: s.data.total_year1, bold: true, color: RED, size: 24 },
  ], { before: 200, after: 60 }));
  if (s.data.funding_hint) {
    children.push(multi([
      { text: '재원: ', bold: true, color: GRAY, size: 20 },
      { text: s.data.funding_hint, italics: true, color: GRAY, size: 20 },
    ], { after: 240 }));
  }
});

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 7. Risks
// =========================================================================
children.push(h1('Part 7. 리스크 및 완화 전략'));
children.push(p('6가지 핵심 리스크와 각각의 완화 방안.', { after: 240, italics: true, color: GRAY, size: 20 }));

const riskRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('리스크', { w: 3200, fill: RED, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('영향', { w: 900, fill: RED, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('가능성', { w: 900, fill: RED, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('완화 전략', { w: 4360, fill: RED, color: 'FFFFFF', bold: true, size: 20 }),
  ],
})];
data.RISKS.forEach(r => {
  const impColor = r.impact === '높음' ? RED : r.impact === '중간' ? GOLD : GREEN;
  const lhColor = r.likelihood === '높음' ? RED : r.likelihood === '중간' ? GOLD : GREEN;
  riskRows.push(new TableRow({ children: [
    tcell(r.risk, { w: 3200, bold: true, color: NAVY, size: 19 }),
    tcell(r.impact, { w: 900, color: impColor, bold: true, align: AlignmentType.CENTER, size: 19 }),
    tcell(r.likelihood, { w: 900, color: lhColor, bold: true, align: AlignmentType.CENTER, size: 19 }),
    tcell(r.mitigation, { w: 4360, size: 19 }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [3200, 900, 900, 4360],
  rows: riskRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 8. Deliverables & Success Metrics
// =========================================================================
children.push(h1('Part 8. Year 1 산출물 및 성공 지표'));

children.push(h2('8.1 Year 1 산출물 12종'));
const dlRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('ID', { w: 700, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('산출물', { w: 5400, fill: NAVY, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('트랙', { w: 1660, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('완료 목표', { w: 1600, fill: NAVY, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
  ],
})];
data.DELIVERABLES.forEach(d => {
  dlRows.push(new TableRow({ children: [
    tcell(d.id, { w: 700, bold: true, color: GOLD, align: AlignmentType.CENTER, size: 20 }),
    tcell(d.name_ko, { w: 5400, size: 19 }),
    tcell(d.track, { w: 1660, color: NAVY, bold: true, align: AlignmentType.CENTER, size: 19 }),
    tcell(d.due, { w: 1600, color: GREEN, bold: true, align: AlignmentType.CENTER, size: 19 }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [700, 5400, 1660, 1600],
  rows: dlRows,
}));

children.push(h2('8.2 Year 1 성공 지표 8개'));
const sRows = [new TableRow({
  tableHeader: true,
  children: [
    tcell('지표', { w: 4500, fill: GREEN, color: 'FFFFFF', bold: true, size: 20 }),
    tcell('목표', { w: 2500, fill: GREEN, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
    tcell('관련 트랙', { w: 2360, fill: GREEN, color: 'FFFFFF', bold: true, align: AlignmentType.CENTER, size: 20 }),
  ],
})];
data.SUCCESS_METRICS.forEach(([m, target, track]) => {
  sRows.push(new TableRow({ children: [
    tcell(m, { w: 4500, bold: true, color: NAVY, size: 20 }),
    tcell(target, { w: 2500, align: AlignmentType.CENTER, color: GREEN, bold: true, size: 22 }),
    tcell(track, { w: 2360, align: AlignmentType.CENTER, color: GRAY, italics: true, size: 19 }),
  ]}));
});
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [4500, 2500, 2360],
  rows: sRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// =========================================================================
// Part 9. Next 30 Days — Immediate Actions
// =========================================================================
children.push(h1('Part 9. 다음 30일 — 즉시 실행 사항'));
children.push(p('Day 6 직강(2026-05) 직후 30일 안에 카일이 직접 실행할 8가지 행동.', { after: 240, italics: true, color: GRAY, size: 20 }));

const next30 = [
  ['Day 6 당일', 'ADD #15 Nouria 1:1 면담 + Mouftakir 원장 인사 + #7 Mohammed·#11 Laila 명함 교환'],
  ['Day 6+1일', '모로코 측 받은 명함·이메일·면담 메모 정리 (한 파일로)'],
  ['Day 6+3일', 'Mouftakir 원장 앞 영문 후속 인사 이메일 발송 (시연 사후 감사 + 비공식 협력 의사)'],
  ['Day 6+7일', '본 프로젝트 기획안을 한국 측 상급자·교육센터장에게 비공식 공유 (조직 사업화 가능성 타진)'],
  ['Day 6+10일', 'NAK-ANM Bridge Exec Brief 4쪽 작성 시작 (FR·EN·KO 3종)'],
  ['Day 6+14일', '@카일의_AI_기록관리 SNS에 첫 한·불 양언어 콘텐츠 발행 (Day 6 회고)'],
  ['Day 6+21일', 'Loi 69-99 Compagnon v4 운영 결과 보고 + 모로코 측 호스팅 의사 타진'],
  ['Day 6+30일', '30일 진행 상황 회고 + 다음 30일 계획 (이 기획안 업데이트)'],
];

next30.forEach((item, i) => {
  children.push(multi([
    { text: `□  `, color: GOLD, bold: true, size: 22 },
    { text: `[${item[0]}]  `, bold: true, color: NAVY, size: 20 },
    { text: item[1], size: 20 },
  ], { after: 100 }));
});

children.push(spacer(400));

children.push(h2('맺음말'));
children.push(quote('본 기획안은 카일의 19년 한국 운영 경험과 모로코의 2007-2026년 19년 분수령이 만나는 자리에 한 다리(Bridge)를 세우는 시도다. 한 사람의 의지가 아니라, 양국 외부 동력 5가지가 수렴한 결과로 출범한다. 1년 후 우리가 무엇을 손에 갖고 있을지는, 다음 30일에 카일이 보내는 첫 이메일에서 결정된다.'));

children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { before: 600 },
  children: [new TextRun({
    text: '— ' + data.PROJECT.motto,
    font: FONT_EN, size: 18, italics: true, color: GOLD,
  })],
}));

// =========================================================================
// 문서 빌드
// =========================================================================
const doc = new Document({
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
  },
  numbering: {
    config: [
      { reference: 'bullets',
        levels: [
          { level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 600, hanging: 280 } } } },
          { level: 1, format: LevelFormat.BULLET, text: '◦', alignment: AlignmentType.LEFT,
            style: { paragraph: { indent: { left: 1080, hanging: 280 } } } },
        ],
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },  // US Letter
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
      },
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.LEFT,
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: GOLD, space: 4 } },
          children: [
            new TextRun({ text: 'NAK-ANM Bridge 2026', font: FONT_EN, size: 18, bold: true, color: NAVY }),
            new TextRun({ text: '   ·   ', font: FONT, size: 18, color: GRAY }),
            new TextRun({ text: '한·모로코 디지털 기록관리 협력 트랙', font: FONT, size: 18, italics: true, color: GRAY }),
          ],
        })],
      }),
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.LEFT,
          tabStops: [{ type: TabStopType.RIGHT, position: 9360 }],
          children: [
            new TextRun({ text: 'Kyle · @카일의_AI_기록관리 · 국가기록원 기록관리교육센터', font: FONT, size: 16, italics: true, color: GRAY }),
            new TextRun({ text: '\t', font: FONT }),
            new TextRun({ children: [PageNumber.CURRENT], font: FONT_EN, size: 18, bold: true, color: NAVY }),
            new TextRun({ text: ' / ', font: FONT, size: 16, color: GRAY }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT_EN, size: 18, color: NAVY }),
          ],
        })],
      }),
    },
    children,
  }],
});

Packer.toBuffer(doc).then(buf => {
  const out = '/home/claude/morocco/bridge2026/NAK-ANM_Bridge_2026_기획안.docx';
  fs.writeFileSync(out, buf);
  const stats = fs.statSync(out);
  console.log(`Saved: ${out}`);
  console.log(`Size: ${(stats.size/1024).toFixed(1)} KB`);
});
