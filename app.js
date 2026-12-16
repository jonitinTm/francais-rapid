{
/* ================= utilidades ================= */
const app = document.getElementById('app');
const KEY = 'fr_cat_v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>');
const plain = s => s.replace(/\*\*|~~/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const INT = [0, 1, 3, 7, 14, 30, 60, 120, 240];
const GOAL = 30;

const I = {
  spk: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  slow: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M4 17c0-4 3.5-7 8-7 3 0 5 1.5 6 3.5l2-.5c.6 0 1 .4 1 1s-.4 1-1 1h-1.5c-.5 1.8-2 3-4 3H6c-1.1 0-2-.4-2-1z"/><circle cx="11" cy="14" r="3.2" fill="none" stroke="#fff" stroke-width="1.5"/></svg>',
  x: '<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  fire: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#ff9d2e"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10.5 7 12 2 12 2z"/></svg>',
  xp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#f4b400"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  bigstar: '<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
  path: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="7" cy="19" r="2.5"/><path d="M8.5 5.5 15.5 11M15.5 13l-6 5"/></svg>',
  cards: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/></svg>',
  book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>',
  abc: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg>'
};

/* ================= datos del curso ================= */
const LEVELS = {
  A1: { name: 'Principiante', desc: 'Presentarte, hablar de ti, pedir comida, moverte.', color: '#1f9d55' },
  A2: { name: 'Elemental', desc: 'Rutina, pasado, viajes y comparar.', color: '#2f5be0' },
  B1: { name: 'Intermedio', desc: 'Contar historias, opinar, hipótesis, trabajo.', color: '#7a3fd1' },
  B2: { name: 'Intermedio alto', desc: 'Matices, debate y expresiones de nativo.', color: '#e07a00' },
  C1: { name: 'Avanzado', desc: 'Registro culto, literatura y francés de la calle.', color: '#e5383b' }
};
const PROPER = new Set(['Marie', 'Paul', 'Sophie', 'Léa', 'Paris', 'Lyon', 'Barcelone', 'France', 'Picasso']);

const LS = window.LESSONS.map((l, idx) => {
  const lines = s => s.trim().split('\n').map(x => x.trim()).filter(Boolean);
  const cards = [];
  let cur = null;
  lines(l.th).forEach(x => {
    if (x.startsWith('# ')) { cur = { h: x.slice(2), lines: [] }; cards.push(cur); }
    else if (cur) cur.lines.push(x);
  });
  const v = lines(l.v).map(x => { const [fr, es, ca] = x.split('|'); return { fr, es, ca: ca || '' }; });
  const s = lines(l.s).map(x => { const [fr, es] = x.split('|'); return { fr, es }; });
  return { ...l, idx, cards, v, s, sub: cards.map(c => c.h).slice(0, 2).join(' · ') };
});
const WORDS = {};
LS.forEach(l => l.v.forEach(w => { if (!WORDS[w.fr]) WORDS[w.fr] = { ...w, l: l.idx }; }));

/* ================= estado ================= */
const def = () => ({ v: 1, done: {}, srs: {}, xp: 0, streak: 0, last: -1, days: {}, set: { free: false, sound: true, rate: 0.9, auto: true } });
let S = def();
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v) S = { ...def(), ...s, set: { ...def().set, ...(s.set || {}) } }; } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

const streakNow = () => (S.last >= today() - 1 ? S.streak : 0);
const isDone = l => !!S.done[l.id];
const unlocked = l => S.set.free || l.idx === 0 || isDone(LS[l.idx - 1]);
const nextLesson = () => LS.find(l => !isDone(l)) || null;
const dueList = () => { const t = today(); return Object.keys(S.srs).filter(k => S.srs[k].due <= t && WORDS[k]); };
const learned = () => Object.keys(S.srs).filter(k => WORDS[k]);
function addXP(n) {
  const t = today();
  S.xp += n; S.days[t] = (S.days[t] || 0) + n;
  if (S.last !== t) { S.streak = S.last === t - 1 ? S.streak + 1 : 1; S.last = t; }
  save();
}

/* ================= audio ================= */
let voice = null;
const tts = 'speechSynthesis' in window;
function pickVoice() {
  if (!tts) return;
  const vs = speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang));
  voice = vs.find(v => /fr[-_]FR/i.test(v.lang) && /(Thomas|Amélie|Audrey|Marie|Google)/i.test(v.name)) || vs.find(v => /fr[-_]FR/i.test(v.lang)) || vs[0] || null;
}
if (tts) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function say(text, slow) {
  if (!tts || !text) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(plain(text));
    u.lang = 'fr-FR'; if (voice) u.voice = voice;
    u.rate = slow ? 0.6 : S.set.rate;
    speechSynthesis.speak(u);
  } catch (e) {}
}
let ac = null;
function beep(ok) {
  if (!S.set.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? [660, 880] : [300, 220];
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.1;
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch (e) {}
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) say(b.dataset.say, b.dataset.slow === '1');
});

