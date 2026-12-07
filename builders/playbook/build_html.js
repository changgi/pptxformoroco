const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync('/home/claude/morocco/playbook/playbook_data.json', 'utf-8'));
const M = data.meta;

// 헬퍼: HTML escape
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// === 페이지 빌더 함수들 ===

function buildCover() {
  return `
<section class="page cover">
  <div class="cover-inner">
    <div class="cover-mark">
      <svg viewBox="0 0 100 100" class="star-large">
        <polygon points="50,5 61,28 86,28 67,46 76,71 50,57 24,71 33,46 14,28 39,28"/>
        <circle cx="50" cy="50" r="3" fill="#F8E2A8"/>
      </svg>
    </div>
    <div class="cover-content">
      <div class="cover-eyebrow">${esc(M.version)}</div>
      <h1 class="cover-title">${esc(M.title_fr)}</h1>
      <div class="cover-subtitle">${esc(M.subtitle_fr)}</div>
      <div class="cover-ko">
        <div class="cover-ko-title">${esc(M.title_ko)}</div>
        <div class="cover-ko-sub">${esc(M.subtitle_ko)}</div>
      </div>
      <div class="cover-divider"></div>
      <div class="cover-meta">
        <div><em>Pour</em> · ${esc(M.audience)}</div>
        <div><em>Par</em> · ${esc(M.author)}</div>
        <div class="cover-flags">🇲🇦 ↔ 🇰🇷 · National Archives of Korea</div>
      </div>
      <div class="cover-soli">— Soli Deo Gloria —</div>
    </div>
  </div>
</section>`;
}

