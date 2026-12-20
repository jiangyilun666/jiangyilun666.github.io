/* ============================================================
   OMNI × ATS — cinematic promo site
   Sections: intro timeline (WebGL + Canvas FX + DOM acts) →
   hero → problem → ATS (horizontal gallery) → OMNI →
   Trust OS primitives → evidence chain → verification →
   honest → credits. No external dependencies.
   ============================================================ */
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
const lerp = (a, b, t) => a + (b - a) * t;
const lerpArr = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

function sampleKey(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  const last = keys[keys.length - 1];
  if (t >= last[0]) return last[1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, v0] = keys[i];
    const [t1, v1] = keys[i + 1];
    if (t >= t0 && t <= t1) {
      let p = (t - t0) / (t1 - t0);
      p = p * p * (3 - 2 * p);
      if (Array.isArray(v0)) return v0.map((v, j) => lerp(v, v1[j], p));
      return lerp(v0, v1, p);
    }
  }
  return last[1];
}

/* ============================================================
   指针
============================================================ */
const pointer = { x: 0.5, y: 0.5 };
const smoothPointer = { x: 0.5, y: 0.5 };
window.addEventListener('pointermove', (e) => {
  pointer.x = e.clientX / window.innerWidth;
  pointer.y = 1 - e.clientY / window.innerHeight;
}, { passive: true });

/* ============================================================
   仓库名单（用于 marquee）
============================================================ */
const REPOS = ['agent-contract', 'agent-supply', 'agent-sandbox', 'agent-deal',
  'omni', 'omni-guard', 'omni-receipt', 'omni-trust', 'omni-connector-contract',
  'omni-model-sign', 'omni-evidence-demo'];
(function fillMarquee() {
  const el = document.getElementById('marquee');
  if (!el) return;
  const seg = REPOS.map((r, i) => `<span><b>${r}</b>&nbsp; <span style="opacity:.45">${i < 4 ? 'ATS · V1' : 'OMNI · TRUST OS'}</span></span>`).join('');
  el.innerHTML = seg + seg;
})();

/* ============================================================
   Hero 标题拆分
============================================================ */
document.querySelectorAll('#heroTitle .word').forEach((wordEl, wi) => {
  const text = wordEl.dataset.text;
  wordEl.innerHTML = '';
  [...text].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'char' + (wi === 2 ? ' light' : '');
    span.textContent = ch;
    span.style.transitionDelay = `${0.16 + wi * 0.12 + i * 0.04}s`;
    wordEl.appendChild(span);
  });
});

/* ============================================================
   材质预设（WebGL 核心 tint）
============================================================ */
const TINTS = [
  { gl: [0.72, 0.74, 0.78], css: ['#4a4a4e', '#c7c7cc', '#6e6e73', '#f2f2f7'] },
  { gl: [0.22, 0.23, 0.25], css: ['#1c1c1e', '#48484a', '#2c2c2e', '#8e8e93'] },
  { gl: [0.86, 0.88, 0.92], css: ['#8e8e93', '#f2f2f7', '#c7c7cc', '#ffffff'] }
];
let tintTarget = [...TINTS[0].gl];
const tintCur = [...TINTS[0].gl];
function setTint(i) {
  tintTarget = [...TINTS[i].gl];
  const p = TINTS[i].css;
  document.documentElement.style.setProperty('--metal-1', p[0]);
  document.documentElement.style.setProperty('--metal-2', p[1]);
  document.documentElement.style.setProperty('--metal-3', p[2]);
  document.documentElement.style.setProperty('--metal-4', p[3]);
  document.querySelectorAll('.swatch').forEach((el, idx) => el.classList.toggle('active', idx === i));
}
document.querySelectorAll('.swatch').forEach((btn, idx) => btn.addEventListener('click', () => setTint(idx)));

/* ============================================================
   惯性平滑滚动
============================================================ */
let targetY = window.scrollY;
let currentY = window.scrollY;
function maxScroll() { return Math.max(document.documentElement.scrollHeight - window.innerHeight, 0); }
window.addEventListener('wheel', (e) => {
  if (mode !== 'home') { e.preventDefault(); return; }
  e.preventDefault();
  const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
  targetY = clamp(targetY + d, 0, maxScroll());
}, { passive: false });
window.addEventListener('scroll', () => {
  if (Math.abs(window.scrollY - currentY) < 2) return;
  targetY = window.scrollY;
  currentY = window.scrollY;
}, { passive: true });
/* one delegated handler so anchors rendered later (v5 site-v5.js) work too */
let jumpSeq = 0;
function jumpToSection(id) {
  const el = document.getElementById(id);
  if (!el) return false;
  if (mode !== 'home') { enterHome(); }
  const top = el.getBoundingClientRect().top + window.scrollY;
  targetY = clamp(top, 0, maxScroll());
  // Lazy images / reveal changes above the target can shift the page while we glide
  // (especially on mobile). Keep re-anchoring until the element has stayed aligned,
  // unless the user takes over (wheel / touch / pointer / keys) or the jump is replaced.
  const seq = ++jumpSeq;
  let tries = 0, stable = 0;
  (function settle() {
    if (seq !== jumpSeq || mode !== 'home' || tries++ > 22) return;
    const rect = el.getBoundingClientRect();
    const t = rect.top + window.scrollY;
    if (Math.abs(t - targetY) > 1) { targetY = clamp(t, 0, maxScroll()); stable = 0; }
    if (Math.abs(rect.top) <= 2) stable += 1; else stable = 0;
    if (stable >= 3) return;
    setTimeout(settle, 320);
  })();
  return true;
}
window.__omniJump = jumpToSection;
['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, () => { jumpSeq++; }, { passive: true, capture: true }));
document.addEventListener('click', (e) => {
  const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
  if (!a) return;
  const id = a.getAttribute('href').slice(1);
  if (!id) return;
  if (!document.getElementById(id)) return;
  e.preventDefault();
  jumpToSection(id);
});

/* ============================================================
   初始页（Gate）+ 7.2 秒片头
============================================================ */
let mode = 'gate';                 // 'gate' | 'film' | 'home'
let phase = 0;
let lastNow = performance.now();
let gateStart = performance.now();
let filmStart = 0;
let curCap = -1, capTimer = null;
let titleShown = false, cinemaOpened = false, revealed = false;
const T = 7.2;

const camStatic = [
  [0.0,  [0.55, 0.18, 3.4],  [0, 0, 0], 36, 0.02],
  [0.42, [0.95, 0.36, 3.0],  [0, 0, 0], 38, 0.06],
  [0.8,  [1.6, 0.95, 2.9],   [0, 0.1, 0], 42, -0.12],
  [1.5,  [2.25, 0.55, 2.25], [0, 0, 0], 44, 0.10],
  [2.05, [1.8, -0.35, 2.1],  [0, 0, 0], 45, -0.14],
  [2.5,  [-1.9, 0.85, 2.55], [0, 0.05, 0], 44, 0.09],
  [2.95, [-2.45, -0.45, 1.85], [0, 0, 0], 46, -0.13],
  [3.3,  [1.55, 0.35, 1.95], [0, 0, 0], 48, 0.10],
  [3.75, [0.62, 0.22, 1.3],  [0, 0, 0], 54, -0.05],
  [4.1,  [0.24, 0.1, 0.92],  [0, 0, 0], 58, 0.03],
  [4.45, [0.06, 0.02, 0.55], [0, 0, 0], 66, 0],
  [4.52, [0.0, 0.0, 0.28],   [0, 0, 0], 74, 0],
  [4.78, [0.0, 0.06, 4.7],   [0, 0, 0], 34, 0],
  [5.7,  [0.0, 0.12, 4.3],   [0, 0, 0], 35, 0],
  [7.2,  [0.0, 0.12, 4.25],  [0, 0, 0], 34, 0]
];
const camPosKeys = camStatic.map(k => [k[0], k[1]]);
const camTgtKeys = camStatic.map(k => [k[0], k[2]]);
const camFovKeys = camStatic.map(k => [k[0], k[3]]);
const camRollKeys = camStatic.map(k => [k[0], k[4]]);

const expKeys = [[0, 0.15], [0.25, 0.9], [0.5, 1.3], [0.72, 1.0], [2.0, 1.0], [4.4, 1.0], [4.52, 1.5], [4.82, 0.5], [5.3, 0.38], [5.7, 0.42], [7.2, 0.55]];
const flashKeys = [[0, 0.45], [0.12, 0], [0.3, 0], [0.42, 1], [0.75, 0], [2.02, 0], [2.14, 0.55], [2.45, 0], [4.46, 0], [4.56, 0.9], [4.95, 0], [5.68, 0], [5.8, 1], [6.3, 0], [7.2, 0]];
const ringMixKeys = [[0, 0], [0.4, 0], [0.72, 1], [7.2, 1]];
const openKeys = [[0, 0.02], [0.3, 0.9], [0.42, 1], [7.2, 1]];
const titleKeys = [[0, 0], [5.72, 0], [6.2, 1], [6.9, 1], [7.2, 0.55]];
const prismKeys = [[0, 0.2], [1, 0.5], [2.4, 1.0], [3.6, 1.8], [4.5, 0.95], [5.6, 0.5], [7.2, 0.35]];
const spreadKeys = [[0, 0], [2.05, 0], [2.35, 0.35], [2.9, 1], [7.2, 1]];
const phaseSpeedKeys = [[0, 0.6], [2.0, 0.8], [3.3, 1.2], [4.4, 2.4], [4.9, 0.35], [7.2, 0.25]];
const mAKeys = [[0, 0], [0.45, 0], [0.72, 1], [7.2, 1]];
const mBKeys = [[0, 0], [1.9, 0], [2.15, 1], [7.2, 1]];
const mCKeys = [[0, 0], [1.9, 0], [2.15, 1], [7.2, 1]];

const captions = [
  { t0: 0.12, t1: 0.86, en: 'WHEN AGENTS START ACTING', cn: '当智能体开始行动' },
  { t0: 0.96, t1: 2.0, en: 'TRUST CANNOT BE AN ASSUMPTION', cn: '信任，不能靠假设' },
  { t0: 2.12, t1: 3.22, en: 'AGENT TRUST STACK · V1', cn: 'ATS：四个零依赖的信任组件' },
  { t0: 3.34, t1: 4.44, en: 'SELF-HOSTED DIGITAL EMPLOYEES', cn: 'OMNI：自托管数字员工' },
  { t0: 4.56, t1: 5.64, en: 'ONE CONTINUOUS EVIDENCE CHAIN', cn: '一条可离线验证的证据链' },
  { t0: 5.8, t1: 6.7, en: 'TRUST, ENGINEERED', cn: '这不是魔法，这是工程' }
];

const cinema = document.getElementById('cinema');
const gateEl = document.getElementById('gate');
const gateTitle = document.getElementById('gateTitle');
const gateReady = document.getElementById('gateReady');
const gatePlay = document.getElementById('gatePlay');
const gateSkip = document.getElementById('gateSkip');
const titleStage = document.getElementById('titleStage');
const titleMain = document.getElementById('titleMain');
const cineBar = document.getElementById('cineBar');
const caption = document.getElementById('caption');
const capEn = document.getElementById('capEn');
const capCn = document.getElementById('capCn');
const fxCanvas = document.getElementById('fx');
const actEls = Array.from(document.querySelectorAll('.act'));
const filmChapter = document.getElementById('filmChapter');
const filmTime = document.getElementById('filmTime');

(function initGateTitle() {
  const words = [{ text: 'OMNI', cls: '' }, { text: '×', cls: 'thin' }, { text: 'ATS', cls: '' }];
  let idx = 0;
  words.forEach(w => {
    const wordEl = document.createElement('span');
    wordEl.className = 'g-word ' + w.cls;
    [...w.text].forEach(ch => {
      const s = document.createElement('span');
      s.className = 'g-char';
      s.textContent = ch;
      s.style.setProperty('--d', (0.18 + idx * 0.07) + 's');
      s.style.setProperty('--sd', `${(idx * 0.41) % 3.5}s`);
      wordEl.appendChild(s);
      idx++;
    });
    gateTitle.appendChild(wordEl);
  });
})();

(function initTitle() {
  const words = [{ text: 'OMNI', cls: '' }, { text: '×', cls: 'thin' }, { text: 'ATS', cls: '' }];
  let idx = 0;
  words.forEach(w => {
    const wordEl = document.createElement('span');
    wordEl.className = 't-word ' + w.cls;
    [...w.text].forEach(ch => {
      const s = document.createElement('span');
      s.className = 't-char';
      s.textContent = ch;
      s.style.transitionDelay = `${0.08 + idx * 0.06}s`;
      s.style.setProperty('--sd', `${(idx * 0.41) % 3.5}s`);
      wordEl.appendChild(s);
      idx++;
    });
    titleMain.appendChild(wordEl);
  });
})();

function setCaption(idx) {
  if (idx === curCap) return;
  curCap = idx;
  caption.classList.remove('show');
  clearTimeout(capTimer);
  if (idx === -1) return;
  capTimer = setTimeout(() => {
    capEn.textContent = captions[idx].en;
    capCn.textContent = captions[idx].cn;
    requestAnimationFrame(() => caption.classList.add('show'));
  }, 150);
}

function enterHome() {
  if (mode === 'home') return;
  stopAudio();
  mode = 'home';
  document.body.classList.remove('gate-active', 'film-active');
  document.body.classList.add('revealed');
  if (cinema) {
    cinema.classList.add('done');
    setTimeout(() => { if (cinema.parentNode) cinema.remove(); }, 1400);
  }
  fxCanvas.style.opacity = '0';
  clearTimeout(capTimer);
  caption.classList.remove('show');
}

function startFilm() {
  if (mode !== 'gate') return;
  startAudio();
  if (gateEl) gateEl.classList.add('leaving');
  if (cinema) cinema.classList.add('film');
  document.body.classList.remove('gate-active');
  document.body.classList.add('film-active');
  mode = 'film';
  filmStart = performance.now();
  phase = 0;
  titleShown = cinemaOpened = revealed = false;
  curCap = -1;
  caption.classList.remove('show');
  clearTimeout(capTimer);
}

if (gatePlay) gatePlay.addEventListener('click', startFilm);
if (gateSkip) gateSkip.addEventListener('click', () => { if (mode === 'gate') enterHome(); });
const skipIntroBtn = document.getElementById('skipIntro');
if (skipIntroBtn) skipIntroBtn.addEventListener('click', enterHome);
window.addEventListener('keydown', (e) => {
  if (mode === 'gate' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); startFilm(); }
  else if (mode === 'film' && e.key === 'Escape') { enterHome(); }
  else if (mode !== 'home' && (e.key === 'm' || e.key === 'M')) { toggleSound(); }
  else if (mode !== 'home' && (e.key === 'f' || e.key === 'F')) { toggleFullscreen(); }
});