/* ================= teoría ================= */
function renderCard(c) {
  let h = `<h2>${md(c.h)}</h2>`, ul = false;
  const close = () => { if (ul) { h += '</ul>'; ul = false; } };
  c.lines.forEach(x => {
    if (x.startsWith('* ')) { if (!ul) { h += '<ul>'; ul = true; } h += `<li>${md(x.slice(2))}</li>`; return; }
    close();
    if (x.startsWith('> ')) {
      const [fr, es] = x.slice(2).split(' | ');
      h += `<div class="ex"><button class="spk" data-say="${esc(plain(fr))}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${md(fr)}</div><div class="es">${md(es || '')}</div></div></div>`;
    } else if (x.startsWith('= ')) {
      const k = x.indexOf(':'), name = x.slice(2, k), forms = x.slice(k + 1).split(',').map(f => f.trim());
      h += `<div class="conj"><div class="h">${md(name)}</div><div class="g${forms.length % 2 ? ' one' : ''}">${forms.map(f => `<button data-say="${esc(f.replace(/ \/ [a-z]+/gi, ''))}">${esc(f)}</button>`).join('')}</div></div>`;
    } else if (x.startsWith('! ')) {
      h += `<div class="tip"><span>Pista catalana</span>${md(x.slice(2))}</div>`;
    } else h += `<p>${md(x)}</p>`;
  });
  close();
  return `<div class="th">${h}</div>`;
}

/* ================= navegación ================= */
let tab = 'home';
let R = null;
function go(t) { tab = t; R = null; render(); window.scrollTo(0, 0); }
function render() {
  if (R) return renderRun();
  ({ home: renderHome, review: renderReview, guide: renderGuide, words: renderWords, settings: renderSettings, theory: renderTheoryPage })[tab]();
}
function nav() {
  const b = (t, ic, label) => `<button class="${tab === t ? 'on' : ''}" data-tab="${t}">${ic}${label}</button>`;
  return `<nav class="nav"><div>${b('home', I.path, 'Aprender')}${b('review', I.cards, 'Repaso')}${b('guide', I.book, 'Gramática')}${b('words', I.abc, 'Palabras')}</div></nav>`;
}
app.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) go(t.dataset.tab);
});

/* ================= inicio ================= */
function weekStrip() {
  const t = today(), names = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  let h = '';
  for (let i = 6; i >= 0; i--) {
    const d = t - i, dow = new Date(d * 864e5).getUTCDay();
    h += `<span><i class="${S.days[d] ? 'on' : ''} ${i === 0 ? 'now' : ''}">${S.days[d] ? '✓' : ''}</i>${names[dow]}</span>`;
  }
  return `<div class="week">${h}</div>`;
}
function renderHome() {
  const nl = nextLesson(), due = dueList().length, xpToday = S.days[today()] || 0;
  const nDone = Object.keys(S.done).length;
  const hello = nDone === 0 ? 'Bienvenue !' : xpToday >= GOAL ? 'Bravo !' : 'Bonjour !';
  const sub = nDone === 0 ? 'Una lección al día y en unos meses estarás hablando francés.' : xpToday >= GOAL ? 'Objetivo de hoy cumplido. À demain !' : 'Tu lección de hoy te espera.';
  let today_ = '';
  if (nl) {
    today_ = `<div class="today"><span class="lv" style="background:${LEVELS[nl.lv].color}">${nl.lv} · Lección ${nl.idx + 1} de ${LS.length}</span>
      <h2>${esc(nl.t)}</h2><div class="mute small">${esc(nl.sub)}</div>
      <div class="goal"><i style="width:${Math.min(100, xpToday / GOAL * 100)}%"></i></div>
      <div class="small mute">Objetivo diario: ${Math.min(xpToday, GOAL)} / ${GOAL} XP</div>
      ${weekStrip()}
      <div class="btns"><button class="btn" data-start="${nl.idx}">${isStarted(nl) ? 'Continuar' : 'Empezar lección'}</button><button class="btn ${due ? 'red' : 'ghost'}" data-tab="review">Repaso${due ? ' · ' + due : ''}</button></div></div>`;
  } else {
    today_ = `<div class="today"><h2>¡Curso completado!</h2><p class="mute">Has terminado las ${LS.length} lecciones. Sigue con el repaso diario para no olvidar nada.</p>${weekStrip()}<div class="btns"><button class="btn red" data-tab="review">Repaso${due ? ' · ' + due : ''}</button><button class="btn ghost" data-tab="guide">Gramática</button></div></div>`;
  }
  let lv = '';
  Object.keys(LEVELS).forEach(k => {
    const ls = LS.filter(l => l.lv === k), d = ls.filter(isDone).length, L = LEVELS[k];
    lv += `<section class="level"><div class="lvh"><div class="badge" style="background:${L.color}">${k}</div><div style="flex:1"><h3>${L.name}</h3><div class="small mute">${L.desc}</div><div class="bar"><i style="width:${d / ls.length * 100}%;background:${L.color}"></i></div></div></div>`;
    ls.forEach(l => {
      const done = isDone(l), un = unlocked(l), next = nl && nl.idx === l.idx;
      const st = done ? S.done[l.id].stars : 0;
      lv += `<button class="les ${done ? 'done' : ''} ${next ? 'next' : ''} ${un ? '' : 'lock'}" data-les="${l.idx}">
        <span class="n">${done ? I.check : un ? l.idx + 1 : I.lock}</span>
        <span class="t">${esc(l.t)}<small>${esc(l.sub)}</small></span>
        ${done ? `<span class="stars">${[1, 2, 3].map(i => `<span class="${i <= st ? '' : 'off'}">${I.star}</span>`).join('')}</span>` : ''}
      </button>`;
    });
    lv += `</section>`;
  });
  app.innerHTML = `<header class="hero"><div class="top"><div class="stats"><span class="stat">${I.fire}${streakNow()}</span><span class="stat">${I.xp}${S.xp}</span><span class="stat">${I.cards}${learned().length}</span></div><button class="gear" data-tab="settings" aria-label="Ajustes">${I.gear}</button></div>
    <h1>${hello}</h1><p>${sub}</p>${today_}</header>
    <main class="content">${lv}</main>${nav()}`;
  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startLesson(+b.dataset.start));
  app.querySelectorAll('[data-les]').forEach(b => b.onclick = () => lessonSheet(LS[+b.dataset.les]));
}
const isStarted = () => false;

