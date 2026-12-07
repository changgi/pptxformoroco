// 모로코 연수단 사전 질문 종합 분석 보고서 (DOCX)
const fs = require('fs');
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, PageOrientation, LevelFormat,
  TabStopType, TabStopPosition, HeadingLevel, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, convertInchesToTwip
} = require('docx');

const FONT = 'Malgun Gothic';
const NAVY = '1F4E78';
const GOLD = 'BF9000';
const GREEN = '2E7D32';
const PURPLE = '6A329F';
const ORANGE = 'B45F06';
const GRAY = '7F7F7F';
const LIGHT_GRAY = 'D9D9D9';
const HEADER_FILL = '1F4E78';

// ===== Helper functions =====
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

function quote(text) {
  return new Paragraph({
    spacing: { before: 100, after: 160, line: 320 },
    indent: { left: convertInchesToTwip(0.3) },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: GOLD, space: 8 } },
    children: [new TextRun({ text, font: FONT, size: 22, italics: true, color: '595959' })],
  });
}

function divider() {
  return new Paragraph({
    spacing: { before: 200, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: NAVY, space: 1 } },
    children: [new TextRun('')],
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
    margins: { top: 100, bottom: 100, left: 140, right: 140 },
    children: [new Paragraph({
      alignment: opts.align ?? AlignmentType.LEFT,
      spacing: { after: 0, line: 280 },
      children: [new TextRun({ text, font: FONT, size: opts.size ?? 20, bold: opts.bold, color: opts.color })],
    })],
  });
}

function table(rows) {
  const totalWidth = 9360;
  const colCount = rows[0].cells.length;
  // rows: [{cells: [{text, w?, fill?, bold?, align?, color?, size?}, ...]}, ...]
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
          })
        ),
      })
    ),
  });
}

// ===== Document content =====
const children = [];

// 표지
children.push(new Paragraph({
  spacing: { before: 1600, after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '모로코 국가기록원 연수단', font: FONT, size: 32, color: GRAY })],
}));
children.push(new Paragraph({
  spacing: { after: 200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: '사전 질문 종합 분석 보고서', font: FONT, size: 56, bold: true, color: NAVY })],
}));
children.push(new Paragraph({
  spacing: { after: 1200 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Pre-Training Questionnaire Comprehensive Analysis', font: FONT, size: 24, italics: true, color: GRAY })],
}));

// 표지 메타 박스
children.push(new Table({
  width: { size: 6000, type: WidthType.DXA },
  columnWidths: [2000, 4000],
  alignment: AlignmentType.CENTER,
  rows: [
    new TableRow({ children: [
      tcell('발행', { w: 2000, fill: 'F2F2F2', bold: true }),
      tcell('국가기록원 기록관리교육센터', { w: 4000 }),
    ]}),
    new TableRow({ children: [
      tcell('작성', { w: 2000, fill: 'F2F2F2', bold: true }),
      tcell('카일 (@카일의_AI_기록관리)', { w: 4000 }),
    ]}),
    new TableRow({ children: [
      tcell('작성일', { w: 2000, fill: 'F2F2F2', bold: true }),
      tcell('2026-05-12', { w: 4000 }),
    ]}),
    new TableRow({ children: [
      tcell('분석 대상', { w: 2000, fill: 'F2F2F2', bold: true }),
      tcell('연수생 15명 / 사전 설문 응답 15건', { w: 4000 }),
    ]}),
    new TableRow({ children: [
      tcell('분류', { w: 2000, fill: 'F2F2F2', bold: true }),
      tcell('대외 비공개 — 강사진 및 운영진 회람용', { w: 4000 }),
    ]}),
  ],
}));

children.push(new Paragraph({
  spacing: { before: 1600 },
  alignment: AlignmentType.CENTER,
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: FONT, size: 20, italics: true, color: GRAY })],
}));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Executive Summary =====
children.push(h1('Executive Summary'));
children.push(p('모로코 국가기록원(ANM) 연수단 15명의 사전 질문은 단순한 학습 욕구의 나열이 아니라, 모로코 기록관리 현장이 마주한 구체적 정책 전환 시점을 반영하고 있다. 응답 전체를 가로지르는 3대 메가 트렌드가 식별된다.'));

children.push(h3('1. 디지털 전환의 임계점'));
children.push(p('#7 응답자 7가 명시한 "200만 건 디지털화 + 정보시스템 구축 + 기록관리법 69.99 개정" 프로젝트가 실제로 진행 중이며, 응답자 중 절반 이상이 SAE(전자기록관리시스템), 디지털 장기보존, 진본성, 상호운용성 같은 시스템 도입기 특유의 어휘를 사용하고 있다. 이는 한국의 2005~2010년 상황과 정확히 겹친다.'));