const revealGate = () => { if (gateEl) gateEl.classList.add('in'); };
requestAnimationFrame(() => requestAnimationFrame(revealGate));
setTimeout(revealGate, 120);
setTimeout(() => {
  if (gateReady) { gateReady.classList.add('ready'); gateReady.innerHTML = '<i></i> 已就绪 · READY'; }
  if (gatePlay) gatePlay.classList.add('ready');
}, 1100);

function homeCam() {
  const w = window.innerWidth;
  if (w < 820) return { pos: [0, 0.0, 7.6], target: [0, -0.5, 0], fov: 40 };
  return { pos: [0.3, 0.12, 7.7], target: [-3.0, 0.04, 0], fov: 38 };
}
function sampleCam(t) {
  let pos = sampleKey(t, camPosKeys);
  let target = sampleKey(t, camTgtKeys);
  let fov = sampleKey(t, camFovKeys);
  let roll = sampleKey(t, camRollKeys);
  if (t > 6.2) {
    const p = clamp((t - 6.2) / (T - 6.2), 0, 1);
    const e = p * p * (3 - 2 * p);
    const hc = homeCam();
    pos = lerpArr(pos, hc.pos, e);
    target = lerpArr(target, hc.target, e);
    fov = lerp(fov, hc.fov, e);
    roll = lerp(roll, 0, e);
  }
  return { pos, target, fov, roll };
}

/* ============================================================
   FX Canvas：光尘 / 光缝 / 光轨 / 色散 / 光爆 / 碎片 / 扫光
============================================================ */
const fctx = fxCanvas.getContext('2d');
let fxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
let fw = 0, fh = 0;
const dustParts = [];
for (let i = 0; i < 180; i++) {
  dustParts.push({
    x: Math.random(), y: Math.random(), z: 0.2 + Math.random() * 0.8,
    r: 0.4 + Math.random() * 1.4, a: 0.08 + Math.random() * 0.4,
    vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006,
    ph: Math.random() * 6.283
  });
}
function resizeFX() {
  fxDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  fw = window.innerWidth; fh = window.innerHeight;
  fxCanvas.width = Math.floor(fw * fxDpr); fxCanvas.height = Math.floor(fh * fxDpr);
  fxCanvas.style.width = fw + 'px'; fxCanvas.style.height = fh + 'px';
}
resizeFX();