function modal(html, binds) {
  const m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = `<div role="dialog">${html}</div>`;
  m.onclick = e => { if (e.target === m) m.remove(); };
  document.body.appendChild(m);
  Object.entries(binds || {}).forEach(([sel, fn]) => { const el = m.querySelector(sel); if (el) el.onclick = () => { m.remove(); fn(); }; });
  m.querySelectorAll('[data-close]').forEach(b => b.onclick = () => m.remove());
  return m;
}
function lessonSheet(l) {
  if (!unlocked(l)) {
    modal(`<h3>Lección bloqueada</h3><p>Termina la lección anterior para desbloquearla. Si ya sabes francés, activa el «modo libre» en Ajustes.</p><button class="btn" data-close>Entendido</button>`);
    return;
  }
  const done = isDone(l);
  modal(`<span class="lvtag" style="background:${LEVELS[l.lv].color}">${l.lv}</span><h3>${esc(l.t)}</h3><p>${esc(l.cards.map(c => c.h).join(' · '))}</p>
    <p class="small">${l.v.length} palabras · ${l.s.length} frases · unos 10 minutos</p>
    <button class="btn" id="m-go">${done ? 'Repetir lección' : 'Empezar'}</button>
    <button class="btn ghost" id="m-th">Leer solo la teoría</button>`,
    { '#m-go': () => startLesson(l.idx), '#m-th': () => { theoryOf = l.idx; go('theory'); } });
}

