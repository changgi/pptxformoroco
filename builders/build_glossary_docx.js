// 용어집 500선 — DOCX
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
const GRAY = '7F7F7F';
const ALT_BG = 'FAFBFD';

// data
const CATS = require('/home/claude/morocco/glossary_data.json');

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

const thinBorder = { style: BorderStyle.SINGLE, size: 4, color: 'BFBFBF' };
const cellBorders = { top: thinBorder, bottom: thinBorder, left: thinBorder, right: thinBorder };

function tcell(content, opts = {}) {
  return new TableCell({
    borders: cellBorders,
    width: { size: opts.w, type: WidthType.DXA },
    shading: opts.fill ? { fill: opts.fill, type: ShadingType.CLEAR } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: [new Paragraph({
      alignment: opts.align ?? AlignmentType.LEFT,
      spacing: { after: 0, line: 260 },
      children: [new TextRun({
        text: content,
        font: opts.font ?? FONT,
        size: opts.size ?? 18,
        bold: opts.bold,
        color: opts.color,
        italics: opts.italics,
      })],
    })],
  });
}

function makeGlossaryTable(entries) {
  // EN(2400) / KO(2200) / FR(2700) / Note(2060) — 총 9360 DXA
  const widths = [2400, 2200, 2700, 2060];

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      tcell('EN',       { w: widths[0], fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18, font: FONT_EN }),
      tcell('한국어',   { w: widths[1], fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
      tcell('Français', { w: widths[2], fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18, font: FONT_EN }),
      tcell('비고',     { w: widths[3], fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    ],
  });

  const dataRows = entries.map((entry, i) => {
    const [en, ko, fr, note] = entry;
    const isAlt = (i % 2 === 1);
    const fill = isAlt ? ALT_BG : undefined;
    return new TableRow({
      children: [
        tcell(en,   { w: widths[0], bold: true, color: NAVY, size: 17, font: FONT_EN, fill }),
        tcell(ko,   { w: widths[1], size: 17, fill }),
        tcell(fr,   { w: widths[2], italics: true, color: GOLD, size: 17, font: FONT_EN, fill }),
        tcell(note, { w: widths[3], color: GRAY, size: 15, fill }),
      ],
    });
  });

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: widths,
    rows: [headerRow, ...dataRows],
  });
}

const children = [];