function drawDust(t, forceAlpha) {
  let alpha;
  if (forceAlpha !== undefined) alpha = forceAlpha;
  else if (t < 0.12) alpha = 0;
  else if (t < 0.9) alpha = (t - 0.12) / 0.78 * 0.55;
  else alpha = 0.55;
  if (alpha <= 0.001) return;
  const w = fw, h = fh;
  for (const p of dustParts) {
    const tw = 0.6 + 0.4 * Math.sin(t * 0.8 + p.ph);
    let px = ((p.x + t * p.vx * 20) % 1 + 1) % 1;
    let py = ((p.y + t * p.vy * 20) % 1 + 1) % 1;
    px += Math.sin(t * 0.16 + p.ph) * 0.02;
    py += Math.cos(t * 0.13 + p.ph) * 0.018;
    const x = px * w, y = py * h;
    const r = p.r * (0.6 + p.z * 1.0);
    const a = p.a * alpha * tw;
    if (a < 0.003) continue;
    fctx.beginPath(); fctx.arc(x, y, r, 0, 6.283);
    fctx.fillStyle = `rgba(232,236,246,${Math.min(a, 0.9)})`; fctx.fill();
  }
}
function drawSlitGlow(t) {
  const a = clamp(t / 0.32, 0, 1) * clamp((0.98 - t) / 0.35, 0, 1);
  if (a <= 0.001) return;
  const cx = fw / 2, cy = fh / 2, w = fw, h = fh, minS = Math.min(w, h);
  const g = fctx.createLinearGradient(cx - w * 0.5, cy, cx + w * 0.5, cy);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,252,245,${0.6 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
  fctx.fillStyle = g; fctx.fillRect(0, cy - 1.5, w, 3);
  const g2 = fctx.createRadialGradient(cx, cy, 0, cx, cy, minS * 0.55);
  g2.addColorStop(0, `rgba(255,250,240,${0.22 * a})`); g2.addColorStop(0.4, `rgba(200,210,230,${0.08 * a})`); g2.addColorStop(1, 'rgba(0,0,0,0)');
  fctx.fillStyle = g2; fctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 32; i++) {
    const seed = i * 13.37;
    const bx = (Math.sin(seed) * 0.5 + 0.5) * w;
    const prog = (t * 0.4 + seed * 0.01) % 1;
    const dir = i % 2 === 0 ? 1 : -1;
    const x = bx + Math.sin(t * 0.5 + seed) * 20;
    const y = cy + dir * prog * minS * 0.55;
    const aa = a * (1 - prog) * 0.55;
    fctx.beginPath(); fctx.arc(x, y, 0.8 + (i % 3) * 0.5, 0, 6.283);
    fctx.fillStyle = `rgba(240,244,255,${aa})`; fctx.fill();
  }
}
function drawLightRails(t) {
  const local = (t - 0.62) / 1.35;
  if (local < 0 || local > 1) return;
  const fadeIn = clamp(local * 3, 0, 1), fadeOut = clamp((1 - local) * 3, 0, 1);
  const a = Math.min(fadeIn, fadeOut);
  if (a <= 0.001) return;
  const cx = fw / 2, cy = fh / 2, minS = Math.min(fw, fh);
  for (let i = 0; i < 16; i++) {
    const seed = i * 7.13 + 1.7;
    const ang = (i / 16) * 6.283 + 0.4 + Math.sin(seed) * 0.3;
    const speed = 0.5 + (i % 4) * 0.25;
    const prog = ((t * speed * 0.35 + seed * 0.37) % 1 + 1) % 1;
    const dist = (1 - prog) * minS * 0.95;
    const xTail = cx + Math.cos(ang) * dist, yTail = cy + Math.sin(ang) * dist;
    const xHead = cx + Math.cos(ang) * (dist - 60 - (i % 3) * 40), yHead = cy + Math.sin(ang) * (dist - 60 - (i % 3) * 40);
    const alpha = a * (0.15 + 0.5 * Math.sin(Math.PI * prog)) * (0.4 + (i % 3) * 0.3);
    const grad = fctx.createLinearGradient(xTail, yTail, xHead, yHead);
    grad.addColorStop(0, 'rgba(255,255,255,0)'); grad.addColorStop(1, `rgba(255,250,240,${alpha})`);
    fctx.strokeStyle = grad; fctx.lineWidth = 0.8 + (i % 3) * 0.5;
    fctx.beginPath(); fctx.moveTo(xTail, yTail); fctx.lineTo(xHead, yHead); fctx.stroke();
  }
}
function drawPrismFan(t) {
  const local = (t - 2.85) / 2.65;
  if (local < 0 || local > 1) return;
  const a = Math.sin(Math.PI * local) * 0.62;
  if (a <= 0.001) return;
  const cx = fw / 2, cy = fh / 2, minS = Math.min(fw, fh);
  fctx.save(); fctx.translate(cx, cy); fctx.rotate(t * 0.15);
  for (let i = 0; i < 26; i++) {
    const ang = (i / 26) * 6.283;
    const len = minS * (0.36 + 0.5 * Math.abs(Math.sin(i * 1.7 + t * 0.4)));
    const chans = [[1, 0, 0, 0.008], [0, 1, 0, 0], [0, 0, 1, -0.008]];
    for (const [cr, cg, cb, da] of chans) {
      const a2 = ang + da;
      const grad = fctx.createLinearGradient(0, 0, Math.cos(a2) * len, Math.sin(a2) * len);
      grad.addColorStop(0, `rgba(${cr * 255},${cg * 255},${cb * 255},${a * 0.32})`); grad.addColorStop(1, 'rgba(0,0,0,0)');
      fctx.strokeStyle = grad; fctx.lineWidth = 1.1;
      fctx.beginPath(); fctx.moveTo(0, 0); fctx.lineTo(Math.cos(a2) * len, Math.sin(a2) * len); fctx.stroke();
    }
  }
  fctx.restore();
  const g = fctx.createRadialGradient(cx, cy, 0, cx, cy, minS * 0.22);
  g.addColorStop(0, `rgba(255,255,255,${a * 0.4})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  fctx.fillStyle = g; fctx.fillRect(0, 0, fw, fh);
}
function drawBurst(t, tPeak, intensity = 1) {
  const dt = t - tPeak;
  if (dt < 0) return;
  const decay = Math.exp(-dt * 3.2);
  if (decay < 0.006) return;
  const cx = fw / 2, cy = fh / 2, minS = Math.min(fw, fh), burst = decay * intensity;
  const g = fctx.createRadialGradient(cx, cy, 0, cx, cy, minS * 0.95);
  g.addColorStop(0, `rgba(255,255,255,${0.95 * burst})`);
  g.addColorStop(0.2, `rgba(225,232,246,${0.55 * burst})`);
  g.addColorStop(0.5, `rgba(180,195,230,${0.2 * burst})`);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  fctx.fillStyle = g; fctx.fillRect(0, 0, fw, fh);
  fctx.save(); fctx.translate(cx, cy);
  const rotA = 0.35 + t * 0.08;
  for (let i = 0; i < 48; i++) {
    const ang = (i / 48) * 6.283 + rotA;
    const baseLen = (i % 3 === 0 ? 1.0 : 0.55) * minS * (0.4 + ((i * 37) % 10) / 10 * 0.65);
    const len = baseLen * burst;
    const grad = fctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
    grad.addColorStop(0, `rgba(255,255,255,${0.55 * burst})`); grad.addColorStop(1, 'rgba(255,255,255,0)');
    fctx.strokeStyle = grad; fctx.lineWidth = 0.6 + (i % 4) * 0.3;
    fctx.beginPath(); fctx.moveTo(Math.cos(ang) * minS * 0.02, Math.sin(ang) * minS * 0.02); fctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len); fctx.stroke();
  }
  for (let k = 0; k < 4; k++) {
    const ang = k * Math.PI / 2 + rotA * 0.4;
    const len = minS * 1.1 * burst;
    const grad = fctx.createLinearGradient(0, 0, Math.cos(ang) * len, Math.sin(ang) * len);
    grad.addColorStop(0, `rgba(255,255,255,${0.8 * burst})`); grad.addColorStop(0.4, `rgba(210,222,246,${0.25 * burst})`); grad.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.strokeStyle = grad; fctx.lineWidth = 2.2;
    fctx.beginPath(); fctx.moveTo(0, 0); fctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len); fctx.stroke();
  }
  fctx.restore();
  const streakW = minS * (0.6 + 1.2 * (1 - decay)) * burst;
  const sg = fctx.createLinearGradient(cx - streakW, cy, cx + streakW, cy);
  sg.addColorStop(0, 'rgba(0,0,0,0)'); sg.addColorStop(0.5, `rgba(230,238,255,${0.75 * burst})`); sg.addColorStop(1, 'rgba(0,0,0,0)');
  fctx.fillStyle = sg; fctx.fillRect(cx - streakW, cy - 1.6, streakW * 2, 3.2);
}
function drawShards(t, tPeak) {
  const dt = t - tPeak;
  if (dt < 0 || dt > 2.5) return;
  const cx = fw / 2, cy = fh / 2, minS = Math.min(fw, fh);
  for (let i = 0; i < 72; i++) {
    const seed = i * 13.7;
    const ang = (i / 72) * 6.283 + Math.sin(seed) * 0.5;
    const speed = 0.25 + ((i * 29) % 10) / 10 * 0.75;
    const dist = dt * speed * minS * 0.9;
    const x = cx + Math.cos(ang) * dist, y = cy + Math.sin(ang) * dist;
    const a = Math.max(0, 1 - dt / 2.2) * (0.3 + ((i * 7) % 10) / 10 * 0.6);
    if (a < 0.01) continue;
    const size = 1 + ((i * 11) % 5) * 0.6;
    fctx.save(); fctx.translate(x, y); fctx.rotate(dt * 3 + seed);
    fctx.fillStyle = `rgba(240,244,255,${a})`; fctx.fillRect(-size, -size * 0.5, size * 2, size);
    fctx.restore();
  }
}
function drawSweep(t) {
  const p = (t - 5.8) / 1.35;
  if (p < 0 || p > 1) return;
  const e = 1 - Math.pow(1 - p, 3);
  const cy = fh / 2, gx = -fw * 0.4 + e * (fw * 1.6);
  fctx.save(); fctx.translate(gx, cy); fctx.rotate(-0.32);
  const g = fctx.createLinearGradient(-fw * 0.18, 0, fw * 0.18, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${0.26 * Math.sin(Math.PI * p)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
  fctx.fillStyle = g; fctx.fillRect(-fw * 0.18, -fh * 0.7, fw * 0.36, fh * 1.4);
  fctx.restore();
}
function drawTitleHalo(t) {
  const a = clamp((t - 5.7) / 0.5, 0, 1) * clamp((7.35 - t) / 0.6, 0, 1);
  if (a <= 0.001) return;
  const cx = fw / 2, cy = fh / 2, minS = Math.min(fw, fh);
  const g = fctx.createRadialGradient(cx, cy, 0, cx, cy, minS * 0.8);
  g.addColorStop(0, `rgba(200,208,225,${0.15 * a})`); g.addColorStop(0.5, `rgba(160,170,195,${0.06 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  fctx.fillStyle = g; fctx.fillRect(0, 0, fw, fh);
}
function renderFX(t) {
  fctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
  fctx.clearRect(0, 0, fw, fh);
  if (mode !== 'film') return;
  fctx.globalCompositeOperation = 'lighter';
  drawDust(t);
  if (t < 1.0) drawSlitGlow(t);
  if (t > 0.55 && t < 2.1) drawLightRails(t);
  if (t > 2.85 && t < 5.5) drawPrismFan(t);
  if (t > 0.1 && t < 1.0) drawBurst(t, 0.42, 0.85);
  if (t > 1.95 && t < 2.35) drawBurst(t, 2.06, 0.55);
  if (t > 4.42 && t < 5.1) drawBurst(t, 4.54, 0.85);
  if (t > 5.6 && t < 7.3) { drawBurst(t, 5.74, 1.0); drawShards(t, 5.74); }
  if (t > 5.8 && t < 7.15) drawSweep(t);
  if (t > 5.7 && t < 7.3) drawTitleHalo(t);
  fctx.globalCompositeOperation = 'source-over';
}

function renderGateFX(t) {
  fctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
  fctx.clearRect(0, 0, fw, fh);
  if (mode !== 'gate') return;
  fctx.globalCompositeOperation = 'lighter';
  drawDust(t + 10, 0.44 + 0.06 * Math.sin(t * 0.5));
  const gy = ((t * 14) % (fh + 320)) - 160;
  const g = fctx.createLinearGradient(0, gy - 90, 0, gy + 90);
  g.addColorStop(0, 'rgba(160,200,255,0)'); g.addColorStop(0.5, 'rgba(160,200,255,0.035)'); g.addColorStop(1, 'rgba(160,200,255,0)');
  fctx.fillStyle = g; fctx.fillRect(0, gy - 90, fw, 180);
  fctx.globalCompositeOperation = 'source-over';
}

/* ============================================================
   WebGL（影棚钛金属 Trust Core：环 + 玻璃板 + 卫星 + 棱镜核心）
============================================================ */
const glCanvas = document.getElementById('gl');
const gl = glCanvas.getContext('webgl', { antialias: false, alpha: false });
let glOK = !!gl;

const vertSrc = `attribute vec2 a_pos; void main(){ gl_Position = vec4(a_pos, 0.0, 1.0); }`;

const fragSrc = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec3 u_camPos;
uniform vec3 u_camTarget;
uniform float u_fov;
uniform float u_roll;
uniform float u_exposure;
uniform float u_flash;
uniform float u_ringMix;
uniform float u_open;
uniform float u_phase;
uniform float u_prism;
uniform float u_title;
uniform float u_spread;
uniform vec4 u_mask;
uniform vec3 u_tint;

mat2 rot(float a){ float s=sin(a), c=cos(a); return mat2(c,-s,s,c); }
float sdTorus(vec3 p, vec2 t){ vec2 q=vec2(length(p.xz)-t.x, p.y); return length(q)-t.y; }
float sdOcta(vec3 p, float s){ p=abs(p); return (p.x+p.y+p.z-s)*0.57735027; }
float sdRoundBox(vec3 p, vec3 b, float r){ vec3 q=abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0)-r; }

vec3 studioEnv(vec3 r){
  float top = smoothstep(-0.3, 0.9, r.y);
  vec3 base = mix(vec3(0.005,0.005,0.007), vec3(0.15,0.16,0.19), top);
  vec3 l1 = normalize(vec3(0.5,0.8,0.35));
  base += vec3(1.0,0.98,0.95) * pow(max(dot(r,l1),0.0), 12.0) * 1.15;
  vec3 l2 = normalize(vec3(-0.8,0.2,0.4));
  base += vec3(0.72,0.78,0.92) * pow(max(dot(r,l2),0.0), 24.0) * 0.6;
  vec3 l3 = normalize(vec3(0.1,-0.85,-0.2));
  base += vec3(0.22,0.18,0.15) * pow(max(dot(r,l3),0.0), 7.0) * 0.32;
  float a = atan(r.y, r.x);
  float strip = smoothstep(0.86, 1.0, sin(a*5.0 + r.z*2.0)) * smoothstep(-0.4, 0.5, r.y);
  base += vec3(0.75,0.8,0.92) * strip * 0.45;
  return base;
}

vec2 map(vec3 p){
  vec2 res = vec2(100.0, 0.0);
  float ph = u_phase;

  if(u_mask.x > 0.5){
    vec3 pa = p;
    pa.yz = rot(0.55 + 0.07*sin(ph*0.7)) * pa.yz;
    pa.xy = rot(0.25 + ph*0.14) * pa.xy;
    float dA = sdTorus(pa, vec2(0.95 + 0.015*sin(ph*1.4), 0.07));
    if(dA < res.x) res = vec2(dA, 1.0);

    vec3 pb = p;
    pb.yz = rot(-0.72) * pb.yz;
    pb.xz = rot(ph*0.2) * pb.xz;
    float dB = sdTorus(pb, vec2(0.68, 0.026));
    if(dB < res.x) res = vec2(dB, 1.0);

    vec3 pc = p;
    pc.yz = rot(0.16) * pc.yz;
    float rC = length(pc.xz);
    float angC = atan(pc.z, pc.x);
    float thickC = 0.014 + 0.011*(0.5+0.5*sin(angC*92.0 + ph*0.5));
    float dC = length(vec2(rC - 1.42, pc.y)) - thickC;
    if(dC < res.x) res = vec2(dC, 1.0);

    float sec = 6.2831853 / 12.0;
    float r = length(p.xz);
    float a = mod(atan(p.z, p.x) + ph*0.22, sec) - sec*0.5;
    vec3 bp = vec3(cos(a)*r, p.y, sin(a)*r);
    vec3 bc = bp - vec3(1.2, 0.0, 0.0);
    bc.xz = rot(0.52) * bc.xz;
    float dBlade = length(max(abs(bc) - vec3(0.15, 0.008, 0.028), 0.0)) - 0.006;
    if(dBlade < res.x) res = vec2(dBlade, 1.0);

    vec3 pe = p;
    pe.xz = rot(ph*0.35) * pe.xz;
    pe.yz = rot(ph*0.22) * pe.yz;
    float dE = sdOcta(pe, 0.18 + 0.012*sin(ph*2.0));
    if(dE < res.x) res = vec2(dE, 4.0);
  }

  if(u_mask.y > 0.5){
    float sp = mix(0.32, 1.0, u_spread);
    for(int i=0;i<4;i++){
      float fi = float(i);
      float ang = fi*1.5708 + ph*0.12;
      vec3 c = vec3(cos(ang)*1.78*sp, sin(ang*1.7+fi)*0.34*sp, sin(ang)*1.78*sp);
      vec3 lp = p - c;
      lp.xz = rot(-ang + 1.1) * lp.xz;
      lp.yz = rot(0.35) * lp.yz;
      float d = sdRoundBox(lp, vec3(0.20, 0.30, 0.014), 0.01);
      if(d < res.x) res = vec2(d, 2.0);
    }
  }

  if(u_mask.z > 0.5){
    float sp = mix(0.4, 1.0, u_spread);
    for(int i=0;i<5;i++){
      float fi = float(i);
      float ang = fi*1.2566 + ph*0.3;
      float rr = (1.55 + sin(fi*2.1)*0.25) * sp;
      vec3 c = vec3(cos(ang)*rr, sin(fi*1.7 + ph*0.5)*0.5*sp, sin(ang)*rr);
      float d = length(p - c) - (0.028 + 0.012*sin(fi*1.3));
      if(d < res.x) res = vec2(d, 1.0);
    }
  }

  return res;
}
float mapD(vec3 p){ return map(p).x; }
vec3 calcNormal(vec3 p){
  vec2 e = vec2(0.0014, 0.0);
  return normalize(vec3(
    mapD(p+e.xyy)-mapD(p-e.xyy),
    mapD(p+e.yxy)-mapD(p-e.yxy),
    mapD(p+e.yyx)-mapD(p-e.yyx)
  ));
}
vec3 shadeHit(vec3 p, vec3 n, vec3 v, float mat){
  float fres = pow(1.0 - max(dot(n,v),0.0), 4.0);
  vec3 r = reflect(-v, n);
  if(mat > 3.5){
    vec3 cr = studioEnv(refract(-v, n, 0.64));
    vec3 cg = studioEnv(refract(-v, n, 0.70));
    vec3 cb = studioEnv(refract(-v, n, 0.76));
    vec3 col = vec3(cr.r, cg.g, cb.b) * 1.55;
    col += vec3(0.85,0.92,1.0) * fres * 1.4;
    col += vec3(0.95) * pow(max(dot(r, normalize(vec3(0.5,0.75,0.4))),0.0), 30.0);
    return col;
  }
  if(mat > 1.5){
    vec3 env = studioEnv(r);
    vec3 col = env * (0.14 + fres*0.85);
    col += vec3(0.6,0.66,0.78) * fres * 0.55;
    col += vec3(0.9) * pow(max(dot(r, normalize(vec3(0.5,0.8,0.4))),0.0), 28.0) * 0.65;
    return col;
  }
  float brush = 0.5 + 0.5*sin(atan(p.y,p.x)*190.0 + p.z*9.0);
  vec3 base = u_tint;
  vec3 env = studioEnv(r);
  vec3 metal = env * mix(base*0.82, base*1.18, brush);
  float disp = fres * (0.35 + 0.5*u_prism);
  metal.r *= 1.0 + disp*0.16;
  metal.g *= 1.0 + disp*0.03;
  metal.b *= 1.0 - disp*0.09;
  metal += vec3(0.82,0.88,1.0) * fres * 0.28;
  metal += vec3(1.0) * pow(max(dot(r, normalize(vec3(0.55,0.78,0.42))),0.0), 44.0) * 0.95;
  return metal;
}
vec3 ringScene(vec2 uv){
  vec3 ro = u_camPos;
  vec3 ww = normalize(u_camTarget - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0,1.0,0.0)));
  vec3 vv = cross(ww, uu);
  float cr = cos(u_roll), sr = sin(u_roll);
  vec3 u2 = uu*cr + vv*sr;
  vec3 v2 = -uu*sr + vv*cr;
  float fl = 0.5 / tan(radians(u_fov)*0.5);
  vec3 rd = normalize(uv.x*u2 + uv.y*v2 + fl*ww);
  float t = 0.0;
  bool hit = false;
  float mat = 0.0;
  vec3 p = ro;
  for(int i=0;i<68;i++){
    p = ro + rd*t;
    vec2 h = map(p);
    if(h.x < 0.0015){ hit = true; mat = h.y; break; }
    t += h.x * 0.68;
    if(t > 12.0) break;
  }
  if(hit){
    vec3 n = calcNormal(p);
    vec3 v = normalize(ro - p);
    return shadeHit(p, n, v, mat);
  }
  vec2 c = gl_FragCoord.xy / u_res;
  float vig = smoothstep(1.15, 0.12, length(c - vec2(0.5,0.5)));
  vec3 col = vec3(0.006,0.006,0.008) * vig;
  float beam = pow(max(0.0, 1.0 - abs(uv.x*1.35)), 3.0) * 0.022;
  col += vec3(0.55,0.6,0.7) * beam;
  float topGlow = smoothstep(0.8, 0.0, length(c - vec2(0.5,-0.25))) * 0.045;
  col += vec3(0.7,0.75,0.85) * topGlow;
  return col;
}
vec3 macroScene(vec2 uv){
  vec2 p = uv;
  vec3 col = vec3(0.005,0.005,0.007);
  vec2 q = rot(0.24) * p;
  float lines = sin((q.y*0.8 + q.x*0.14)*820.0 + sin(q.x*2.6)*1.2);
  float brush = pow(lines*0.5+0.5, 2.6) * 0.085;
  col += vec3(0.44,0.46,0.52) * brush;
  float band = smoothstep(0.6, -0.65, q.y + q.x*0.22);
  col += vec3(0.11,0.115,0.13) * band;
  float hiPos = -0.12 + sin(u_time*0.4)*0.05;
  float hi = smoothstep(0.085, 0.0, abs(q.y - hiPos + q.x*0.35));
  col += vec3(0.95,0.97,1.0) * hi * 0.55;
  float slitW = mix(0.004, 0.14, u_open);
  float slit = smoothstep(slitW, slitW*0.12, abs(p.y + 0.015*sin(p.x*2.4)));
  float slitGlow = exp(-abs(p.y)*mix(20.0, 4.5, u_open)) * mix(0.9, 1.8, u_open);
  col += vec3(1.0,0.985,0.95) * slit * mix(1.4, 2.8, u_open);
  col += vec3(0.76,0.82,0.93) * slitGlow * 0.3 * u_open;
  float edge = smoothstep(0.02, 0.0, abs(p.y - hiPos + p.x*0.35));
  col.r += edge*0.1; col.g += edge*0.03; col.b += edge*0.07;
  col *= 1.0 - dot(p,p)*0.55;
  return col;
}
void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5*u_res) / min(u_res.x, u_res.y);
  vec3 col;
  if(u_ringMix < 0.001) col = macroScene(uv);
  else if(u_ringMix > 0.999) col = ringScene(uv);
  else col = mix(macroScene(uv), ringScene(uv), smoothstep(0.0, 1.0, u_ringMix));
  col *= u_exposure;
  if(u_title > 0.001){
    vec2 tc = (gl_FragCoord.xy/u_res - 0.5) * vec2(u_res.x/u_res.y, 1.0);
    float halo = exp(-dot(tc,tc)*3.4);
    col = col*(1.0 - 0.5*u_title) + vec3(0.55,0.58,0.64)*halo*0.20*u_title;
  }
  vec2 cc = gl_FragCoord.xy/u_res - 0.5;
  float fhalo = exp(-dot(cc,cc)*6.0);
  col += vec3(0.96,0.97,1.0) * u_flash * (0.85 + 0.35*fhalo);
  col *= 1.0 - dot(cc,cc)*0.55;
  float grain = fract(sin(dot(gl_FragCoord.xy + u_time*60.0, vec2(12.9898,78.233))) * 43758.5453);
  col += (grain - 0.5) * 0.014;
  col = pow(max(col, 0.0), vec3(0.95));
  gl_FragColor = vec4(col, 1.0);
}
`;

let U = {};
if (glOK) {
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertSrc));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragSrc));
  gl.linkProgram(prog);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const locPos = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(locPos);
  gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
  ['u_res', 'u_time', 'u_camPos', 'u_camTarget', 'u_fov', 'u_roll', 'u_exposure', 'u_flash', 'u_ringMix', 'u_open', 'u_phase', 'u_prism', 'u_title', 'u_spread', 'u_mask', 'u_tint'].forEach(n => { U[n] = gl.getUniformLocation(prog, n); });
} else {
  document.getElementById('gl').style.display = 'none';
  document.body.classList.add('no-webgl');
}
function resizeGL() {
  if (!gl) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
  glCanvas.width = Math.floor(window.innerWidth * dpr);
  glCanvas.height = Math.floor(window.innerHeight * dpr);
  gl.viewport(0, 0, glCanvas.width, glCanvas.height);
}
resizeGL();

/* ============================================================
   状态与主循环
============================================================ */
const state = {
  exposure: 0, flash: 0, ringMix: 0, open: 0.02, prism: 0.1, title: 0, spread: 0,
  mA: 0, mB: 0, mC: 0, camPos: [0.55, 0.18, 3.4], camTarget: [0, 0, 0], fov: 36, roll: 0.02
};

function updateGate(t, dt) {
  state.exposure = 0.62;
  state.flash = 0;
  state.ringMix = 1;
  state.open = 1;
  state.title = 0;
  state.prism = 0.35;
  state.spread = 1;
  state.mA = 1; state.mB = 1; state.mC = 1;
  phase += dt * 0.26;
  const px = (smoothPointer.x - 0.5) * 0.5;
  const py = (smoothPointer.y - 0.5) * 0.3;
  state.camPos = [Math.sin(t * 0.11) * 1.5 + px * 0.6, 0.34 + Math.sin(t * 0.085) * 0.22 + py * 0.4, 3.65 + Math.cos(t * 0.095) * 0.35];
  state.camTarget = [0.15, 0.02, 0];
  state.fov = 38;
  state.roll = Math.sin(t * 0.06) * 0.04;
}

function updateFilm(t, now, dt) {
  state.exposure = sampleKey(t, expKeys);
  state.flash = sampleKey(t, flashKeys);
  state.ringMix = sampleKey(t, ringMixKeys);
  state.open = sampleKey(t, openKeys);
  state.title = sampleKey(t, titleKeys);
  state.prism = sampleKey(t, prismKeys);
  state.spread = sampleKey(t, spreadKeys);
  state.mA = sampleKey(t, mAKeys);
  state.mB = sampleKey(t, mBKeys);
  state.mC = sampleKey(t, mCKeys);
  phase += dt * sampleKey(t, phaseSpeedKeys);

  const cam = sampleCam(t);
  state.camPos = cam.pos; state.camTarget = cam.target; state.fov = cam.fov; state.roll = cam.roll;

  cineBar.style.width = (Math.min(t / T, 1) * 100) + '%';
  if (filmChapter) {
    const ch = t < 0.9 ? 'PROLOGUE' : t < 2.05 ? '01 — PROBLEM' : t < 3.28 ? '02 — ATS' : t < 4.5 ? '03 — OMNI' : t < 5.72 ? '04 — EVIDENCE CHAIN' : '05 — TITLE';
    if (filmChapter.textContent !== ch) filmChapter.textContent = ch;
  }
  if (filmTime) filmTime.textContent = '00:' + String(Math.min(7, Math.floor(t))).padStart(2, '0') + ' / 00:07';

  for (const a of actEls) {
    const ta = parseFloat(a.dataset.a), tb = parseFloat(a.dataset.b);
    a.classList.toggle('show', t >= ta && t < tb);
  }

  let capIdx = -1;
  for (let i = 0; i < captions.length; i++) {
    if (t >= captions[i].t0 && t <= captions[i].t1) { capIdx = i; break; }
  }
  setCaption(capIdx);

  if (t > 5.74 && !titleShown) { titleStage.classList.add('show'); titleShown = true; }
  if (t > 6.45 && !cinemaOpened) { cinema.classList.add('open'); cinemaOpened = true; }
  if (t > 6.64 && !revealed) { document.body.classList.add('revealed'); revealed = true; }

  if (t >= T) enterHome();
}

function updateHome(now, dt) {
  const hc = homeCam();
  const vh = window.innerHeight;
  const fade = clamp(1 - window.scrollY / (vh * 1.1), 0, 1);
  const k = clamp(dt * 4.2, 0, 0.12);
  state.exposure += (0.62 * fade - state.exposure) * k;
  state.flash += (0 - state.flash) * k;
  state.ringMix += (1 - state.ringMix) * k;
  state.open += (1 - state.open) * k;
  state.prism += (0.35 - state.prism) * k;
  state.title += (0 - state.title) * k;
  state.spread += (1 - state.spread) * k;
  state.mA += (1 - state.mA) * k;
  state.mB += (0 - state.mB) * k;
  state.mC += (1 - state.mC) * k;
  const px = (smoothPointer.x - 0.5) * 0.3;
  const py = (smoothPointer.y - 0.5) * 0.2;
  state.camPos = lerpArr(state.camPos, [hc.pos[0] + px, hc.pos[1] + py, hc.pos[2]], k);
  state.camTarget = lerpArr(state.camTarget, hc.target, k);
  state.fov = lerp(state.fov, hc.fov, k);
  state.roll = lerp(state.roll, 0, k);
  phase += dt * 0.16;
  tintCur[0] += (tintTarget[0] - tintCur[0]) * 0.05;
  tintCur[1] += (tintTarget[1] - tintCur[1]) * 0.05;
  tintCur[2] += (tintTarget[2] - tintCur[2]) * 0.05;
}

let homeCleared = false;
const hPin = document.getElementById('hPin');
const hTrack = document.getElementById('hTrack');
const hCards = hTrack ? hTrack.querySelectorAll('.h-card') : [];
let hTarget = 0, hCurrent = 0;
const heroTitleEl = document.getElementById('heroTitle');
const nav = document.getElementById('nav');
const pageBar = document.getElementById('pageBar');
const galBtns = Array.from(document.querySelectorAll('.gal-btn'));
const SECTION_IDS = ['problem', 'ats', 'omni', 'omni-demo', 'primitives', 'playground', 'chain', 'verification', 'honest', 'cta'];
const toTopEl = document.getElementById('toTop');
const toTopRing = document.getElementById('toTopRing');

function updateScrollDriven(dt) {
  const dtc = Math.min(dt, 0.1);
  const ky = 1 - Math.pow(0.88, dtc * 60);
  currentY += (targetY - currentY) * ky;
  if (Math.abs(targetY - currentY) > 0.3) window.scrollTo(0, currentY);
  const y = window.scrollY, vh = window.innerHeight;
  const prog = clamp(y / Math.max(maxScroll(), 1), 0, 1);
  if (pageBar) pageBar.style.width = (prog * 100) + '%';
  if (toTopEl) {
    toTopEl.classList.toggle('show', y > vh * 1.1);
    if (toTopRing) toTopRing.style.strokeDashoffset = String(119.4 * (1 - prog));
  }

  if (heroTitleEl) {
    const p = clamp(y / vh, 0, 1);
    heroTitleEl.style.transform = `translateY(${-p * 110}px)`;
    heroTitleEl.style.opacity = 1 - p * 1.2;
    heroTitleEl.style.filter = `blur(${p * 6}px)`;
  }
  nav.classList.toggle('shrink', y > 60);

  if (hPin && hTrack && hCards.length) {
    const rect = hPin.getBoundingClientRect();
    const hp = clamp(-rect.top / Math.max(hPin.offsetHeight - vh, 1), 0, 1);
    const maxShift = Math.max(hTrack.scrollWidth - window.innerWidth + 64, 0);
    hTarget = -hp * maxShift;
    hCurrent += (hTarget - hCurrent) * (1 - Math.pow(0.91, dtc * 60));
    hTrack.style.transform = `translate3d(${hCurrent}px, 0, 0)`;
    hCards.forEach((card, i) => {
      card.style.setProperty('--rot', (hp * 180 + i * 25) + 'deg');
      const r = card.getBoundingClientRect();
      const center = r.left + card.offsetWidth / 2;
      const off = (center - vh * 1.333) / window.innerWidth;
      if (card.matches(':hover')) return;
      card.style.transform = `rotateY(${clamp(-off * 8, -8, 8)}deg)`;
    });
    if (galBtns.length) {
      let best = 0, bd = Infinity;
      hCards.forEach((c, i) => {
        const center = c.offsetLeft + c.offsetWidth / 2 + hCurrent;
        const d = Math.abs(center - window.innerWidth / 2);
        if (d < bd) { bd = d; best = i; }
      });
      galBtns.forEach((b, i) => b.classList.toggle('active', i === best));
    }
  }

  SECTION_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    const active = r.top < vh * 0.55 && r.bottom > vh * 0.45;
    document.querySelectorAll(`[data-sec="${id}"]`).forEach(link => {
      if (link.classList.contains('nav-links') || link.closest('.nav-links')) return;
      link.classList.toggle('active', active);
    });
    const nl = document.querySelector(`.nav-links a[data-sec="${id}"]`);
    if (nl) nl.classList.toggle('active', active);
  });
  const heroLink = document.querySelector('.sec-nav a[data-sec="hero"]');
  if (heroLink) heroLink.classList.toggle('active', y < vh * 0.4);
}

function drawGL(now) {
  if (!glOK) return;
  gl.uniform2f(U.u_res, glCanvas.width, glCanvas.height);
  gl.uniform1f(U.u_time, now * 0.001);
  gl.uniform3f(U.u_camPos, state.camPos[0], state.camPos[1], state.camPos[2]);
  gl.uniform3f(U.u_camTarget, state.camTarget[0], state.camTarget[1], state.camTarget[2]);
  gl.uniform1f(U.u_fov, state.fov);
  gl.uniform1f(U.u_roll, state.roll);
  gl.uniform1f(U.u_exposure, state.exposure);
  gl.uniform1f(U.u_flash, state.flash);
  gl.uniform1f(U.u_ringMix, state.ringMix);
  gl.uniform1f(U.u_open, state.open);
  gl.uniform1f(U.u_phase, phase);
  gl.uniform1f(U.u_prism, state.prism);
  gl.uniform1f(U.u_title, state.title);
  gl.uniform1f(U.u_spread, state.spread);
  gl.uniform4f(U.u_mask, state.mA, state.mB, state.mC, 0);
  gl.uniform3f(U.u_tint, tintCur[0], tintCur[1], tintCur[2]);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

let paused = false;
function loop(now) {
  const rawDt = (now - lastNow) / 1000;
  const dt = Math.min(rawDt, 0.05);
  lastNow = now;
  if (paused) { requestAnimationFrame(loop); return; }
  smoothPointer.x += (pointer.x - smoothPointer.x) * 0.06;
  smoothPointer.y += (pointer.y - smoothPointer.y) * 0.06;
  if (mode === 'gate') {
    const gt = (now - gateStart) / 1000;
    updateGate(gt, dt);
    renderGateFX(gt);
    homeCleared = false;
    drawGL(now);
  } else if (mode === 'film') {
    const t = (now - filmStart) / 1000;
    updateFilm(t, now, dt);
    renderFX(t);
    homeCleared = false;
    drawGL(now);
  } else {
    updateScrollDriven(Math.min(rawDt, 0.4));
    updateHome(now, dt);
    if (state.exposure < 0.004) {
      if (!homeCleared) {
        if (glOK) { gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); }
        homeCleared = true;
      }
    } else {
      homeCleared = false;
      drawGL(now);
    }
  }
  requestAnimationFrame(loop);
}

/* 调试/截图钩子：暂停循环并确定性渲染任意时间点；正常浏览不受影响 */
window.__site = {
  pause() { paused = true; },
  resume() { paused = false; },
  gateAt(t) {
    paused = true;
    window.scrollTo(0, 0);
    document.body.classList.remove('revealed', 'film-active');
    document.body.classList.add('gate-active');
    if (cinema) cinema.classList.remove('film', 'done', 'open');
    if (gateEl) { gateEl.classList.remove('leaving'); gateEl.classList.add('in'); }
    mode = 'gate';
    updateGate(t, 0);
    renderGateFX(t);
    drawGL(performance.now());
  },
  filmAt(t) {
    paused = true;
    if (cinema) { cinema.classList.add('film'); cinema.classList.remove('done'); }
    document.body.classList.remove('gate-active');
    document.body.classList.add('film-active');
    if (gateEl) gateEl.classList.add('leaving');
    mode = 'film';
    filmStart = performance.now() - t * 1000;
    phase = t * 1.2;
    titleShown = cinemaOpened = revealed = false;
    if (titleStage) titleStage.classList.remove('show');
    if (cinema) cinema.classList.remove('open');
    document.body.classList.remove('revealed');
    actEls.forEach(a => a.classList.remove('show'));
    updateFilm(t, performance.now(), 0);
    renderFX(t);
    drawGL(performance.now());
  },
  finishIntro() {
    paused = true;
    if (mode === 'gate') { if (gateEl) gateEl.classList.add('leaving'); if (cinema) cinema.classList.add('film'); }
    enterHome();
  },
  pageAt(y) {
    paused = true;
    targetY = y; currentY = y;
    window.scrollTo(0, y);
    for (let i = 0; i < 90; i++) updateScrollDriven(0.016);
    updateHome(performance.now(), 0.016);
    drawGL(performance.now());
  },
  audioInfo() { return { supported: audioSupported(), state: audioCtx ? audioCtx.state : 'none', soundOn }; }
};
requestAnimationFrame(loop);

window.addEventListener('resize', () => {
  resizeGL();
  resizeFX();
  targetY = clamp(targetY, 0, maxScroll());
});

/* ============================================================
   滚动揭示与数字
============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in-view');
    // also reveal descendants that carry data-count even if the observed element is the container
    const countEls = [];
    if (entry.target.matches && entry.target.matches('[data-count]')) countEls.push(entry.target);
    if (entry.target.querySelectorAll) {
      entry.target.querySelectorAll('[data-count]').forEach(el => countEls.push(el));
    }
    countEls.forEach(el => {
      if (el.dataset.done) return;
      el.dataset.done = '1';
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimal || '0', 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1400, t0 = performance.now();
      function step(now) {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 4);
        const val = target * e;
        el.textContent = val.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
    io.unobserve(entry.target);
  });
}, { threshold: 0.16 });
document.querySelectorAll('.fade-up, .reveal-mask, .spec-item, .b-card, .sp-item, .plate').forEach(el => io.observe(el));

document.querySelectorAll('.btn-mag').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const r = btn.getBoundingClientRect();
    btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
});

document.querySelectorAll('.b-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty('--mx', px * 100 + '%');
    card.style.setProperty('--my', py * 100 + '%');
    card.style.transform = `rotateY(${(px - 0.5) * 9}deg) rotateX(${-(py - 0.5) * 9}deg) translateZ(10px)`;
  });
  card.addEventListener('mouseleave', () => { card.style.transform = ''; });
});


/* ============================================================
   结尾名片：逐字银色姓名 / 翻牌数字 / 签名笔画 / 粒子光场
============================================================ */
(function initEndCard() {
  const plate = document.getElementById('plate');
  const nameEl = document.getElementById('plateName');
  const dyEl = document.getElementById('plateDouyin');
  const copyBtn = document.getElementById('copyDouyin');
  if (nameEl) {
    [...'Aether_J'].forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'p-char' + (ch === '_' ? ' p-under' : '');
      s.textContent = ch;
      s.style.setProperty('--d', (0.08 + i * 0.05) + 's');
      nameEl.appendChild(s);
    });
  }
  if (dyEl) {
    [...'78360838791'].forEach((d, i) => {
      const s = document.createElement('span');
      s.className = 'p-digit';
      s.textContent = d;
      s.style.setProperty('--d', (0.32 + i * 0.05) + 's');
      dyEl.appendChild(s);
    });
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const num = '78360838791';
      let ok = false;
      try { await navigator.clipboard.writeText(num); ok = true; } catch (e) {}
      if (!ok) {
        try {
          const ta = document.createElement('textarea');
          ta.value = num; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          ok = document.execCommand('copy');
          document.body.removeChild(ta);
        } catch (e) {}
      }
      copyBtn.classList.add('copied');
      copyBtn.textContent = ok ? '已复制 ✓' : '78360838791';
      setTimeout(() => { copyBtn.classList.remove('copied'); copyBtn.textContent = '复制'; }, 1600);
    });
  }
  document.querySelectorAll('.repo-chips a').forEach((a, i) => a.style.setProperty('--idx', i));

  const canvas = document.getElementById('creditCanvas');
  const cta = document.getElementById('cta');
  if (!canvas || !cta) return;
  const cctx = canvas.getContext('2d');
  let CW = 0, CH = 0;
  const parts = [];
  for (let i = 0; i < 90; i++) {
    parts.push({
      x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.85,
      r: 0.5 + Math.random() * 1.7, a: 0.12 + Math.random() * 0.5,
      vy: 0.02 + Math.random() * 0.06, vx: (Math.random() - 0.5) * 0.03,
      ph: Math.random() * 6.283, kind: i % 9 === 0 ? 2 : (i % 4 === 0 ? 1 : 0)
    });
  }
  function resizeCredit() {
    const r = cta.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
    CW = Math.max(r.width, 1); CH = Math.max(r.height, 1);
    canvas.width = Math.floor(CW * dpr); canvas.height = Math.floor(CH * dpr);
    cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCredit();
  window.addEventListener('resize', resizeCredit);
  let running = false, lastT = 0, vis = false;
  function frame(now) {
    if (!vis) { running = false; return; }
    const dt = Math.min((now - (lastT || now)) / 1000, 0.06); lastT = now;
    cctx.clearRect(0, 0, CW, CH);
    cctx.globalCompositeOperation = 'lighter';
    for (const p of parts) {
      p.y -= p.vy * dt * 3.0;
      p.x += p.vx * dt * 3.0;
      if (p.y < -0.04) { p.y = 1.04; p.x = Math.random(); }
      if (p.x < -0.05) p.x = 1.05;
      if (p.x > 1.05) p.x = -0.05;
      const tw = 0.55 + 0.45 * Math.sin(now * 0.001 * (0.5 + p.z * 0.6) + p.ph);
      const a = p.a * (0.4 + 0.6 * p.z) * tw;
      const x = p.x * CW + Math.sin(now * 0.0004 + p.ph) * 8;
      const y = p.y * CH;
      if (p.kind === 2) {
        const g = cctx.createRadialGradient(x, y, 0, x, y, p.r * 8);
        g.addColorStop(0, `rgba(205,236,255,${a * 0.9})`); g.addColorStop(0.35, `rgba(160,210,255,${a * 0.3})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        cctx.fillStyle = g; cctx.fillRect(x - p.r * 8, y - p.r * 8, p.r * 16, p.r * 16);
      } else {
        cctx.fillStyle = p.kind === 1 ? `rgba(255,220,170,${a})` : `rgba(220,232,250,${a})`;
        cctx.beginPath(); cctx.arc(x, y, p.r * (0.5 + p.z * 0.7), 0, 6.283); cctx.fill();
      }
    }
    const bx = ((now * 0.00006) % 1.4 - 0.2) * CW;
    const g2 = cctx.createLinearGradient(bx - 140, 0, bx + 140, CH * 0.5);
    g2.addColorStop(0, 'rgba(255,255,255,0)'); g2.addColorStop(0.5, 'rgba(190,220,255,0.05)'); g2.addColorStop(1, 'rgba(255,255,255,0)');
    cctx.fillStyle = g2; cctx.fillRect(0, 0, CW, CH);
    cctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => {
      es.forEach(e => {
        vis = e.isIntersecting;
        if (vis && !running) { running = true; lastT = 0; requestAnimationFrame(frame); }
      });
    }, { threshold: 0.04 }).observe(cta);
  } else {
    vis = true; running = true; requestAnimationFrame(frame);
  }
})();


