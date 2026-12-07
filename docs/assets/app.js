/* Loi 69-99 · 모로코 연수 패키지 쇼케이스
   docs/data/package.json(실데이터)을 읽어 조항 브라우저·용어집·설문 요약을 그린는다. */

(function () {
  "use strict";

  var state = { data: null, cat: "all", q: "", article: null, gcat: null, gq: "" };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function norm(s) {
    return (s || "").toLowerCase();
  }

  /* ── 조항 브라우저 ─────────────────────────────────── */
  function renderCats() {
    var host = document.getElementById("cats");
    if (!host || !state.data) return;
    host.textContent = "";
    var all = el("button", "chip", "전체 " + state.data.articles.length);
    all.type = "button";
    all.setAttribute("aria-pressed", String(state.cat === "all"));
    all.addEventListener("click", function () { state.cat = "all"; renderCats(); renderArts(); });
    host.appendChild(all);

    state.data.categories.forEach(function (c) {
      var n = state.data.articles.filter(function (a) { return a.category === c.id; }).length;
      var b = el("button", "chip", c.name + " " + n);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.cat === c.id));
      b.addEventListener("click", function () { state.cat = c.id; renderCats(); renderArts(); });
      host.appendChild(b);
    });
  }

  function filtered() {
    var q = norm(state.q).trim();
    return state.data.articles.filter(function (a) {
      if (state.cat !== "all" && a.category !== state.cat) return false;
      if (!q) return true;
      return norm(a.num + " " + a.title_ko + " " + a.title_fr + " " + a.fr + " " + a.category_ko).indexOf(q) >= 0;
    });
  }

  function renderArts() {
    var host = document.getElementById("arts");
    var count = document.getElementById("artcount");
    if (!host || !state.data) return;
    var rows = filtered();
    if (count) count.textContent = rows.length + " / " + state.data.articles.length + " 조항";
    host.textContent = "";
    rows.forEach(function (a) {
      var li = el("li");
      var b = el("button");
      b.type = "button";
      b.setAttribute("aria-current", String(state.article === a.num));
      b.appendChild(el("span", "num", a.num));
      var wrap = el("span");
      wrap.appendChild(el("span", "t", a.title_ko || a.title_fr));
      wrap.appendChild(el("span", "s", a.title_fr || ""));
      b.appendChild(wrap);
      b.addEventListener("click", function () { state.article = a.num; renderArts(); renderArticle(a); });
      li.appendChild(b);
      host.appendChild(li);
    });
    if (!rows.length) {
      var empty = el("li", "s", "검색 결과가 없습니다.");
      empty.style.padding = "12px";
      host.appendChild(empty);
    }
  }

  function renderArticle(a) {
    var host = document.getElementById("article");
    if (!host) return;
    host.textContent = "";

    var head = el("div", "article__head");
    head.appendChild(el("span", "article__num", a.num));
    head.appendChild(el("span", "article__cat", a.category_ko || a.category));
    if (a.important) head.appendChild(el("span", "important", "핵심 조항"));
    host.appendChild(head);

    host.appendChild(el("h3", "", a.title_ko || ""));
    host.appendChild(el("p", "fr-title", a.title_fr || ""));
    var body = el("p", "body", a.fr || "");
    host.appendChild(body);
    if (a.decret) host.appendChild(el("p", "decret", a.decret));
    host.appendChild(
      el("p", "source",
        "출처: " + state.data.meta.source + " · " + state.data.meta.bulletin +
        " — 원문(프랑스어) 그대로 수록, 한국어는 조항 제목만 번역했습니다.")
    );
  }

  /* ── 용어집 ───────────────────────────────────────── */
  function renderGlossaryCats() {
    var host = document.getElementById("gcats");
    if (!host || !state.data) return;
    host.textContent = "";
    var all = el("button", "chip", "전체 " + state.data.meta.glossary_count);
    all.type = "button";
    all.setAttribute("aria-pressed", String(state.gcat === null));
    all.addEventListener("click", function () { state.gcat = null; renderGlossaryCats(); renderGlossary(); });
    host.appendChild(all);
    state.data.glossary.forEach(function (g) {
      var b = el("button", "chip", g.name + " " + g.terms.length);
      b.type = "button";
      b.setAttribute("aria-pressed", String(state.gcat === g.id));
      b.addEventListener("click", function () { state.gcat = g.id; renderGlossaryCats(); renderGlossary(); });
      host.appendChild(b);
    });
  }

  function renderGlossary() {
    var body = document.getElementById("gbody");
    var count = document.getElementById("gcount");
    if (!body || !state.data) return;
    var q = norm(state.gq).trim();
    var rows = [];
    state.data.glossary.forEach(function (g) {
      if (state.gcat !== null && g.id !== state.gcat) return;
      g.terms.forEach(function (t) {
        if (q && norm(t.en + " " + t.ko + " " + t.fr + " " + t.note).indexOf(q) < 0) return;
        rows.push(t);
      });
    });
    if (count) count.textContent = rows.length + "개 용어";
    body.textContent = "";
    rows.forEach(function (t) {
      var tr = el("tr");
      tr.appendChild(el("td", "en", t.en));
      tr.appendChild(el("td", "ko", t.ko));
      tr.appendChild(el("td", "fr", t.fr));
      tr.appendChild(el("td", "note", t.note));
      body.appendChild(tr);
    });
    if (!rows.length) {
      var tr = el("tr");
      var td = el("td", "note", "검색 결과가 없습니다.");
      td.colSpan = 4;
      tr.appendChild(td);
      body.appendChild(tr);
    }
  }

  /* ── 설문 ─────────────────────────────────────────── */
  function renderInterviews() {
    var themesHost = document.getElementById("themes");
    var respHost = document.getElementById("resp");
    if (!themesHost || !state.data || !state.data.interviews) return;
    var themes = state.data.interviews.themes || {};
    var max = Math.max.apply(null, Object.keys(themes).map(function (k) { return themes[k]; }).concat([1]));
    themesHost.textContent = "";
    Object.keys(themes).slice(0, 10).forEach(function (k) {
      var li = el("li");
      li.appendChild(el("span", "", k));
      var bar = el("span", "bar");
      var i = el("i");
      i.style.width = Math.round((themes[k] / max) * 100) + "%";
      bar.appendChild(i);
      li.appendChild(bar);
      li.appendChild(el("span", "n", themes[k]));
      themesHost.appendChild(li);
    });

    respHost.textContent = "";
    (state.data.interviews.respondents || []).forEach(function (r) {
      var li = el("li");
      li.appendChild(el("b", "", "#" + r.no + " · " + (r.language || "")));
      li.appendChild(document.createTextNode(r.q1 || ""));
      if (r.q2) li.appendChild(el("em", "", "질문: " + r.q2));
      respHost.appendChild(li);
    });
  }

  /* ── 산출물 ───────────────────────────────────────── */
  function renderDeliverables() {
    var host = document.getElementById("cards");
    if (!host || !state.data) return;
    host.textContent = "";
    state.data.deliverables.forEach(function (d) {
      var card = el("article", "card");
      card.appendChild(el("span", "card__kind", d.kind));
      card.appendChild(el("h3", "", d.title));
      card.appendChild(el("p", "", d.desc));
      card.appendChild(el("code", "", d.run));
      host.appendChild(card);
    });
  }

  function renderMeta() {
    var m = state.data.meta;
    var map = {
      "stat-articles": m.article_count,
      "stat-terms": m.glossary_count,
      "stat-respondents": m.respondents,
    };
    Object.keys(map).forEach(function (id) {
      var n = document.getElementById(id);
      if (n) n.textContent = map[id];
    });
    var law = document.getElementById("law-line");
    if (law) law.textContent = m.law + " · " + m.dahir;
  }

  function boot(data) {
    state.data = data;
    state.article = data.articles.length ? data.articles[0].num : null;
    renderMeta();
    renderCats();
    renderArts();
    renderDeliverables();
    renderGlossaryCats();
    renderGlossary();
    renderInterviews();
    if (state.article) {
      var a = data.articles.filter(function (x) { return x.num === state.article; })[0];
      if (a) renderArticle(a);
    }
  }

  function fail() {
    var host = document.getElementById("article");
    if (host) {
      host.textContent = "";
      host.appendChild(el("p", "source",
        "데이터를 불러오지 못했습니다. 이 화면은 docs/data/package.json 을 읽습니다 — " +
        "저장소에서 python3 scripts/build_docs_data.py 로 다시 만들 수 있습니다."));
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());

    var q = document.getElementById("q");
    if (q) {
      q.addEventListener("input", function (e) {
        state.q = e.target.value;
        renderArts();
      });
    }
    var gq = document.getElementById("gq");
    if (gq) {
      gq.addEventListener("input", function (e) {
        state.gq = e.target.value;
        renderGlossary();
      });
    }

    fetch("data/package.json", { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      })
      .then(boot)
      .catch(fail);
  });
})();