/* ================= runner ================= */
function makeOrder(s, pool, listen) { return { k: 'ord', s, pool, listen }; }
function startLesson(i) {
  const L = LS[i], steps = [];
  L.cards.forEach(c => steps.push({ k: 'card', c, lv: L.lv }));
  L.v.forEach(w => steps.push({ k: 'word', w }));
  steps.push({ k: 'mem', ws: pick(L.v, 6) });
  pick(L.v, 6).forEach((w, j) => steps.push({ k: 'quiz', w, dir: j % 2, pool: L.v }));
  const ss = L.s;
  ss.forEach((s, j) => steps.push(makeOrder(s, ss, tts && j >= ss.length - 2)));
  steps.push({ k: 'mem', ws: pick(L.v, 6), title: 'Último reto: ¿las recuerdas todas?' });
  R = { mode: 'lesson', li: i, steps, i: 0, ok: 0, tot: 0, t0: Date.now() };
  window.scrollTo(0, 0);
  render();
}
function doneSentences() {
  return LS.filter(isDone).flatMap(l => l.s);
}
function startReview() {
  const t = today();
  let due = dueList().sort((a, b) => S.srs[a].due - S.srs[b].due).slice(0, 15);
  let practice = false;
  if (!due.length) { due = pick(learned(), 10); practice = true; }
  if (!due.length) return;
  const ws = due.map(k => WORDS[k]);
  const pool = learned().map(k => WORDS[k]);
  const steps = [];
  if (ws.length >= 4) steps.push({ k: 'mem', ws: pick(ws, Math.min(6, ws.length)) });
  shuffle(ws).forEach((w, j) => steps.push({ k: 'quiz', w, dir: j % 2, pool, srs: !practice }));
  const ds = doneSentences();
  pick(ds, 4).forEach((s, j) => steps.push(makeOrder(s, ds, tts && j % 2 === 1)));
  R = { mode: 'review', practice, steps, i: 0, ok: 0, tot: 0, t0: Date.now(), t };
  window.scrollTo(0, 0);
  render();
}
function next() {
  R.i++;
  window.scrollTo(0, 0);
  if (R.i >= R.steps.length) return finish();
  renderRun();
}
function grade(st, ok) {
  if (!st.again) { R.tot++; if (ok) R.ok++; }
  if (!ok && !st.again) R.steps.push({ ...st, again: true });
  if (st.srs && !st.again) {
    const x = S.srs[st.w.fr];
    if (x) { if (ok) { x.b = Math.min(x.b + 1, INT.length - 1); x.due = today() + INT[x.b]; } else { x.b = 1; x.due = today() + 1; } save(); }
  }
  beep(ok);
}
function quit() {
  modal(`<h3>¿Salir?</h3><p>Perderás el progreso de esta sesión.</p><button class="btn red" id="m-q">Salir</button><button class="btn ghost" data-close>Seguir aprendiendo</button>`,
    { '#m-q': () => { R = null; render(); } });
}
function shell(body, foot) {
  const p = R.i / R.steps.length * 100;
  app.innerHTML = `<div class="run"><div class="rtop"><button class="x" id="r-x" aria-label="Salir">${I.x}</button><div class="prog"><i style="width:${p}%"></i></div></div>
    <div class="rbody">${body}</div><div class="rfoot">${foot || ''}</div></div>`;
  document.getElementById('r-x').onclick = quit;
}
function feedback(ok, title, text, fr) {
  const f = document.createElement('div');
  f.className = 'fb ' + (ok ? 'ok' : 'bad');
  f.innerHTML = `<div><h4>${title}</h4>${text ? `<div class="row">${fr ? `<button class="spk" data-say="${esc(fr)}" aria-label="Escuchar">${I.spk}</button>` : ''}<p style="margin:0">${text}</p></div>` : ''}<button class="btn ${ok ? 'green' : 'red'}" id="fb-n">Continuar</button></div>`;
  document.body.appendChild(f);
  const b = f.querySelector('#fb-n');
  b.focus();
  b.onclick = () => { f.remove(); next(); };
}
function renderRun() {
  const st = R.steps[R.i];
  ({ card: runCard, word: runWord, mem: runMem, quiz: runQuiz, ord: runOrd })[st.k](st);
}