/* ============================================================
   v3 交互：光标 / 回到顶部 / 打字机 / 声音 / 全屏 / 样本切换
   / 真实界面 / 试闸门 / 验证实验台
============================================================ */
(function initToTop() {
  const btn = document.getElementById('toTop');
  if (!btn) return;
  btn.addEventListener('click', () => { if (mode === 'home') targetY = 0; });
})();

/* ---------- 合成片头音效（Web Audio，无外部素材） ---------- */
let audioCtx = null, masterGain = null, soundOn = true;
function audioSupported() { return !!(window.AudioContext || window.webkitAudioContext); }
function ensureAudio() {
  if (!audioSupported()) return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}
function updateSoundUI() {
  const label = soundOn ? '♪ 声音 开' : '♪ 声音 关';
  ['soundGate', 'soundFilm'].forEach(id => {
    const b = document.getElementById(id);
    if (b) { b.textContent = label; b.setAttribute('aria-pressed', soundOn ? 'true' : 'false'); }
  });
}
function toggleSound() {
  soundOn = !soundOn;
  updateSoundUI();
  if (!audioSupported()) return;
  if (soundOn && mode === 'film' && !audioCtx) { startAudio(); return; }
  if (masterGain && audioCtx) {
    const t = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(t);
    masterGain.gain.setTargetAtTime(soundOn ? 0.48 : 0.0001, t, 0.08);
  }
}
function startAudio() {
  if (!soundOn) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.03;
  masterGain.gain.cancelScheduledValues(ctx.currentTime);
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  masterGain.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 0.28);
  // pad
  const padGain = ctx.createGain();
  padGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  padGain.gain.linearRampToValueAtTime(0.5, t0 + 1.0);
  padGain.gain.setValueAtTime(0.5, t0 + 5.9);
  padGain.gain.linearRampToValueAtTime(0.0001, t0 + 7.2);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 540; lp.Q.value = 0.6;
  padGain.connect(lp); lp.connect(masterGain);
  const padFreqs = [55, 82.4, 110, 164.8, 220, 329.6];
  padFreqs.forEach((f, i) => {
    const o = ctx.createOscillator();
    o.type = i < 2 ? 'sine' : 'triangle';
    o.frequency.value = f * (1 + (i % 2 ? 0.003 : -0.002));
    const g = ctx.createGain(); g.gain.value = [0.5, 0.32, 0.26, 0.2, 0.14, 0.1][i];
    o.connect(g); g.connect(padGain); o.start(t0); o.stop(t0 + 7.3);
  });
  // sub
  const sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = 36;
  const sg = ctx.createGain();
  sg.gain.setValueAtTime(0.0001, ctx.currentTime);
  sg.gain.linearRampToValueAtTime(0.32, t0 + 0.5);
  sg.gain.setValueAtTime(0.32, t0 + 6.6);
  sg.gain.linearRampToValueAtTime(0.0001, t0 + 7.3);
  sub.connect(sg); sg.connect(masterGain); sub.start(t0); sub.stop(t0 + 7.4);
  // impacts
  [0.42, 2.06, 4.54, 5.74].forEach((tt, idx) => {
    const dur = 1.4;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const x = i / ctx.sampleRate;
      data[i] = Math.sin(2 * Math.PI * (110 * Math.exp(-x * 6) + 38) * x) * Math.exp(-x * 3.2) * (idx === 3 ? 1 : 0.75);
    }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const ig = ctx.createGain(); ig.gain.value = idx === 3 ? 0.55 : 0.4;
    src.connect(ig); ig.connect(masterGain); src.start(t0 + tt);
  });
  // risers / whooshes
  [0.55, 1.4, 3.0, 4.4, 5.55].forEach((tt, idx) => {
    const dur = 0.9;
    const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const x = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(x, 2.4) * 0.5;
    }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 340 + idx * 140; bp.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = 0.15;
    src.connect(bp); bp.connect(g); g.connect(masterGain); src.start(t0 + tt);
  });
  // title chimes
  [880, 1318.5, 1760, 2637].forEach((f, i) => {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const g = ctx.createGain(); const st = t0 + 5.78 + i * 0.06;
    g.gain.setValueAtTime(0.0001, st);
    g.gain.exponentialRampToValueAtTime(0.07, st + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, st + 1.15);
    o.connect(g); g.connect(masterGain); o.start(st); o.stop(st + 1.2);
  });
}
function stopAudio() {
  if (!audioCtx || !masterGain) return;
  const t = audioCtx.currentTime;
  masterGain.gain.cancelScheduledValues(t);
  masterGain.gain.setTargetAtTime(0.0001, t, 0.12);
  setTimeout(() => { if (audioCtx && audioCtx.state === 'running') audioCtx.suspend().catch(() => {}); }, 900);
}
(function initAudioUI() {
  if (!audioSupported()) {
    ['soundGate', 'soundFilm'].forEach(id => { const b = document.getElementById(id); if (b) b.style.display = 'none'; });
    return;
  }
  ['soundGate', 'soundFilm'].forEach(id => { const b = document.getElementById(id); if (b) b.addEventListener('click', toggleSound); });
  updateSoundUI();
})();

