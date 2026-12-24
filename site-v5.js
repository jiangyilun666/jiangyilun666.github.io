/* ============================================================
   v5 — CHAPTER II · BUILD IN PUBLIC
   Renders data-driven regions (numbers / claims / projects / devlog /
   changelog / roadmap / faq / glossary) and wires the interactions:
   mega menu, mobile TOC, chapter rail, accordions, tabs, copy,
   terminal typewriter, timeline progress, reveals & count-ups.
   No dependencies. All content comes from window.AETHER_V5.
   ============================================================ */
(function () {
  'use strict';

  var D = window.AETHER_V5;
  if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var clamp = function (v, a, b) { return Math.min(Math.max(v, a), b); };

  /* ---------------- count-up + reveal observer ---------------- */
  var io = null;
  var counted = typeof WeakSet !== 'undefined' ? new WeakSet() : null;
  function countUp(el) {
    if (counted && counted.has(el)) return;
    if (counted) counted.add(el);
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-decimal') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    var fmt = function (v) { return Number(v).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix; };
    if (!isFinite(target)) return;
    if (REDUCE) { el.textContent = fmt(target); return; }
    var t0 = performance.now(), dur = 1300;
    function step(now) {
      var p = Math.min((now - t0) / dur, 1);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * e);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function observe(root) {
    if (!io) return;
    $$('.v5-reveal, .v5-mask', root || document).forEach(function (el) {
      if (el.dataset.v5Obs) return;
      el.dataset.v5Obs = '1';
      io.observe(el);
    });
    $$('[data-count]', root || document).forEach(function (el) {
      if (el.dataset.v5CObs) return;
      el.dataset.v5CObs = '1';
      io.observe(el);
    });
  }

  /* ============================================================
     11 — NUMBERS WALL
     ============================================================ */
  function renderWall() {
    var box = $('#wallGrid'); if (!box) return;
    box.innerHTML = D.wall.map(function (w, i) {
      var isProj = w.claim === 'projects';
      var href = isProj ? '#projects' : '#reverify';
      return '<a class="v5-wall-card v5-reveal" href="' + href + '" data-wall-claim="' + esc(w.claim) + '" style="--d:' + ((i % 3) * 0.07).toFixed(2) + 's">' +
        '<span class="v5-wall-value"><span data-count="' + w.value + '"' + (w.decimal ? ' data-decimal="' + w.decimal + '"' : '') + (w.suffix ? ' data-suffix="' + esc(w.suffix) + '"' : '') + '>0</span></span>' +
        '<span class="v5-wall-label">' + esc(w.label) + '</span>' +
        '<span class="v5-wall-note">' + esc(w.note) + '</span>' +
        '<span class="v5-wall-link">' + (isProj ? '看项目矩阵 →' : '看复验项 →') + '</span></a>';
    }).join('');
  }

  /* ============================================================
     12 — REVERIFY PANEL
     ============================================================ */
  var claimState = { filter: 'all', selected: null, typedOnce: false, token: 0, timers: [] };
  function claims() { return D.claims; }
  function renderClaimChips() {
    var box = $('#claimFilters'); if (!box) return;
    box.innerHTML = D.claimFilters.map(function (f) {
      return '<button type="button" class="v5-chip' + (f.id === 'all' ? ' active' : '') + '" data-claim-filter="' + esc(f.id) + '" aria-pressed="' + (f.id === 'all') + '">' + esc(f.label) + '</button>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-claim-filter]'); if (!b) return;
      claimState.filter = b.getAttribute('data-claim-filter');
      $$('[data-claim-filter]', box).forEach(function (x) { x.classList.toggle('active', x.getAttribute('data-claim-filter') === claimState.filter); x.setAttribute('aria-pressed', String(x.getAttribute('data-claim-filter') === claimState.filter)); });
      applyClaimFilter();
    });
  }
  function renderClaimCards() {
    var box = $('#claimGrid'); if (!box) return;
    box.innerHTML = claims().map(function (c, i) {
      var links = '';
      if (c.primary) links += '<a class="v5-claim-primary" href="' + esc(c.primary.href) + '" target="_blank" rel="noopener">' + esc(c.primary.label) + '</a>';
      (c.links || []).forEach(function (l) { links += '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; });
      return '<article class="v5-claim v5-reveal" data-claim="' + esc(c.id) + '" data-cat="' + esc(c.cat) + '" style="--d:' + ((i % 2) * 0.06).toFixed(2) + 's">' +
        '<button type="button" class="v5-claim-main" data-select-claim="' + esc(c.id) + '" aria-pressed="false" aria-label="查看 ' + esc(c.label) + ' 的复验命令">' +
          '<span class="v5-claim-top"><span class="v5-claim-cat">' + esc(c.cat) + '</span><span class="v5-claim-value">' + esc(c.value) + '</span></span>' +
          '<span class="v5-claim-label">' + esc(c.label) + '</span>' +
          '<span class="v5-claim-def">' + esc(c.def) + '</span>' +
          '<span class="v5-claim-source">' + esc(c.source) + '</span>' +
        '</button>' +
        '<div class="v5-claim-links">' + links + '</div>' +
      '</article>';
    }).join('');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-select-claim]'); if (!b) return;
      selectClaim(b.getAttribute('data-select-claim'), { animate: true });
    });
  }
  function applyClaimFilter() {
    var box = $('#claimGrid'); if (!box) return;
    var firstVisible = null;
    $$('.v5-claim', box).forEach(function (card) {
      var hide = claimState.filter !== 'all' && card.getAttribute('data-cat') !== claimState.filter;
      card.hidden = hide;
      if (!hide && !firstVisible) firstVisible = card.getAttribute('data-claim');
    });
    if (firstVisible && claimState.filter !== 'all') {
      var sel = $('.v5-claim[data-claim="' + claimState.selected + '"]', box);
      if (!sel || sel.hidden) selectClaim(firstVisible, { animate: false });
    }
  }
  function stopTyping() {
    claimState.token++;
    claimState.timers.forEach(function (t) { clearTimeout(t); });
    claimState.timers = [];
  }
  function terminalLines(c) {
    var lines = [];
    (c.terminal.cmd || []).forEach(function (l) {
      if (/^#\s/.test(l)) lines.push({ cls: 'tl-comment', text: l });
      else lines.push({ cls: 'tl-cmd', text: '$ ' + l });
    });
    (c.terminal.out || []).forEach(function (l) { lines.push({ cls: 'tl-out', text: l }); });
    return lines;
  }
  function paintTerminal(c) {
    var body = $('#claimTerminalBody'); if (!body) return;
    body.innerHTML = '';
    terminalLines(c).forEach(function (l) {
      var d = document.createElement('div'); d.className = l.cls; d.textContent = l.text; body.appendChild(d);
    });
    body.scrollTop = body.scrollHeight;
  }
  function typeTerminal(c) {
    var body = $('#claimTerminalBody'); if (!body) return;
    stopTyping();
    if (REDUCE) { paintTerminal(c); return; }
    var myToken = claimState.token;
    var lines = terminalLines(c);
    body.innerHTML = '';
    var total = lines.reduce(function (n, l) { return n + l.text.length; }, 0);
    var ms = clamp(Math.round(1300 / Math.max(total, 1)), 2, 11);
    var li = 0, ci = 0, cur = null;
    function tick() {
      if (myToken !== claimState.token) return;
      if (!cur) {
        if (li >= lines.length) { body.scrollTop = body.scrollHeight; return; }
        cur = document.createElement('div'); cur.className = lines[li].cls; body.appendChild(cur);
        ci = 0;
      }
      var text = lines[li].text;
      ci += 1;
      cur.textContent = text.slice(0, ci);
      body.scrollTop = body.scrollHeight;
      if (ci >= text.length) { li += 1; cur = null; }
      claimState.timers = [setTimeout(tick, ms)];
    }
    tick();
  }
  function selectClaim(id, opts) {
    opts = opts || {};
    var c = claims().filter(function (x) { return x.id === id; })[0];
    if (!c) return;
    claimState.selected = c.id;
    $$('.v5-claim').forEach(function (card) {
      var on = card.getAttribute('data-claim') === c.id;
      card.classList.toggle('selected', on);
      var main = $('.v5-claim-main', card);
      if (main) main.setAttribute('aria-pressed', String(on));
    });
    var t = $('#claimTerminalTitle'); if (t) t.textContent = 'REPRODUCE · ' + c.label;
    var tag = $('#claimTerminalTag'); if (tag) tag.textContent = c.terminal.label || '—';
    var open = $('#claimOpen');
    if (open && c.primary) { open.href = c.primary.href; open.textContent = c.primary.label; open.target = '_blank'; open.rel = 'noopener'; }
    var foot = $('#claimTerminalFoot');
    if (foot) foot.innerHTML = '<b>口径 / 注意：</b>' + esc(c.note || '') + '<br><span style="opacity:.7">来源：' + esc(c.source || '') + '</span>';
    var body = $('#claimTerminalBody');
    if (body) {
      if (opts.animate && !REDUCE) typeTerminal(c); else { stopTyping(); paintTerminal(c); }
    }
  }
  function initReverify() {
    renderClaimChips();
    renderClaimCards();
    if (!claims().length) return;
    selectClaim(claims()[0].id, { animate: false });
    var term = $('#claimTerminal'); if (!term) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !claimState.typedOnce) {
            claimState.typedOnce = true;
            if (!REDUCE) typeTerminal(claims().filter(function (x) { return x.id === claimState.selected; })[0] || claims()[0]);
          }
        });
      }, { threshold: 0.25 }).observe(term);
    } else { claimState.typedOnce = true; }
    var skip = $('#claimSkip');
    if (skip) skip.addEventListener('click', function () {
      var c = claims().filter(function (x) { return x.id === claimState.selected; })[0]; if (!c) return;
      stopTyping(); paintTerminal(c);
    });
    var copy = $('#claimCopy');
    if (copy) copy.addEventListener('click', function () {
      var c = claims().filter(function (x) { return x.id === claimState.selected; })[0]; if (!c) return;
      var cmds = (c.terminal.cmd || []).filter(function (l) { return !/^#\s/.test(l); }).join('\n');
      copyText(cmds, copy, '复制命令');
    });
  }

  /* ============================================================
     13 — PROJECTS
     ============================================================ */
  function renderRepos() {
    var chips = $('#repoFilters'), grid = $('#repoGrid'); if (!chips || !grid) return;
    chips.innerHTML = D.repoFilters.map(function (f) {
      return '<button type="button" class="v5-chip' + (f.id === 'all' ? ' active' : '') + '" data-repo-filter="' + esc(f.id) + '" aria-pressed="' + (f.id === 'all') + '">' + esc(f.label) + '</button>';
    }).join('');
    grid.innerHTML = D.repos.map(function (r, i) {
      return '<article class="v5-repo v5-reveal" data-repo-cat="' + esc(r.cat) + '" style="--d:' + ((i % 3) * 0.05).toFixed(2) + 's">' +
        '<div class="v5-repo-top"><a class="v5-repo-name" href="' + esc(r.href) + '" target="_blank" rel="noopener">' + esc(r.name) + ' ↗</a><span class="v5-repo-cat">' + esc(r.cat) + '</span></div>' +
        '<p class="v5-repo-role">' + esc(r.role) + '</p>' +
        '<div class="v5-repo-meta">' + esc(r.metric) + '</div>' +
        '<div class="v5-repo-foot"><span>' + esc(r.version === '—' ? '—' : 'v' + r.version) + ' · ' + esc(r.license) + '</span><a class="v5-repo-link" href="' + esc(r.href) + '" target="_blank" rel="noopener">仓库 ↗</a></div>' +
      '</article>';
    }).join('');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-repo-filter]'); if (!b) return;
      var f = b.getAttribute('data-repo-filter');
      $$('[data-repo-filter]', chips).forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('.v5-repo', grid).forEach(function (card) { card.hidden = f !== 'all' && card.getAttribute('data-repo-cat') !== f; });
    });
  }

  /* ============================================================
     15 — DEVLOG
     ============================================================ */
  function renderDevlog() {
    var chips = $('#devlogFilters'), list = $('#devlogList'); if (!chips || !list) return;
    chips.innerHTML = D.devlogFilters.map(function (f) {
      return '<button type="button" class="v5-chip' + (f.id === 'all' ? ' active' : '') + '" data-devlog-filter="' + esc(f.id) + '" aria-pressed="' + (f.id === 'all') + '">' + esc(f.label) + '</button>';
    }).join('');
    list.innerHTML = D.devlog.map(function (e, i) {
      var tags = (e.tags || []).map(function (t) { return '<span class="v5-tl-tag">' + esc(t) + '</span>'; }).join('');
      var links = (e.links || []).map(function (l) { return '<a href="' + esc(l.href) + '"' + (/^https?:/.test(l.href) ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label) + '</a>'; }).join('');
      return '<article class="v5-timeline-item v5-reveal' + (i === 0 ? ' tl-latest' : '') + '" data-tags="' + esc((e.tags || []).join(',')) + '" style="--d:' + Math.min(i * 0.04, 0.2).toFixed(2) + 's">' +
        '<div class="v5-tl-date"><span>' + esc(e.date) + '</span>' + (i === 0 ? '<span class="v5-tl-new">NEW</span>' : '') + '</div>' +
        '<h3 class="v5-tl-title">' + esc(e.title) + '</h3>' +
        '<p class="v5-tl-summary">' + esc(e.summary) + '</p>' +
        '<div class="v5-tl-tags">' + tags + '</div>' +
        (links ? '<div class="v5-tl-links">' + links + '</div>' : '') +
      '</article>';
    }).join('');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-devlog-filter]'); if (!b) return;
      var f = b.getAttribute('data-devlog-filter');
      $$('[data-devlog-filter]', chips).forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('.v5-timeline-item', list).forEach(function (item) {
        item.hidden = f !== 'all' && (item.getAttribute('data-tags') || '').split(',').indexOf(f) === -1;
      });
    });
  }

  /* ============================================================
     16 — CHANGELOG
     ============================================================ */
  function renderChangelog() {
    var chips = $('#changelogFilters'), list = $('#changelogList'); if (!chips || !list) return;
    chips.innerHTML = D.changelogFilters.map(function (f) {
      return '<button type="button" class="v5-chip' + (f.id === 'all' ? ' active' : '') + '" data-cl-filter="' + esc(f.id) + '" aria-pressed="' + (f.id === 'all') + '">' + esc(f.label) + '</button>';
    }).join('');
    list.innerHTML = D.changelog.map(function (c, i) {
      function group(kind, title, items) {
        if (!items || !items.length) return '';
        return '<div class="v5-cl-group v5-cl-' + kind + '"><span class="v5-cl-label">' + title + '</span><ul class="v5-cl-list">' +
          items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>';
      }
      var removedReal = (c.removed || []).some(function (x) { return x !== '无' && !/^无[（(]/.test(x); });
      var links = (c.links || []).map(function (l) { return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join('');
      return '<article class="v5-cl-card v5-reveal' + (removedReal ? ' cl-has-removed' : '') + '" data-cl-cat="' + esc(c.cat) + '" style="--d:' + Math.min(i * 0.04, 0.16).toFixed(2) + 's">' +
        '<div class="v5-cl-left"><div class="v5-cl-product">' + esc(c.product) + '</div><div class="v5-cl-version">' + esc(c.version) + '</div><div class="v5-cl-date">' + esc(c.date) + '</div><span class="v5-tag v5-cl-cat">' + esc(c.cat) + '</span></div>' +
        '<div class="v5-cl-right"><p class="v5-cl-summary">' + esc(c.summary) + '</p>' +
          group('added', 'ADDED', c.added) + group('fixed', 'FIXED', c.fixed) + group('removed', 'REMOVED', c.removed) +
          (c.note ? '<p class="v5-cl-note">' + esc(c.note) + '</p>' : '') +
          (links ? '<div class="v5-cl-links">' + links + '</div>' : '') +
        '</div></article>';
    }).join('');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cl-filter]'); if (!b) return;
      var f = b.getAttribute('data-cl-filter');
      $$('[data-cl-filter]', chips).forEach(function (x) { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('.v5-cl-card', list).forEach(function (card) { card.hidden = f !== 'all' && card.getAttribute('data-cl-cat') !== f; });
    });
  }

  /* ============================================================
     17 — ROADMAP
     ============================================================ */
  function renderRoadmap() {
    var map = { done: ['#roadmapDone', '#rmDoneCount'], doing: ['#roadmapDoing', '#rmDoingCount'], planned: ['#roadmapPlanned', '#rmPlannedCount'] };
    Object.keys(map).forEach(function (k) {
      var box = $(map[k][0]), cnt = $(map[k][1]); if (!box) return;
      var items = D.roadmap[k] || [];
      if (cnt) cnt.textContent = items.length + ' 项';
      box.innerHTML = items.map(function (it) {
        return '<div class="v5-road-item"><b>' + esc(it.title) + '</b>' + (it.note ? '<span>' + esc(it.note) + '</span>' : '') +
          (it.link ? '<a href="' + esc(it.link) + '" target="_blank" rel="noopener">查看 ↗</a>' : '') +
          '<br><span class="v5-road-area">' + esc(it.area || '') + '</span></div>';
      }).join('');
    });
    var note = $('#roadmapNote'); if (note) note.textContent = D.roadmap.note || '';
  }

  /* ============================================================
     26 — FAQ / 23 — ACCORDIONS
     ============================================================ */
  function initAccordions(root) {
    (root || document).addEventListener('click', function (e) {
      var head = e.target.closest('.v5-acc-head'); if (!head) return;
      var acc = head.closest('.v5-acc'); if (!acc) return;
      var list = acc.parentElement;
      var willOpen = !acc.classList.contains('open');
      $$('.v5-acc', list).forEach(function (a) {
        if (a === acc) return;
        a.classList.remove('open');
        var h = $('.v5-acc-head', a); if (h) h.setAttribute('aria-expanded', 'false');
      });
      acc.classList.toggle('open', willOpen);
      head.setAttribute('aria-expanded', String(willOpen));
    });
  }
  function renderFaq() {
    var box = $('#faqList'); if (!box) return;
    box.innerHTML = D.faq.map(function (f, i) {
      return '<div class="v5-acc"><button type="button" class="v5-acc-head" aria-expanded="false" id="faq-b-' + i + '" aria-controls="faq-p-' + i + '">' +
        '<span class="v5-acc-tag">Q' + (i + 1) + '</span><b>' + esc(f.q) + '</b><span class="v5-acc-arrow" aria-hidden="true">+</span></button>' +
        '<div class="v5-acc-panel" id="faq-p-' + i + '" role="region" aria-labelledby="faq-b-' + i + '"><div class="v5-acc-inner"><p>' + f.a + '</p></div></div></div>';
    }).join('');
  }

  /* ============================================================
     25 — GLOSSARY
     ============================================================ */
  function renderGlossary() {
    var box = $('#glossaryGrid'); if (!box) return;
    box.innerHTML = D.glossary.map(function (g, i) {
      return '<div class="v5-gloss-item v5-reveal" style="--d:' + ((i % 3) * 0.05).toFixed(2) + 's"><div class="v5-gloss-term"><b>' + esc(g.term) + '</b><em>' + esc(g.en) + '</em></div><p>' + esc(g.def) + '</p></div>';
    }).join('');
  }

  /* ============================================================
     19 — ARCHITECTURE
     ============================================================ */
  var STAGE_LABEL = { BEFORE: 'BEFORE · 上架前', DURING: 'DURING · 运行中', AFTER: 'AFTER · 事后', OS: 'TRUST OS · 原语' };
  function renderArch(id) {
    var n = D.arch[id] || D.arch.trustgate;
    if (!n) return;
    var box = $('#archDetail'); if (!box) return;
    var links = (n.links || []).map(function (l) { return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a>'; }).join('');
    box.innerHTML = '<div class="v5-ad-left"><div class="v5-ad-k">' + esc(STAGE_LABEL[n.stage] || n.stage) + ' · ' + esc(n.role) + '</div>' +
      '<div class="v5-ad-name">' + esc(n.name) + '</div><div class="v5-ad-role">' + esc(n.role) + '</div>' +
      (links ? '<div class="v5-ad-links">' + links + '</div>' : '') + '</div>' +
      '<div class="v5-ad-right"><ul class="v5-ad-points">' + (n.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
      '<div class="v5-ad-bound"><b>边界：</b>' + esc(n.boundary) + '</div></div>';
    $$('.v5-arch-node').forEach(function (b) { b.classList.toggle('is-active', b.getAttribute('data-node') === id); });
  }
  function initArch() {
    var nodes = $$('.v5-arch-node'); if (!nodes.length) return;
    nodes.forEach(function (b) {
      b.addEventListener('click', function () { renderArch(b.getAttribute('data-node')); });
    });
    renderArch('trustgate');
  }

  /* ============================================================
     22 — QUICKSTART TABS
     ============================================================ */
  function initTabs() {
    var btns = $$('.v5-tab-btn'); if (!btns.length) return;
    function activate(btn, focus) {
      btns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(b.getAttribute('aria-controls'));
        if (panel) { panel.classList.toggle('active', on); panel.hidden = !on; }
      });
      if (focus) btn.focus();
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { activate(b, false); });
      b.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'Home' && k !== 'End') return;
        e.preventDefault();
        var idx = k === 'Home' ? 0 : k === 'End' ? btns.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length;
        activate(btns[idx], true);
      });
    });
  }


  /* ============================================================
     SPONSOR — jump / QR choice + legal dialog
     ============================================================ */
  function initSponsor() {
    var root = $('[data-sponsor="afdian"]'); if (!root) return;
    var tabs = $$('[data-sponsor-mode]', root);
    var panels = $$('[data-sponsor-panel]', root);
    var arts = $$('[data-sponsor-art]', root);
    if (!tabs.length) return;

    function setMode(mode, focus) {
      if (mode !== 'jump' && mode !== 'qr') mode = 'jump';
      root.setAttribute('data-mode', mode);
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-sponsor-mode') === mode;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      panels.forEach(function (p) {
        var on = p.getAttribute('data-sponsor-panel') === mode;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
      arts.forEach(function (a) {
        var on = a.getAttribute('data-sponsor-art') === mode;
        a.classList.toggle('is-active', on);
        a.hidden = !on;
      });
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { setMode(t.getAttribute('data-sponsor-mode'), false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key;
        if (k !== 'ArrowLeft' && k !== 'ArrowRight' && k !== 'Home' && k !== 'End') return;
        e.preventDefault();
        var idx = k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : (i + (k === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        setMode(tabs[idx].getAttribute('data-sponsor-mode'), true);
      });
    });
    setMode(root.getAttribute('data-mode') || 'jump', false);

    // Legal: inline dialog when supported, otherwise follow the link to the standalone page.
    var dialog = $('#sponsorLegal');
    if (dialog && typeof dialog.showModal === 'function') {
      $$('[data-legal-open]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault();
          if (dialog.open) { dialog.close(); return; }
          dialog.showModal();
        });
      });
      $$('[data-legal-close]', dialog).forEach(function (b) { b.addEventListener('click', function () { dialog.close(); }); });
      dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    }
  }

  /* ============================================================
     COPY
     ============================================================ */
  function copyText(text, btn, restoreLabel) {
    var done = function () {
      if (!btn) return;
      var old = restoreLabel || btn.getAttribute('data-copy-label') || btn.textContent;
      btn.setAttribute('data-copy-label', old);
      btn.classList.add('done');
      btn.textContent = '已复制 ✓';
      setTimeout(function () { btn.classList.remove('done'); btn.textContent = old; }, 1400);
    };
    var fallback = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
      } catch (err) { /* ignore */ }
      done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }
  function initCopy() {
    $$('[data-copy-text]').forEach(function (b) {
      b.addEventListener('click', function () { copyText(b.getAttribute('data-copy-text'), b); });
    });
    $$('[data-copy-sel]').forEach(function (b) {
      b.addEventListener('click', function () {
        var el = $(b.getAttribute('data-copy-sel')); if (el) copyText(el.textContent, b);
      });
    });
  }

  /* ============================================================
     MEGA MENU / MOBILE TOC / CHAPTER RAIL
     ============================================================ */
  var megaOpen = false, tocOpen = false, lastFocus = null;
  function openMega() { var m = $('.nav-more'), b = $('#navMoreBtn'); if (!m) return; megaOpen = true; m.classList.add('open'); if (b) b.setAttribute('aria-expanded', 'true'); }
  function closeMega() { var m = $('.nav-more'), b = $('#navMoreBtn'); megaOpen = false; if (m) m.classList.remove('open'); if (b) b.setAttribute('aria-expanded', 'false'); }
  function initMega() {
    var more = $('.nav-more'), btn = $('#navMoreBtn'), mega = $('#megaMenu'); if (!more || !btn || !mega) return;
    var timer = null, hoverOpened = false;
    more.addEventListener('mouseenter', function () {
      clearTimeout(timer);
      if (window.matchMedia && window.matchMedia('(hover: hover)').matches) { hoverOpened = true; openMega(); }
    });
    more.addEventListener('mouseleave', function () { clearTimeout(timer); timer = setTimeout(function () { hoverOpened = false; closeMega(); }, 160); });
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      // hover already opened it: the first click should keep it open (touch / keyboard / deliberate click)
      if (megaOpen && hoverOpened) { hoverOpened = false; return; }
      hoverOpened = false;
      if (megaOpen) closeMega(); else openMega();
    });
    document.addEventListener('click', function (e) { if (megaOpen && !e.target.closest('.nav-more')) closeMega(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && megaOpen) { closeMega(); btn.focus(); } });
    mega.addEventListener('click', function (e) { if (e.target.closest('a')) closeMega(); });
    window.addEventListener('wheel', function () { if (megaOpen) closeMega(); }, { passive: true });
  }
  function buildToc() {
    var body = $('#v5TocBody'); if (!body) return;
    body.innerHTML = D.toc.map(function (g) {
      return '<div class="v5-toc-group"><div class="v5-toc-group-head"><b>' + esc(g.label) + '</b><em>' + esc(g.sub || '') + '</em></div><div class="v5-toc-links">' +
        (g.items || []).map(function (it) { return '<a href="' + esc(it.href) + '">' + esc(it.label) + '</a>'; }).join('') +
      '</div></div>';
    }).join('');
  }
  function openToc() {
    var toc = $('#v5Toc'), btn = $('#navMenuBtn'); if (!toc) return;
    lastFocus = document.activeElement;
    toc.hidden = false; tocOpen = true;
    document.body.classList.add('v5-toc-open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    var c = $('#tocClose'); if (c) c.focus();
    updateCurrentToc();
  }
  function closeToc() {
    var toc = $('#v5Toc'), btn = $('#navMenuBtn'); if (!toc || toc.hidden) return;
    toc.hidden = true; tocOpen = false;
    document.body.classList.remove('v5-toc-open');
    document.documentElement.style.overflow = '';
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) { /* ignore */ } }
  }
  function updateCurrentToc() {
    if (!tocOpen) return;
    var secs = $$('main section[id]');
    var mid = window.scrollY + window.innerHeight * 0.4;
    var cur = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top + window.scrollY <= mid) cur = s.id; });
    $$('#v5TocBody a').forEach(function (a) { a.classList.toggle('current', cur !== null && a.getAttribute('href') === '#' + cur); });
  }
  function initToc() {
    buildToc();
    var toc = $('#v5Toc'), btn = $('#navMenuBtn'), close = $('#tocClose'); if (!toc) return;
    if (btn) btn.addEventListener('click', function (e) { e.stopPropagation(); if (tocOpen) closeToc(); else openToc(); });
    if (close) close.addEventListener('click', closeToc);
    toc.addEventListener('click', function (e) {
      if (e.target.closest('[data-toc-close]')) { closeToc(); return; }
      var a = e.target.closest('a[href^="#"]');
      if (a) { closeToc(); }
    });
    document.addEventListener('keydown', function (e) {
      if (!tocOpen) return;
      if (e.key === 'Escape') { e.preventDefault(); closeToc(); return; }
      if (e.key === 'Tab') {
        var panel = toc.querySelector('.v5-toc-panel'); if (!panel) return;
        var f = $$('a[href], button:not([disabled])', panel).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1], ae = document.activeElement;
        if (e.shiftKey && (ae === first || !panel.contains(ae))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && ae === last) { e.preventDefault(); first.focus(); }
      }
    });
    // block wheel/touch scrolling the page behind the overlay
    var block = function (e) { if (!tocOpen) return; if (e.target.closest && e.target.closest('.v5-toc-body')) return; e.preventDefault(); e.stopImmediatePropagation(); };
    window.addEventListener('wheel', block, { capture: true, passive: false });
    window.addEventListener('touchmove', block, { capture: true, passive: false });
  }

  /* ============================================================
     SCROLL-LINKED: timeline progress + act rail + TOC current
     ============================================================ */
  var ticking = false;
  function topOf(el) { return el.getBoundingClientRect().top + window.scrollY; }
  function updateScroll() {
    var tl = $('#devlogList');
    if (tl) {
      var r = tl.getBoundingClientRect();
      var p = clamp((window.innerHeight * 0.66 - r.top) / Math.max(r.height, 1), 0, 1);
      tl.style.setProperty('--tlp', p.toFixed(3));
    }
    var actEls = ['build', 'act-build', 'act-how', 'act-community'].map(function (id) { return document.getElementById(id); });
    var cta = document.getElementById('cta');
    if (actEls[0] && cta) {
      var mid = window.scrollY + window.innerHeight * 0.5;
      var active = 0;
      for (var i = 0; i < 4; i++) {
        var next = i < 3 ? actEls[i + 1] : cta;
        if (actEls[i] && next && mid >= topOf(actEls[i]) && mid < topOf(next)) active = i + 1;
      }
      $$('.sec-nav a[data-rail]').forEach(function (a) { a.classList.toggle('active', Number(a.getAttribute('data-rail')) === active); });
      var more = $('#navMoreBtn'); if (more) more.classList.toggle('active', active > 0);
    }
    updateCurrentToc();
  }
  function initScroll() {
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; updateScroll(); });
    }, { passive: true });
    window.addEventListener('resize', function () { requestAnimationFrame(updateScroll); }, { passive: true });
    updateScroll();
  }

  /* ============================================================
     WALL → select claim (before anchor jump)
     ============================================================ */
  function initWall() {
    var grid = $('#wallGrid'); if (!grid) return;
    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-wall-claim]'); if (!card) return;
      var id = card.getAttribute('data-wall-claim'); if (!id || id === 'projects') return;
      // reset claim filter so the target card is visible + select it
      claimState.filter = 'all';
      $$('[data-claim-filter]').forEach(function (x) { var on = x.getAttribute('data-claim-filter') === 'all'; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
      applyClaimFilter();
      selectClaim(id, { animate: false });
    });
  }

  /* ============================================================
     HASH / DEEP LINK
     ============================================================ */
  function jumpFromHash() {
    if (!location.hash) return;
    var id = '';
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { id = location.hash.slice(1); }
    if (!id || !document.getElementById(id)) return;
    if (window.__omniJump) window.__omniJump(id);
  }
  function initDeepLink() {
    var done = false;
    function attempt() {
      if (done) return;
      if (!document.body.classList.contains('revealed')) return;
      done = true;
      setTimeout(jumpFromHash, 420);
    }
    if ('MutationObserver' in window) {
      new MutationObserver(attempt).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
    attempt();
    window.addEventListener('hashchange', function () { if (document.body.classList.contains('revealed')) jumpFromHash(); });
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    renderWall();
    initReverify();
    renderRepos();
    renderDevlog();
    renderChangelog();
    renderRoadmap();
    renderFaq();
    renderGlossary();
    initArch();
    initAccordions($('#threatList'));
    initAccordions($('#faqList'));
    initTabs();
    initCopy();
    initSponsor();
    initMega();
    initToc();
    initScroll();
    initWall();
    initDeepLink();

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var t = entry.target;
          if (t.matches('[data-count]')) { countUp(t); io.unobserve(t); return; }
          t.classList.add('in');
          io.unobserve(t);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
      observe(document);
      // anything already above the fold (rare) gets revealed immediately
      $$('.v5-reveal, .v5-mask').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) { el.classList.add('in'); if (el.matches('[data-count]')) countUp(el); }
      });
    } else {
      $$('.v5-reveal, .v5-mask').forEach(function (el) { el.classList.add('in'); });
      $$('[data-count]').forEach(countUp);
    }

    // claim cards appear before IO exists in some browsers? handled above via observe()
    // second observe for content rendered inside initReverify (already in DOM before observe())
    window.__v5 = { D: D, selectClaim: selectClaim, state: claimState };
  }
  init();
})();