/* --- tarjeta de teoría --- */
function runCard(st) {
  shell(`<div class="kind">Gramática · ${st.lv}</div>${renderCard(st.c)}`, `<button class="btn" id="r-n">Entendido</button>`);
  document.getElementById('r-n').onclick = next;
}
/* --- palabra nueva --- */
function runWord(st) {
  const w = st.w;
  shell(`<div class="kind">Palabra nueva</div><div class="wcard">
    <button class="bigspk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button>
    <div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}</div>
    ${w.ca ? `<div class="ca"><b>CA</b> ${esc(w.ca)}</div>` : ''}</div>`, `<button class="btn" id="r-n">Siguiente</button>`);
  document.getElementById('r-n').onclick = next;
  if (S.set.auto) setTimeout(() => say(w.fr), 250);
}
/* --- memory --- */
function runMem(st) {
  const cards = shuffle(st.ws.flatMap((w, j) => [{ j, t: w.fr, fr: 1, w }, { j, t: w.es, w }]));
  shell(`<div class="kind">Memory</div><p class="q" style="font-size:20px">${st.title || 'Encuentra las parejas: francés y su significado'}</p>
    <div class="mem">${cards.map((c, i) => `<button class="mc ${c.fr ? 'fr' : ''}" data-i="${i}" style="${c.t.length > 26 ? 'font-size:12px' : c.t.length > 16 ? 'font-size:13.5px' : ''}"><span>${esc(c.t)}</span></button>`).join('')}</div>`,
    `<div class="small mute" id="m-info" style="text-align:center;padding:14px 0">Pulsa dos cartas</div>`);
  let open = [], found = 0, moves = 0, busy = false;
  const els = [...app.querySelectorAll('.mc')];
  els.forEach(el => el.onclick = () => {
    const i = +el.dataset.i, c = cards[i];
    if (busy || el.classList.contains('open') || el.classList.contains('ok')) return;
    el.classList.add('open', 'flip');
    setTimeout(() => el.classList.remove('flip'), 260);
    if (c.fr) say(c.t);
    open.push(i);
    if (open.length < 2) return;
    moves++;
    const [a, b] = open.map(k => cards[k]);
    const ea = els[open[0]], eb = els[open[1]];
    open = [];
    if (a.j === b.j && a.fr !== b.fr) {
      found++;
      setTimeout(() => { ea.classList.remove('open'); eb.classList.remove('open'); ea.classList.add('ok'); eb.classList.add('ok'); beep(true); }, 250);
      if (found === st.ws.length) {
        setTimeout(() => {
          const perfect = moves <= st.ws.length + 2;
          if (R.mode === 'lesson' || R.mode === 'review') { R.memBonus = (R.memBonus || 0) + (perfect ? 3 : 1); }
          document.querySelector('.rfoot').innerHTML = `<button class="btn green" id="r-n">${perfect ? '¡Memoria de elefante! ' : '¡Hecho! '}Continuar</button>`;
          document.getElementById('r-n').onclick = next;
        }, 450);
      }
    } else {
      busy = true;
      setTimeout(() => { ea.classList.add('bad'); eb.classList.add('bad'); beep(false); }, 250);
      setTimeout(() => { ea.classList.remove('open', 'bad'); eb.classList.remove('open', 'bad'); busy = false; }, 1100);
    }
    const inf = document.getElementById('m-info'); if (inf) inf.textContent = `Intentos: ${moves}`;
  });
}
/* --- quiz --- */
function runQuiz(st) {
  const w = st.w, toEs = st.dir === 0;
  const others = shuffle(st.pool.filter(x => x.fr !== w.fr && x.es !== w.es));
  const opts = shuffle([w, ...others.slice(0, 3)]);
  const prompt = toEs
    ? `<div class="prompt"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div class="w">${esc(w.fr)}</div></div>`
    : `<div class="prompt"><div class="w" style="color:var(--ink)">${esc(w.es)}</div></div>`;
  shell(`<div class="kind">${st.again ? 'Otra oportunidad' : toEs ? '¿Qué significa?' : '¿Cómo se dice en francés?'}</div>${prompt}
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(toEs ? o.es : o.fr)}</button>`).join('')}</div>`);
  if (toEs && S.set.auto) setTimeout(() => say(w.fr), 250);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const o = opts[+b.dataset.i], ok = o.fr === w.fr;
    bs.forEach(x => { x.disabled = true; if (opts[+x.dataset.i].fr === w.fr) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    grade(st, ok);
    say(w.fr);
    feedback(ok, ok ? pickPraise() : 'Casi…', `<b>${esc(w.fr)}</b> = ${esc(w.es)}${w.ca ? ` <span style="opacity:.75">(ca: ${esc(w.ca)})</span>` : ''}`, w.fr);
  });
}
const praises = ['¡Correcto!', '¡Muy bien!', 'Parfait !', 'Excellent !', '¡Genial!', 'Très bien !', 'Bravo !'];
const pickPraise = () => praises[Math.random() * praises.length | 0];

/* --- ordenar frase --- */
const norm = t => t.toLowerCase().replace(/[’`]/g, "'");
function tokens(fr) {
  const t = fr.replace(/[.,!?;:«»"]/g, ' ').split(/\s+/).filter(Boolean);
  if (t[0] && !PROPER.has(t[0])) t[0] = t[0][0].toLowerCase() + t[0].slice(1);
  return t;
}
function runOrd(st) {
  const s = st.s, want = tokens(s.fr);
  const wantSet = new Set(want.map(norm));
  const extra = shuffle([...new Set(st.pool.filter(x => x !== s).flatMap(x => tokens(x.fr)))].filter(t => !wantSet.has(norm(t)))).slice(0, want.length > 5 ? 3 : 2);
  const bank = shuffle([...want, ...extra]).map((t, i) => ({ t, i }));
  let chosen = [];
  const head = st.listen
    ? `<div class="kind">Dictado · escucha y ordena</div><div class="listen"><button class="bigspk" data-say="${esc(s.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk" style="background:var(--card);color:var(--blue2);box-shadow:var(--shadow);border:1px solid var(--line)" data-say="${esc(s.fr)}" data-slow="1" aria-label="Escuchar despacio">${I.slow}</button></div>`
    : `<div class="kind">${st.again ? 'Otra oportunidad' : 'Ordena la frase en francés'}</div><div class="bubble">${esc(s.es)}</div>`;
  shell(`${head}<div class="ans" id="ans"></div><div class="bank" id="bank">${bank.map(b => `<button class="tile" data-b="${b.i}">${esc(b.t)}</button>`).join('')}</div>`,
    `<button class="btn" id="r-c" disabled>Comprobar</button>`);
  if (st.listen) setTimeout(() => say(s.fr), 300);
  const ans = document.getElementById('ans'), chk = document.getElementById('r-c');
  const draw = () => {
    ans.innerHTML = chosen.map(i => `<button class="tile" data-a="${i}">${esc(bank[i].t)}</button>`).join('');
    app.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.b)));
    chk.disabled = !chosen.length;
    ans.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { chosen = chosen.filter(x => x !== +b.dataset.a); draw(); });
  };
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => {
    const i = +b.dataset.b;
    if (chosen.includes(i)) return;
    chosen.push(i); draw();
  });
  chk.onclick = () => {
    const got = chosen.map(i => norm(bank[i].t)).join(' ');
    const ok = got === want.map(norm).join(' ');
    app.querySelectorAll('.tile').forEach(t => t.disabled = true);
    chk.disabled = true;
    grade(st, ok);
    say(s.fr);
    feedback(ok, ok ? pickPraise() : 'Solución correcta:', `<b>${esc(s.fr)}</b><br><span style="opacity:.8">${esc(s.es)}</span>`, s.fr);
  };
}