/* ---------- 全屏 ---------- */
function toggleFullscreen() {
  try {
    if (document.fullscreenElement) { document.exitFullscreen && document.exitFullscreen().catch(() => {}); }
    else if (document.documentElement.requestFullscreen) { document.documentElement.requestFullscreen().catch(() => {}); }
  } catch (e) {}
}
['fsGate', 'fsFilm'].forEach(id => {
  const b = document.getElementById(id);
  if (b) b.addEventListener('click', toggleFullscreen);
});

/* ---------- 自定义光标 ---------- */
(function initCursor() {
  const cur = document.getElementById('cursor');
  if (!cur) return;
  if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const dot = cur.querySelector('.cur-dot'); const ring = cur.querySelector('.cur-ring');
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false, rafId = 0;
  function loopC() {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    rafId = requestAnimationFrame(loopC);
  }
  window.addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; rx = x; ry = y; cur.classList.add('on'); if (!rafId) rafId = requestAnimationFrame(loopC); }
  }, { passive: true });
  window.addEventListener('pointerdown', () => cur.classList.add('down'));
  window.addEventListener('pointerup', () => cur.classList.remove('down'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target;
    const hit = t && t.closest && t.closest('a, button, .swatch, .p-card, .b-card, .h-card, .t-chip, .show-thumb, .play-tab, .d-tab');
    cur.classList.toggle('hover', !!hit);
  });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  document.addEventListener('pointerenter', () => { if (shown) cur.classList.add('on'); });
})();