function buildIntro() {
  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow">Introduction · 시작하며</span>
    <h2 class="page-title">Pourquoi ce guide?</h2>
    <h3 class="page-title-ko">왜 이 가이드인가?</h3>
  </div>

  <div class="lead-fr">${esc(data.intro.fr).split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
  <div class="lead-ko">${esc(data.intro.ko).split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
</section>

<section class="page">
  <div class="page-header">
    <span class="page-eyebrow">Principes · 원칙</span>
    <h2 class="page-title">4 principes directeurs</h2>
    <h3 class="page-title-ko">4가지 지도 원칙</h3>
  </div>

  <p class="lead-fr"><em>Ces principes guident toutes les actions des 90 prochains jours.</em></p>
  <p class="lead-ko"><em>다음 90일 모든 행동의 지도 원칙입니다.</em></p>

  <div class="principles-grid">
    ${data.principles.map(pr => `
      <div class="principle">
        <div class="principle-num">${esc(pr.num)}</div>
        <div class="principle-body">
          <div class="principle-title-fr">${esc(pr.title_fr)}</div>
          <div class="principle-title-ko">${esc(pr.title_ko)}</div>
          <p class="principle-text-fr">${esc(pr.body_fr)}</p>
          <p class="principle-text-ko">${esc(pr.body_ko)}</p>
        </div>
      </div>
    `).join('')}
  </div>
</section>`;
}

function buildPhase30() {
  const d = data.day_30;
  const weekHtml = (w) => `
    <div class="week-block">
      <div class="week-label">
        <strong>${esc(w.label_fr)}</strong>
        <em>${esc(w.label_ko)}</em>
      </div>
      <table class="action-table">
        ${w.actions.map(([day, fr, ko]) => `
          <tr>
            <td class="day-cell">${esc(day)}</td>
            <td class="action-cell-fr">${esc(fr)}</td>
            <td class="action-cell-ko">${esc(ko)}</td>
          </tr>
        `).join('')}
      </table>
    </div>`;

  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-1">${esc(d.phase_fr)}</span>
    <h2 class="page-title">Ancrer l'apprentissage</h2>
    <h3 class="page-title-ko">${esc(d.phase_ko)}</h3>
  </div>

  <div class="goal-box phase-1-accent">
    <div class="goal-label">Objectif · 목표</div>
    <div class="goal-fr">${esc(d.goal_fr)}</div>
    <div class="goal-ko">${esc(d.goal_ko)}</div>
  </div>

  ${weekHtml(d.week1)}
  ${weekHtml(d.week2)}
  ${weekHtml(d.week3)}
  ${weekHtml(d.week4)}

  <div class="checkpoint phase-1-accent">
    <div class="checkpoint-title-fr">${esc(d.checkpoint.title_fr)}</div>
    <div class="checkpoint-title-ko">${esc(d.checkpoint.title_ko)}</div>
    <div class="checkpoint-grid">
      <ul class="checkpoint-list-fr">
        ${d.checkpoint.items_fr.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
      <ul class="checkpoint-list-ko">
        ${d.checkpoint.items_ko.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

function buildPhase60() {
  const d = data.day_60;

  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-2">${esc(d.phase_fr)}</span>
    <h2 class="page-title">Tester, ajuster, documenter</h2>
    <h3 class="page-title-ko">${esc(d.phase_ko)}</h3>
  </div>

  <div class="goal-box phase-2-accent">
    <div class="goal-label">Objectif · 목표</div>
    <div class="goal-fr">${esc(d.goal_fr)}</div>
    <div class="goal-ko">${esc(d.goal_ko)}</div>
  </div>

  <h3 class="section-title">5 actions concrètes au choix</h3>
  <h4 class="section-title-ko">선택 가능한 5가지 구체 행동</h4>

  <div class="actions-grid">
    ${d.action_examples.map(a => `
      <div class="action-card">
        <div class="action-id">${esc(a.id)}</div>
        <div class="action-title-fr">${esc(a.title_fr)}</div>
        <div class="action-title-ko">${esc(a.title_ko)}</div>
        <div class="action-meta">
          <div><em>Portée</em> · ${esc(a.scope)}</div>
          <div><em>Base</em> · ${esc(a.based_on)}</div>
          <div><em>Résultat</em> · ${esc(a.outcome)}</div>
        </div>
      </div>
    `).join('')}
  </div>
</section>

<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-2">${esc(d.phase_fr)} · suite</span>
    <h2 class="page-title">Rythme et obstacles</h2>
    <h3 class="page-title-ko">리듬과 장애물</h3>
  </div>

  <div class="rhythm-block">
    <h3 class="section-title">${esc(d.weekly_pattern.label_fr)}</h3>
    <h4 class="section-title-ko">${esc(d.weekly_pattern.label_ko)}</h4>
    <table class="rhythm-table">
      ${d.weekly_pattern.items_fr.map(([day, action], i) => `
        <tr>
          <td class="rhythm-day">${esc(day)}</td>
          <td class="rhythm-fr">${esc(action)}</td>
          <td class="rhythm-ko">${esc(d.weekly_pattern.items_ko[i][1])}</td>
        </tr>
      `).join('')}
    </table>
  </div>

  <div class="section-divider"></div>

  <h3 class="section-title">${esc(d.obstacles.label_fr)}</h3>
  <h4 class="section-title-ko">${esc(d.obstacles.label_ko)}</h4>

  <div class="obstacles-list">
    ${d.obstacles.items.map(o => `
      <div class="obstacle-block">
        <div class="obstacle-q">
          <span class="quote-mark">«</span>
          <span class="obstacle-q-fr">${esc(o.obstacle_fr.replace(/«|»/g, '').trim())}</span>
          <span class="obstacle-q-ko">${esc(o.obstacle_ko.replace(/'/g, '').trim())}</span>
          <span class="quote-mark">»</span>
        </div>
        <div class="obstacle-r-fr">${esc(o.response_fr)}</div>
        <div class="obstacle-r-ko">${esc(o.response_ko)}</div>
      </div>
    `).join('')}
  </div>

  <div class="checkpoint phase-2-accent">
    <div class="checkpoint-title-fr">${esc(d.checkpoint.title_fr)}</div>
    <div class="checkpoint-title-ko">${esc(d.checkpoint.title_ko)}</div>
    <div class="checkpoint-grid">
      <ul class="checkpoint-list-fr">
        ${d.checkpoint.items_fr.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
      <ul class="checkpoint-list-ko">
        ${d.checkpoint.items_ko.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

function buildPhase90() {
  const d = data.day_90;

  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-3">${esc(d.phase_fr)}</span>
    <h2 class="page-title">Diffuser et institutionnaliser</h2>
    <h3 class="page-title-ko">${esc(d.phase_ko)}</h3>
  </div>

  <div class="goal-box phase-3-accent">
    <div class="goal-label">Objectif · 목표</div>
    <div class="goal-fr">${esc(d.goal_fr)}</div>
    <div class="goal-ko">${esc(d.goal_ko)}</div>
  </div>

  <h3 class="section-title">4 livrables finaux possibles</h3>
  <h4 class="section-title-ko">선택 가능한 4가지 최종 산출물</h4>

  <div class="deliverables-grid">
    ${d.deliverables.map(dl => `
      <div class="deliverable-card">
        <div class="deliverable-id">${esc(dl.id)}</div>
        <div class="deliverable-title-fr">${esc(dl.title_fr)}</div>
        <div class="deliverable-title-ko">${esc(dl.title_ko)}</div>
        <div class="deliverable-meta">
          <div><em>Portée</em> · ${esc(dl.scope)}</div>
          <div><em>Public</em> · ${esc(dl.audience)}</div>
          <div><em>Résultat</em> · ${esc(dl.outcome)}</div>
        </div>
      </div>
    `).join('')}
  </div>

  <div class="long-term-block phase-3-accent">
    <div class="long-term-title-fr">${esc(d.long_term.title_fr)}</div>
    <div class="long-term-title-ko">${esc(d.long_term.title_ko)}</div>
    <div class="long-term-grid">
      <ul class="long-term-list-fr">
        ${d.long_term.items_fr.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
      <ul class="long-term-list-ko">
        ${d.long_term.items_ko.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
    </div>
  </div>

  <div class="checkpoint phase-3-accent">
    <div class="checkpoint-title-fr">${esc(d.checkpoint.title_fr)}</div>
    <div class="checkpoint-title-ko">${esc(d.checkpoint.title_ko)}</div>
    <div class="checkpoint-grid">
      <ul class="checkpoint-list-fr">
        ${d.checkpoint.items_fr.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
      <ul class="checkpoint-list-ko">
        ${d.checkpoint.items_ko.map(i => `<li>${esc(i)}</li>`).join('')}
      </ul>
    </div>
  </div>
</section>`;
}

function buildAntiPatterns() {
  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-red">À éviter · 피해야 할 것</span>
    <h2 class="page-title">5 anti-patterns</h2>
    <h3 class="page-title-ko">5가지 안티 패턴</h3>
  </div>

  <p class="lead-fr"><em>Les pièges les plus fréquents — reconnaissez-les chez vous, et chez les autres.</em></p>
  <p class="lead-ko"><em>가장 흔한 함정들 — 자신과 주변에서 알아보세요.</em></p>

  <div class="anti-patterns-list">
    ${data.anti_patterns.map((ap, i) => `
      <div class="anti-pattern">
        <div class="ap-marker">⚠</div>
        <div class="ap-content">
          <div class="ap-title-fr">${esc(ap.title_fr)}</div>
          <div class="ap-title-ko">${esc(ap.title_ko)}</div>
          <div class="ap-body-fr">${esc(ap.description_fr).split('\n').map(l => l.startsWith('→') ? `<div class="ap-response">${esc(l)}</div>` : `<div class="ap-quote">${esc(l)}</div>`).join('')}</div>
          <div class="ap-body-ko">${esc(ap.description_ko).split('\n').map(l => l.startsWith('→') ? `<div class="ap-response-ko">${esc(l)}</div>` : `<div class="ap-quote-ko">${esc(l)}</div>`).join('')}</div>
        </div>
      </div>
    `).join('')}
  </div>
</section>`;
}

function buildConnect() {
  const c = data.staying_connected;
  return `
<section class="page">
  <div class="page-header">
    <span class="page-eyebrow phase-gold">Connexion · 연결</span>
    <h2 class="page-title">${esc(c.title_fr)}</h2>
    <h3 class="page-title-ko">${esc(c.title_ko)}</h3>
  </div>

  <div class="channels-list">
    ${c.channels.map(ch => `
      <div class="channel-card">
        <div class="channel-name">${esc(ch.name)}</div>
        <div class="channel-frequency">
          <span class="freq-fr">${esc(ch.frequency_fr)}</span>
          <span class="freq-ko">${esc(ch.frequency_ko)}</span>
        </div>
        <div class="channel-content-fr">${esc(ch.content_fr)}</div>
        <div class="channel-content-ko">${esc(ch.content_ko)}</div>
      </div>
    `).join('')}
  </div>

  <div class="closing-block">
    <div class="closing-mark">
      <svg viewBox="0 0 100 100" class="star-medium">
        <polygon points="50,5 61,28 86,28 67,46 76,71 50,57 24,71 33,46 14,28 39,28"/>
      </svg>
    </div>
    <div class="closing-fr">${esc(data.closing.fr).split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
    <div class="closing-ko">${esc(data.closing.ko).split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>
    <div class="closing-soli">— Soli Deo Gloria —</div>
  </div>
</section>`;
}

// === 최종 HTML ===
const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<title>${esc(M.title_fr)} · ${esc(M.title_ko)}</title>
<style>
  /* === 페이지 설정 === */
  @page {
    size: A4 portrait;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  :root {
    --navy: #1F3864;
    --navy-deep: #0F1F3A;
    --gold: #BF9000;
    --gold-light: #D9B061;
    --gold-cream: #F8E2A8;
    --red: #C00000;
    --green: #2E7D32;
    --ochre: #BF8C2D;
    --paper: #FBF7EE;
    --cream: #F5EFE0;
    --rose: #FAEBE8;
    --ink: #1A1A1A;
    --ink-muted: #4A4A4A;
    --ink-light: #8A8472;
  }

  body {
    font-family: 'Cormorant Garamond', 'Malgun Gothic', Georgia, serif;
    background: var(--paper);
    color: var(--ink);
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
    line-height: 1.45;
  }

  /* === 공통 페이지 === */
  .page {
    width: 210mm;
    padding: 18mm 18mm 22mm 18mm;
    background: var(--paper);
    position: relative;
    page-break-before: always;
    page-break-after: avoid;
    page-break-inside: auto;
  }

  .page:first-of-type {
    page-break-before: avoid;
  }

  /* === 페이지 헤더 === */
  .page-header {
    margin-bottom: 8mm;
    padding-bottom: 4mm;
    border-bottom: 0.5pt solid rgba(191, 144, 0, 0.4);
  }

  .page-eyebrow {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-style: italic;
    font-size: 10pt;
    color: var(--gold);
    text-transform: uppercase;
    letter-spacing: 0.15em;
    display: block;
    margin-bottom: 2mm;
  }

  .page-eyebrow.phase-1 { color: var(--red); }
  .page-eyebrow.phase-2 { color: var(--navy); }
  .page-eyebrow.phase-3 { color: var(--green); }
  .page-eyebrow.phase-red { color: var(--red); }
  .page-eyebrow.phase-gold { color: var(--gold); }

  .page-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 26pt;
    font-weight: 700;
    color: var(--navy-deep);
    line-height: 1.05;
    letter-spacing: -0.015em;
  }

  .page-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 13pt;
    font-weight: 600;
    color: var(--navy);
    margin-top: 1mm;
  }

  .section-title {
    font-family: 'Cormorant Garamond', Georgia, serif;
    font-size: 16pt;
    font-weight: 700;
    color: var(--navy);
    margin-top: 6mm;
    margin-bottom: 1mm;
  }

  .section-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 11pt;
    color: var(--ink-muted);
    margin-bottom: 4mm;
  }

  .section-divider {
    border-top: 0.5pt solid rgba(191, 144, 0, 0.4);
    margin: 6mm 0;
  }

  /* === 표지 === */
  .page.cover {
    padding: 0 !important;
    background: #0F1F3A !important;
    background-color: #0F1F3A !important;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: center;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  .cover-inner {
    padding: 25mm 22mm;
    position: relative;
    background: linear-gradient(135deg, #0F1F3A 0%, #1F3864 60%, #2A4575 100%);
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    width: 100%;
    height: 100%;
    flex: 1;
  }

  .cover-mark {
    margin-bottom: 12mm;
  }

  .star-large {
    width: 18mm;
    height: 18mm;
    fill: var(--gold-cream);
  }

  .cover-eyebrow {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 10pt;
    color: var(--gold-cream);
    letter-spacing: 0.2em;
    text-transform: uppercase;
    margin-bottom: 5mm;
  }

  .cover-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 44pt;
    font-weight: 700;
    line-height: 1;
    color: var(--gold-cream);
    margin-bottom: 4mm;
    letter-spacing: -0.02em;
  }

  .cover-subtitle {
    font-family: 'Cormorant Garamond', serif;
    font-size: 15pt;
    font-style: italic;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.3;
    margin-bottom: 12mm;
  }

  .cover-ko {
    border-left: 2pt solid var(--gold);
    padding-left: 6mm;
    margin: 8mm 0 12mm 0;
  }

  .cover-ko-title {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 14pt;
    font-weight: 600;
    color: var(--gold-cream);
    margin-bottom: 1.5mm;
  }

  .cover-ko-sub {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 10pt;
    color: rgba(255, 255, 255, 0.78);
    line-height: 1.4;
  }

  .cover-divider {
    border-top: 1.5pt solid var(--gold);
    width: 40mm;
    margin: 10mm 0;
  }

  .cover-meta {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10pt;
    color: rgba(255, 255, 255, 0.85);
    line-height: 1.8;
  }

  .cover-meta em {
    color: var(--gold-cream);
    font-style: italic;
    font-weight: 500;
  }

  .cover-flags {
    margin-top: 4mm;
    font-size: 11pt;
  }

  .cover-soli {
    position: absolute;
    bottom: 25mm;
    right: 22mm;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 9pt;
    color: var(--gold-cream);
    letter-spacing: 0.1em;
    opacity: 0.7;
  }

  /* === 본문 (lead) === */
  .lead-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11.5pt;
    line-height: 1.55;
    color: var(--ink);
    margin-bottom: 5mm;
  }

  .lead-fr p { margin-bottom: 3mm; }
  .lead-fr p:last-child { margin-bottom: 0; }

  .lead-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9.5pt;
    line-height: 1.55;
    color: var(--ink-muted);
    margin-bottom: 5mm;
    padding-left: 5mm;
    border-left: 1.5pt solid rgba(191, 144, 0, 0.4);
  }

  .lead-ko p { margin-bottom: 2mm; }

  /* === 원칙 그리드 === */
  .principles-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6mm;
    margin-top: 4mm;
  }

  .principle {
    display: flex;
    gap: 4mm;
    background: rgba(255, 255, 255, 0.5);
    padding: 5mm;
    border-left: 2pt solid var(--gold);
  }

  .principle-num {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 26pt;
    font-weight: 300;
    color: var(--gold);
    line-height: 1;
    flex-shrink: 0;
  }

  .principle-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 13pt;
    font-weight: 700;
    color: var(--navy-deep);
    line-height: 1.15;
  }

  .principle-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--navy);
    margin-bottom: 2.5mm;
    margin-top: 0.5mm;
  }

  .principle-text-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    line-height: 1.45;
    color: var(--ink);
    margin-bottom: 2mm;
  }

  .principle-text-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    line-height: 1.45;
    color: var(--ink-muted);
  }

  /* === Goal Box === */
  .goal-box {
    background: rgba(248, 226, 168, 0.3);
    border-left: 3pt solid var(--gold);
    padding: 5mm 7mm;
    margin: 5mm 0 7mm 0;
  }

  .goal-box.phase-1-accent { border-left-color: var(--red); }
  .goal-box.phase-2-accent { border-left-color: var(--navy); }
  .goal-box.phase-3-accent { border-left-color: var(--green); }

  .goal-label {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 9pt;
    color: var(--gold);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 2mm;
  }

  .goal-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    line-height: 1.4;
    color: var(--navy-deep);
    font-weight: 600;
    font-style: italic;
    margin-bottom: 2mm;
  }

  .goal-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    line-height: 1.45;
    color: var(--ink-muted);
  }

  /* === Week Block === */
  .week-block {
    margin-bottom: 5mm;
  }

  .week-label {
    margin-bottom: 2mm;
  }

  .week-label strong {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    font-weight: 700;
    color: var(--navy);
    font-style: italic;
  }

  .week-label em {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--ink-light);
    font-style: normal;
    margin-left: 4mm;
  }

  .action-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9pt;
  }

  .action-table td {
    padding: 1.8mm 2mm;
    border-bottom: 0.3pt dotted rgba(217, 208, 187, 0.8);
    vertical-align: top;
    line-height: 1.35;
  }

  .day-cell {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    color: var(--gold);
    font-weight: 600;
    white-space: nowrap;
    width: 22mm;
  }

  .action-cell-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    color: var(--ink);
  }

  .action-cell-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    color: var(--ink-muted);
    width: 50mm;
  }

  /* === Checkpoint === */
  .checkpoint {
    background: rgba(255, 255, 255, 0.6);
    border: 0.5pt solid rgba(191, 144, 0, 0.4);
    border-left: 3pt solid var(--green);
    padding: 5mm 7mm;
    margin-top: 7mm;
  }

  .checkpoint.phase-1-accent { border-left-color: var(--red); }
  .checkpoint.phase-2-accent { border-left-color: var(--navy); }
  .checkpoint.phase-3-accent { border-left-color: var(--green); }

  .checkpoint-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    font-weight: 700;
    color: var(--navy-deep);
    font-style: italic;
    margin-bottom: 1mm;
  }

  .checkpoint-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--navy);
    margin-bottom: 3mm;
  }

  .checkpoint-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
  }

  .checkpoint-list-fr,
  .checkpoint-list-ko {
    list-style: none;
    padding: 0;
  }

  .checkpoint-list-fr li,
  .checkpoint-list-ko li {
    padding: 1mm 0 1mm 6mm;
    position: relative;
    line-height: 1.35;
  }

  .checkpoint-list-fr li::before,
  .checkpoint-list-ko li::before {
    content: '✓';
    position: absolute;
    left: 0;
    color: var(--green);
    font-weight: bold;
  }

  .checkpoint-list-fr li {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    color: var(--ink);
  }

  .checkpoint-list-ko li {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    color: var(--ink-muted);
  }

  /* === Actions Grid (Phase 60) === */
  .actions-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4mm;
    margin-top: 4mm;
  }

  .action-card {
    background: rgba(255, 255, 255, 0.6);
    border-left: 2pt solid var(--navy);
    padding: 4mm 5mm;
    position: relative;
  }

  .action-id {
    position: absolute;
    top: 2mm;
    right: 4mm;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 18pt;
    color: var(--gold);
    font-weight: 300;
    line-height: 1;
  }

  .action-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    font-weight: 700;
    color: var(--navy-deep);
    line-height: 1.2;
    margin-right: 12mm;
  }

  .action-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--ink-muted);
    margin-top: 1mm;
    margin-bottom: 3mm;
  }

  .action-meta {
    font-family: 'Cormorant Garamond', serif;
    font-size: 8.5pt;
    line-height: 1.5;
    color: var(--ink);
  }

  .action-meta em {
    font-style: italic;
    color: var(--gold);
    font-weight: 600;
  }

  .action-meta > div {
    margin-bottom: 0.8mm;
  }

  /* === Rhythm Table === */
  .rhythm-block {
    margin-top: 4mm;
  }

  .rhythm-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 3mm;
  }

  .rhythm-table td {
    padding: 2mm 3mm;
    border-bottom: 0.5pt solid rgba(217, 208, 187, 0.6);
    vertical-align: middle;
  }

  .rhythm-day {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-weight: 600;
    color: var(--gold);
    width: 35mm;
    font-size: 10pt;
  }

  .rhythm-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10pt;
    color: var(--ink);
  }

  .rhythm-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-muted);
    width: 55mm;
  }

  /* === Obstacles === */
  .obstacles-list {
    margin-top: 4mm;
  }

  .obstacle-block {
    margin-bottom: 5mm;
    padding-left: 5mm;
    border-left: 2pt solid var(--rose);
  }

  .obstacle-q {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11pt;
    font-style: italic;
    color: var(--red);
    margin-bottom: 1.5mm;
    line-height: 1.3;
  }

  .obstacle-q-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-muted);
    font-style: normal;
    margin-left: 3mm;
  }

  .quote-mark {
    color: var(--red);
    font-size: 12pt;
  }

  .obstacle-r-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    line-height: 1.4;
    color: var(--ink);
    margin-bottom: 1.5mm;
  }

  .obstacle-r-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    line-height: 1.4;
    color: var(--ink-muted);
  }

  /* === Phase 90 Deliverables === */
  .deliverables-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4mm;
    margin: 4mm 0 6mm 0;
  }

  .deliverable-card {
    background: rgba(255, 255, 255, 0.6);
    border-left: 2pt solid var(--green);
    padding: 4mm 5mm;
    position: relative;
  }

  .deliverable-id {
    position: absolute;
    top: 2mm;
    right: 4mm;
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 18pt;
    color: var(--gold);
    font-weight: 300;
    line-height: 1;
  }

  .deliverable-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    font-weight: 700;
    color: var(--navy-deep);
    margin-right: 12mm;
    line-height: 1.2;
  }

  .deliverable-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--ink-muted);
    margin-top: 1mm;
    margin-bottom: 3mm;
  }

  .deliverable-meta {
    font-family: 'Cormorant Garamond', serif;
    font-size: 8.5pt;
    line-height: 1.5;
    color: var(--ink);
  }

  .deliverable-meta em {
    font-style: italic;
    color: var(--green);
    font-weight: 600;
  }

  .deliverable-meta > div {
    margin-bottom: 0.8mm;
  }

  /* === Long Term Block === */
  .long-term-block {
    background: rgba(46, 125, 50, 0.06);
    border-left: 3pt solid var(--green);
    padding: 5mm 7mm;
    margin: 6mm 0;
  }

  .long-term-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 12pt;
    font-weight: 700;
    color: var(--green);
    font-style: italic;
    margin-bottom: 1mm;
  }

  .long-term-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--green);
    margin-bottom: 3mm;
  }

  .long-term-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
  }

  .long-term-list-fr,
  .long-term-list-ko {
    list-style: none;
    padding: 0;
  }

  .long-term-list-fr li,
  .long-term-list-ko li {
    padding: 1mm 0 1mm 6mm;
    position: relative;
    line-height: 1.4;
  }

  .long-term-list-fr li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--green);
    font-weight: bold;
  }

  .long-term-list-ko li::before {
    content: '→';
    position: absolute;
    left: 0;
    color: var(--green);
    font-weight: bold;
  }

  .long-term-list-fr li {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    color: var(--ink);
  }

  .long-term-list-ko li {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    color: var(--ink-muted);
  }

  /* === Anti Patterns === */
  .anti-patterns-list {
    margin-top: 4mm;
  }

  .anti-pattern {
    display: flex;
    gap: 5mm;
    background: rgba(192, 0, 0, 0.04);
    padding: 4mm 5mm;
    margin-bottom: 4mm;
    border-left: 2.5pt solid var(--red);
  }

  .ap-marker {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22pt;
    color: var(--red);
    line-height: 1;
    flex-shrink: 0;
  }

  .ap-title-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 13pt;
    font-weight: 700;
    color: var(--navy-deep);
    font-style: italic;
    line-height: 1.15;
  }

  .ap-title-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 9pt;
    color: var(--ink-muted);
    margin-top: 1mm;
    margin-bottom: 2.5mm;
  }

  .ap-quote {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10.5pt;
    font-style: italic;
    color: var(--red);
    line-height: 1.35;
    margin-bottom: 1.5mm;
  }

  .ap-response {
    font-family: 'Cormorant Garamond', serif;
    font-size: 9.5pt;
    color: var(--ink);
    font-weight: 600;
    line-height: 1.4;
    padding-left: 3mm;
  }

  .ap-quote-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-muted);
    font-style: italic;
    margin-bottom: 1mm;
    margin-top: 2mm;
  }

  .ap-response-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8pt;
    color: var(--navy);
    font-weight: 600;
    padding-left: 3mm;
    line-height: 1.4;
  }

  /* === Channels === */
  .channels-list {
    margin-top: 4mm;
  }

  .channel-card {
    background: rgba(255, 255, 255, 0.55);
    border: 0.5pt solid rgba(191, 144, 0, 0.4);
    border-left: 2.5pt solid var(--gold);
    padding: 4mm 5mm;
    margin-bottom: 4mm;
  }

  .channel-name {
    font-family: 'Cormorant Garamond', serif;
    font-size: 14pt;
    font-weight: 700;
    color: var(--navy-deep);
    margin-bottom: 1.5mm;
  }

  .channel-frequency {
    margin-bottom: 2.5mm;
  }

  .freq-fr {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 10pt;
    color: var(--gold);
    font-weight: 600;
  }

  .freq-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-light);
    margin-left: 4mm;
  }

  .channel-content-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 10pt;
    line-height: 1.45;
    color: var(--ink);
    margin-bottom: 1.5mm;
  }

  .channel-content-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-muted);
    line-height: 1.4;
  }

  /* === Closing === */
  .closing-block {
    margin-top: 8mm;
    padding: 8mm 0;
    text-align: center;
    border-top: 0.5pt solid var(--gold);
    border-bottom: 0.5pt solid var(--gold);
    background: rgba(248, 226, 168, 0.15);
  }

  .closing-mark {
    margin-bottom: 5mm;
  }

  .star-medium {
    width: 12mm;
    height: 12mm;
    fill: var(--gold);
    margin: 0 auto;
    display: block;
  }

  .closing-fr {
    font-family: 'Cormorant Garamond', serif;
    font-size: 11pt;
    font-style: italic;
    color: var(--navy-deep);
    line-height: 1.5;
    max-width: 130mm;
    margin: 0 auto 4mm auto;
  }

  .closing-fr p { margin-bottom: 2mm; }

  .closing-ko {
    font-family: 'Malgun Gothic', sans-serif;
    font-size: 8.5pt;
    color: var(--ink-muted);
    line-height: 1.5;
    max-width: 130mm;
    margin: 0 auto 5mm auto;
  }

  .closing-ko p { margin-bottom: 1.5mm; }

  .closing-soli {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-size: 10pt;
    color: var(--gold);
    letter-spacing: 0.1em;
    margin-top: 3mm;
  }

  /* === 인쇄 최적화 === */
  @media print {
    body { background: white; }
    .page { background: white; }
  }
</style>
</head>
<body>

${buildCover()}

${buildIntro()}

${buildPhase30()}

${buildPhase60()}

${buildPhase90()}

${buildAntiPatterns()}

${buildConnect()}

</body>
</html>`;

fs.writeFileSync('/home/claude/morocco/playbook/playbook.html', html);
console.log(`Saved: playbook.html (${(fs.statSync('/home/claude/morocco/playbook/playbook.html').size / 1024).toFixed(1)} KB)`);
