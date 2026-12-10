/* ТехШкола — рушій навчальної платформи (без збірки, без залежностей) */
(() => {
  'use strict';
  const DB = window.DB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmtPrice = (p) => (p ? Math.round(p).toLocaleString('uk-UA') + ' ₴' : 'немає в продажу');
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const uniq = (a) => [...new Set(a)];
  const byId = (arr) => Object.fromEntries(arr.map((x) => [x.id, x]));

  /* ---------- Дані та індекси ---------- */
  const CATS = DB.categories;
  const CAT = byId(CATS);
  const MODELS = DB.models;
  const MOD = byId(MODELS);
  const TERM = byId(DB.terms);
  const LESSONS = DB.lessons;
  const LES = byId(LESSONS);
  const CMP = byId(DB.comparisons);
  const TOPICS = Object.assign({}, Object.fromEntries(CATS.map((c) => [c.id, c.name])), DB.extraTopics || {});
  const modelsOf = (cid) => MODELS.filter((m) => m.cat === cid);
  const LEVELS = { 1: 'Початковий', 2: 'Середній', 3: 'Просунутий' };

  /* ---------- Стан (localStorage) ---------- */
  const KEY = 'techlearn.v1';
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { S = {}; }
  S = Object.assign({ done: {}, quiz: {}, wrong: {}, wq: {}, cards: {}, notes: {}, sim: {}, xp: 0, days: [], theme: null }, S);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const today = () => new Date().toISOString().slice(0, 10);
  const touchDay = () => { const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-120); save(); } };
  const addXP = (n) => { S.xp += n; touchDay(); save(); };
  const streak = () => {
    let n = 0; const set = new Set(S.days); const d = new Date();
    if (!set.has(today())) d.setDate(d.getDate() - 1);
    while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  const userLevel = () => (S.xp >= 1500 ? 3 : S.xp >= 500 ? 2 : 1);
  const lessonPct = () => { const real = LESSONS.filter((l) => !l.quizOnly); return Math.round((real.filter((l) => S.done[l.id]).length / real.length) * 100); };

  /* ---------- Іконки ---------- */
  const ICONS = {
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    tablet: '<rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    laptop: '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 18.5h18"/>',
    watch: '<rect x="6.5" y="6" width="11" height="12" rx="3"/><path d="M9 6l.6-3h4.8l.6 3M9 18l.6 3h4.8l.6-3"/>',
    buds: '<path d="M8 4a3 3 0 0 0-3 3v1a3 3 0 0 0 3 3v8M16 4a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3v8"/>',
    pencil: '<path d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/><path d="M13.5 6.5l4 4"/>',
    plug: '<path d="M9 3v5M15 3v5M7 8h10v3a5 5 0 0 1-10 0zM12 16v5"/>',
    android: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><circle cx="12" cy="18" r=".8"/>',
    gamepad: '<path d="M7 8h10a4 4 0 0 1 4 4v1.5a3.5 3.5 0 0 1-6.3 2.1L14 14.5h-4l-.7 1.1A3.5 3.5 0 0 1 3 13.5V12a4 4 0 0 1 4-4z"/><path d="M8 11v3M6.5 12.5h3M15.5 12h.01M17.5 13.5h.01"/>',
    book: '<path d="M5 4.5h11a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z"/><path d="M5 16.5a3 3 0 0 1 3-3h11"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 20.5h8"/>',
    speaker: '<rect x="6" y="3" width="12" height="18" rx="3"/><circle cx="12" cy="14" r="3"/><circle cx="12" cy="7.5" r=".8"/>',
    beauty: '<path d="M7 3c3 0 5 2 5 5v1H5V8a5 5 0 0 1 2-5z"/><path d="M8.5 9v4l-1 8h3l-1-8"/><path d="M15 6c2 1 3.5 2.5 4 5M15 9.5c1 .6 1.8 1.4 2 2.5"/>',
    kitchen: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11M16 3c-1.7 0-3 2-3 5v5h3v8"/>',
    home: '<path d="M4 11l8-6.5 8 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><circle cx="12" cy="15" r="2.5"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    cards: '<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v11"/>',
    repeat: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/>',
    chat: '<path d="M5 18.5V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8.5z"/>',
    compare: '<path d="M8 4v16M16 4v16M4 8h4M16 16h4M4 16h4M16 8h4"/>',
    glossary: '<path d="M6 4h10l3 3v13H6z"/><path d="M9 10h7M9 13.5h7M9 17h4"/>',
    course: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5zM13 4h5.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H13z"/>',
    credit: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    service: '<path d="M14.5 6.5a4 4 0 0 0-5.3 5.3L4 17l3 3 5.2-5.2a4 4 0 0 0 5.3-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    chevron: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    sim: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6 6 0 0 1 3 5.5"/>',
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`;

  /* ---------- Утиліти UI ---------- */
  const toast = (msg) => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200); };
  const lvlBars = (n) => `<span class="lvl" title="${LEVELS[n]}">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  const srcLabel = (s) => ({ jabko: 'Характеристики: картка товару jabko.ua (грудень 2026)', apple: 'Джерело: apple.com/ua', mfr: 'Джерело: офіційний сайт виробника', gen: 'Загальний опис категорії — точні параметри дивись у картці товару на jabko.ua' }[s] || '');
  const priceLine = (m) => (m.price ? `від <b>${fmtPrice(m.price)}</b>` : '<span class="muted">ціну уточнюй на сайті</span>');
  const view = (html) => `<div class="view">${html}</div>`;
  const crumbs = (items) => `<div class="crumbs">${items.map(([t, h]) => (h ? `<a href="${h}">${esc(t)}</a>` : `<span>${esc(t)}</span>`)).join('<span>›</span>')}</div>`;

  const IMG = DB.images || {};
  const photo = (m, cls = '') => {
    const im = IMG[m.id]; const c = CAT[m.cat] || {};
    return `<div class="ph ${cls}${im ? '' : ' noimg'}">${im ? `<img src="${esc(im.src)}" alt="${esc(m.name)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('noimg');this.remove()">` : ''}<span class="ph-ic">${icon(c.icon)}</span></div>`;
  };
  const photoCredit = (m) => { const im = IMG[m.id]; return im ? `<p class="tiny ph-credit">Фото: ${im.page ? `<a href="${esc(im.page)}" target="_blank" rel="noopener">${esc(im.author || 'Wikimedia Commons')}</a>` : esc(im.author || '')}${im.license ? ', ' + esc(im.license) : ''}, Wikimedia Commons${im.similar ? ' · на фото схожа модель (' + esc(im.similar) + ')' : ''}</p>` : ''; };

  function modelCard(m) {
    const c = CAT[m.cat];
    const keys = (c.key || []).map((k) => m.specs && m.specs[k] ? `<li>${esc(m.specs[k])}</li>` : '').join('');
    return `<a class="card link model-card" href="#/model/${m.id}">
      ${photo(m, 'ph-card')}
      <div class="top"><h3>${esc(m.name)}</h3>${m.isNew ? '<span class="badge new">Новинка</span>' : m.badge ? `<span class="badge">${esc(m.badge)}</span>` : ''}</div>
      ${m.tagline ? `<div class="meta">${esc(m.tagline)}</div>` : ''}
      ${keys ? `<ul class="keyspecs">${keys}</ul>` : ''}
      <div class="price">${priceLine(m)}</div>
    </a>`;
  }

  /* ---------- Пошук ---------- */
  let SEARCH_INDEX = null;
  function buildIndex() {
    const idx = [];
    const norm = (s) => String(s || '').toLowerCase().replace(/<[^>]+>/g, ' ');
    MODELS.forEach((m) => idx.push({ ty: 'Модель', t: m.name, s: `${CAT[m.cat].name} · ${m.price ? fmtPrice(m.price) : ''} ${m.tagline || ''}`, u: `#/model/${m.id}`, k: norm([m.name, m.aka, m.tagline, CAT[m.cat].name, m.gen, Object.values(m.specs || {}).join(' ')].join(' ')), f: 'models', boost: 3 }));
    CATS.forEach((c) => idx.push({ ty: 'Категорія', t: c.name, s: c.desc, u: `#/cat/${c.id}`, k: norm(c.name + ' ' + c.desc + ' ' + (c.aka || '')), f: 'models', boost: 4 }));
    DB.terms.forEach((t) => idx.push({ ty: 'Термін', t: t.term, s: t.short, u: `#/term/${t.id}`, k: norm([t.term, t.aka, t.short, t.what].join(' ')), f: 'terms', boost: 3 }));
    LESSONS.forEach((l) => idx.push({ ty: 'Урок', t: (l.num ? l.num + '. ' : '') + l.title, s: (DB.sections.find((s) => s.id === l.section) || {}).title, u: `#/lesson/${l.id}`, k: norm([l.num, l.title, l.body, (l.key || []).join(' ')].join(' ')), f: 'lessons', boost: 2 }));
    DB.comparisons.forEach((c) => idx.push({ ty: 'Порівняння', t: c.title, s: c.verdict.slice(0, 90), u: `#/compare/${c.id}`, k: norm(c.title + ' ' + c.models.map((id) => MOD[id] ? MOD[id].name : '').join(' ')), f: 'compare', boost: 2 }));
    DB.sales.objections.forEach((o, i) => idx.push({ ty: 'Заперечення', t: o.q, s: o.a.slice(0, 90), u: `#/sales#obj-${i}`, k: norm(o.q + ' ' + o.a), f: 'sales', boost: 1 }));
    DB.sales.scenarios.forEach((s) => idx.push({ ty: 'Сценарій', t: s.title, s: s.client, u: `#/scenario/${s.id}`, k: norm(s.title + ' ' + s.client + ' ' + s.need), f: 'sales', boost: 1 }));
    return idx;
  }
  const SF = [['all', 'Усе'], ['models', 'Моделі'], ['terms', 'Терміни'], ['lessons', 'Уроки'], ['compare', 'Порівняння'], ['sales', 'Продажі']];
  let sFilter = 'all', sSel = 0, sResults = [];
  function doSearch(q) {
    SEARCH_INDEX = SEARCH_INDEX || buildIndex();
    const toks = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!toks.length) { sResults = []; return renderSearchResults(q); }
    sResults = SEARCH_INDEX.filter((r) => (sFilter === 'all' || r.f === sFilter) && toks.every((t) => r.k.includes(t)))
      .map((r) => { const tl = r.t.toLowerCase(); let sc = r.boost; toks.forEach((t) => { if (tl.startsWith(t)) sc += 5; else if (tl.includes(t)) sc += 3; }); return [sc - tl.length / 100, r]; })
      .sort((a, b) => b[0] - a[0]).slice(0, 40).map((x) => x[1]);
    sSel = 0; renderSearchResults(q);
  }
  function hl(text, q) {
    let out = esc(text);
    q.toLowerCase().trim().split(/\s+/).filter((t) => t.length > 1).forEach((t) => { out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); });
    return out;
  }
  function renderSearchResults(q) {
    const box = $('#search-results');
    if (!q.trim()) {
      box.innerHTML = `<div class="empty small">Шукай за назвою моделі, характеристикою чи темою.<br>Спробуй: <a href="#" data-q="17 Pro">17 Pro</a> · <a href="#" data-q="eSIM">eSIM</a> · <a href="#" data-q="Thunderbolt">Thunderbolt</a> · <a href="#" data-q="Dyson">Dyson</a> · <a href="#" data-q="дорого">дорого</a></div>`;
      return;
    }
    box.innerHTML = sResults.length ? sResults.map((r, i) => `<a class="sr ${i === sSel ? 'sel' : ''}" href="${r.u}"><span class="ty">${r.ty}</span><span style="min-width:0"><div class="t">${hl(r.t, q)}</div><div class="s">${esc(r.s || '')}</div></span></a>`).join('') : `<div class="empty small">Нічого не знайдено за «${esc(q)}». Спробуй коротший запит.</div>`;
  }
  function openSearch(q = '') {
    const ov = $('#search'); ov.classList.add('open'); ov.setAttribute('aria-hidden', 'false');
    $('#search-filters').innerHTML = SF.map(([id, t]) => `<button class="chip ${id === sFilter ? 'on' : ''}" data-sf="${id}">${t}</button>`).join('');
    const inp = $('#search-input'); inp.value = q; doSearch(q); setTimeout(() => inp.focus(), 30);
  }
  function closeSearch() { const ov = $('#search'); ov.classList.remove('open'); ov.setAttribute('aria-hidden', 'true'); }

  /* ---------- Сторінки ---------- */
  const R = {};

  R.home = () => {
    const pct = lessonPct();
    const next = LESSONS.find((l) => !S.done[l.id] && !l.quizOnly);
    const due = dueCards(allCards()).length;
    const wrongN = Object.keys(S.wrong).length;
    const newest = MODELS.filter((m) => m.isNew).slice(0, 8);
    const tiles = [
      ['course', 'Курс', `${LESSONS.filter((l) => S.done[l.id]).length} з ${LESSONS.filter((l) => !l.quizOnly).length} уроків`, '#/course'],
      ['laptop', 'Каталог техніки', `${CATS.length} категорій · ${MODELS.length} моделей`, '#/catalog'],
      ['compare', 'Порівняння', `${DB.comparisons.length} готових + конструктор`, '#/compare'],
      ['glossary', 'Глосарій', `${DB.terms.length} понять простими словами`, '#/terms'],
      ['star', 'Перевір себе', 'Випадкові питання з усіх тем', '#/quiz/all'],
      ['cards', 'Картки', due ? `${due} на повторення сьогодні` : 'Запам’ятовуй характеристики', '#/cards'],
      ['repeat', 'Робота над помилками', wrongN ? `${wrongN} питань, де ти помилявся` : 'Поки помилок немає', '#/review'],
      ['sim', 'Симулятор консультанта', `${DB.sales.sim.length} діалогів з клієнтами`, '#/sim'],
    ];
    return view(`
      <section class="hero">
        <div>
          <div class="eyebrow">Твоя база знань консультанта</div>
          <h1>Знай техніку.<br>Консультуй впевнено.</h1>
          <p class="lead">Моделі та ціни з jabko.ua, характеристики простими словами, порівняння, тести, картки і тренажер діалогів з клієнтами.</p>
          <div class="btn-row">
            ${next ? `<a class="btn" href="#/lesson/${next.id}">Продовжити: ${esc(next.title)}</a>` : `<a class="btn" href="#/quiz/all">Перевір себе</a>`}
            <button class="btn secondary" data-action="search">Знайти модель</button>
          </div>
        </div>
        <div class="hero-card">
          <div class="ring" style="--p:${pct}" data-label="${pct}%"></div>
          <div>
            <div class="eyebrow" style="margin:0">Рівень</div>
            <h3 style="margin:2px 0 6px">${LEVELS[userLevel()]} ${lvlBars(userLevel())}</h3>
            <div class="small muted">${S.xp} XP · серія ${streak()} дн.</div>
            <div class="small muted">Курс пройдено на ${pct}%</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="grid grid-4">
          ${tiles.map(([ic, t, s, u]) => `<a class="card link" href="${u}"><div class="card-icon">${icon(ic)}</div><h3>${t}</h3><div class="meta">${s}</div></a>`).join('')}
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Новинки в асортименті</h2><a href="#/catalog">Увесь каталог ›</a></div>
        <div class="grid grid-3">${newest.map(modelCard).join('')}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>Категорії</h2></div>
        <div class="chips">${CATS.map((c) => `<a class="chip" href="#/cat/${c.id}">${esc(c.name)}</a>`).join('')}</div>
      </section>

      <p class="source">Ціни — мінімальні знайдені на jabko.ua станом на 10.12.2026 і можуть змінюватися. Перед розмовою з клієнтом звіряй актуальну ціну та наявність на сайті.</p>
    `);
  };

  R.catalog = () => {
    const groups = uniq(CATS.map((c) => c.group));
    return view(`
      <div class="eyebrow">Каталог</div>
      <h1>Уся техніка</h1>
      <p class="lead">Обери категорію: на кожній сторінці — що треба знати, актуальні моделі за поколіннями, порівняння, терміни і тест.</p>
      ${groups.map((g) => `<div class="section-group"><h3>${esc(g)}</h3><div class="grid grid-3">
        ${CATS.filter((c) => c.group === g).map((c) => `<a class="card link" href="#/cat/${c.id}"><div class="card-icon">${icon(c.icon)}</div><h3>${esc(c.name)}</h3><div class="meta">${esc(c.desc)}</div><div class="tiny" style="margin-top:8px">${modelsOf(c.id).length} моделей</div></a>`).join('')}
      </div></div>`).join('')}
    `);
  };

  R.cat = (id) => {
    const c = CAT[id]; if (!c) return notFound();
    const ms = modelsOf(id);
    const gens = uniq(ms.map((m) => m.gen || 'Моделі'));
    const cmps = DB.comparisons.filter((x) => x.cat === id);
    const terms = DB.terms.filter((t) => (t.cats || []).includes(id));
    const lessons = LESSONS.filter((l) => (l.cats || []).includes(id));
    const qn = DB.questions.filter((q) => q.t === id).length;
    return view(`
      ${crumbs([['Каталог', '#/catalog'], [c.name]])}
      <div class="eyebrow">${esc(c.group)}</div>
      <h1>${esc(c.name)}</h1>
      <p class="lead">${esc(c.desc)}</p>
      <div class="btn-row" style="margin:18px 0 6px">
        <a class="btn" href="#/quiz/${id}">Тест по категорії${qn ? ` (${qn}+)` : ''}</a>
        <a class="btn secondary" href="#/cards/${id}">Картки</a>
        ${ms.length > 1 ? `<a class="btn secondary" href="#/compare?c=${id}">Порівняти моделі</a>` : ''}
      </div>
      ${gens.length > 1 ? `<div class="chips scroll" style="margin-top:18px">${gens.map((g, i) => `<a class="chip" href="#/cat/${id}" data-jump="gen-${i}">${esc(g)}</a>`).join('')}</div>` : ''}

      ${c.intro ? `<section class="section"><div class="panel prose">${c.intro}</div></section>` : ''}

      ${ms.length ? `<section class="section"><div class="section-head"><h2>Моделі</h2><span class="small muted">${ms.length} шт.</span></div>
        ${gens.map((g, i) => `<div class="gen-title" id="gen-${i}">${esc(g)}</div><div class="grid grid-3">${ms.filter((m) => (m.gen || 'Моделі') === g).map(modelCard).join('')}</div>`).join('')}
      </section>` : ''}

      ${cmps.length ? `<section class="section"><div class="section-head"><h2>Готові порівняння</h2></div><div class="grid grid-2">
        ${cmps.map((x) => `<a class="card link" href="#/compare/${x.id}"><h3>${esc(x.title)}</h3><div class="meta">${esc(x.verdict.slice(0, 140))}…</div></a>`).join('')}</div></section>` : ''}

      ${terms.length ? `<section class="section"><div class="section-head"><h2>Що треба розуміти</h2><a href="#/terms">Глосарій ›</a></div><div class="chips">${terms.map((t) => `<a class="chip" href="#/term/${t.id}">${esc(t.term)}</a>`).join('')}</div></section>` : ''}

      ${lessons.length ? `<section class="section"><div class="section-head"><h2>Уроки курсу</h2></div><ul class="list">${lessons.map(lessonRow).join('')}</ul></section>` : ''}
    `);
  };

  R.model = (id) => {
    const m = MOD[id]; if (!m) return notFound();
    const c = CAT[m.cat];
    const specRows = [];
    const seen = new Set();
    (c.specs || []).forEach((s) => { if (m.specs && m.specs[s.k]) { specRows.push([s.label, m.specs[s.k]]); seen.add(s.k); } });
    Object.entries(m.specs || {}).forEach(([k, v]) => { if (!seen.has(k)) specRows.push([(DB.specLabels && DB.specLabels[k]) || k, v]); });
    const siblings = modelsOf(m.cat).filter((x) => x.id !== m.id);
    const cmps = DB.comparisons.filter((x) => x.models.includes(m.id));
    const terms = (m.terms || []).map((t) => TERM[t]).filter(Boolean);
    return view(`
      ${crumbs([['Каталог', '#/catalog'], [c.name, '#/cat/' + c.id], [m.name]])}
      <div class="eyebrow">${esc(m.gen || c.name)}${m.year && !String(m.gen || '').includes(m.year) ? ' · ' + m.year : ''}</div>
      <h1>${esc(m.name)} ${m.isNew ? '<span class="badge new">Новинка</span>' : ''}</h1>
      ${m.tagline ? `<p class="lead">${esc(m.tagline)}</p>` : ''}
      <div class="model-hero">${photo(m, 'ph-hero')}<div>
      <div class="kpi" style="margin:4px 0 14px"><span class="tile-num">${m.price ? fmtPrice(m.price) : '—'}</span><span class="muted small">${m.price ? 'мінімальна ціна на jabko.ua' : ''}</span></div>
      <div class="btn-row" style="margin-bottom:8px"><a class="btn" href="#/compare?m=${m.id}">Порівняти з іншою технікою</a></div>
      ${photoCredit(m)}</div></div>

      <div class="two-col">
        <div class="stack">
          ${m.forWhom ? `<div class="panel"><h3>Кому підійде</h3><p>${esc(m.forWhom)}</p></div>` : ''}
          ${m.pitch ? `<div class="panel"><h3>Як презентувати клієнту</h3><p>${esc(m.pitch)}</p></div>` : ''}
          ${(m.pros || m.cons) ? `<div class="panel">${m.pros ? `<h4>Сильні сторони</h4><ul class="pros">${m.pros.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${m.cons ? `<h4>Що врахувати</h4><ul class="cons">${m.cons.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}</div>` : ''}
          ${m.notes ? `<div class="callout info"><strong>Важливо</strong>${m.notes}</div>` : ''}
        </div>
        <div>
          ${specRows.length ? `<div class="table-wrap"><table class="spec-table"><tbody>${specRows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>` : ''}
          <p class="source">${srcLabel(m.src)}</p>
        </div>
      </div>

      ${terms.length ? `<section class="section"><div class="section-head"><h2>Розберись у термінах</h2></div><div class="chips">${terms.map((t) => `<a class="chip" href="#/term/${t.id}">${esc(t.term)}</a>`).join('')}</div></section>` : ''}
      ${cmps.length ? `<section class="section"><div class="section-head"><h2>Порівняння з цією моделлю</h2></div><div class="grid grid-2">${cmps.map((x) => `<a class="card link" href="#/compare/${x.id}"><h3>${esc(x.title)}</h3></a>`).join('')}</div></section>` : ''}
      ${siblings.length ? `<section class="section"><div class="section-head"><h2>Порівняти з…</h2></div><div class="chips">${siblings.slice(0, 14).map((s) => `<a class="chip" href="#/compare?m=${m.id},${s.id}">${esc(s.name)}</a>`).join('')}</div></section>` : ''}
    `);
  };

  /* ---------- Порівняння ---------- */
  const num = (v) => { const m = String(v || '').replace(/\s/g, '').replace(',', '.').match(/-?\d+(\.\d+)?/); return m ? parseFloat(m[0]) : NaN; };
  function specKeysFor(ms) {
    const order = []; const lab = {}; const better = {};
    uniq(ms.map((m) => m.cat)).forEach((cid) => (CAT[cid].specs || []).forEach((s) => { if (!(s.k in lab)) { lab[s.k] = s.label; better[s.k] = s.better; order.push(s.k); } }));
    ms.forEach((m) => Object.keys(m.specs || {}).forEach((k) => { if (!(k in lab)) { lab[k] = (DB.specLabels && DB.specLabels[k]) || k; order.push(k); } }));
    return order.filter((k) => ms.some((m) => m.specs && m.specs[k])).map((k) => ({ k, label: lab[k], better: better[k] }));
  }
  const specVal = (m, k) => (m.specs && m.specs[k]) || '';
  function bestIndex(nums, better) {
    if (!better || nums.length < 2 || !nums.every((n) => !isNaN(n))) return -1;
    const t = better === 'low' ? Math.min(...nums) : Math.max(...nums);
    return nums.filter((n) => n === t).length === 1 ? nums.indexOf(t) : -1;
  }

  function compareTable(ids, onlyDiff) {
    const ms = ids.map((id) => MOD[id]).filter(Boolean);
    if (!ms.length) return '';
    const mixed = uniq(ms.map((m) => m.cat)).length > 1;
    const rows = [];
    rows.push({ label: 'Ціна від', vals: ms.map((m) => (m.price ? fmtPrice(m.price) : '—')), nums: ms.map((m) => m.price || NaN), better: 'low' });
    if (mixed) rows.push({ label: 'Категорія', vals: ms.map((m) => CAT[m.cat].name) });
    specKeysFor(ms).forEach((s) => rows.push({ label: s.label, vals: ms.map((m) => specVal(m, s.k) || '—'), nums: ms.map((m) => num(specVal(m, s.k))), better: mixed ? null : s.better }));
    const body = rows.map((r) => {
      const same = uniq(r.vals).length === 1;
      if (onlyDiff && same) return '';
      const best = r.nums ? bestIndex(r.nums, r.better) : -1;
      return `<tr class="${same ? 'same' : ''}"><td>${esc(r.label)}</td>${r.vals.map((v, i) => `<td class="${i === best ? 'best' : ''}">${esc(v)}</td>`).join('')}</tr>`;
    }).join('');
    const listRow = (label, f) => (ms.some((m) => m[f]) ? `<tr><td>${label}</td>${ms.map((m) => `<td>${m[f] ? (Array.isArray(m[f]) ? `<ul>${m[f].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : esc(m[f])) : '—'}</td>`).join('')}</tr>` : '');
    return `<div class="table-wrap"><table class="cmp"><thead><tr><th></th>${ms.map((m) => `<th><a class="cmp-head" href="#/model/${m.id}">${photo(m, 'ph-th')}<span>${esc(m.name)}</span></a></th>`).join('')}</tr></thead><tbody>${body}${listRow('Переваги', 'pros')}${listRow('Що врахувати', 'cons')}${listRow('Кому підійде', 'forWhom')}</tbody></table></div>
    <p class="tiny" style="margin-top:8px">${mixed ? 'Різні категорії: порівнюються всі параметри, «—» означає, що параметр до цієї техніки не застосовується. ' : '✓ — найкраще значення в рядку (де це можна порахувати). '}Сірим — однакові параметри.</p>`;
  }

  /* Відмінності простими словами — генеруються автоматично для будь-якого набору моделей */
  function diffSummary(ids) {
    const ms = ids.map((id) => MOD[id]).filter(Boolean);
    if (ms.length < 2) return '';
    const mixed = uniq(ms.map((m) => m.cat)).length > 1;
    const out = [];
    const priced = ms.filter((m) => m.price);
    if (priced.length >= 2) {
      const s = priced.slice().sort((a, b) => a.price - b.price); const lo = s[0], hi = s[s.length - 1];
      out.push(hi.price > lo.price
        ? `<li><b>Ціна.</b> Найдоступніший — ${esc(lo.name)} (від ${fmtPrice(lo.price)}). ${esc(hi.name)} дорожчий на ${fmtPrice(hi.price - lo.price)} (+${Math.round((hi.price / lo.price - 1) * 100)}%).</li>`
        : `<li><b>Ціна</b> однакова — від ${fmtPrice(lo.price)}.</li>`);
    }
    if (mixed) out.push(`<li><b>Тип техніки.</b> ${ms.map((m) => `${esc(m.name)} — ${esc(CAT[m.cat].name)}`).join('; ')}. Це різні категорії, тому важливіше не «що краще», а яке завдання клієнта закриває кожна.</li>`);
    const same = []; let skipped = 0;
    specKeysFor(ms).forEach((s) => {
      const vals = ms.map((m) => specVal(m, s.k));
      if (vals.filter(Boolean).length < 2) { skipped++; return; }
      if (vals.every(Boolean) && uniq(vals).length === 1) { same.push(`${s.label}: ${vals[0]}`); return; }
      const best = mixed ? -1 : bestIndex(vals.map(num), s.better);
      out.push(`<li><b>${esc(s.label)}</b>${best >= 0 ? ` <span class="badge good">краще: ${esc(ms[best].name)}</span>` : ''}<ul class="dv">${ms.map((m, i) => `<li><span class="dn">${esc(m.name)}</span>${vals[i] ? esc(vals[i]) : '<span class="muted">—</span>'}</li>`).join('')}</ul></li>`);
    });
    const uniquePros = ms.filter((m) => m.pros && m.pros.length);
    return `<div class="panel prose diff-sum">
      <h3 style="margin-top:0">Відмінності простими словами</h3>
      <ul class="diff-list">${out.join('')}</ul>
      ${skipped ? `<p class="small muted">Ще ${skipped} параметр(ів) є лише в одній з моделей — їх видно в таблиці вище.</p>` : ''}
      ${uniquePros.length ? `<h4>Чим кожна виділяється</h4><div class="grid grid-${Math.min(ms.length, 2)}">${ms.map((m) => `<div class="mini-card"><b>${esc(m.name)}</b>${m.pros ? `<ul class="pros">${m.pros.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${m.cons && m.cons[0] ? `<ul class="cons"><li>${esc(m.cons[0])}</li></ul>` : ''}</div>`).join('')}</div>` : ''}
      ${ms.some((m) => m.forWhom) ? `<h4>Кому що радити</h4><ul>${ms.filter((m) => m.forWhom).map((m) => `<li><b>${esc(m.name)}</b> — ${esc(m.forWhom)}</li>`).join('')}</ul>` : ''}
      ${same.length ? `<details class="reveal"><summary>Що в них однакове (${same.length})</summary><ul>${same.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></details>` : ''}
    </div>`;
  }

  const CMPF = { q: '', cat: '' };
  const normQ = (s) => String(s || '').toLowerCase().replace(/[\s\-–]+/g, ' ').trim();
  const cmpKey = (m) => normQ([m.name, m.aka, CAT[m.cat].name, m.gen].join(' '));
  const cmpVisible = (m) => { const q = normQ(CMPF.q); return (!CMPF.cat || m.cat === CMPF.cat) && (!q || q.split(' ').every((w) => cmpKey(m).includes(w))); };
  function cmpFilter() {
    const q = normQ(CMPF.q);
    let shown = 0;
    $$('.cmp-pool [data-cmp]').forEach((b) => {
      const ok = (!CMPF.cat || b.dataset.cat === CMPF.cat) && (!q || q.split(' ').every((w) => b.dataset.k.includes(w)));
      b.hidden = !ok; if (ok) shown++;
    });
    const e = $('#cmp-empty'); if (e) e.hidden = shown > 0;
  }

  R.compare = (presetId, q) => {
    if (presetId && CMP[presetId]) {
      const x = CMP[presetId];
      return view(`
        ${crumbs([['Порівняння', '#/compare'], [CAT[x.cat].name, '#/cat/' + x.cat], [x.title]])}
        <div class="eyebrow">Порівняння</div>
        <h1>${esc(x.title)}</h1>
        <label class="toggle" style="margin:6px 0 14px"><input type="checkbox" data-action="diffonly" ${q.diff ? 'checked' : ''}> Показати лише відмінності</label>
        <div id="cmp-table">${compareTable(x.models, !!q.diff)}</div>
        <section class="section"><div class="panel prose">
          <h3 style="margin-top:0">Висновок експерта</h3>
          <p>${esc(x.verdict)}</p>
          ${x.points ? `<h4>Головні відмінності</h4><ul>${x.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          ${x.who ? `<h4>Кому що радити</h4><ul>${x.who.map(([id, t]) => `<li><b>${esc(MOD[id] ? MOD[id].name : id)}</b> — ${esc(t)}</li>`).join('')}</ul>` : ''}
          ${x.phrase ? `<div class="callout good"><strong>Фраза для клієнта</strong>«${esc(x.phrase)}»</div>` : ''}
        </div></section>
        <section class="section">${diffSummary(x.models)}</section>
        <div class="btn-row" style="margin-top:18px"><a class="btn secondary" href="#/compare?m=${x.models.join(',')}">Змінити набір моделей</a></div>
      `);
    }
    let sel = uniq((q.m || '').split(',').filter((id) => MOD[id])).slice(0, 4);
    if (!q.m && q.c && CAT[q.c]) sel = modelsOf(q.c).slice(0, 2).map((m) => m.id);
    CMPF.cat = q.c && CAT[q.c] ? q.c : sel.length ? MOD[sel[0]].cat : '';
    const presetHit = DB.comparisons.find((x) => x.models.length === sel.length && x.models.every((id) => sel.includes(id)));
    const related = DB.comparisons.filter((x) => sel.some((id) => x.models.includes(id)) && x !== presetHit).slice(0, 6);
    const catsWithModels = CATS.filter((c) => modelsOf(c.id).length);
    return view(`
      <div class="eyebrow">Порівняння</div>
      <h1>Порівняй будь-яку техніку</h1>
      <p class="lead">До 4 моделей з будь-яких категорій: два Dyson, iPhone проти Galaxy чи навіть PS5 проти Steam Deck. Під таблицею — відмінності простими словами.</p>

      <section class="section" style="margin-top:22px">
        <div class="cmp-picked">${sel.length ? sel.map((id) => `<button class="pick" data-cmp="${id}" title="Прибрати">${photo(MOD[id], 'ph-pick')}<span>${esc(MOD[id].name)}</span><i aria-hidden="true">×</i></button>`).join('') : ''}${sel.length < 4 ? `<div class="pick add"><span>${sel.length ? 'Додай ще модель нижче' : 'Обери моделі нижче'}</span></div>` : ''}</div>
        <input id="cmp-q" class="cmp-search" type="search" placeholder="Знайди модель: Dyson, iPhone 17, PS5, Garmin…" value="${esc(CMPF.q)}" autocomplete="off">
        <div class="chips scroll" style="margin:12px 0">
          <button class="chip ${!CMPF.cat ? 'on' : ''}" data-cmpcat="">Усі</button>
          ${catsWithModels.map((c) => `<button class="chip ${c.id === CMPF.cat ? 'on' : ''}" data-cmpcat="${c.id}">${esc(c.name)}</button>`).join('')}
        </div>
        <div class="chips cmp-pool">${MODELS.map((m) => `<button class="chip ${sel.includes(m.id) ? 'on' : ''}" ${cmpVisible(m) ? '' : 'hidden'} data-cmp="${m.id}" data-cat="${m.cat}" data-k="${esc(cmpKey(m))}">${esc(m.name)}</button>`).join('')}</div>
        <p id="cmp-empty" class="muted small" hidden>Нічого не знайдено. Спробуй іншу назву або обери «Усі».</p>
      </section>

      ${sel.length >= 2 ? `
      <section class="section">
        ${presetHit ? `<div class="callout info"><strong>Є готове порівняння з поясненням експерта</strong><a href="#/compare/${presetHit.id}">${esc(presetHit.title)} ›</a></div>` : ''}
        <label class="toggle" style="margin-bottom:14px"><input type="checkbox" data-action="diffonly" ${q.diff ? 'checked' : ''}> Лише відмінності</label>
        <div id="cmp-table">${compareTable(sel, !!q.diff)}</div>
      </section>
      <section class="section">${diffSummary(sel)}</section>` : `<div class="empty" style="margin-top:20px"><p>${sel.length ? 'Додай ще хоча б одну модель — і з’явиться таблиця та відмінності.' : 'Обери дві або більше моделей.'}</p></div>`}

      <section class="section">
        ${related.length ? `<h4>Схожі готові порівняння</h4><div class="chips scroll" style="margin-bottom:16px">${related.map((x) => `<a class="chip" href="#/compare/${x.id}">${esc(x.title)}</a>`).join('')}</div>` : ''}
        <h4>Усі готові порівняння з поясненням експерта</h4>
        <div class="chips scroll">${DB.comparisons.map((x) => `<a class="chip" href="#/compare/${x.id}">${esc(x.title)}</a>`).join('')}</div>
      </section>
    `);
  };

  /* ---------- Глосарій ---------- */
  R.terms = (_, q) => {
    const groups = uniq(DB.terms.map((t) => t.group));
    const f = q.g || 'all';
    const list = DB.terms.filter((t) => f === 'all' || t.group === f);
    return view(`
      <div class="eyebrow">Глосарій</div>
      <h1>Характеристики простими словами</h1>
      <p class="lead">Кожне поняття за схемою: що це → навіщо → як працює → що це дає користувачу → приклад з життя.</p>
      <div class="chips scroll" style="margin:20px 0">${[['all', 'Усі']].concat(groups.map((g) => [g, g])).map(([id, t]) => `<a class="chip ${f === id ? 'on' : ''}" href="#/terms?g=${encodeURIComponent(id)}">${esc(t)} <span class="count">${id === 'all' ? DB.terms.length : DB.terms.filter((x) => x.group === id).length}</span></a>`).join('')}</div>
      <div class="grid grid-3">${list.map((t) => `<a class="card link" href="#/term/${t.id}"><h3>${esc(t.term)}</h3><div class="meta">${esc(t.short)}</div></a>`).join('')}</div>
      <div class="btn-row" style="margin-top:24px"><a class="btn" href="#/cards/terms">Вчити терміни картками</a><a class="btn secondary" href="#/quiz/terms">Тест по термінах</a></div>
    `);
  };

  R.term = (id) => {
    const t = TERM[id]; if (!t) return notFound();
    const rel = (t.related || []).map((r) => TERM[r]).filter(Boolean);
    const models = MODELS.filter((m) => (m.terms || []).includes(id)).slice(0, 10);
    return view(`
      ${crumbs([['Глосарій', '#/terms'], [t.group, '#/terms?g=' + encodeURIComponent(t.group)], [t.term]])}
      <div class="eyebrow">${esc(t.group)}</div>
      <h1>${esc(t.term)}</h1>
      <p class="lead">${esc(t.short)}</p>
      <div class="steps" style="margin-top:24px; max-width:780px">
        <div class="step"><h4>Що це таке?</h4><p>${t.what}</p></div>
        <div class="step"><h4>Для чого потрібно?</h4><p>${t.why}</p></div>
        <div class="step"><h4>Як працює?</h4><p>${t.how}</p></div>
        <div class="step"><h4>Як це впливає на користувача?</h4><p>${t.impact}</p></div>
        <div class="step"><h4>Приклад із життя</h4><p>${t.example}</p></div>
      </div>
      ${t.tip ? `<div class="callout good" style="max-width:780px"><strong>Як сказати клієнту</strong>${t.tip}</div>` : ''}
      ${rel.length ? `<section class="section"><h3>Пов’язані поняття</h3><div class="chips">${rel.map((r) => `<a class="chip" href="#/term/${r.id}">${esc(r.term)}</a>`).join('')}</div></section>` : ''}
      ${models.length ? `<section class="section"><h3>Де зустрічається</h3><div class="chips">${models.map((m) => `<a class="chip" href="#/model/${m.id}">${esc(m.name)}</a>`).join('')}</div></section>` : ''}
    `);
  };

  /* ---------- Курс ---------- */
  function lessonRow(l) {
    const done = S.done[l.id];
    const best = l.quizOnly && S.quiz[l.quiz] ? S.quiz[l.quiz].best : null;
    return `<li><a href="#/lesson/${l.id}"><span class="num ${done ? 'done' : l.quizOnly ? 'quiz' : ''}">${done ? '✓' : l.quizOnly ? 'Q' : esc(l.num || '•')}</span><span class="grow"><div>${esc(l.title)}</div><div class="sub">${l.quizOnly ? 'Тест' + (best != null ? ` · найкраще ${best}%` : '') : esc(l.sub || '')}</div></span><span class="chev">${icon('chevron')}</span></a></li>`;
  }
  R.course = () => {
    const pct = lessonPct();
    return view(`
      <div class="eyebrow">Курс</div>
      <h1>Навчальна програма</h1>
      <p class="lead">Структура повторює розділи твого курсу (теми 128–180) і доповнена уроками по iPhone, iPad та аксесуарах Apple.</p>
      <div class="panel" style="margin-top:20px"><div class="kpi" style="justify-content:space-between"><b>Пройдено ${pct}%</b><span class="small muted">${LESSONS.filter((l) => S.done[l.id]).length} / ${LESSONS.filter((l) => !l.quizOnly).length} уроків</span></div><div class="progress-line" style="margin-top:10px"><i style="width:${pct}%"></i></div></div>
      ${DB.sections.map((s) => { const ls = LESSONS.filter((l) => l.section === s.id); if (!ls.length) return ''; return `<div class="section-group"><h3>${esc(s.title)}</h3><ul class="list">${ls.map(lessonRow).join('')}</ul></div>`; }).join('')}
    `);
  };

  R.lesson = (id) => {
    const l = LES[id]; if (!l) return notFound();
    const sec = DB.sections.find((s) => s.id === l.section) || {};
    const idx = LESSONS.indexOf(l);
    const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    if (l.quizOnly) {
      return view(`${crumbs([['Курс', '#/course'], [sec.title || '']])}<div class="eyebrow">Тест</div><h1>${esc(l.title)}</h1><p class="lead">${esc(l.sub || 'Перевір знання з розділу.')}</p>
      ${l.body ? `<div class="panel prose" style="margin-top:16px">${l.body}</div>` : ''}
      <div class="btn-row" style="margin-top:20px">${l.quiz ? `<a class="btn" href="#/quiz/${l.quiz}">Почати тест</a>` : ''}${next ? `<a class="btn secondary" href="#/lesson/${next.id}">Далі: ${esc(next.title)}</a>` : ''}</div>`);
    }
    const qn = l.quiz ? DB.questions.filter((q) => q.t === l.quiz).length : 0;
    return view(`
      ${crumbs([['Курс', '#/course'], [sec.title || ''], [l.title]])}
      <div class="eyebrow">${l.num ? 'Урок ' + esc(l.num) : 'Урок'} · ${esc(sec.title || '')}</div>
      <h1>${esc(l.title)}</h1>
      ${l.sub ? `<p class="lead">${esc(l.sub)}</p>` : ''}
      ${l.internal ? `<div class="callout warn"><strong>Внутрішні правила компанії</strong>Точні умови (відсотки, строки, партнери, порядок оформлення) бери з офіційного курсу в AcademyOcean і записуй у «Мої нотатки» внизу — тут подано загальну базу, без вигаданих цифр.</div>` : ''}
      ${l.key ? `<div class="panel" style="margin:18px 0"><h3>Коротко — головне</h3><ul>${l.key.map((k) => `<li>${k}</li>`).join('')}</ul></div>` : ''}
      <div class="prose">${l.body || ''}</div>
      ${l.cats && l.cats.length ? `<div class="btn-row" style="margin:18px 0">${l.cats.map((c) => CAT[c] ? `<a class="btn secondary small" href="#/cat/${c}">Моделі: ${esc(CAT[c].name)}</a>` : '').join('')}</div>` : ''}
      ${l.task ? `<div class="panel" style="margin-top:22px"><h3>Практичне завдання</h3><p>${l.task.q}</p><details class="reveal"><summary>Показати еталонну відповідь</summary>${l.task.a}</details></div>` : ''}
      <div class="panel" style="margin-top:14px"><h3>Мої нотатки</h3><p class="small muted">Зберігаються лише на цьому пристрої. Сюди зручно записати внутрішні правила, ціни акцій, фрази, які спрацювали.</p><textarea class="notes" data-notes="${l.id}" placeholder="Нотатки до уроку…">${esc(S.notes[l.id] || '')}</textarea></div>
      <div class="btn-row" style="margin-top:22px">
        <button class="btn ${S.done[l.id] ? 'good' : ''}" data-done="${l.id}">${S.done[l.id] ? '✓ Урок пройдено' : 'Позначити як пройдений'}</button>
        ${l.quiz && qn ? `<a class="btn secondary" href="#/quiz/${l.quiz}">Тест по темі (${qn})</a>` : ''}
      </div>
      <hr class="sep">
      <div class="btn-row" style="justify-content:space-between">${prev ? `<a class="btn ghost" href="#/lesson/${prev.id}">‹ ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a class="btn ghost" href="#/lesson/${next.id}">${esc(next.title)} ›</a>` : ''}</div>
    `);
  };

  /* ---------- Тренування: тести ---------- */
  function genQuestions(cid) {
    // Автогенерація питань з бази моделей (характеристики та ціни)
    const out = [];
    const cats = cid && cid !== 'all' ? [cid] : CATS.map((c) => c.id);
    cats.forEach((id) => {
      const c = CAT[id]; if (!c) return;
      const ms = modelsOf(id).filter((m) => m.specs);
      (c.quizKeys || []).forEach((k) => {
        const label = ((c.specs || []).find((s) => s.k === k) || {}).label || k;
        ms.forEach((m) => {
          const v = m.specs[k]; if (!v) return;
          const others = uniq(ms.map((x) => x.specs[k]).filter((x) => x && x !== v));
          if (others.length < 2) return;
          const opts = shuffle([v].concat(shuffle(others).slice(0, 3)));
          out.push({ id: `g:${m.id}:${k}`, t: id, lv: 2, gen: true, q: `${m.name}: ${label.toLowerCase()}?`, o: opts, a: opts.indexOf(v), e: `У ${m.name} — ${v}. ${m.tagline ? m.tagline + '.' : ''}` });
        });
      });
      const priced = ms.filter((m) => m.price);
      if (priced.length >= 3) {
        for (let i = 0; i < 3; i++) {
          const pick = shuffle(priced).slice(0, 3);
          if (uniq(pick.map((m) => m.price)).length < 3) continue;
          const top = pick.reduce((a, b) => (a.price > b.price ? a : b));
          out.push({ id: `gp:${pick.map((m) => m.id).sort().join('-')}`, t: id, lv: 1, gen: true, q: 'Яка з цих моделей має найвищу стартову ціну?', o: pick.map((m) => m.name), a: pick.indexOf(top), e: pick.map((m) => `${m.name} — від ${fmtPrice(m.price)}`).join('; ') + '.' });
        }
      }
    });
    return out;
  }
  function questionPool(topic, level) {
    let pool;
    if (topic === 'all') pool = DB.questions.concat(genQuestions('all'));
    else if (topic === 'terms') pool = DB.questions.filter((q) => q.t === 'terms');
    else pool = DB.questions.filter((q) => q.t === topic).concat(CAT[topic] ? genQuestions(topic) : []);
    if (level) pool = pool.filter((q) => (q.lv || 1) === level);
    return pool;
  }
  let QZ = null;
  R.quiz = (topic, q) => {
    const level = q.lv ? +q.lv : 0;
    const pool = questionPool(topic, level);
    const title = topic === 'all' ? 'Перевір себе' : topic === 'review' ? 'Робота над помилками' : 'Тест: ' + (TOPICS[topic] || topic);
    if (!pool.length) return view(`<h1>${esc(title)}</h1><p class="empty">Для цього рівня питань поки немає. <a href="#/quiz/${topic}">Усі рівні</a></p>`);
    const n = Math.min(topic === 'all' ? 15 : 10, pool.length);
    QZ = { topic, title, qs: shuffle(pool).slice(0, n).map(shuffleOpts), i: 0, score: 0, answered: false, wrong: [] };
    return view(`<div class="quiz" id="quiz">${quizHTML()}</div>`);
  };
  R.review = () => {
    const ids = Object.keys(S.wrong);
    const pool = ids.map((id) => DB.questions.find((q) => q.id === id) || S.wq[id]).filter(Boolean);
    if (!pool.length) return view(`<div class="empty"><h2>Помилок немає 🎉</h2><p>Пройди кілька тестів — сюди потраплять питання, на які ти відповів неправильно.</p><a class="btn" href="#/quiz/all">Перевір себе</a></div>`);
    QZ = { topic: 'review', title: 'Робота над помилками', qs: shuffle(pool).slice(0, 15).map(shuffleOpts), i: 0, score: 0, answered: false, wrong: [] };
    return view(`<div class="quiz" id="quiz">${quizHTML()}</div>`);
  };
  function shuffleOpts(q) {
    const order = shuffle(q.o.map((_, i) => i));
    return Object.assign({}, q, { o: order.map((i) => q.o[i]), a: order.indexOf(q.a), _orig: q });
  }
  function quizHTML() {
    const z = QZ;
    if (z.i >= z.qs.length) {
      const pct = Math.round((z.score / z.qs.length) * 100);
      const msg = pct >= 90 ? 'Чудово! Ти готовий консультувати.' : pct >= 70 ? 'Добре! Повтори кілька моментів — і буде ідеально.' : pct >= 50 ? 'Непогано, але варто повторити матеріал.' : 'Повернись до уроків і спробуй ще раз — у тебе вийде.';
      return `<div class="eyebrow">${esc(z.title)}</div><div class="panel" style="text-align:center;padding:36px 22px">
        <div class="result-big">${pct}%</div><p class="muted" style="margin-top:8px">${z.score} з ${z.qs.length} правильних · +${z.score * 10} XP</p><h3>${msg}</h3>
        <div class="btn-row" style="justify-content:center;margin-top:18px"><a class="btn" href="#/quiz/${z.topic === 'review' ? 'all' : z.topic}?r=${Date.now()}">${z.topic === 'review' ? 'Перевір себе' : 'Ще раз'}</a>${Object.keys(S.wrong).length ? `<a class="btn secondary" href="#/review?r=${Date.now()}">Робота над помилками</a>` : ''}<a class="btn secondary" href="#/train">До тренувань</a></div>
      </div>
      ${z.wrong.length ? `<div class="panel" style="margin-top:14px"><h3>Розбір помилок</h3>${z.wrong.map((q) => `<div style="margin:12px 0"><b>${esc(q.q)}</b><br><span class="badge good">Правильно: ${esc(q.o[q.a])}</span><p class="small muted" style="margin-top:6px">${q.e || ''}</p></div>`).join('')}</div>` : ''}`;
    }
    const q = z.qs[z.i];
    return `<div class="kpi" style="justify-content:space-between"><span class="eyebrow" style="margin:0">${esc(z.title)}</span><span class="small muted">${z.i + 1} / ${z.qs.length} ${lvlBars(q.lv || 1)}</span></div>
      <div class="quiz-progress"><i style="width:${(z.i / z.qs.length) * 100}%"></i></div>
      <div class="tiny" style="margin-bottom:6px">${esc(TOPICS[q.t] || '')}</div>
      <div class="quiz-q">${esc(q.q)}</div>
      <div class="options">${q.o.map((o, i) => `<button class="opt" data-opt="${i}"><span class="key">${'ABCD'[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>
      <div id="explain"></div>`;
  }
  function answer(i) {
    const z = QZ; if (!z || z.answered) return;
    z.answered = true;
    const q = z.qs[z.i]; const ok = i === q.a; const oid = q._orig.id;
    if (ok) { z.score++; if (S.wrong[oid]) { delete S.wrong[oid]; delete S.wq[oid]; } }
    else { z.wrong.push(q); S.wrong[oid] = (S.wrong[oid] || 0) + 1; if (q.gen) S.wq[oid] = q._orig; }
    $$('.opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('correct'); else if (j === i) b.classList.add('wrong'); else b.classList.add('dim'); });
    $('#explain').innerHTML = `<div class="explain ${ok ? 'ok' : 'no'}"><b>${ok ? 'Правильно!' : 'Неправильно.'}</b> ${ok ? '' : `Правильна відповідь: <b>${esc(q.o[q.a])}</b>. `}${q.e || ''}</div><div class="btn-row" style="margin-top:14px"><button class="btn" data-action="qnext">${z.i + 1 < z.qs.length ? 'Далі' : 'Результат'}</button></div>`;
    save();
    $('[data-action="qnext"]').focus();
  }
  function qnext() {
    const z = QZ; z.i++; z.answered = false;
    if (z.i >= z.qs.length) {
      const pct = Math.round((z.score / z.qs.length) * 100);
      const rec = S.quiz[z.topic] || { best: 0, n: 0 };
      rec.best = Math.max(rec.best, pct); rec.last = pct; rec.n++; S.quiz[z.topic] = rec;
      addXP(z.score * 10);
    }
    $('#quiz').innerHTML = quizHTML();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  R.train = () => {
    const topics = Object.keys(TOPICS).filter((t) => questionPool(t, 0).length);
    const due = dueCards(allCards()).length;
    return view(`
      <div class="eyebrow">Тренування</div>
      <h1>Перевір і закріпи знання</h1>
      <p class="lead">Тести з поясненнями, картки з інтервальним повторенням і робота над помилками.</p>
      <div class="grid grid-3" style="margin-top:22px">
        <a class="card link" href="#/quiz/all"><div class="card-icon">${icon('star')}</div><h3>Перевір себе</h3><div class="meta">15 випадкових питань з усіх категорій, включно з автоматичними питаннями по характеристиках.</div></a>
        <a class="card link" href="#/cards"><div class="card-icon">${icon('cards')}</div><h3>Картки</h3><div class="meta">${due ? `${due} карток чекають повторення` : 'Терміни та моделі — перевертай і запам’ятовуй'}</div></a>
        <a class="card link" href="#/review"><div class="card-icon">${icon('repeat')}</div><h3>Робота над помилками</h3><div class="meta">${Object.keys(S.wrong).length} питань у черзі</div></a>
      </div>
      <section class="section"><div class="section-head"><h2>Тести за темами</h2></div>
        <div class="grid grid-3">${topics.map((t) => { const r = S.quiz[t]; const total = questionPool(t, 0).length; return `<div class="card"><h3>${esc(TOPICS[t])}</h3><div class="meta">${total} питань${r ? ` · найкраще ${r.best}%` : ''}</div>${r ? `<div class="progress-line" style="margin:10px 0"><i style="width:${r.best}%"></i></div>` : ''}<div class="btn-row" style="margin-top:12px"><a class="btn small" href="#/quiz/${t}">Почати</a>${[1, 2, 3].filter((l) => questionPool(t, l).length).map((l) => `<a class="btn small secondary" href="#/quiz/${t}?lv=${l}" title="${LEVELS[l]}">${LEVELS[l]}</a>`).join('')}</div></div>`; }).join('')}</div>
      </section>
    `);
  };

  /* ---------- Картки (Leitner) ---------- */
  const BOX_DAYS = [0, 1, 3, 7, 14, 30];
  function allCards(deck) {
    const cards = [];
    if (!deck || deck === 'terms' || deck === 'due') DB.terms.forEach((t) => cards.push({ id: 't:' + t.id, deck: 'terms', front: t.term, sub: t.group, back: `<p><b>${esc(t.short)}</b></p><p class="small">${t.example}</p>`, link: '#/term/' + t.id }));
    MODELS.forEach((m) => {
      if (!m.specs && !m.tagline) return;
      if (deck && deck !== 'due' && deck !== 'models' && deck !== m.cat) return;
      if (deck === 'terms') return;
      const c = CAT[m.cat];
      const lines = (c.flashKeys || c.key || []).map((k) => (m.specs && m.specs[k] ? `<li><span class="muted">${esc(((c.specs || []).find((s) => s.k === k) || {}).label || k)}:</span> ${esc(m.specs[k])}</li>` : '')).join('');
      cards.push({ id: 'm:' + m.id, deck: m.cat, front: m.name, sub: c.name, back: `${m.tagline ? `<p><b>${esc(m.tagline)}</b></p>` : ''}<ul>${lines}${m.price ? `<li><span class="muted">Ціна:</span> від ${fmtPrice(m.price)}</li>` : ''}</ul>`, link: '#/model/' + m.id });
    });
    return cards;
  }
  function dueCards(cards) {
    const now = Date.now();
    return cards.filter((c) => { const s = S.cards[c.id]; return s && s.due <= now; });
  }
  let FC = null;
  R.cards = (deck) => {
    deck = deck || 'mix';
    let cards = allCards(deck === 'mix' ? null : deck);
    if (deck === 'due') cards = dueCards(allCards());
    const fresh = cards.filter((c) => !S.cards[c.id]);
    const due = dueCards(cards);
    const queue = deck === 'due' ? shuffle(due) : shuffle(due).concat(shuffle(fresh)).concat(shuffle(cards.filter((c) => S.cards[c.id] && S.cards[c.id].due > Date.now())));
    FC = { deck, queue: queue.slice(0, 30), i: 0, flipped: false, known: 0 };
    const decks = [['mix', 'Усе'], ['due', `На сьогодні (${dueCards(allCards()).length})`], ['terms', 'Терміни'], ['models', 'Усі моделі']].concat(CATS.filter((c) => modelsOf(c.id).some((m) => m.specs)).map((c) => [c.id, c.name]));
    const boxes = [1, 2, 3, 4, 5].map((b) => Object.values(S.cards).filter((s) => s.box === b).length);
    return view(`
      <div class="eyebrow">Картки</div>
      <h1>Запам’ятовуй характеристики</h1>
      <p class="lead">Натисни на картку, щоб перевернути. «Знаю» — картка повернеться пізніше, «Ще вчу» — повториш скоро.</p>
      <div class="chips scroll" style="margin:18px 0">${decks.map(([id, t]) => `<a class="chip ${deck === id ? 'on' : ''}" href="#/cards/${id}">${esc(t)}</a>`).join('')}</div>
      <div id="fc">${fcHTML()}</div>
      <p class="tiny" style="text-align:center;margin-top:18px">Коробки Лейтнера: ${boxes.map((n, i) => `${i + 1}: ${n}`).join(' · ')} — чим вища коробка, тим рідше повтор.</p>
    `);
  };
  function fcHTML() {
    const f = FC;
    if (!f.queue.length) return `<div class="empty"><h3>Карток для повторення немає</h3><p>Обери іншу колоду або повертайся завтра.</p></div>`;
    if (f.i >= f.queue.length) return `<div class="panel" style="text-align:center"><div class="result-big">${f.known}/${f.queue.length}</div><p class="muted">карток ти знаєш</p><div class="btn-row" style="justify-content:center"><a class="btn" href="#/cards/${f.deck}?r=${Date.now()}">Ще коло</a><a class="btn secondary" href="#/train">До тренувань</a></div></div>`;
    const c = f.queue[f.i];
    return `<div class="small muted" style="text-align:center;margin-bottom:10px">${f.i + 1} / ${f.queue.length}</div>
      <div class="flash-wrap"><div class="flash ${f.flipped ? 'flipped' : ''}" data-action="flip" role="button" tabindex="0" aria-label="Перевернути картку">
        <div class="face front"><div class="eyebrow">${esc(c.sub)}</div><h2>${esc(c.front)}</h2><div class="hint">Натисни, щоб перевернути</div></div>
        <div class="face back"><div class="eyebrow">${esc(c.front)}</div>${c.back}<a class="small" href="${c.link}" style="margin-top:auto">Детальніше ›</a></div>
      </div></div>
      <div class="btn-row" style="justify-content:center;margin-top:18px"><button class="btn bad" data-fc="0">Ще вчу</button><button class="btn good" data-fc="1">Знаю</button></div>`;
  }
  function fcGrade(ok) {
    const f = FC; const c = f.queue[f.i]; if (!c) return;
    const s = S.cards[c.id] || { box: 0 };
    s.box = ok ? Math.min(5, (s.box || 0) + 1) : 1;
    s.due = Date.now() + BOX_DAYS[s.box] * 864e5 - (ok ? 0 : 0);
    S.cards[c.id] = s;
    if (ok) { f.known++; addXP(2); } else save();
    f.i++; f.flipped = false;
    $('#fc').innerHTML = fcHTML();
  }

  /* ---------- Продажі ---------- */
  R.sales = () => {
    const D = DB.sales;
    return view(`
      <div class="eyebrow">Продажі</div>
      <h1>Робота з клієнтами</h1>
      <p class="lead">Як визначити потребу, пояснити різницю без складних термінів, аргументувати доплату, відпрацювати заперечення і запропонувати аксесуари.</p>
      <div class="btn-row" style="margin:18px 0"><a class="btn" href="#/sim">Симулятор консультанта</a><a class="btn secondary" href="#/quiz/sales">Тест з продажів</a></div>

      <section class="section"><h2>Етапи консультації</h2><div class="steps" style="max-width:820px">${D.steps.map((s) => `<div class="step"><h4>${esc(s.title)}</h4><p>${s.text}</p></div>`).join('')}</div></section>

      <section class="section"><h2>Питання для визначення потреби</h2><div class="grid grid-2">${D.needQuestions.map((g) => `<div class="card"><h3>${esc(g.cat)}</h3><ul>${g.qs.map((q) => `<li>${esc(q)}</li>`).join('')}</ul></div>`).join('')}</div></section>

      <section class="section"><h2>Принципи аргументації</h2><div class="grid grid-2">${D.principles.map((p) => `<div class="card"><h3>${esc(p.title)}</h3><p>${p.text}</p>${p.example ? `<div class="callout good"><strong>Приклад</strong>${p.example}</div>` : ''}</div>`).join('')}</div></section>

      <section class="section"><h2>Перекладач з технічної мови</h2><p class="muted">Говори про користь, а не про цифри.</p><div class="table-wrap"><table><thead><tr><th>Замість</th><th>Скажи</th></tr></thead><tbody>${D.translate.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table></div></section>

      <section class="section"><h2>Заперечення та відповіді</h2><div class="stack">${D.objections.map((o, i) => `<details class="reveal" id="obj-${i}"><summary>«${esc(o.q)}»</summary><p>${o.a}</p>${o.tip ? `<p class="small muted">${o.tip}</p>` : ''}</details>`).join('')}</div></section>

      <section class="section"><h2>Супутні товари: що пропонувати</h2><div class="grid grid-3">${D.crossSell.map((c) => `<div class="card"><h3>${esc(c.for)}</h3><ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>${c.why ? `<p class="small muted">${esc(c.why)}</p>` : ''}</div>`).join('')}</div></section>

      <section class="section"><h2>Сумісність: шпаргалка</h2><div class="table-wrap"><table><thead><tr><th>Що</th><th>З чим працює</th><th>Нюанс</th></tr></thead><tbody>${D.compat.map((r) => `<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td class="small">${esc(r[2])}</td></tr>`).join('')}</tbody></table></div></section>

      <section class="section"><div class="section-head"><h2>Реалістичні сценарії</h2></div><div class="grid grid-2">${D.scenarios.map((s) => `<a class="card link" href="#/scenario/${s.id}"><h3>${esc(s.title)}</h3><div class="meta">${esc(s.client)}</div></a>`).join('')}</div></section>
    `);
  };

  R.scenario = (id) => {
    const s = DB.sales.scenarios.find((x) => x.id === id); if (!s) return notFound();
    return view(`
      ${crumbs([['Продажі', '#/sales'], [s.title]])}
      <div class="eyebrow">Сценарій</div><h1>${esc(s.title)}</h1>
      <div class="panel"><h3>Клієнт</h3><p>${esc(s.client)}</p><h4>Справжня потреба</h4><p>${esc(s.need)}</p></div>
      <div class="panel"><h3>Що з’ясувати</h3><ul>${s.ask.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
      <div class="panel"><h3>Рішення</h3><p>${s.solution}</p>${s.models ? `<div class="chips">${s.models.map((m) => (MOD[m] ? `<a class="chip" href="#/model/${m}">${esc(MOD[m].name)}</a>` : '')).join('')}</div>` : ''}</div>
      <div class="panel"><h3>Готові фрази</h3><ul>${s.phrases.map((p) => `<li>«${esc(p)}»</li>`).join('')}</ul>${s.upsell ? `<h4>Допродаж</h4><p>${esc(s.upsell)}</p>` : ''}${s.avoid ? `<div class="callout warn"><strong>Чого не робити</strong>${esc(s.avoid)}</div>` : ''}</div>
    `);
  };

  let SIM = null;
  R.sim = (id) => {
    if (!id) {
      return view(`
        <div class="eyebrow">Симулятор</div><h1>Симулятор консультанта</h1>
        <p class="lead">Клієнт ставить питання — ти обираєш відповідь. Отримуєш бали та розбір, як відповів би сильний консультант.</p>
        <div class="grid grid-2" style="margin-top:22px">${DB.sales.sim.map((s) => { const r = S.sim[s.id]; return `<a class="card link" href="#/sim/${s.id}"><h3>${esc(s.title)}</h3><div class="meta">${esc(s.intro)}</div><div class="tiny" style="margin-top:10px">${lvlBars(s.lv || 1)} ${r ? `найкраще: ${r}%` : ''}</div></a>`; }).join('')}</div>`);
    }
    const s = DB.sales.sim.find((x) => x.id === id); if (!s) return notFound();
    SIM = { s, i: 0, score: 0, max: s.steps.length * 2, log: [] };
    return view(`${crumbs([['Симулятор', '#/sim'], [s.title]])}<h1>${esc(s.title)}</h1><p class="muted">${esc(s.intro)}</p><div class="chat" id="chat" style="margin-top:20px"></div><div id="sim-opts" style="max-width:680px;margin:16px auto 0"></div>`);
  };
  function simRender() {
    const z = SIM; const chat = $('#chat'); if (!chat) return;
    chat.innerHTML = z.log.join('');
    const box = $('#sim-opts');
    if (z.i >= z.s.steps.length) {
      const pct = Math.round((z.score / z.max) * 100);
      S.sim[z.s.id] = Math.max(S.sim[z.s.id] || 0, pct); addXP(z.score * 5);
      box.innerHTML = `<div class="panel" style="text-align:center"><div class="result-big">${pct}%</div><p class="muted">${pct >= 85 ? 'Рівень сильного консультанта!' : pct >= 60 ? 'Добре, є що відшліфувати.' : 'Перечитай розбір і спробуй ще раз.'}</p>${z.s.summary ? `<p class="small">${z.s.summary}</p>` : ''}<div class="btn-row" style="justify-content:center"><a class="btn" href="#/sim/${z.s.id}?r=${Date.now()}">Ще раз</a><a class="btn secondary" href="#/sim">Інші діалоги</a></div></div>`;
      return;
    }
    const st = z.s.steps[z.i];
    if (!z.log.length || z.log[z.log.length - 1].indexOf('data-step="' + z.i + '"') < 0) {
      z.log.push(`<div class="who" data-step="${z.i}">Клієнт</div><div class="bubble client">${esc(st.client)}</div>`);
      chat.innerHTML = z.log.join('');
    }
    z.order = shuffle(st.options.map((_, i) => i));
    box.innerHTML = `<div class="options">${z.order.map((oi, k) => `<button class="opt" data-sim="${oi}"><span class="key">${k + 1}</span><span>${esc(st.options[oi].t)}</span></button>`).join('')}</div>`;
  }
  function simAnswer(oi) {
    const z = SIM; const st = z.s.steps[z.i]; const o = st.options[oi];
    z.score += o.s;
    z.log.push(`<div class="bubble me">${esc(o.t)}</div><div class="bubble fb ${o.s === 2 ? 'good' : o.s === 1 ? 'mid' : 'bad'}"><b>${o.s === 2 ? 'Сильна відповідь (+2)' : o.s === 1 ? 'Можна краще (+1)' : 'Слабка відповідь (0)'}.</b> ${esc(o.f)}</div>`);
    z.i++;
    simRender();
    const opts = $('#sim-opts'); if (opts) opts.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---------- Прогрес ---------- */
  R.progress = () => {
    const secStats = DB.sections.map((s) => { const ls = LESSONS.filter((l) => l.section === s.id && !l.quizOnly); return [s, ls.filter((l) => S.done[l.id]).length, ls.length]; }).filter((x) => x[2]);
    const boxes = [1, 2, 3, 4, 5].map((b) => Object.values(S.cards).filter((s) => s.box === b).length);
    return view(`
      <div class="eyebrow">Прогрес</div><h1>Мій прогрес</h1>
      <div class="grid grid-4" style="margin-top:20px">
        <div class="card"><div class="meta">Рівень</div><div class="tile-num">${LEVELS[userLevel()]}</div>${lvlBars(userLevel())}</div>
        <div class="card"><div class="meta">Досвід</div><div class="tile-num">${S.xp} XP</div><div class="tiny">${userLevel() < 3 ? `до наступного рівня: ${(userLevel() === 1 ? 500 : 1500) - S.xp} XP` : 'максимальний рівень'}</div></div>
        <div class="card"><div class="meta">Серія днів</div><div class="tile-num">${streak()}</div><div class="tiny">усього активних днів: ${S.days.length}</div></div>
        <div class="card"><div class="meta">Курс</div><div class="tile-num">${lessonPct()}%</div><div class="tiny">помилок у черзі: ${Object.keys(S.wrong).length}</div></div>
      </div>
      <section class="section"><h2>Розділи курсу</h2><ul class="list">${secStats.map(([s, d, t]) => `<li><div class="row"><span class="grow"><div>${esc(s.title)}</div><div class="progress-line" style="margin-top:8px"><i style="width:${Math.round((d / t) * 100)}%"></i></div></span><span class="small muted">${d}/${t}</span></div></li>`).join('')}</ul></section>
      <section class="section"><h2>Тести</h2>${Object.keys(S.quiz).length ? `<ul class="list">${Object.entries(S.quiz).map(([t, r]) => `<li><a href="#/quiz/${t}"><span class="grow"><div>${esc(TOPICS[t] || (t === 'all' ? 'Перевір себе' : t === 'review' ? 'Робота над помилками' : t))}</div><div class="sub">спроб: ${r.n} · останній: ${r.last}%</div></span><b>${r.best}%</b></a></li>`).join('')}</ul>` : '<p class="muted">Ще не було тестів.</p>'}</section>
      <section class="section"><h2>Картки</h2><p class="muted">Вивчено карток: ${Object.keys(S.cards).length}. За коробками: ${boxes.map((n, i) => `${i + 1} — ${n}`).join(', ')}.</p></section>
      <section class="section"><h2>Дані</h2><p class="small muted">Прогрес зберігається у браузері на цьому пристрої.</p><div class="btn-row"><button class="btn secondary" data-action="export">Експортувати прогрес</button><button class="btn secondary" data-action="import">Імпортувати</button><button class="btn ghost" data-action="reset" style="color:var(--bad)">Скинути прогрес</button></div></section>
    `);
  };

  function notFound() { return view(`<div class="empty"><h2>Сторінку не знайдено</h2><a class="btn" href="#/">На головну</a></div>`); }

  /* ---------- Маршрутизатор ---------- */
  function parseHash() {
    const h = decodeURIComponent(location.hash.replace(/^#\/?/, '').split('#')[0]);
    const [path, qs] = h.split('?');
    const q = {};
    (qs || '').split('&').filter(Boolean).forEach((p) => { const [k, v] = p.split('='); q[k] = v === undefined ? '1' : v; });
    const parts = path.split('/').filter(Boolean);
    return { parts, q };
  }
  function route() {
    const { parts, q } = parseHash();
    const [p0 = 'home', p1] = parts;
    const map = { home: () => R.home(), catalog: () => R.catalog(), cat: () => R.cat(p1), model: () => R.model(p1), compare: () => R.compare(p1, q), terms: () => R.terms(p1, q), term: () => R.term(p1), course: () => R.course(), lesson: () => R.lesson(p1), quiz: () => R.quiz(p1 || 'all', q), review: () => R.review(), train: () => R.train(), cards: () => R.cards(p1), sales: () => R.sales(), scenario: () => R.scenario(p1), sim: () => R.sim(p1), progress: () => R.progress() };
    const fn = map[p0];
    const main = $('#main');
    main.innerHTML = fn ? fn() : notFound();
    if (p0 === 'sim' && p1) simRender();
    // активні пункти навігації
    const navKey = { lesson: 'course', cat: 'catalog', model: 'catalog', term: 'terms', quiz: 'train', review: 'train', cards: 'train', scenario: 'sales', sim: 'sales' }[p0] || p0;
    $$('[data-nav]').forEach((a) => a.classList.toggle('active', a.dataset.nav === navKey));
    $$('[data-tab]').forEach((a) => a.classList.toggle('active', a.dataset.tab === (navKey === 'compare' || navKey === 'terms' ? 'catalog' : navKey === 'progress' ? 'home' : navKey)));
    const anchor = location.hash.split('#')[2];
    if (anchor && document.getElementById(anchor)) { const el = document.getElementById(anchor); el.open = true; el.scrollIntoView(); }
    else window.scrollTo(0, 0);
    closeSearch(); drawer(false);
    const h1 = $('#main h1'); document.title = (h1 ? h1.textContent.trim() + ' — ' : '') + 'ТехШкола';
    touchDay();
  }

  function drawer(open) { const d = $('#drawer'); d.classList.toggle('open', open); d.setAttribute('aria-hidden', String(!open)); }

  /* ---------- Події ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-action],[data-opt],[data-fc],[data-sim],[data-cmp],[data-cmpcat],[data-done],[data-sf],[data-q],[data-jump]');
    if (!t) { if (e.target.id === 'search') closeSearch(); if (e.target.id === 'drawer') drawer(false); return; }
    if (t.dataset.opt !== undefined) return answer(+t.dataset.opt);
    if (t.dataset.fc !== undefined) return fcGrade(t.dataset.fc === '1');
    if (t.dataset.sim !== undefined) return simAnswer(+t.dataset.sim);
    if (t.dataset.sf) { sFilter = t.dataset.sf; $$('#search-filters .chip').forEach((c) => c.classList.toggle('on', c.dataset.sf === sFilter)); return doSearch($('#search-input').value); }
    if (t.dataset.q) { e.preventDefault(); $('#search-input').value = t.dataset.q; return doSearch(t.dataset.q); }
    if (t.dataset.jump) { e.preventDefault(); const el = document.getElementById(t.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); return; }
    if (t.dataset.done) { const id = t.dataset.done; S.done[id] = !S.done[id]; if (S.done[id]) { addXP(20); toast('Урок пройдено · +20 XP'); } save(); return route(); }
    if (t.dataset.cmp) {
      const { q } = parseHash();
      let sel = uniq((q.m || '').split(',').filter((id) => MOD[id]));
      const id = t.dataset.cmp;
      if (sel.includes(id)) sel = sel.filter((x) => x !== id); else { if (sel.length >= 4) { toast('Можна порівнювати до 4 моделей — прибери одну'); return; } sel.push(id); }
      location.hash = `#/compare?m=${sel.join(',')}${CMPF.cat ? '&c=' + CMPF.cat : ''}${q.diff ? '&diff' : ''}`;
      return;
    }
    if (t.dataset.cmpcat !== undefined) { CMPF.cat = t.dataset.cmpcat; $('[data-cmpcat]').forEach((c) => c.classList.toggle('on', c.dataset.cmpcat === CMPF.cat)); return cmpFilter(); }
    const a = t.dataset.action;
    if (a === 'search') { e.preventDefault(); return openSearch(); }
    if (a === 'search-close') return closeSearch();
    if (a === 'drawer') return drawer(true);
    if (a === 'drawer-close') return drawer(false);
    if (a === 'theme') { const n = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = n; S.theme = n; save(); return; }
    if (a === 'flip') { FC.flipped = !FC.flipped; t.classList.toggle('flipped', FC.flipped); return; }
    if (a === 'qnext') return qnext();
    if (a === 'reset') { if (confirm('Скинути весь прогрес, нотатки та картки? Цю дію не можна скасувати.')) { const th = S.theme; localStorage.removeItem(KEY); S = { done: {}, quiz: {}, wrong: {}, wq: {}, cards: {}, notes: {}, sim: {}, xp: 0, days: [], theme: th }; save(); route(); toast('Прогрес скинуто'); } return; }
    if (a === 'export') { const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }); const u = URL.createObjectURL(blob); const l = document.createElement('a'); l.href = u; l.download = 'techshkola-progress.json'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); return; }
    if (a === 'import') { const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json'; inp.onchange = () => { const f = inp.files[0]; if (!f) return; f.text().then((txt) => { try { S = Object.assign(S, JSON.parse(txt)); save(); route(); toast('Прогрес імпортовано'); } catch (err) { toast('Не вдалося прочитати файл'); } }); }; inp.click(); return; }
  });
  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-action="diffonly"]')) {
      const { parts, q } = parseHash();
      if (e.target.checked) q.diff = '1'; else delete q.diff;
      const qs = Object.entries(q).map(([k, v]) => (v === '1' && k === 'diff' ? k : `${k}=${v}`)).join('&');
      location.hash = '#/' + parts.join('/') + (qs ? '?' + qs : '');
    }
  });
  document.addEventListener('input', (e) => {
    if (e.target.id === 'search-input') doSearch(e.target.value);
    if (e.target.id === 'cmp-q') { CMPF.q = e.target.value; if (CMPF.q && CMPF.cat) { CMPF.cat = ''; $('[data-cmpcat]').forEach((c) => c.classList.toggle('on', c.dataset.cmpcat === '')); } cmpFilter(); }
    if (e.target.dataset.notes) { S.notes[e.target.dataset.notes] = e.target.value; clearTimeout(window._ns); window._ns = setTimeout(save, 400); }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return openSearch(); }
    const sOpen = $('#search').classList.contains('open');
    if (sOpen) {
      if (e.key === 'Escape') return closeSearch();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sSel = Math.max(0, Math.min(sResults.length - 1, sSel + (e.key === 'ArrowDown' ? 1 : -1))); renderSearchResults($('#search-input').value); const el = $('.sr.sel'); if (el) el.scrollIntoView({ block: 'nearest' }); return; }
      if (e.key === 'Enter' && sResults[sSel]) { location.hash = sResults[sSel].u; closeSearch(); return; }
      return;
    }
    if (e.target.matches('input, textarea')) return;
    if (e.key === '/') { e.preventDefault(); return openSearch(); }
    if ($('#quiz') && QZ && QZ.i < QZ.qs.length) {
      const k = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (k !== undefined && !QZ.answered && k < QZ.qs[QZ.i].o.length) return answer(k);
      if (e.key === 'Enter' && QZ.answered) { e.preventDefault(); return qnext(); }
    }
    if ($('#fc') && FC && FC.i < FC.queue.length) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); FC.flipped = !FC.flipped; const el = $('.flash'); if (el) el.classList.toggle('flipped', FC.flipped); }
      if (e.key === 'ArrowRight') fcGrade(true);
      if (e.key === 'ArrowLeft') fcGrade(false);
    }
    if ($('#sim-opts') && SIM && SIM.i < SIM.s.steps.length) {
      const k = +e.key; if (k >= 1 && k <= SIM.order.length) simAnswer(SIM.order[k - 1]);
    }
    if (e.key === 'Escape') drawer(false);
  });

  window.addEventListener('hashchange', route);
  route();
})();