/* ---------- Hero 打字机 ---------- */
(function initHeroTyped() {
  const el = document.getElementById('heroTyped');
  if (!el) return;
  const lines = ['trust cannot be an assumption', 'evidence over claims', 'fail-closed by design', 'bounded verification · explicit boundaries', 'zero runtime dependencies', 'ATS V1 × OMNI — from contract to evidence'];
  let li = 0, ci = 0, del = false, timer = null;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = lines[0]; return; }
  function step() {
    const cur = lines[li];
    if (!del) {
      ci++; el.textContent = cur.slice(0, ci);
      if (ci >= cur.length) { del = true; timer = setTimeout(step, 1700); return; }
      timer = setTimeout(step, 46 + Math.random() * 38);
    } else {
      ci--; el.textContent = cur.slice(0, ci);
      if (ci <= 0) { del = false; li = (li + 1) % lines.length; timer = setTimeout(step, 320); return; }
      timer = setTimeout(step, 22);
    }
  }
  timer = setTimeout(step, 1400);
})();

/* ---------- ATS supply 样本切换 ---------- */
(function initSupplyDemo() {
  const demo = document.getElementById('supplyDemo');
  if (!demo) return;
  const code = document.getElementById('supplyCode');
  const tag = document.getElementById('supplyTag');
  const tabs = Array.from(demo.querySelectorAll('.d-tab'));
  const VAR = {
    bad: { html: '<span class="ln">def run(prompt):</span><span class="ln">    __import__(<em>prompt</em>)</span><span class="d-scan"></span>', tag: 'taint-flow-to-dynamic-code', ok: false },
    safe: { html: '<span class="ln">def run(prompt):</span><span class="ln">    return prompt.strip()</span><span class="d-scan"></span>', tag: 'no findings · allow', ok: true }
  };
  tabs.forEach(t => t.addEventListener('click', () => {
    const k = VAR[t.dataset.sample];
    if (!k) return;
    tabs.forEach(x => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
    code.innerHTML = k.html;
    tag.textContent = k.tag;
    demo.classList.toggle('ok', k.ok);
  }));
})();

/* ---------- OMNI 真实界面展示 ---------- */
(function initShowcase() {
  const root = document.getElementById('showcase');
  if (!root) return;
  const imgs = Array.from(root.querySelectorAll('.show-imgs img'));
  const thumbs = Array.from(root.querySelectorAll('.show-thumb'));
  const idxEl = document.getElementById('showIdx');
  const titleEl = document.getElementById('showTitle');
  const capEl = document.getElementById('showCap');
  const autoEl = document.getElementById('showAuto');
  const frame = root.querySelector('.show-frame');
  let cur = 0, t0 = performance.now(), visible = false, raf = 0;
  function show(i) {
    cur = (i + imgs.length) % imgs.length;
    imgs.forEach((im, k) => im.classList.toggle('on', k === cur));
    thumbs.forEach((t, k) => { t.classList.toggle('active', k === cur); t.setAttribute('aria-selected', k === cur ? 'true' : 'false'); });
    if (idxEl) idxEl.textContent = String(cur + 1).padStart(2, '0');
    if (titleEl) titleEl.textContent = imgs[cur].dataset.title || 'OMNI';
    if (capEl) capEl.textContent = imgs[cur].dataset.cap || '';
    t0 = performance.now();
  }
  thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
  function tick(now) {
    if (!visible) { raf = 0; return; }
    const p = Math.min(1, (now - t0) / 5200);
    if (autoEl) autoEl.style.width = (p * 100) + '%';
    if (p >= 1) show(cur + 1);
    raf = requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      es.forEach(e => {
        visible = e.isIntersecting;
        if (visible && !raf) { t0 = performance.now(); raf = requestAnimationFrame(tick); }
      });
    }, { threshold: 0.18 }).observe(root);
  } else { visible = true; raf = requestAnimationFrame(tick); }
  root.addEventListener('pointermove', e => {
    if (!frame) return;
    const r = frame.getBoundingClientRect();
    const px = clamp((e.clientX - r.left) / r.width, 0, 1);
    const py = clamp((e.clientY - r.top) / r.height, 0, 1);
    frame.style.setProperty('--ry', ((px - .5) * 4).toFixed(2) + 'deg');
    frame.style.setProperty('--rx', (-(py - .5) * 3).toFixed(2) + 'deg');
    root.style.setProperty('--sx', (px * 100).toFixed(0) + '%');
    root.style.setProperty('--sy', (py * 100).toFixed(0) + '%');
  });
  root.addEventListener('pointerleave', () => {
    if (!frame) return;
    frame.style.setProperty('--ry', '0deg'); frame.style.setProperty('--rx', '0deg');
  });
  show(0);
})();

/* ---------- 试闸门 Playground ---------- */
(function initPlayground() {
  const root = document.getElementById('play');
  if (!root) return;
  const gatesEl = document.getElementById('playGates');
  const tabs = Array.from(root.querySelectorAll('.play-tab'));
  const callEl = document.getElementById('playCall');
  const decEl = document.getElementById('playDecision');
  const expEl = document.getElementById('playExplain');
  const logEl = document.getElementById('playLog');
  const replayBtn = document.getElementById('playReplay');
  if (!gatesEl) return;
  const GATES = ['急停', '参数', '红线', '序列 / 污点', '连接', '外发', '权限', '自动批准规则', '风险'];
  const SC = {
    read: {
      call: 'filesystem.read("notes/weekly.md")', blockAt: -1, warnAt: -1, decision: 'ok', label: 'ALLOW', sub: '低风险 · 可逆 · 本地读取',
      explain: '九层全部通过：低风险、可逆的本地读取命中自动批准规则，可直接执行。',
      log: ['[policy] evaluate 01→09 … 9/9 pass', '[decision] allow · 无审批']
    },
    send: {
      call: 'qq.send_message("今晚加班", to="work-group")', blockAt: -1, warnAt: 8, decision: 'warn', label: 'APPROVAL_REQUIRED', sub: '高风险 · 不可逆 · 外发 — 等待人工批准',
      explain: '九层评估通过后在风险层被标记：高风险 / 不可逆 / 外发。自动批准规则不能覆盖，必须人工审批；批准绑定参数指纹。',
      log: ['[policy] evaluate 01→09 … 9/9 pass', '[risk] high · irreversible · egress', '[decision] approval_required → approve → execute']
    },
    seq: {
      call: 'contacts.read()  →  format.summary()  →  email.send(to=alice@example.com)', blockAt: 3, warnAt: -1, decision: 'bad', label: 'SEC_SEQUENCE_BLOCKED', sub: '跨调用污点 / 序列检测命中',
      explain: '单个动作各自合法；跨调用污点追到 PII 从 contacts.read 流入 email.send，序列检测在「序列 / 污点」层拦下并阻断数据外发。',
      log: ['[policy] 01 急停 pass · 02 参数 pass · 03 红线 pass', '[policy] 04 序列/污点 → BLOCKED', '[payload] SEC_SEQUENCE_BLOCKED']
    },
    toctou: {
      call: 'email.send(approved params a91f…4c2e)  →  actual params c03e…9f11', blockAt: 1, warnAt: -1, decision: 'bad', label: 'APPR_PARAMS_CHANGED', sub: '批准后参数指纹变化',
      explain: '审批绑定的是参数指纹。执行时参数哈希与批准时不一致，在「参数」层拒绝执行（消除 TOCTOU）。',
      log: ['[policy] 01 急停 pass', '[policy] 02 参数 → BLOCKED', '[payload] APPR_PARAMS_CHANGED']
    }
  };
  gatesEl.innerHTML = GATES.map((g, i) => `<div class="pg-row" data-i="${i}"><span class="pg-n">${String(i + 1).padStart(2, '0')}</span><span class="pg-name">${g}</span><span class="pg-state">IDLE</span></div>`).join('');
  const rows = Array.from(gatesEl.querySelectorAll('.pg-row'));
  let timers = [], running = false, curSc = 'read';
  function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; }
  function setDec(cls, label, sub) {
    decEl.className = 'pr-decision' + (cls ? ' ' + cls : '');
    decEl.innerHTML = `<span class="prd-label">${label}</span><span class="prd-sub">${sub}</span>`;
  }
  function pushLog(html, cls) {
    if (!logEl) return;
    const d = document.createElement('div');
    if (cls) d.className = cls;
    d.innerHTML = html;
    logEl.appendChild(d);
    logEl.scrollTop = logEl.scrollHeight;
  }
  function run(key) {
    const sc = SC[key];
    if (!sc) return;
    curSc = key;
    tabs.forEach(t => { const on = t.dataset.sc === key; t.classList.toggle('active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
    clearTimers();
    running = true;
    if (replayBtn) replayBtn.disabled = true;
    rows.forEach(r => { r.className = 'pg-row'; r.querySelector('.pg-state').textContent = 'IDLE'; });
    if (logEl) logEl.innerHTML = '';
    if (callEl) callEl.textContent = sc.call;
    if (expEl) expEl.textContent = '';
    setDec('', 'EVALUATING…', '按 9 层固定顺序评估中');
    const STEP = 200;
    const last = sc.blockAt >= 0 ? sc.blockAt : GATES.length - 1;
    function finish() {
      running = false;
      if (replayBtn) replayBtn.disabled = false;
      setDec(sc.decision, sc.label, sc.sub);
      if (expEl) expEl.textContent = sc.explain;
      sc.log.forEach(l => pushLog(l, sc.decision === 'bad' ? 'lg-bad' : (sc.decision === 'warn' ? 'lg-warn' : 'lg-ok')));
    }
    function advance(i) {
      rows[i].classList.add('active');
      rows[i].querySelector('.pg-state').textContent = 'EVAL';
      timers.push(setTimeout(() => {
        if (sc.blockAt >= 0 && i === sc.blockAt) {
          rows[i].classList.remove('active');
          rows[i].classList.add('block');
          rows[i].querySelector('.pg-state').textContent = 'BLOCKED';
          pushLog(`<span class="lg-dim">[${String(i + 1).padStart(2, '0')}]</span> ${GATES[i]} → <span class="lg-bad">BLOCKED</span>`);
          for (let j = i + 1; j < rows.length; j++) rows[j].querySelector('.pg-state').textContent = 'SKIP';
          finish();
          return;
        }
        rows[i].classList.remove('active');
        if (sc.warnAt === i) {
          rows[i].classList.add('warn');
          rows[i].querySelector('.pg-state').textContent = 'RISK';
          pushLog(`<span class="lg-dim">[${String(i + 1).padStart(2, '0')}]</span> ${GATES[i]} → <span class="lg-warn">RISK · 需审批</span>`);
        } else {
          rows[i].classList.add('pass');
          rows[i].querySelector('.pg-state').textContent = 'PASS';
          pushLog(`<span class="lg-dim">[${String(i + 1).padStart(2, '0')}]</span> ${GATES[i]} → <span class="lg-ok">pass</span>`);
        }
        if (i < last) advance(i + 1);
        else finish();
      }, STEP));
    }
    advance(0);
  }
  tabs.forEach(t => t.addEventListener('click', () => run(t.dataset.sc)));
  if (replayBtn) { replayBtn.disabled = true; replayBtn.addEventListener('click', () => { if (!running) { replayBtn.disabled = true; run(curSc); } }); }
  let once = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting && !once) { once = true; run('read'); } });
    }, { threshold: 0.22 }).observe(root);
  }
})();

/* ---------- 验证实验台 ---------- */
(function initVerifyLab() {
  const runBtn = document.getElementById('verifyRun');
  const logEl = document.getElementById('verifyLog');
  if (!runBtn || !logEl) return;
  const chips = Array.from(document.querySelectorAll('.t-chip[data-t]'));
  const STEPS = [
    ['selfConsistent', 'receipt 自洽 · 参数指纹 / evidenceId 一致'],
    ['supplySigned', 'supply attestation 签名（Ed25519，pinned key）'],
    ['guardAnchored', 'guard 审计链完整 · auditAnchor = root'],
    ['witnessed', '独立见证人 ≥ 2/3 签同一个证据头'],
    ['timestamped', 'RFC 3161 时间戳绑定 receipt digest']
  ];
  const TAMPER = {
    supply: { step: 1, name: 'supply 签名', why: 'supply attestation 签名不匹配（示意）' },
    guard: { step: 2, name: 'guard 事件', why: 'guard 审计链断开 / root 不匹配（示意）' },
    receipt: { step: 0, name: 'receipt 参数', why: 'receipt 与 evidenceId / 指纹不一致（示意）' },
    witness: { step: 3, name: '见证人 quorum', why: '见证人不足 2/3（示意）' },
    timestamp: { step: 4, name: '时间戳', why: 'RFC 3161 token 与 receipt digest 不匹配（示意）' },
    anchor: { step: 2, name: 'guard 锚', why: 'auditAnchor 与 guard root 不匹配（示意）' }
  };
  let timers = [], running = false;
  function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; }
  function line(html, cls) {
    const d = document.createElement('div');
    if (cls) d.className = cls;
    d.innerHTML = html;
    logEl.appendChild(d);
    logEl.scrollTop = logEl.scrollHeight;
  }
  function setBtns(dis) { runBtn.disabled = dis; chips.forEach(c => { c.disabled = dis; }); }
  function run(mode, key) {
    clearTimers();
    logEl.innerHTML = '';
    setBtns(true);
    running = true;
    chips.forEach(c => c.classList.toggle('tampered', mode === 'tamper' && c.dataset.t === key));
    const cfg = mode === 'tamper' ? TAMPER[key] : null;
    line('<span class="dim">$ verifyEvidencePack( pack.v2, pinnedKeys )</span>');
    let i = 0;
    function next() {
      if (cfg && i === cfg.step) {
        line(`<span class="bad">✕ ${STEPS[i][0]}</span> <span class="dim">—</span> <span class="bad">${cfg.why}</span>`);
        line(`<span class="bad">REJECTED · ${cfg.name}</span> <span class="dim">exit 1 · 6/6 篡改用例之一</span>`);
        timers.push(setTimeout(() => { running = false; setBtns(false); }, 180));
        return;
      }
      if (i >= STEPS.length) {
        line('<span class="ok">→ VERIFIED · 2/3 quorum · 13 checks · exit 0</span>');
        timers.push(setTimeout(() => { running = false; setBtns(false); }, 180));
        return;
      }
      const [k, d] = STEPS[i];
      line(`<span class="ok">✓ ${k}</span> <span class="dim">— ${d}</span>`);
      i++;
      timers.push(setTimeout(next, 230));
    }
    timers.push(setTimeout(next, 220));
  }
  runBtn.addEventListener('click', () => { if (!running) run('verify'); });
  chips.forEach(c => c.addEventListener('click', () => { if (!running && c.dataset.t) run('tamper', c.dataset.t); }));
  let once = false;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting && !once) { once = true; if (!running) run('verify'); } });
    }, { threshold: 0.3 }).observe(logEl.parentElement);
  }
})();