// ===== 표지 =====
children.push(new Paragraph({
  spacing: { before: 1400, after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '모로코 국가기록원 연수단', font: FONT, size: 32, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '용어집 500선', font: FONT, size: 56, bold: true, color: NAVY })],
}));
children.push(new Paragraph({
  spacing: { after: 100 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Glossary of 500+ Archival Terms', font: 'Georgia', size: 24, italics: true, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 1000 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'EN  ·  한국어  ·  Français  ·  비고', font: FONT, size: 16, color: GOLD })],
}));

const total = CATS.reduce((sum, c) => sum + c.entries.length, 0);
children.push(new Table({
  width: { size: 6000, type: WidthType.DXA },
  columnWidths: [2200, 3800],
  alignment: AlignmentType.CENTER,
  rows: [
    new TableRow({ children: [tcell('발행', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('국가기록원 기록관리교육센터', { w: 3800, size: 20 })] }),
    new TableRow({ children: [tcell('작성', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('카일 (@카일의_AI_기록관리)', { w: 3800, size: 20 })] }),
    new TableRow({ children: [tcell('작성일', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('2026-05-12', { w: 3800, size: 20 })] }),
    new TableRow({ children: [tcell('총 용어 수', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell(`${total}개 / 9개 카테고리`, { w: 3800, size: 20, bold: true, color: NAVY })] }),
    new TableRow({ children: [tcell('분류', { w: 2200, fill: 'F2F2F2', bold: true, size: 20 }), tcell('대외 비공개 — 강사·운영진·통역사 회람', { w: 3800, size: 20 })] }),
  ],
}));

children.push(new Paragraph({
  spacing: { before: 1600 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 20, italics: true, color: GRAY })],
}));
children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== 카테고리 목차 =====
children.push(h1('카테고리 구성'));

const tocRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('#', { w: 800, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('카테고리', { w: 4500, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('용어 수', { w: 1500, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('설명', { w: 2560, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
  ]}),
  ...CATS.map(c => new TableRow({ children: [
    tcell(c.num, { w: 800, align: AlignmentType.CENTER, bold: true, color: NAVY, font: FONT_EN, size: 18 }),
    tcell(c.title, { w: 4500, bold: true, size: 18 }),
    tcell(`${c.entries.length}개`, { w: 1500, align: AlignmentType.CENTER, bold: true, color: GOLD, size: 18 }),
    tcell(c.desc, { w: 2560, color: GRAY, size: 16 }),
  ]})),
  new TableRow({ children: [
    tcell('합계', { w: 800, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('9개 카테고리', { w: 4500, fill: NAVY, bold: true, color: 'FFFFFF', size: 18 }),
    tcell(`${total}개`, { w: 1500, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 18 }),
    tcell('', { w: 2560, fill: NAVY }),
  ]}),
];
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [800, 4500, 1500, 2560],
  rows: tocRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== 사용 가이드 =====
children.push(h1('활용 가이드'));

children.push(h2('우선순위'));
children.push(multi([{ text: '★★★ 필수 30선: ', bold: true, color: NAVY, size: 22 }, { text: '강사 발화 시 반드시 익혀야 할 핵심 어휘. Records management · Archives · Lifecycle · Provenance · Classification · BRM · Appraisal · Retention schedule · Transfer · Disposal · RMS · EAS/SAE · CAMS · OAIS · Digital preservation · Authenticity · Reliability · Integrity · Usability · Digital signature · Hash · Access · Non-disclosure · Personal information · Anonymization · Restoration · Deacidification · ISAD(G) · ISO 15489 · Best practices', size: 21 }]));
children.push(multi([{ text: '★★ 자주 등장 80선: ', bold: true, color: NAVY, size: 22 }, { text: '각 카테고리의 상위 빈출 어휘. 강의 중 자연스럽게 등장하므로 통역사·강사 모두 사전 숙지 권장.', size: 21 }]));
children.push(multi([{ text: '★ 참고 400선: ', bold: true, color: NAVY, size: 22 }, { text: '특수 영역 — 보존과학 세부 기법, 법제 세부 조항, AI 신기술, 모로코 행정 특수 용어. 필요 시 참조.', size: 21 }]));

children.push(h2('모로코 응답자 빈출 어휘'));
const respondentRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('응답자', { w: 1800, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('관심 어휘', { w: 7560, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
  ]}),
  ...[
    ['#1 (비식별)', 'Audio-visual records · Restoration · Magnetic tape · Conservation treatment'],
    ['#4 (비식별)', 'Financial records security · Best practices · Personal information · Compliance'],
    ['#5 (비식별)', 'AI · Privacy · Transparency · Conservation · Authenticity'],
    ['#8 (비식별)', 'Long-term preservation · Authenticity · SAE · Hybrid records · Born-digital'],
    ['#11 (비식별)', 'EAS / SAE · System design · Access conditions · Permanent records'],
    ['#13 시함', 'RM Policy · Standards · Semi-current records · Records survey'],
    ['#15 누리아', 'Model selection · Centralized vs. distributed · Best practices · Governance'],
  ].map(([who, terms]) => new TableRow({ children: [
    tcell(who, { w: 1800, bold: true, color: NAVY, size: 18, align: AlignmentType.CENTER }),
    tcell(terms, { w: 7560, size: 17, font: FONT_EN }),
  ]})),
];
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [1800, 7560],
  rows: respondentRows,
}));

children.push(h2('Maghreb 불어 행정 용어 특이점'));
children.push(p('모로코 행정 표준과 프랑스 본토 표준이 다를 경우, 모로코 표기를 우선하거나 병기.', { italics: true, color: GRAY, size: 20 }));

const maghrebRows = [
  new TableRow({ tableHeader: true, children: [
    tcell('약어/용어', { w: 2200, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20, font: FONT_EN }),
    tcell('Français 전체', { w: 4000, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
    tcell('설명', { w: 3160, fill: NAVY, bold: true, color: 'FFFFFF', align: AlignmentType.CENTER, size: 20 }),
  ]}),
  ...[
    ['DUA', "Durée d'utilité administrative", '행정 보존 기간 — 프랑스·모로코 공통 표준'],
    ['GED', 'Gestion électronique des documents', 'EDMS의 불어 표준'],
    ['ROC', 'Reconnaissance optique de caractères', 'OCR의 불어 약어'],
    ['RGPD', 'Règlement général sur la protection des données', 'GDPR의 불어 표기'],
    ['CIA', 'Conseil international des archives', 'ICA의 불어 약어'],
    ['CVC', 'Chauffage-Ventilation-Climatisation', 'HVAC의 불어 약어'],
    ['TALN', 'Traitement automatique du langage naturel', 'NLP의 불어 약어'],
    ['Bordereau de versement', '이관 목록', 'Maghreb 표준 양식 명칭'],
    ['Caviardage', '비실명 처리·마스킹', 'Maghreb·프랑스 공통'],
    ['ICP', 'Infrastructure à clés publiques', 'PKI의 불어 표기'],
  ].map(([abbr, full, desc]) => new TableRow({ children: [
    tcell(abbr, { w: 2200, bold: true, color: NAVY, size: 18, font: FONT_EN }),
    tcell(full, { w: 4000, italics: true, color: GOLD, size: 17, font: FONT_EN }),
    tcell(desc, { w: 3160, color: '333333', size: 16 }),
  ]})),
];
children.push(new Table({
  width: { size: 9360, type: WidthType.DXA },
  columnWidths: [2200, 4000, 3160],
  rows: maghrebRows,
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== 카테고리별 본문 =====
CATS.forEach(c => {
  children.push(h1(c.title));
  children.push(p(c.desc, { italics: true, color: GRAY, size: 20 }));
  children.push(multi([{ text: `${c.entries.length}개 용어`, bold: true, color: GOLD, size: 20 }], { after: 200 }));
  children.push(makeGlossaryTable(c.entries));
  children.push(new Paragraph({ children: [new PageBreak()] }));
});

// 마지막 페이지 break 제거하고 푸터 추가
children.pop();
children.push(new Paragraph({
  spacing: { before: 600 },
  alignment: AlignmentType.CENTER,
  border: { top: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 8 } },
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: 'Georgia', size: 22, italics: true, color: GRAY })],
}));

// ===== Document =====
const doc = new Document({
  creator: '카일 (@카일의_AI_기록관리)',
  title: '모로코 연수단 용어집 500선',
  styles: {
    default: { document: { run: { font: FONT, size: 22 } } },
    paragraphStyles: [
      { id: 'Heading1', name: 'Heading 1', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 36, bold: true, font: FONT, color: NAVY },
        paragraph: { spacing: { before: 360, after: 200 }, outlineLevel: 0 } },
      { id: 'Heading2', name: 'Heading 2', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { size: 28, bold: true, font: FONT, color: NAVY },
        paragraph: { spacing: { before: 280, after: 160 }, outlineLevel: 1 } },
    ],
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
          children: [new TextRun({ text: '모로코 연수단 용어집 500선', font: FONT, size: 18, color: GRAY, italics: true })],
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
  const out = '/home/claude/morocco/모로코연수단_용어집_500선.docx';
  fs.writeFileSync(out, buf);
  console.log('Saved:', out);
});