/* --- resultado --- */
function finish() {
  const acc = R.tot ? R.ok / R.tot : 1;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const mins = Math.max(1, Math.round((Date.now() - R.t0) / 60000));
  let xp, title, line;
  if (R.mode === 'lesson') {
    const L = LS[R.li], first = !isDone(L);
    xp = (first ? 20 : 8) + stars * 5 + (R.memBonus || 0);
    const prev = S.done[L.id];
    S.done[L.id] = { stars: Math.max(stars, prev ? prev.stars : 0), n: (prev ? prev.n : 0) + 1, d: today() };
    let nw = 0;
    L.v.forEach(w => { if (!S.srs[w.fr]) { S.srs[w.fr] = { b: 1, due: today() + 1 }; nw++; } });
    title = first ? '¡Lección completada!' : '¡Lección repasada!';
    line = nw ? `${nw} palabras nuevas pasan a tu repaso diario. Mañana te las volveré a preguntar.` : 'Las palabras ya estaban en tu repaso.';
  } else {
    xp = 10 + Math.round(acc * 10) + (R.memBonus || 0);
    title = R.practice ? '¡Práctica hecha!' : '¡Repaso completado!';
    line = R.practice ? 'Hoy no tenías palabras pendientes: has practicado palabras al azar.' : 'Cada palabra que aciertas vuelve más tarde: así pasa a la memoria de largo plazo.';
  }
  addXP(xp);
  const mode = R.mode;
  R = null;
  app.innerHTML = `<div class="run"><div class="res">
    <div class="bigstars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">${I.bigstar}</span>`).join('')}</div>
    <h2>${title}</h2><p class="mute">${line}</p>
    <div class="kpis"><div class="kpi"><b>+${xp}</b><span class="small mute">XP</span></div><div class="kpi"><b>${Math.round(acc * 100)}%</b><span class="small mute">aciertos</span></div><div class="kpi"><b>${streakNow()}</b><span class="small mute">días seguidos</span></div></div>
    <p class="small mute">${mins} min · ${Math.round((S.days[today()] || 0))} / ${GOAL} XP hoy</p>
  </div><div class="rfoot"><button class="btn" id="r-home">Continuar</button>${mode === 'lesson' && dueList().length ? `<button class="btn ghost" id="r-rev" style="margin-top:10px">Hacer el repaso (${dueList().length})</button>` : ''}</div></div>`;
  document.getElementById('r-home').onclick = () => go('home');
  const rv = document.getElementById('r-rev'); if (rv) rv.onclick = startReview;
  confetti();
}
function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'conf';
  const cols = ['#1b3fa8', '#e5383b', '#f4b400', '#1f9d55', '#ffffff'];
  c.innerHTML = Array.from({ length: 60 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.random() * 5 | 0]};animation-delay:${Math.random() * 0.6}s;animation-duration:${1.6 + Math.random() * 1.4}s"></i>`).join('');
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 3500);
}

/* ================= repaso ================= */
function renderReview() {
  const due = dueList().length, n = learned().length;
  const boxes = [0, 0, 0, 0];
  learned().forEach(k => { const b = S.srs[k].b; boxes[b <= 1 ? 0 : b <= 3 ? 1 : b <= 5 ? 2 : 3]++; });
  const lbl = ['Nuevas', 'Aprendiendo', 'Consolidadas', 'Dominadas'], cl = ['#e5383b', '#f4b400', '#2f5be0', '#1f9d55'];
  const tom = Object.keys(S.srs).filter(k => S.srs[k].due === today() + 1).length;
  app.innerHTML = `<div class="pagehead"><h1>Repaso diario</h1><p>Repetición espaciada: cada palabra vuelve justo antes de que la olvides.</p></div>
  <main class="content" style="padding-top:4px">
    <div class="panel"><div class="row" style="align-items:flex-end"><div class="big">${due}</div><div class="mute" style="padding-bottom:4px">palabras para repasar hoy</div></div>
      <p class="small mute" style="margin:8px 0 14px">${n ? `Mañana: ${tom} · Total aprendidas: ${n}` : 'Completa tu primera lección para empezar a acumular palabras.'}</p>
      <button class="btn ${due ? 'red' : ''}" id="rv" ${n ? '' : 'disabled'}>${due ? 'Empezar repaso' : 'Práctica libre'}</button></div>
    ${n ? `<div class="panel"><h3>Tu memoria</h3>${boxes.map((b, i) => `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span>${lbl[i]}</span><b>${b}</b></div><div class="goal" style="margin:4px 0 0;height:12px"><i style="width:${n ? b / n * 100 : 0}%;background:${cl[i]}"></i></div></div>`).join('')}
      <p class="small mute" style="margin:8px 0 0">Una palabra queda «dominada» tras acertarla varias veces en días distintos (intervalos de 1, 3, 7, 14, 30… días).</p></div>` : ''}
    <div class="panel"><h3>Cómo aprender más rápido</h3><ul style="margin:0;padding-left:20px">
      <li><b>Primero el repaso</b>, luego la lección nueva.</li>
      <li><b>Repite en voz alta</b> cada frase después del audio.</li>
      <li><b>Usa tu catalán</b>: busca la palabra «prima» (fenêtre → finestra, fromage → formatge).</li>
      <li>Mejor 10 minutos cada día que una hora el domingo.</li></ul></div>
  </main>${nav()}`;
  const b = document.getElementById('rv'); if (b) b.onclick = startReview;
}