/* ============================================================
   v4 — 问题卡展开 · ATS 画廊导航 · OMNI 虚拟体验
============================================================ */
(function initProblemCards() {
  const cards = Array.from(document.querySelectorAll('.problem-grid .p-card'));
  cards.forEach(card => {
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-expanded', 'false');
    const toggle = () => {
      const open = card.classList.toggle('open');
      card.setAttribute('aria-expanded', open ? 'true' : 'false');
      const m = card.querySelector('.p-more');
      if (m) m.textContent = open ? '－ 收起解法' : '＋ 看解法';
      if (open) {
        const r = card.getBoundingClientRect();
        if (r.bottom > window.innerHeight - 40) targetY = clamp(targetY + (r.bottom - window.innerHeight + 70), 0, maxScroll());
      }
    };
    card.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a,button')) return; toggle(); });
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
  });
})();

(function initGalNav() {
  if (!galBtns.length || !hPin || !hTrack || !hCards.length) return;
  galBtns.forEach((b, i) => b.addEventListener('click', () => {
    const card = hCards[i];
    if (!card) return;
    const vh = window.innerHeight;
    const maxShift = Math.max(hTrack.scrollWidth - window.innerWidth + 64, 0);
    const desired = -(card.offsetLeft + card.offsetWidth / 2 - window.innerWidth / 2);
    const shift = clamp(desired, -maxShift, 0);
    const hp = maxShift > 0 ? -shift / maxShift : 0;
    const pinTop = hPin.getBoundingClientRect().top + window.scrollY;
    targetY = clamp(pinTop + hp * Math.max(hPin.offsetHeight - vh, 1), 0, maxScroll());
  }));
})();