children.push(h3('2. 거버넌스 모델 선택의 시급성'));
children.push(p('#15 응답자 15(ADD)와 #14 응답자 14가 "한국은 어떻게 모델을 선택했는가", "내부 개발 vs. 민간위탁", "분산 vs. 중앙집중"을 명시적으로 묻고 있어, 모로코가 현재 기록관리 거버넌스 설계의 분기점에 있음을 시사한다. 단순 기술 학습이 아닌 국가 모델 벤치마킹이 핵심이다.'));

children.push(h3('3. 부서별 분화된 관심사'));
children.push(p('Budget & Accounting 4명은 예산·재무·보안에, Collection & Processing 6명은 복원·디지털화·실습에, ADD는 디지털 거버넌스에 집중되어 있어 단일 강의 트랙으로는 만족되지 않는 다층 청중 구조를 보인다.'));

children.push(h3('전략적 함의'));
children.push(quote('본 연수는 단순 기술 이전이 아닌 정책 결정자–실무자 동시 교육으로 설계되어야 하며, 특히 ADD(#15)와의 별도 면담은 향후 한–모 기록관리 협력 MOU의 단초가 될 수 있다.'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Part 1. Q1 =====
children.push(h1('Part 1. Q1 분석 — 연수 목표'));
children.push(p('What is your goal about the program?', { italics: true, color: GRAY, size: 20 }));

children.push(h2('1.1 목표 키워드 빈도 분석'));
children.push(p('Q1 응답 15건에서 핵심 명사·동사를 추출한 결과, 다음 빈도 분포가 나타난다 (영어·불어 원문 기준, 동의어 통합).'));

children.push(table([
  { cells: [
    { text: '순위', align: AlignmentType.CENTER, w: 800 },
    { text: '키워드 (개념)', w: 3000 },
    { text: '횟수', align: AlignmentType.CENTER, w: 800 },
    { text: '등장 응답자', w: 3760 },
    { text: '비중', align: AlignmentType.CENTER, w: 1000 },
  ]},
  { cells: [
    { text: '1', align: AlignmentType.CENTER },
    { text: 'knowledge / connaissance (지식 획득·심화)', bold: true },
    { text: '9', align: AlignmentType.CENTER },
    { text: '#2, #4, #5, #6, #7, #8, #9, #10, #15' },
    { text: '60%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '2', align: AlignmentType.CENTER },
    { text: 'restoration / restauration / 복원' },
    { text: '7', align: AlignmentType.CENTER },
    { text: '#1, #3, #7, #9, #10, #13, #14' },
    { text: '47%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '3', align: AlignmentType.CENTER },
    { text: 'management / gestion / 관리' },
    { text: '7', align: AlignmentType.CENTER },
    { text: '#1, #4, #6, #9, #10, #13, #14' },
    { text: '47%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '4', align: AlignmentType.CENTER },
    { text: 'experience sharing (경험 교류)' },
    { text: '5', align: AlignmentType.CENTER },
    { text: '#2, #8, #9, #10, #15' },
    { text: '33%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '5', align: AlignmentType.CENTER },
    { text: 'digital / numérique / digitalisation' },
    { text: '5', align: AlignmentType.CENTER },
    { text: '#1, #7, #9, #10, #13, #15' },
    { text: '33%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '6', align: AlignmentType.CENTER },
    { text: 'practice / workshop (실습·실무)' },
    { text: '4', align: AlignmentType.CENTER },
    { text: '#1, #6, #9, #10' },
    { text: '27%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '7', align: AlignmentType.CENTER },
    { text: 'collaboration / cooperation (협력)' },
    { text: '3', align: AlignmentType.CENTER },
    { text: '#8, #12, #15' },
    { text: '20%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '8', align: AlignmentType.CENTER },
    { text: 'preservation (보존)' },
    { text: '3', align: AlignmentType.CENTER },
    { text: '#5, #7, #15' },
    { text: '20%', align: AlignmentType.CENTER },
  ]},
  { cells: [
    { text: '9', align: AlignmentType.CENTER },
    { text: 'values / inspiration (NAK 가치·영감)' },
    { text: '1', align: AlignmentType.CENTER },
    { text: '#2' },
    { text: '7%', align: AlignmentType.CENTER },
  ]},
]));

children.push(p('', { after: 200 }));

children.push(h2('1.2 목표의 4가지 유형 분류'));
children.push(p('응답을 동기의 성격에 따라 분류하면 다음과 같다.'));

children.push(h3('유형 A. 기능적 스킬 획득형 (Skill-Acquisition)'));
children.push(bulletRich([{ text: '해당: ', bold: true }, { text: '#3 응답자 3, #6 응답자 6, #13 응답자 13, #14 응답자 14' }]));
children.push(bulletRich([{ text: '특징: ', bold: true }, { text: '"분류 방법 학습", "문서 처리법", "복원 실무" 등 즉시 업무 적용 가능한 기술 위주' }]));
children.push(bulletRich([{ text: '언어: ', bold: true }, { text: "비교적 짧고 단순한 문장 ('Learn how to class Documents.' 같은 단문)" }]));
children.push(bulletRich([{ text: '시사점: ', bold: true }, { text: '이론보다 시범·실습 위주 콘텐츠를 선호 → ' }, { text: '핸즈온 워크숍 우선 배치 권장', bold: true, color: NAVY }]));

children.push(h3('유형 B. 전문 역량 심화형 (Deep-Expertise)'));
children.push(bulletRich([{ text: '해당: ', bold: true }, { text: '#7 응답자 7, #9 응답자 9, #10 응답자 10, #12 응답자 12' }]));
children.push(bulletRich([{ text: '특징: ', bold: true }, { text: '"심화(deepening)", "enhance professional competencies" 등 이미 보유한 지식을 한 단계 끌어올리는 표현' }]));
children.push(bulletRich([{ text: '시사점: ', bold: true }, { text: '재방문자 + 다국 연수 이력자가 많음 → ' }, { text: '기초 반복 대신 한국만의 특수성·고급 기법 제시 필요', bold: true, color: NAVY }]));

children.push(h3('유형 C. 국제 협력·네트워킹형 (Cooperation-Network)'));
children.push(bulletRich([{ text: '해당: ', bold: true }, { text: '#2 응답자 2, #8 응답자 8, #12 응답자 12' }]));
children.push(bulletRich([{ text: '특징: ', bold: true }, { text: '"경험 교환", "미래 국제 협력 강화", "한국 전문가들과의 심층 교류" 등 관계 형성 강조' }]));
children.push(bulletRich([{ text: '시사점: ', bold: true }, { text: '강의보다 ' }, { text: '공식 만찬·라운드테이블·연수 후 연락처 교환 세션의 가치가 높음', bold: true, color: NAVY }]));

children.push(h3('유형 D. 정책 설계·전략형 (Policy-Strategy) — 최대 ROI 그룹'));
children.push(bulletRich([{ text: '해당: ', bold: true }, { text: '#4 응답자 4, #5 응답자 5, #7 응답자 7, #15 응답자 15' }]));
children.push(bulletRich([{ text: '특징: ', bold: true }, { text: '"전략적 기회", "법적 프레임워크 개정 기여", "ADD 구조화 프로젝트에 기여", "모범 사례를 모로코 맥락에 적응" 등 자국 정책에 직접 환류할 의도를 명시' }]));
children.push(bulletRich([{ text: '시사점: ', bold: true }, { text: '본 연수의 ' }, { text: '최대 ROI 그룹', bold: true, color: 'C00000' }, { text: '. 단순 학습이 아닌 정책 비교표·법령 영역본·거버넌스 다이어그램 같은 모로코 정책 자료로 가공할 수 있는 산출물 제공 권장' }]));

children.push(h2('1.3 Q1 종합 요약'));
children.push(quote('연수단은 ① 복원·디지털화 같은 기능적 스킬 획득(중·하급 실무자 4명), ② 디지털 기록관리·SAE 같은 이미 진행 중인 자국 프로젝트에 적용할 심화 전문성(중·고급 실무자 4명), ③ 한국과의 장기적 협력 관계 구축(3명), ④ 그리고 모로코의 디지털 전환·법제 개정·거버넌스 설계를 위한 정책 벤치마킹(4명, ADD 포함)이라는 네 갈래의 목표를 동시에 안고 있다. 이는 본 연수가 단순한 기술 이전이 아니라 한–모 기록관리 협력의 정책적 토대를 형성할 잠재력을 지니고 있음을 의미한다.'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Part 2. Q2 =====
children.push(h1('Part 2. Q2 분석 — 한국 강사진에게 묻는 질문'));

children.push(h2('2.1 질문 빈도·강도 매트릭스'));
children.push(p('Q2에서 제기된 모든 질문을 주제별로 분해하고, 빈도(몇 명이 물었나)와 강도(질문의 구체성·깊이)를 함께 평가한 결과는 다음과 같다.'));

children.push(table([
  { cells: [
    { text: '주제', w: 3000 },
    { text: 'N', align: AlignmentType.CENTER, w: 700 },
    { text: '강도', align: AlignmentType.CENTER, w: 1200 },
    { text: '제기자', w: 2200 },
    { text: '핵심 메시지', w: 2260 },
  ]},
  { cells: [
    { text: '디지털 장기보존·진본성', bold: true }, { text: '4', align: AlignmentType.CENTER },
    { text: '★★★★★', align: AlignmentType.CENTER, color: 'C00000' },
    { text: '#8, #11, #13, #15' }, { text: '한국 SAE/CAMS 메커니즘' }
  ]},
  { cells: [
    { text: '예산·재무 거버넌스', bold: true }, { text: '4', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER, color: 'C00000' },
    { text: '#4, #5, #9, #10' }, { text: 'NAK의 예산 편성·집행·보안' }
  ]},
  { cells: [
    { text: 'NAK 발전사·정책 결정', bold: true }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★★★★', align: AlignmentType.CENTER, color: 'C00000' },
    { text: '#7, #15' }, { text: '한국 정책 시행착오의 교훈' }
  ]},
  { cells: [
    { text: '공공열람 vs. 개인정보' }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#4, #5' }, { text: '투명성과 사생활 보호의 균형' }
  ]},
  { cells: [
    { text: '시스템 개발: 내부 vs. 위탁' }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#14, #15' }, { text: 'NAK의 IT 거버넌스 모델' }
  ]},
  { cells: [
    { text: '모범사례 벤치마킹' }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#4, #15' }, { text: '모로코 적용 가능 한국 사례' }
  ]},
  { cells: [
    { text: '하이브리드(디지털+물리) 통합' }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★★', align: AlignmentType.CENTER },
    { text: '#8, #11' }, { text: '동일 시스템 내 통합 관리' }
  ]},
  { cells: [
    { text: 'AI·기술 활용' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#5' }, { text: '기록관리에 AI 적용' }
  ]},
  { cells: [
    { text: '기록관리 정책 수립' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#13' }, { text: 'RM Policy 작성 절차' }
  ]},
  { cells: [
    { text: '시청각 기록 보존' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★', align: AlignmentType.CENTER },
    { text: '#1' }, { text: '오래된 시청각 자료 보존' }
  ]},
  { cells: [
    { text: '교육 자원·온라인 학습' }, { text: '2', align: AlignmentType.CENTER },
    { text: '★★', align: AlignmentType.CENTER },
    { text: '#3, #6' }, { text: '강의 DB·이러닝 플랫폼' }
  ]},
  { cells: [
    { text: '한국의 도전과제' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★', align: AlignmentType.CENTER },
    { text: '#12' }, { text: '한국이 마주한 challenge' }
  ]},
  { cells: [
    { text: '분산 vs. 집중 거버넌스' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#15' }, { text: '행정부서별 RM vs. NAK 집중' }
  ]},
  { cells: [
    { text: '모델 선택의 배경' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★★★', align: AlignmentType.CENTER, color: 'C00000' },
    { text: '#15' }, { text: '한국이 자국 모델을 선택한 이유' }
  ]},
  { cells: [
    { text: 'NAK 도입 어려움' }, { text: '1', align: AlignmentType.CENTER },
    { text: '★★★★', align: AlignmentType.CENTER },
    { text: '#15' }, { text: '구현 단계의 challenge' }
  ]},
]));

children.push(p('', { after: 100 }));
children.push(p('* 강도 척도: ★ 일반적·단답형 / ★★★ 구체적·실무형 / ★★★★ 정책적 함의 / ★★★★★ 전략적·역사적 통찰 요구', { italics: true, color: GRAY, size: 20 }));

children.push(h2('2.2 부서별 질문 패턴 — 부서가 질문을 결정한다'));
children.push(p('응답자의 소속 부서가 질문 내용과 강한 상관관계를 보인다.'));

children.push(h3('Budget & Accounting (4명: #3·#4·#5·#6) — 재무 트랙'));
children.push(bullet('공통 패턴: "예산 어떻게 관리", "재무 기록 보안", "기밀성" 등 재무·회계 도메인에 특화된 질문'));
children.push(bullet('흥미로운 분기: #3·#6은 기초 학습(분류·온라인 강좌)을, #4·#5는 정책적 질문(보안·균형·AI)을 — 같은 부서 내 직급차 반영'));
children.push(bulletRich([{ text: '권장 응대: ', bold: true }, { text: '별도 30~40분 미니 세션 + NAK 예산서 샘플 한 페이지 영문 제공' }]));

children.push(h3('Collection & Processing (6명: #8·#9·#10·#11·#12·#13) — 기록처리 트랙'));
children.push(bullet('공통 패턴: 복원·디지털화·SAE 등 현장 핵심 업무'));
children.push(bullet('상위 그룹 (#8·#11·#13): 정책·시스템 수준의 질문 — SAE 구축, RM Policy 수립'));
children.push(bullet('중간 그룹 (#9·#10): 예산 운영 관심 (짧은 단문) — Budget 부서 질문과 일치 → 조직 전체의 공통 고민'));
children.push(bullet('친교 그룹 (#12): 단일 질문("main challenge")으로 짧게 — 협력 의도 강함'));
children.push(bulletRich([{ text: '권장 응대: ', bold: true }, { text: '대전 기록보존센터 견학 + 복원실 핸즈온이 핵심' }]));

children.push(h3('HR Service (2명: #1·#2) — 인사·총무 트랙'));
children.push(bullet('#1 (비식별) (Head of Service): 시청각·문서 보존 — 풍부한 경험 + 현장 보존 실무 관심'));
children.push(bullet('#2 (비식별) (HR Manager): "질문 없음" — 첫 회기 단계에서 관망 자세'));
children.push(bulletRich([{ text: '권장 응대: ', bold: true }, { text: '#1을 좌장으로 활용. #2는 연수 중반 이후 자유 Q&A에서 발화 유도' }]));

children.push(h3('Communication & Diffusion (1명: #7 응답자 7) — 정책 기획 트랙'));
children.push(bullet('가장 구체적이고 전략적인 질문: NAK 발전사·폐기된 정책·결실 맺은 정책 — 역사적 교훈 요구'));
children.push(bullet('본인 소속이 모로코의 핵심 프로젝트(200만 건 디지털화, 정보시스템 구축, 법 69.99 개정) 추진 중'));
children.push(bulletRich([{ text: '권장 응대: ', bold: true }, { text: '한국 기록관리 발전사 60분 강의 + 정책 실패 사례 사후 보충 자료' }]));

children.push(h3('Central Admin Archives (1명: #14 응답자 14) — 중앙기록 트랙'));
children.push(bullet('핵심 질문: NAK 시스템은 자체 개발인가 민간위탁인가'));
children.push(bullet('중앙행정 기록을 다루는 입장에서 IT 거버넌스 모델 관심'));
children.push(bulletRich([{ text: '권장 응대: ', bold: true }, { text: '한국의 GFS·CAMS 발주·운영 구조 1페이지 다이어그램' }]));

children.push(h3('Digital Development Agency / ADD (1명: #15 응답자 15) — 디지털 전환 트랙'));
children.push(bullet('가장 정책 지향적이며 모든 질문이 거버넌스 수준: 모델 선택 배경, 분산 vs. 중앙, 구현 어려움'));
children.push(bullet('ADD는 모로코의 디지털 정부 컨트롤타워 — 한국의 행정안전부/디지털플랫폼정부위원회에 해당'));
children.push(bulletRich([{ text: '⭐ 권장 응대: ', bold: true, color: 'C00000' }, { text: '별도 1:1 면담 1시간 확보 강력 권장. MOU·기관 협력 단초가 될 수 있음', bold: true }]));

children.push(h2('2.3 응답 언어가 보여주는 단서'));
children.push(bullet('영어 응답 (11명): 다소 짧고 실무적 — 한국 측 영어 강의/자료에 익숙해질 의향'));
children.push(bullet('불어 응답 (4명: #1, #4, #5, #15): 문장이 더 길고 정교 — 모국어 사고가 그대로 드러남'));
children.push(bullet('특히 #15 Nouria의 불어식 영어는 프랑스 행정 문어체의 특성을 보임 → 외교적·정책적 사고 패턴', 1));
children.push(bullet('혼용 (#11 Laila): 한국식 SAE 질문은 영어로, 모로코 시스템 설계 방법론은 불어로 — 자국 맥락에서는 불어가 더 정확하게 사고됨'));
children.push(bulletRich([{ text: '함의: ', bold: true }, { text: '불어 통역 또는 불어 핵심 자료 병기 시, 응답자의 사고 깊이가 더 잘 드러날 가능성 → 최소 정책 핵심 슬라이드 1~2장은 불어 병기 권장' }]));

children.push(h2('2.4 Q2 종합 요약'));
children.push(quote('모로코 연수단의 질문은 표면적으로는 다양하지만, 본질적으로 "디지털 전환의 임계점에 선 국가가 한국에 묻고 있는 것들"로 수렴한다. 가장 빈번한 주제는 디지털 장기보존·SAE 구축(4명)과 예산 거버넌스(4명)이며, 강도 측면에서는 NAK 발전사·정책 결정·모델 선택 배경에 관한 ★★★★★급 질문이 ADD를 중심으로 제기되어 있다. 이는 모로코가 한국의 "기술"이 아니라 "기록관리 국가 모델" 그 자체를 벤치마킹하려 한다는 점을 시사한다. 연수의 성공은 강의 콘텐츠의 완성도뿐 아니라, ADD·NAK 고위 인사와의 별도 면담·후속 협력 채널 확보에 좌우될 것이다.'));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Part 3 =====
children.push(h1('Part 3. 교차 분석 — Q1과 Q2가 만나는 지점'));

children.push(h2('3.1 일관형 vs. 분기형 응답자'));
children.push(p('Q1(목표)과 Q2(질문)의 일치도에 따라 응답자를 분류한 결과.'));

children.push(h3('강한 일관형 (목표 = 질문)'));
children.push(bulletRich([{ text: '#1 (비식별): ', bold: true }, { text: 'Q1 "시청각·디지털 기록 보존" ↔ Q2 "시청각 보존법" — 완전 일치' }]));
children.push(bulletRich([{ text: '#5 Kawtar: ', bold: true }, { text: 'Q1 "보존 프로세스 전문성" ↔ Q2 "방법론·AI·균형" — 보존 방법론에 집중' }]));
children.push(bulletRich([{ text: '#8 Loubna: ', bold: true }, { text: 'Q1 "한국 모범사례 학습 + 국제 협력" ↔ Q2 "SAE·진본성·하이브리드" — 시스템 수준에 일관 집중' }]));
children.push(bulletRich([{ text: '#15 Nouria: ', bold: true }, { text: 'Q1 "ADD 디지털 전환 + 거버넌스" ↔ Q2 "모델 선택·집중/분산·구현 애로" — 거버넌스 일관' }]));

children.push(h3('분기형 (목표는 넓고 질문은 좁다)'));
children.push(bulletRich([{ text: '#7 응답자 7: ', bold: true }, { text: 'Q1은 "보존·복원·디지털화·법 개정" 폭넓게 ↔ Q2는 "역대 정책 결정·실패"로 좁힘 — 실질적 우선순위는 정책 의사결정 교훈' }]));
children.push(bulletRich([{ text: '#4 Khadija: ', bold: true }, { text: 'Q1 "기록관리 기법·도구 학습" ↔ Q2 "보안·도전·벤치마킹" — 실제로는 정책·비교에 더 관심' }]));

children.push(h3('무발화형'));
children.push(bulletRich([{ text: '#2 Marouane: ', bold: true }, { text: 'Q1은 "지식·경험·NAK 가치 영감"으로 풍부하지만 Q2는 "질문 없음" — 관망 중. 연수 중반 자유 Q&A에서 발화 유도 필요' }]));

children.push(h2('3.2 "숨겨진 우선순위" 추정'));
children.push(p('Q2의 첫 번째 질문은 일반적으로 응답자의 가장 절실한 관심사다. 이를 모아보면 다음과 같다.'));

children.push(table([
  { cells: [
    { text: '응답자', w: 2000 },
    { text: 'Q2 첫 번째 질문', w: 3500 },
    { text: '추정 "진짜 관심사"', w: 3860 },
  ]},
  { cells: [{ text: '#1 (비식별)' }, { text: '오래된 시청각 보존' }, { text: '본인이 가장 어려워하는 매체' }]},
  { cells: [{ text: '#3 El Houssain' }, { text: '강의 DB 보유 여부' }, { text: '연수 후 지속 학습 채널' }]},
  { cells: [{ text: '#4 Khadija' }, { text: '재무 기록 보안' }, { text: '본인 부서의 즉시 적용 가능한 답' }]},
  { cells: [{ text: '#5 Kawtar' }, { text: '투명성 vs. 사생활 균형' }, { text: '모로코 사회의 민감 이슈' }]},
  { cells: [{ text: '#6 Khalid' }, { text: '다른 연수 프로그램 접근성' }, { text: '본 연수 이후 진로 확장' }]},
  { cells: [{ text: '#7 Mohammed' }, { text: 'NAK의 주요 단계·정책 결정' }, { text: '본인이 추진 중인 모로코 법 개정의 참고' }]},
  { cells: [{ text: '#8 Loubna' }, { text: '디지털 장기보존·진본성' }, { text: '가장 전문성 있는 영역 (2022 한국 초청 이력)' }]},
  { cells: [{ text: '#9/#10 (비식별)/(비식별)' }, { text: 'NAK 예산' }, { text: '부서가 받은 공식 질의일 가능성' }]},
  { cells: [{ text: '#11 Laila' }, { text: '디지털 기록 실무' }, { text: '본인 업무의 즉시 적용 영역' }]},
  { cells: [{ text: '#12 Meriem' }, { text: '한국의 main challenge' }, { text: '협력 가능성 탐색용 "열린 질문"' }]},
  { cells: [{ text: '#13 Siham' }, { text: 'RM Policy 수립' }, { text: '신규 진입자의 "근본 원리" 요구' }]},
  { cells: [{ text: '#14 Sara' }, { text: '시스템 개발 주체(자체/외주)' }, { text: '모로코 ANM의 현재 결정 사안일 가능성' }]},
  { cells: [{ text: '#15 Nouria' }, { text: '한국의 모델 선택 배경' }, { text: 'ADD가 모로코 모델 설계 중' }]},
]));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Part 4 =====
children.push(h1('Part 4. 연수 설계 권장사항'));

children.push(h2('4.1 시간 배분 권장 (총 시수의 비중)'));
children.push(table([
  { cells: [
    { text: '모듈', w: 4500 },
    { text: '비중', align: AlignmentType.CENTER, w: 1200 },
    { text: '근거', w: 3660 },
  ]},
  { cells: [{ text: '디지털 기록관리 (SAE/CAMS/장기보존)', bold: true }, { text: '25%', align: AlignmentType.CENTER, color: 'C00000', bold: true }, { text: '4명 강한 질문 + 모로코 진행 중 프로젝트' }]},
  { cells: [{ text: '복원 실습 (대전 견학 포함)', bold: true }, { text: '20%', align: AlignmentType.CENTER, bold: true }, { text: '6명 명시적 요구 + 재방문자 다수' }]},
  { cells: [{ text: '한국 기록관리 발전사·정책' }, { text: '15%', align: AlignmentType.CENTER }, { text: '★★★★★급 전략 질문 다수' }]},
  { cells: [{ text: '예산·재무 거버넌스 미니세션' }, { text: '10%', align: AlignmentType.CENTER }, { text: '부서 4명 집중' }]},
  { cells: [{ text: 'AI·기술 활용 (카일 직강)' }, { text: '10%', align: AlignmentType.CENTER }, { text: '모로코의 디지털 전환과 직결' }]},
  { cells: [{ text: '정책·법제·열람 균형' }, { text: '10%', align: AlignmentType.CENTER }, { text: '2~3명 질문 + 모로코 법 개정' }]},
  { cells: [{ text: '자유 토론·네트워킹' }, { text: '10%', align: AlignmentType.CENTER }, { text: '협력 지향 응답자 다수 + #2 발화 유도' }]},
]));

children.push(h2('4.2 핵심 산출물 (연수단에 줄 것)'));
children.push(p('응답 분석에 기반한 "가져갈 수 있는 것" 8종 패키지를 권장한다.'));
children.push(bulletRich([{ text: '① NAK 발전사 영문/불문 요약 (10페이지) ', bold: true }, { text: '— #7·#15 직접 요청' }]));
children.push(bulletRich([{ text: '② 공공기록물법 핵심 조항 영문 발췌 ', bold: true }, { text: '— #5·#7 (모로코 법 69.99 개정 참고)' }]));
children.push(bulletRich([{ text: '③ SAE/CAMS 아키텍처 다이어그램 + 데이터 흐름도 ', bold: true }, { text: '— #8·#11·#13 직접 요청' }]));
children.push(bulletRich([{ text: '④ NAK 예산서 1페이지 영문 샘플 ', bold: true }, { text: '— #4·#5·#9·#10' }]));
children.push(bulletRich([{ text: '⑤ 기록관리 정책(RM Policy) 한국 템플릿 + 영문 번역 ', bold: true }, { text: '— #13 직접 요청' }]));
children.push(bulletRich([{ text: '⑥ 한국의 시스템 개발 거버넌스 모델 1페이지 ', bold: true }, { text: '— #14·#15' }]));
children.push(bulletRich([{ text: '⑦ 온라인 학습 자원 링크 모음 (영문 가용 자료 표시) ', bold: true }, { text: '— #3·#6 직접 요청' }]));
children.push(bulletRich([{ text: '⑧ AI 활용 데모 영상/자료 (카일 프로젝트) ', bold: true }, { text: '— #5 직접 요청' }]));

children.push(h2('4.3 의전·예우 권장'));
children.push(bulletRich([{ text: '좌장: ', bold: true }, { text: '#1 (비식별) (Head of Service, 최연장자) — 환영사·만찬 좌석' }]));
children.push(bulletRich([{ text: '별도 면담 (최소 30분): ', bold: true, color: 'C00000' }, { text: '#15 응답자 15 (ADD) — 한국 측 NAK 부장급 + 카일 동석 권장' }]));
children.push(bulletRich([{ text: '재방문 환영 인사: ', bold: true }, { text: '#8 Loubna(2022 한국 초청 이력), #9·#10·#11·#12 (1·2차 참가)' }]));
children.push(bulletRich([{ text: '건강 배려: ', bold: true, color: 'C00000' }, { text: '#13 응답자 13 — 2025.5. 신장이식 → 식사 옵션 사전 확인, 체력 안배, 휴식실 안내' }]));
children.push(bulletRich([{ text: '언어 배려: ', bold: true }, { text: '불어 4명 — 핵심 슬라이드 1~2장 불어 병기 또는 통역 동선 확정' }]));

children.push(new Paragraph({ children: [new PageBreak()] }));

// ===== Part 5 =====
children.push(h1('Part 5. 결론 — 본 연수의 전략적 의미'));

children.push(p('본 사전 질문 분석을 통해, 이번 연수는 단순한 기술 이전 프로그램이 아니라 한–모 기록관리 협력의 정책적 출발점이 될 가능성을 확인했다. 그 근거는 다음 셋이다.'));

children.push(h3('첫째, 정책 카운터파트의 존재'));
children.push(p('모로코 측 응답자 중 정책·전략 지향 응답(유형 D)이 4명에 달하며, 그 중 한 명(#15)이 모로코 디지털 전환의 컨트롤타워인 ADD 소속이다. 이는 본 연수가 ADD와 NAK라는 두 핵심 기관과 동시에 접점을 형성할 기회임을 의미한다.'));

children.push(h3('둘째, 동시대적 정책 전환점'));
children.push(p('#7 응답자 7의 질문은 모로코가 현재 200만 건 디지털화 + 정보시스템 구축 + 법 69.99 개정이라는 한국의 2007년 공공기록물법 전부개정에 비견되는 전환을 진행 중임을 보여준다. 한국의 시행착오와 결실 사례는 모로코에게 직접적 정책 자산이 된다.'));

children.push(h3('셋째, 장기 학습 파트너십 신호'));
children.push(p('재방문자가 5명에 달하고 다국 연수 이력자가 2명 있다는 점은, 모로코 측이 한국을 장기적 학습 파트너로 위치 짓고 있음을 시사한다. 단발성 연수가 아닌 다년 단위 협력 트랙으로의 확장이 가능하다.'));

children.push(h2('카일 권장 액션'));
children.push(bulletRich([{ text: '① ', bold: true }, { text: '본 연수 사후 보고서에 "한–모 기록관리 협력 잠재 트랙" 절을 별도로 신설' }]));
children.push(bulletRich([{ text: '② ', bold: true }, { text: 'ADD 별도 면담 결과를 국가기록원 국제협력 담당 부서로 즉시 공유' }]));
children.push(bulletRich([{ text: '③ ', bold: true }, { text: '모로코 법 69.99 개정안 영문본을 사전 입수해 강의 자료에 반영' }]));
children.push(bulletRich([{ text: '④ ', bold: true }, { text: '카일의 @카일의_AI_기록관리 채널과 IARNA / KARDA 프로젝트를 영문 1페이지로 정리해 #5·#15에 전달 → 한국 AI 기록관리 역량의 가시화' }]));

children.push(divider());
children.push(new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 300 },
  children: [new TextRun({ text: 'Soli Deo Gloria.', font: FONT, size: 22, italics: true, color: GRAY })],
}));

// ===== Document config =====
const doc = new Document({
  creator: '카일 (@카일의_AI_기록관리)',
  title: '모로코 연수단 사전 질문 종합 분석 보고서',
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
          children: [new TextRun({ text: '모로코 연수단 사전 질문 종합 분석', font: FONT, size: 18, color: GRAY, italics: true })],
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
  const out = '/home/claude/morocco/모로코연수단_사전질문_종합분석.docx';
  fs.writeFileSync(out, buf);
  console.log('Saved:', out);
});