/* ================= gramática ================= */
let theoryOf = 0;
function renderGuide() {
  let h = '';
  Object.keys(LEVELS).forEach(k => {
    h += `<div class="lvh" style="margin-top:18px"><div class="badge" style="background:${LEVELS[k].color};width:40px;height:40px;font-size:15px;border-radius:12px">${k}</div><h3>${LEVELS[k].name}</h3></div>`;
    LS.filter(l => l.lv === k).forEach(l => {
      const un = unlocked(l) || isDone(l);
      h += `<button class="les ${un ? '' : 'lock'}" data-th="${l.idx}"><span class="n">${un ? l.idx + 1 : I.lock}</span><span class="t">${esc(l.t)}<small>${esc(l.cards.map(c => c.h).join(' · '))}</small></span></button>`;
    });
  });
  app.innerHTML = `<div class="pagehead"><h1>Gramática</h1><p>Toda la teoría de las lecciones, para consultar cuando quieras.</p></div><main class="content" style="padding-top:0">${h}</main>${nav()}`;
  app.querySelectorAll('[data-th]').forEach(b => b.onclick = () => {
    const l = LS[+b.dataset.th];
    if (!(unlocked(l) || isDone(l))) return lessonSheet(l);
    theoryOf = l.idx; tab = 'theory'; render(); window.scrollTo(0, 0);
  });
}
function renderTheoryPage() {
  const l = LS[theoryOf];
  const words = l.v.map(w => `<div class="word"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div></div></div>`).join('');
  const sents = l.s.map(s => `<div class="ex"><button class="spk" data-say="${esc(s.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(s.fr)}</div><div class="es">${esc(s.es)}</div></div></div>`).join('');
  app.innerHTML = `<div class="run" style="padding-bottom:0"><div class="rtop"><button class="x" id="t-b" aria-label="Volver">${I.x}</button><div style="flex:1;font-weight:700">${l.lv} · ${esc(l.t)}</div></div>
    <div style="padding:10px 0 calc(var(--sab) + 40px)">${l.cards.map(c => `<div class="panel">${renderCard(c)}</div>`).join('')}
    <div class="panel"><h3>Vocabulario</h3>${words}</div><div class="panel"><h3>Frases</h3>${sents}</div>
    <button class="btn" id="t-go">${isDone(l) ? 'Repetir lección' : 'Hacer la lección'}</button></div></div>`;
  document.getElementById('t-b').onclick = () => go('guide');
  document.getElementById('t-go').onclick = () => { if (unlocked(l)) startLesson(l.idx); else lessonSheet(l); };
}

/* ================= palabras ================= */
let q = '';
function renderWords() {
  const all = Object.values(WORDS);
  app.innerHTML = `<div class="pagehead"><h1>Palabras</h1><p>${learned().length} aprendidas de ${all.length}. Busca en francés, castellano o catalán.</p></div>
    <main class="content" style="padding-top:0"><input class="search" id="q" type="search" placeholder="Buscar… (ej. casa, maison, finestra)" value="${esc(q)}" autocomplete="off"><div id="wl"></div></main>${nav()}`;
  const inp = document.getElementById('q');
  const draw = () => {
    const n = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const qq = n(q.trim());
    const list = all.filter(w => S.set.free || S.srs[w.fr]).filter(w => !qq || n(w.fr + ' ' + w.es + ' ' + w.ca).includes(qq)).slice(0, 200);
    const lbl = b => b <= 1 ? 'nueva' : b <= 3 ? 'aprendiendo' : b <= 5 ? 'consolidada' : 'dominada';
    document.getElementById('wl').innerHTML = list.length ? list.map(w => `<div class="word"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div></div><span class="box">${S.srs[w.fr] ? lbl(S.srs[w.fr].b) : LS[w.l].lv}</span></div>`).join('')
      : `<p class="mute">${learned().length ? 'Nada encontrado.' : 'Aún no hay palabras: completa tu primera lección.'}</p>`;
  };
  inp.oninput = () => { q = inp.value; draw(); };
  draw();
}