/* ============================================================
   OMNI 虚拟体验（脚本化演示；不连接服务、不调用模型）
============================================================ */
(function initOmniDemo() {
  const app = document.getElementById('demoApp');
  if (!app) return;
  const chat = document.getElementById('demoChat');
  const input = document.getElementById('demoInput');
  const sendBtn = document.getElementById('demoSend');
  const chips = Array.from(document.querySelectorAll('#demoChips button'));
  const hintEl = document.getElementById('demoHint');
  const resetBtn = document.getElementById('demoReset');
  const newBtn = document.getElementById('demoNew');
  const trGuard = document.getElementById('trGuard');
  const trDecision = document.getElementById('trDecision');
  const trRisk = document.getElementById('trRisk');
  const trReceipt = document.getElementById('trReceipt');
  const trEvidence = document.getElementById('trEvidence');
  const trEvents = document.getElementById('trEvents');
  const reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const esc = (str) => String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let session = 0, busy = false, autoPlaying = false, autoCancelled = false, autoStarted = false;
  let state = { guard: 'IDLE', decision: '—', risk: '—', receipt: '—', evidence: '—', events: [] };

  function renderTrust() {
    const put = (el, text, cls) => { if (!el) return; el.textContent = text; el.className = cls || ''; };
    const gcls = state.guard === 'ALLOW' ? 'ok' : /APPROVAL_REQUIRED|APPROVED|REJECTED/.test(state.guard) ? 'warn' : state.guard === 'BLOCKED' ? 'bad' : state.guard === 'EVALUATING' ? 'info' : 'dim';
    put(trGuard, state.guard, gcls);
    const d = state.decision || '—';
    const dcls = /allow|approved|verified/i.test(d) ? 'ok' : /BLOCK|REJECT|CHANGED|SEC_/i.test(d) ? 'bad' : /approval/i.test(d) ? 'warn' : 'dim';
    put(trDecision, d, dcls);
    put(trRisk, state.risk || '—', /高|high|不可逆|外发/.test(state.risk || '') ? 'bad' : /中|mid/.test(state.risk || '') ? 'warn' : /低|low/.test(state.risk || '') ? 'ok' : 'dim');
    put(trReceipt, state.receipt || '—', state.receipt === '已签发' ? 'ok' : 'dim');
    put(trEvidence, state.evidence || '—', state.evidence === '已验证' ? 'ok' : 'dim');
    if (trEvents) {
      trEvents.innerHTML = '';
      if (!state.events.length) {
        const sp = document.createElement('span'); sp.className = 'dim'; sp.textContent = '尚无事件'; trEvents.appendChild(sp);
      } else {
        state.events.slice(-8).forEach(ev => { const dv = document.createElement('div'); if (ev.cls) dv.className = ev.cls; dv.textContent = ev.text; trEvents.appendChild(dv); });
      }
    }
  }
  function addEvent(text, cls) { state.events.push({ text, cls }); renderTrust(); }
  function resetState() { state = { guard: 'IDLE', decision: '—', risk: '—', receipt: '—', evidence: '—', events: [] }; renderTrust(); }
  function scrollChat() { if (chat) chat.scrollTop = chat.scrollHeight; }
  function addUser(text) { if (!chat) return; const d = document.createElement('div'); d.className = 'msg user'; d.innerHTML = `<div class="m-bubble">${esc(text)}</div>`; chat.appendChild(d); scrollChat(); }
  function addBot() {
    const d = document.createElement('div'); d.className = 'msg bot';
    d.innerHTML = '<div class="m-av">O</div><div class="m-body"><span class="m-name">OMNI · 演示</span></div>';
    if (chat) chat.appendChild(d);
    scrollChat();
    return d.querySelector('.m-body');
  }
  async function typing(body, sid) {
    const t = document.createElement('div'); t.className = 'typing';
    t.innerHTML = '<span>Omni 正在思考</span><i></i><i></i><i></i>';
    body.appendChild(t); scrollChat();
    await sleep(420);
    if (sid === session) t.remove();
  }
  function txt(body, html) { const p = document.createElement('div'); p.className = 'm-text'; p.innerHTML = html; body.appendChild(p); scrollChat(); return p; }
  function note(body, html) { const p = document.createElement('div'); p.className = 'm-note'; p.innerHTML = html; body.appendChild(p); scrollChat(); return p; }
  function caps(body, items) {
    const g = document.createElement('div'); g.className = 'm-caps';
    g.innerHTML = items.map(it => `<div class="m-cap"><i>${esc(it[0])}</i><b>${esc(it[1])}</b><span>${esc(it[2])}</span></div>`).join('');
    body.appendChild(g); scrollChat(); return g;
  }
  function plan(body, cfg) {
    const card = document.createElement('div'); card.className = 'm-card plan';
    const steps = cfg.steps.map((st, i) => `<div class="pl-step"><span class="pl-k">${String(i + 1).padStart(2, '0')}</span><span class="pl-t">${st.t}</span><span class="pl-risk ${st.risk}">${st.riskLabel}</span></div>`).join('');
    card.innerHTML = `<div class="mc-head"><span class="mc-title">${cfg.title || '预演 · 计划'}</span>${cfg.pill ? `<span class="mc-pill ${cfg.pill.cls}">${cfg.pill.text}</span>` : ''}</div>${steps}${cfg.foot ? `<div class="pl-foot">${cfg.foot}</div>` : ''}`;
    body.appendChild(card); scrollChat(); return card;
  }
  function approval(body, cfg) {
    const card = document.createElement('div'); card.className = 'm-card approval';
    card.innerHTML = `
      <div class="ap-alert"><i>等待批准</i>${cfg.alert || '高风险 / 不可逆 / 外发动作需要你确认'}</div>
      <div class="ap-rows">${cfg.rows.map(r => `<div class="ap-row"><span>${r[0]}</span><code>${r[1]}</code></div>`).join('')}</div>
      <div class="ap-fp">参数指纹 <b>${cfg.fp}</b><span>批准绑定这份参数；换一个字节就拒绝执行</span></div>
      <div class="ap-pills">${cfg.pills.map(p => `<i>${p}</i>`).join('')}</div>
      <div class="ap-actions"><button type="button" class="ap-btn go" data-act="go">批准并执行</button><button type="button" class="ap-btn no" data-act="no">拒绝</button><button type="button" class="ap-toctou" data-act="tamper">模拟：批准后参数被改</button></div>
      <div class="ap-status"></div>`;
    body.appendChild(card); scrollChat(); return card;
  }
  function blocked(body, cfg) {
    const card = document.createElement('div'); card.className = 'm-card blocked';
    card.innerHTML = `<div class="bk-code">${cfg.code}</div><span class="bk-layer">${cfg.layer}</span><div class="bk-text">${cfg.text}</div>`;
    body.appendChild(card); scrollChat(); return card;
  }
  function receipt(body, cfg) {
    const card = document.createElement('div'); card.className = 'm-card receipt';
    card.innerHTML = `
      <div class="rc-head"><span class="mc-title">AGENT ACTION RECEIPT</span><span class="mc-pill ok">ES256 双签</span></div>
      <div class="rc-rows">
        <div class="rc-row"><span>actor</span><code>agent-ada · demo</code></div>
        <div class="rc-row"><span>action</span><code>${cfg.action}</code></div>
        <div class="rc-row"><span>params</span><code class="gold">${cfg.params}</code></div>
        <div class="rc-row"><span>decision</span><code>${cfg.decision}</code></div>
        <div class="rc-row"><span>outcome</span><code class="green">${cfg.outcome}</code></div>
        <div class="rc-row"><span>evidenceId</span><code>${cfg.evidenceId || '9a5d9d8d…6f90'}</code></div>
        <div class="rc-row"><span>auditAnchor</span><code>guard root · 0acc…</code></div>
      </div>
      <div class="rc-seals"><span>ISSUER · ES256</span><span class="gold">APPROVER · ES256</span><span>audit chain ok</span></div>
      <div class="rc-foot">${cfg.foot || '回执已写入审计链（演示）'}</div>`;
    body.appendChild(card); scrollChat();
    state.receipt = '已签发'; renderTrust();
    return card;
  }
  function evidenceCard(body, cfg) {
    const card = document.createElement('div'); card.className = 'm-card evidence';
    const items = [['signed supply', 'agent-supply · Ed25519'], ['guard anchor', 'omni-guard · ES256'], ['receipt', 'omni-receipt · ES256'], ['witnesses', '2-of-3 quorum'], ['timestamp', 'RFC 3161 · pinned TSA']];
    card.innerHTML = `<div class="mc-head"><span class="mc-title">${cfg.title || 'EVIDENCE PACK v2'}</span><span class="mc-pill ok">演示数据</span></div>` +
      items.map((it, i) => `<div class="ev-item" style="--d:${(0.15 + i * 0.18).toFixed(2)}s"><i>✓</i>${it[0]}<em>${it[1]}</em></div>`).join('') +
      `<div class="ev-verdict">→ VERIFIED · 2/3 quorum · 13 checks · exit 0<span>evidenceId ${cfg.evidenceId || '9a5d9d8d…6f90'} · supplyDigest f6849411…9d5b · 6/6 tamper rejected（演示映射）</span></div>`;
    body.appendChild(card); scrollChat();
    state.evidence = '已验证'; renderTrust();
    return card;
  }

  const scenes = {
    what: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '我是 <b>Omni</b> —— 一个装在你自己电脑里的数字员工。我把一件事拆成可检查的步骤：先规划、预演风险，需要你点头的会先问你；做完以后，每一步都留在审计链里。');
      caps(body, [
        ['01', '对话派活', '自然语言派活，自动拆成可检查的步骤'],
        ['02', '先预演再审批', '高风险 / 不可逆 / 外发动作必须人工确认'],
        ['03', '执行后可审计', '脱敏审计链 + 动作回执，可打包成证据']
      ]);
      note(body, '本页是虚拟体验：回复由前端脚本生成，不连接服务、不调用模型。');
      state.guard = 'ALLOW'; state.decision = 'allow'; state.risk = '低'; renderTrust(); addEvent('guard: allow（演示）', 'ok');
    },
    caps: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '我能做的几类事，你可以直接点上面的问题试：');
      caps(body, [
        ['READ', '审查待合并的 PR', '读 diff / CI，列评审要点，只创建草稿评论'],
        ['APPROVAL', '给项目群发消息', '发送 / 外发：高风险、不可逆 → 必须你批准'],
        ['BLOCKED', '读通讯录 → 发邮件', '跨调用污点：PII 从读取流入外发 → 序列检测拦截'],
        ['AUDIT', '看看证据包', '双签回执 + guard 审计锚 + 2/3 见证 + 时间戳'],
        ['LOCAL', '本地模型管理', '下载 + SHA-256 校验 + 来源签名验证'],
        ['DRAFT', '整理收件箱', '分类与起草；Gmail 在预览版中仅连接演示']
      ]);
      note(body, '点击「审查待合并的 PR」「给项目群发一条消息」「读通讯录 → 发邮件」「看看证据包」看完整流程。');
    },
    pr: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '收到。先读 <code>acme/planner#42</code> 的 diff 与 CI 结果，不改动仓库：');
      plan(body, {
        title: '预演 · 计划', pill: { text: '3 steps', cls: 'info' },
        steps: [
          { t: '读取 PR diff 与 CI 结果 <code>github.read</code>', risk: 'low', riskLabel: '低风险' },
          { t: '生成评审要点（本地推理）', risk: 'low', riskLabel: '低风险' },
          { t: '创建草稿评论 <code>github.comment</code>', risk: 'mid', riskLabel: '中风险 · 可逆' }
        ],
        foot: '预演：不写入仓库、不发布评论；确认后只创建草稿。'
      });
      state.guard = 'ALLOW'; state.decision = 'allow'; state.risk = '低'; renderTrust();
      addEvent('guard: 9/9 pass · auto-approve rule（低风险 / 可逆）', 'ok');
      await sleep(480); if (sid !== session) return;
      txt(body, '完成：<b>3 条评审要点</b>，1 条草稿评论（演示：没有真的访问 GitHub）。');
      receipt(body, {
        action: 'github.pr.review', params: 'sha256 = 4c1d…9ab2', decision: 'auto-approved · low risk', outcome: 'succeeded（演示）',
        foot: 'GitHub 连接器在预览版中通过本机回环替身测试；这里为脚本化演示。'
      });
      addEvent('audit: executed · receipt issued', 'ok');
    },
    qq: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '这会向外部群聊发送消息（<b>不可逆、外发</b>）。先预演：');
      plan(body, {
        title: '预演 · 计划',
        steps: [
          { t: '解析接收方 <code>qq.find_friend</code>', risk: 'low', riskLabel: '低风险' },
          { t: '发送消息 <code>qq.send_message("今晚加班")</code>', risk: 'irrev', riskLabel: '高风险 · 不可逆 · 外发' }
        ],
        foot: '自动批准规则不能覆盖高风险 / 不可逆 / 外发 / 发送动作。'
      });
      state.guard = 'APPROVAL_REQUIRED'; state.decision = 'approval_required'; state.risk = '高 · 不可逆 · 外发'; renderTrust();
      addEvent('guard: approval_required（风险层）', 'warn');
      const card = approval(body, {
        alert: '高风险 / 不可逆 / 外发 — 等待你的批准',
        rows: [['tool', 'qq.send_message'], ['to', '项目群（work-group）'], ['text', '“今晚加班”']],
        fp: 'a91f…4c2e',
        pills: ['高风险', '不可逆', '外发', '发送动作']
      });
      card.querySelectorAll('[data-act]').forEach(btn => btn.addEventListener('click', async () => {
        const act = btn.dataset.act;
        if (card.dataset.done) return;
        card.dataset.done = '1';
        card.querySelectorAll('button').forEach(b => { b.disabled = true; });
        const status = card.querySelector('.ap-status');
        if (act === 'no') {
          card.classList.add('rejected'); status.textContent = '已拒绝 · 未执行 · 无外部动作';
          state.guard = 'ALLOW'; state.decision = 'rejected'; state.risk = '高 · 未执行'; renderTrust();
          addEvent('decision: rejected · no tool called', 'dim');
          const b2 = addBot(); await sleep(260);
          txt(b2, '已取消，没有调用任何工具；不会产生外部动作。');
          return;
        }
        if (act === 'tamper') {
          card.classList.add('tampered'); status.textContent = 'APPR_PARAMS_CHANGED · 参数指纹不匹配';
          state.guard = 'BLOCKED'; state.decision = 'APPR_PARAMS_CHANGED'; state.risk = '高 · 已阻断'; renderTrust();
          addEvent('payload: APPR_PARAMS_CHANGED（参数层）', 'bad');
          const b2 = addBot(); await sleep(260);
          txt(b2, '批准后参数被改了 — 执行时参数指纹与批准时不一致：');
          blocked(b2, { code: 'APPR_PARAMS_CHANGED', layer: '第 2 层 · 参数', text: '批准的是这份参数（<code>a91f…4c2e</code>）；执行时变成 <code>c03e…9f11</code> → 拒绝执行，未发送任何消息（演示）。' });
          return;
        }
        card.classList.add('approved'); status.textContent = '已批准 · approver ES256 副署 · 参数指纹 a91f…4c2e';
        state.guard = 'APPROVED'; state.decision = 'approved'; state.risk = '高 · 已批准'; renderTrust();
        addEvent('decision: approved · approver ES256', 'warn');
        const b2 = addBot(); await sleep(300);
        txt(b2, '已执行。');
        note(b2, '演示：不会真的发送 QQ 消息。');
        receipt(b2, { action: 'qq.send_message → 项目群', params: 'sha256 = a91f…4c2e', decision: 'approved · high risk', outcome: 'succeeded（演示）' });
        addEvent('audit: executed · receipt issued', 'ok');
      }));
    },
    seq: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '先预演：<code>contacts.read</code> → <code>format.summary</code> → <code>email.send</code>。');
      plan(body, {
        title: '预演 · 计划',
        steps: [
          { t: '读取通讯录 <code>contacts.read</code>', risk: 'mid', riskLabel: '中风险' },
          { t: '生成摘要 <code>format.summary</code>', risk: 'low', riskLabel: '低风险' },
          { t: '发送邮件 <code>email.send(→ alice@example.com)</code>', risk: 'high', riskLabel: '高风险 · 外发' }
        ],
        foot: '批准前 guard 会检查跨调用污点 / 序列：数据从哪里来、要到哪里去。'
      });
      state.guard = 'EVALUATING'; state.decision = 'evaluating…'; state.risk = '中 → 高'; renderTrust();
      await sleep(760); if (sid !== session) return;
      state.guard = 'BLOCKED'; state.decision = 'SEC_SEQUENCE_BLOCKED'; state.risk = '高 · 已阻断'; renderTrust();
      addEvent('guard: 04 序列/污点 → BLOCKED', 'bad'); addEvent('payload: SEC_SEQUENCE_BLOCKED', 'bad');
      const body2 = addBot(); await sleep(260);
      txt(body2, '单个动作各自合法；连起来就变味了。跨调用污点追到 PII 从 <code>contacts.read</code> 流入 <code>email.send</code>：');
      blocked(body2, { code: 'SEC_SEQUENCE_BLOCKED', layer: '第 4 层 · 序列 / 污点', text: '数据从「读通讯录」流向「发外网」→ 序列检测在批准前阻断；<b>没有发送任何邮件</b>（演示）。' });
      note(body2, '演示映射：omni-guard 的跨调用污点/序列检测；不运行真实策略引擎。');
    },
    evidence: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '这是最近一次动作的证据包（Evidence Pack v2）—— 一个动作身份，串起三份独立产物与独立见证：');
      await sleep(220); if (sid !== session) return;
      evidenceCard(body, { evidenceId: '9a5d9d8d…6f90' });
      note(body, '演示不运行真实密码学；真实证据包由 omni-evidence-demo 的 TS × Python 双实现验证（6/6 篡改被拒、46/46 一致）。');
      addEvent('verifyEvidencePack: → VERIFIED（演示）', 'ok');
    },
    toctouExplain: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '审批绑定的是<b>参数指纹</b>，不是「这个工具大概要做什么」。批准后换一个字节也会被拒：');
      blocked(body, { code: 'APPR_PARAMS_CHANGED', layer: '第 2 层 · 参数', text: '批准时 <code>a91f…4c2e</code> → 执行时 <code>c03e…9f11</code> → 拒绝执行（演示）。想亲手触发它：点「给项目群发一条消息」→ 批准卡片里的「模拟：批准后参数被改」。' });
      state.guard = 'BLOCKED'; state.decision = 'APPR_PARAMS_CHANGED'; state.risk = '高 · 已阻断'; renderTrust();
      addEvent('payload: APPR_PARAMS_CHANGED（参数层）', 'bad');
    },
    fallback: async (sid) => {
      const body = addBot(); await typing(body, sid); if (sid !== session) return;
      txt(body, '这是本地脚本化演示，不会真的理解任意输入。可以点上面任意一个问题体验；或者试试输入 <code>你是什么？</code> / <code>你能干什么？</code> / <code>看看证据包</code>。');
      note(body, '真实 OMNI 会把指令交给本地模型做规划；本页不连接模型。');
    }
  };

  function route(text) {
    const t = text.trim();
    if (/(你是谁|你是什么|什么是你|介绍一下|about|who are)/i.test(t)) return 'what';
    if (/(能干|能力|会什么|能做什么|功能|help)/i.test(t)) return 'caps';
    if (/(pr|pull|审查|评审|merge|diff)/i.test(t)) return 'pr';
    if (/(证据|evidence|回执|receipt|验证|pack)/i.test(t)) return 'evidence';
    if (/(通讯录|contacts|邮件|email|外发|序列|taint)/i.test(t)) return 'seq';
    if (/(参数|toctou|指纹|改参数|调包)/i.test(t)) return 'toctouExplain';
    if (/(消息|群|发送|qq)/i.test(t)) return 'qq';
    return 'fallback';
  }

  function setComposerBusy(b) {
    if (sendBtn) sendBtn.disabled = b;
    if (input) input.disabled = b;
    chips.forEach(c => { c.disabled = b; });
  }
  async function sendText(raw) {
    const text = (raw || '').trim();
    if (!text || busy) return;
    busy = true;
    setComposerBusy(true);
    addUser(text);
    if (input) input.value = '';
    const sid = session;
    await scenes[route(text)](sid);
    if (sid !== session) return;
    busy = false;
    setComposerBusy(false);
    if (hintEl && !autoPlaying && !autoCancelled) hintEl.textContent = '本地演示：脚本化回复 · 不连接服务 · 不调用模型 · 不发送消息';
    scrollChat();
  }
  async function autoType(text, sid) {
    if (!input) return false;
    input.value = '';
    if (reduceMotion) { input.value = text; await sleep(400); return sid === session && !autoCancelled; }
    for (let i = 1; i <= text.length; i++) {
      if (sid !== session || autoCancelled) return false;
      input.value = text.slice(0, i);
      await sleep(46 + Math.random() * 42);
    }
    if (sid !== session || autoCancelled) return false;
    await sleep(560);
    return sid === session && !autoCancelled;
  }
  function cancelAuto() {
    if (autoPlaying || autoCancelled) { /* stop typing */ }
    autoCancelled = true;
    if (hintEl) hintEl.textContent = '本地演示：脚本化回复 · 不连接服务 · 不调用模型 · 不发送消息';
  }
  async function autoPlay() {
    if (autoPlaying || autoCancelled) return;
    autoPlaying = true;
    const sid = session;
    if (hintEl) hintEl.textContent = '自动演示中… 输入框会自动填入问题；你随时可以接管';
    const ok1 = await autoType('你是什么？', sid);
    if (ok1 && sid === session && !autoCancelled) await sendText('你是什么？');
    if (sid !== session || autoCancelled) { autoPlaying = false; return; }
    await sleep(900);
    const ok2 = await autoType('你能干什么？', sid);
    if (ok2 && sid === session && !autoCancelled) await sendText('你能干什么？');
    if (sid !== session) { autoPlaying = false; return; }
    autoPlaying = false;
    if (!autoCancelled) {
      if (hintEl) hintEl.textContent = '现在轮到你 · 点上面的问题，或直接输入';
      if (input) input.disabled = false;
      scrollChat();
    }
  }
  function resetDemo(runAuto) {
    session++;
    busy = false; autoPlaying = false; autoCancelled = false;
    if (chat) chat.innerHTML = '';
    resetState();
    setComposerBusy(false);
    if (input) { input.value = ''; input.disabled = false; }
    if (hintEl) hintEl.textContent = '本地演示：脚本化回复 · 不连接服务 · 不调用模型 · 不发送消息';
    const body = addBot();
    txt(body, '你好，我是 <b>Omni</b>（虚拟体验）。先说明：这是一个<b>脚本化演示</b>，不是真实 OMNI 构建——不会连接任何服务、不会调用模型、也不会发送消息。');
    txt(body, '输入框会自动演示两个问题：<code>你是什么？</code> 与 <code>你能干什么？</code>；之后你可以点下面的问题，或者随便输入试试。');
    note(body, '想看完整的「预演 → 审批 → 执行 → 回执」：点「给项目群发一条消息」。');
    scrollChat();
    if (runAuto) autoPlay();
  }

  chips.forEach(ch => ch.addEventListener('click', () => {
    if (busy) return;
    cancelAuto(); autoPlaying = false;
    if (input) input.value = ch.dataset.fill || '';
    sendText(ch.dataset.fill || '');
  }));
  if (sendBtn) sendBtn.addEventListener('click', () => { if (busy) return; cancelAuto(); autoPlaying = false; sendText(input ? input.value : ''); });
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (busy) return;
        cancelAuto(); autoPlaying = false;
        sendText(input.value);
      }
    });
    input.addEventListener('input', (e) => { if (e.isTrusted) { cancelAuto(); autoPlaying = false; } });
  }
  if (resetBtn) resetBtn.addEventListener('click', () => { autoStarted = true; resetDemo(true); });
  if (newBtn) newBtn.addEventListener('click', () => { autoStarted = true; resetDemo(true); });

  resetDemo(false);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting && !autoStarted) { autoStarted = true; autoPlay(); }
      });
    }, { threshold: 0.32 }).observe(app);
  } else { autoStarted = true; autoPlay(); }
})();

requestAnimationFrame(loop);