/* ================= ajustes ================= */
function renderSettings() {
  const nDone = Object.keys(S.done).length;
  const days = Object.keys(S.days).length;
  const sw = (id, on, t, d) => `<div class="setrow"><div><b>${t}</b><div class="small mute">${d}</div></div><button class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${t}"></button></div>`;
  app.innerHTML = `<div class="pagehead"><h1>Ajustes</h1><p>Tu progreso se guarda solo en este móvil.</p></div><main class="content" style="padding-top:0">
    <div class="panel"><h3>Tu progreso</h3><div class="res" style="display:block"><div class="kpis" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:8px 0 0">
      <div class="kpi" style="text-align:center"><b>${nDone}/${LS.length}</b><span class="small mute">lecciones</span></div>
      <div class="kpi" style="text-align:center"><b>${learned().length}</b><span class="small mute">palabras</span></div>
      <div class="kpi" style="text-align:center"><b>${days}</b><span class="small mute">días activos</span></div></div></div></div>
    <div class="panel">
      ${sw('s-auto', S.set.auto, 'Audio automático', 'Pronuncia cada palabra al aparecer')}
      ${sw('s-sound', S.set.sound, 'Efectos de sonido', 'Pitido al acertar o fallar')}
      ${sw('s-free', S.set.free, 'Modo libre', 'Desbloquea todas las lecciones (si ya tienes nivel)')}
      <div class="setrow"><div><b>Velocidad de la voz</b><div class="small mute" id="s-rv">${Math.round(S.set.rate * 100)} %</div></div><input type="range" id="s-rate" min="0.5" max="1.2" step="0.05" value="${S.set.rate}"></div>
      <div class="setrow"><div><b>Probar voz</b><div class="small mute">${tts ? (voice ? esc(voice.name) : 'Voz francesa del sistema') : 'Este navegador no tiene voz'}</div></div><button class="spk" data-say="Bonjour ! Je m'appelle Thomas. Bienvenue en France.">${I.spk}</button></div>
    </div>
    <div class="panel"><h3>Copia de seguridad</h3><p class="small mute" style="margin:0 0 10px">Copia este texto y guárdalo en Notas. Para recuperar tu progreso, pégalo aquí y pulsa «Restaurar».</p>
      <textarea id="s-data" spellcheck="false">${esc(JSON.stringify(S))}</textarea>
      <div class="btns" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><button class="btn ghost" id="s-copy">Copiar</button><button class="btn ghost" id="s-load">Restaurar</button></div>
      <button class="btn ghost" id="s-reset" style="margin-top:10px;color:var(--bad)">Borrar todo el progreso</button></div>
    <div class="panel"><h3>Si no oyes la voz en iPhone</h3><p class="small mute" style="margin:0">Quita el modo silencio y sube el volumen. Para una voz mejor: Ajustes › Accesibilidad › Contenido leído › Voces › Francés, y descarga «Thomas» o «Amélie» (mejorada). Funciona sin internet.</p></div>
  </main>${nav()}`;
  const tog = (id, k) => document.getElementById(id).onclick = () => { S.set[k] = !S.set[k]; save(); renderSettings(); };
  tog('s-auto', 'auto'); tog('s-sound', 'sound'); tog('s-free', 'free');
  const r = document.getElementById('s-rate');
  r.oninput = () => { S.set.rate = +r.value; document.getElementById('s-rv').textContent = Math.round(S.set.rate * 100) + ' %'; save(); };
  r.onchange = () => say('Je parle français.');
  document.getElementById('s-copy').onclick = async () => {
    const t = document.getElementById('s-data');
    try { await navigator.clipboard.writeText(t.value); document.getElementById('s-copy').textContent = '¡Copiado!'; }
    catch (e) { t.select(); document.getElementById('s-copy').textContent = 'Texto seleccionado'; }
  };
  document.getElementById('s-load').onclick = () => {
    try {
      const s = JSON.parse(document.getElementById('s-data').value);
      if (!s || !s.v || !s.done) throw 0;
      S = { ...def(), ...s, set: { ...def().set, ...(s.set || {}) } }; save();
      modal(`<h3>Progreso restaurado</h3><p>${Object.keys(S.done).length} lecciones y ${learned().length} palabras.</p><button class="btn" data-close>Perfecto</button>`);
      renderSettings();
    } catch (e) { modal(`<h3>No se pudo restaurar</h3><p>El texto no es una copia válida. Pega exactamente lo que copiaste.</p><button class="btn" data-close>Vale</button>`); }
  };
  document.getElementById('s-reset').onclick = () => modal(`<h3>¿Borrar todo?</h3><p>Perderás lecciones, palabras y racha. No se puede deshacer.</p><button class="btn red" id="m-del">Borrar todo</button><button class="btn ghost" data-close>Cancelar</button>`,
    { '#m-del': () => { S = def(); save(); go('home'); } });
}

/* ================= arranque ================= */
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
