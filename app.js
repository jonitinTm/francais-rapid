{
/* ================= utilidades ================= */
const app = document.getElementById('app');
const KEY = 'fr_cat_v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/~~(.+?)~~/g, '<s>$1</s>');
const plain = s => s.replace(/\*\*|~~/g, '');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const rnd = a => a[Math.random() * a.length | 0];
const today = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const INT = [0, 1, 3, 7, 14, 30, 60, 120, 240];
const deacc = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
const norm = t => t.toLowerCase().replace(/[’`´]/g, "'").trim();
const clean = s => norm(s).replace(/[.,!?;:«»"()¿¡…]/g, ' ').replace(/\s*'\s*/g, "'").replace(/\s*-\s*/g, '-').replace(/\s+/g, ' ').trim();

const I = {
  spk: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  slow: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M4 17c0-4 3.5-7 8-7 3 0 5 1.5 6 3.5l2-.5c.6 0 1 .4 1 1s-.4 1-1 1h-1.5c-.5 1.8-2 3-4 3H6c-1.1 0-2-.4-2-1z"/></svg>',
  x: '<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  fire: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#ff9d2e"><path d="M12 2s5 4.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 1-3.5S9 11 10.5 11C10.5 7 12 2 12 2z"/></svg>',
  xp: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#f4b400"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  star: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  bigstar: '<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  lock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>',
  check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
  gear: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  path: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="6" cy="5" r="2.5"/><circle cx="18" cy="12" r="2.5"/><circle cx="7" cy="19" r="2.5"/><path d="M8.5 5.5 15.5 11M15.5 13l-6 5"/></svg>',
  cards: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/></svg>',
  book: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>',
  abc: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></svg>',
  trophy: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.3A5 5 0 0 1 13 14.9V18h3v3H8v-3h3v-3.1A5 5 0 0 1 8.3 12H8a4 4 0 0 1-4-4V5h3zm0 4H6v1a2 2 0 0 0 1 1.7zm10 0v2.7A2 2 0 0 0 18 8V7z"/></svg>',
  clock: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  bolt: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  pen: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></svg>',
  shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#5ab0ff"><path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/></svg>'
};
const coq = (sz = 84, mood = '') => {
  const happy = mood.includes('happy'), sad = mood.includes('sad');
  const eyes = happy
    ? '<path d="M36 43q5-7 10 0M54 43q5-7 10 0" stroke="#121a33" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
    : `<circle cx="41" cy="${sad ? 44 : 42}" r="6" fill="#121a33"/><circle cx="59" cy="${sad ? 44 : 42}" r="6" fill="#121a33"/><circle cx="43" cy="${sad ? 42 : 40}" r="2" fill="#fff"/><circle cx="61" cy="${sad ? 42 : 40}" r="2" fill="#fff"/>`
      + (sad ? '<path d="M33 33l12 3M67 33l-12 3" stroke="#121a33" stroke-width="2.6" stroke-linecap="round"/>' : '');
  const beak = happy
    ? '<path d="M43 50h14l-7 5z" fill="#ff9f1c"/><path d="M45 55h10l-5 6z" fill="#e8730c"/>'
    : sad ? '<path d="M45 52h10l-5 4z" fill="#ff9f1c"/>' : '<path d="M43 50h14l-7 8z" fill="#ff9f1c"/>';
  const arms = happy
    ? '<path d="M20 58q-12-14-6-24 6 8 12 18z" fill="#22305a"/><path d="M80 58q12-14 6-24-6 8-12 18z" fill="#22305a"/>'
    : '<path d="M20 56q-10 10-6 24 6-6 10-14z" fill="#22305a"/><path d="M80 56q10 10 6 24-6-6-10-14z" fill="#22305a"/>';
  return `<svg class="coq ${mood}" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true">
  <ellipse cx="38" cy="94" rx="9" ry="4" fill="#ff9f1c"/><ellipse cx="62" cy="94" rx="9" ry="4" fill="#ff9f1c"/>
  ${arms}
  <ellipse cx="50" cy="58" rx="31" ry="36" fill="#22305a"/>
  <path d="M50 30c-14 0-24 8-24 20 0 6 3 10 6 14-2 4-3 8-3 12 0 10 9 15 21 15s21-5 21-15c0-4-1-8-3-12 3-4 6-8 6-14 0-12-10-20-24-20z" fill="#fff"/>
  <circle cx="33" cy="52" r="4.5" fill="#ff8fa3" opacity=".7"/><circle cx="67" cy="52" r="4.5" fill="#ff8fa3" opacity=".7"/>
  ${eyes}${beak}
  <path d="M24 62q26 10 52 0v7q-26 10-52 0z" fill="#e5383b"/><path d="M64 68l6 14-9-2z" fill="#e5383b"/>
  <ellipse cx="44" cy="22" rx="24" ry="8" fill="#2f5be0" transform="rotate(-10 44 22)"/><rect x="42" y="10" width="4" height="7" rx="2" fill="#2f5be0"/>
  ${sad ? '<path d="M66 48q3 5 0 7-3-2 0-7z" fill="#5ab0ff"/>' : ''}</svg>`;
};
/* ================= datos del curso ================= */
const LEVELS = {
  A1: { name: 'Principiante', desc: 'Presentarte, describir, la casa, comer, comprar, moverte.', color: '#1f9d55' },
  A2: { name: 'Elemental', desc: 'Rutina, pasado, ciudad, emociones y viajes.', color: '#2f5be0' },
  B1: { name: 'Intermedio', desc: 'Historias, hipótesis, trabajo, estudios y amor.', color: '#7a3fd1' },
  B2: { name: 'Intermedio alto', desc: 'Matices, argumentar, cultura y actualidad.', color: '#e07a00' },
  C1: { name: 'Avanzado', desc: 'Registro culto, literatura, refranes y francofonía.', color: '#e5383b' }
};
const PROPER = new Set(['Marie', 'Paul', 'Sophie', 'Léa', 'Paris', 'Lyon', 'Barcelone', 'France', 'Picasso', 'Thomas', 'Julie', 'Genève', 'Belgique', 'Portugal', 'Dupont', 'Marie']);
const ORDER = window.ORDER || [];
const EXTRA = window.EXTRA || {};
const raw = window.LESSONS.slice().sort((a, b) => {
  const ia = ORDER.indexOf(a.id), ib = ORDER.indexOf(b.id);
  return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
});
const LS = raw.map((l, idx) => {
  const lines = s => (s || '').trim().split('\n').map(x => x.trim()).filter(Boolean);
  const cards = [];
  let cur = null;
  lines(l.th).forEach(x => {
    if (x.startsWith('# ')) { cur = { h: x.slice(2), lines: [] }; cards.push(cur); }
    else if (cur) cur.lines.push(x);
  });
  const v = lines(l.v).map(x => { const [fr, es, ca] = x.split('|'); return { fr, es, ca: ca || '' }; });
  const s = lines(l.s + '\n' + (EXTRA[l.id] || '')).map(x => { const [fr, es] = x.split('|'); return { fr, es }; });
  return { ...l, idx, cards, v, s, sub: cards.map(c => c.h).slice(0, 2).join(' · ') };
});
const WORDS = {};
LS.forEach(l => l.v.forEach(w => { if (!WORDS[w.fr]) WORDS[w.fr] = { ...w, l: l.idx }; }));
const SENTS = {};
LS.forEach(l => l.s.forEach(s => { SENTS[s.fr] = { ...s, l: l.idx }; }));

/* ================= estado ================= */
const def = () => ({ v: 2, name: '', goal: 40, onb: false, done: {}, srs: {}, xp: 0, streak: 0, last: -1, days: {}, best: 0, combo: 0,
  ach: {}, chest: -1, freeze: 0, mist: {}, exams: {}, timed: 0, typed: 0, stories: {}, set: { free: false, sound: true, rate: 0.9, auto: true } });
let S = def();
try {
  const s = JSON.parse(localStorage.getItem(KEY));
  if (s && s.v) { S = { ...def(), ...s, set: { ...def().set, ...(s.set || {}) } }; if (s.v === 1) { S.v = 2; S.onb = Object.keys(S.done).length > 0; } }
} catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}

const streakNow = () => { const t = today(); return S.last >= t - 1 ? S.streak : (S.last === t - 2 && S.freeze > 0 ? S.streak : 0); };
const isDone = l => !!S.done[l.id];
const unlocked = l => S.set.free || l.idx === 0 || isDone(l) || isDone(LS[l.idx - 1]);
const nextLesson = () => LS.find(l => !isDone(l)) || null;
const dueList = () => { const t = today(); return Object.keys(S.srs).filter(k => S.srs[k].due <= t && WORDS[k]); };
const learned = () => Object.keys(S.srs).filter(k => WORDS[k]);
const mistList = () => Object.keys(S.mist).filter(k => k.startsWith('s:') ? SENTS[k.slice(2)] : WORDS[k]);
const nm = () => S.name ? S.name : '';
const lvlInfo = xp => { let lv = 1, need = 120, rest = xp; while (rest >= need) { rest -= need; lv++; need = 120 + 40 * (lv - 1); } return { lv, rest, need }; };
const TITLES = ['Touriste', 'Visiteur', 'Voyageur', 'Étudiant', 'Curieux', 'Habitué', 'Bavard', 'Connaisseur', 'Parisien', 'Expert', 'Bilingue', 'Maître', 'Légende'];
const title = lv => TITLES[Math.min(Math.floor((lv - 1) / 3), TITLES.length - 1)];
function addXP(n) {
  const t = today();
  S.xp += n; S.days[t] = (S.days[t] || 0) + n;
  if (S.last !== t) {
    if (S.last === t - 1) S.streak++;
    else if (S.last === t - 2 && S.freeze > 0) { S.freeze--; S.streak++; }
    else S.streak = 1;
    S.last = t;
    if (S.streak % 7 === 0) S.freeze = Math.min(S.freeze + 1, 3);
  }
  save();
}

/* ================= logros ================= */
const ACH = [
  ['first', 'Premier pas', 'Completa tu primera lección', s => Object.keys(s.done).length >= 1],
  ['l5', 'En marcha', '5 lecciones completadas', s => Object.keys(s.done).length >= 5],
  ['l20', 'Constante', '20 lecciones completadas', s => Object.keys(s.done).length >= 20],
  ['l40', 'Imparable', '40 lecciones completadas', s => Object.keys(s.done).length >= 40],
  ['lall', 'Francophone', 'Todas las lecciones completadas', s => Object.keys(s.done).length >= LS.length],
  ['s3', 'Tres días seguidos', 'Racha de 3 días', s => s.streak >= 3],
  ['s7', 'Una semana entera', 'Racha de 7 días', s => s.streak >= 7],
  ['s30', 'Un mes sin fallar', 'Racha de 30 días', s => s.streak >= 30],
  ['s100', 'Cent jours', 'Racha de 100 días', s => s.streak >= 100],
  ['w100', 'Cien palabras', '100 palabras en tu memoria', s => Object.keys(s.srs).length >= 100],
  ['w300', 'Vocabulario sólido', '300 palabras en tu memoria', s => Object.keys(s.srs).length >= 300],
  ['w700', 'Diccionario andante', '700 palabras en tu memoria', s => Object.keys(s.srs).length >= 700],
  ['c10', 'Combo x10', '10 aciertos seguidos', s => s.best >= 10],
  ['c25', 'Combo x25', '25 aciertos seguidos', s => s.best >= 25],
  ['c50', 'Máquina', '50 aciertos seguidos', s => s.best >= 50],
  ['perfect', 'Perfection', 'Una lección sin un solo fallo', s => !!s.perfect],
  ['type50', 'Teclado de oro', '50 respuestas escritas correctas', s => s.typed >= 50],
  ['type300', 'Escritor', '300 respuestas escritas correctas', s => s.typed >= 300],
  ['t20', 'Rápido como el TGV', '20 aciertos en la contrarreloj', s => s.timed >= 20],
  ['t35', 'Relámpago', '35 aciertos en la contrarreloj', s => s.timed >= 35],
  ['exA1', 'Diploma A1', 'Aprueba el examen A1', s => !!s.exams.A1],
  ['exA2', 'Diploma A2', 'Aprueba el examen A2', s => !!s.exams.A2],
  ['exB1', 'Diploma B1', 'Aprueba el examen B1', s => !!s.exams.B1],
  ['exB2', 'Diploma B2', 'Aprueba el examen B2', s => !!s.exams.B2],
  ['exC1', 'Diploma C1', 'Aprueba el examen C1', s => !!s.exams.C1],
  ['h3', 'Lector', 'Lee 3 historias', s => Object.keys(s.stories || {}).length >= 3],
  ['hall', 'Ratón de biblioteca', 'Lee todas las historias', s => Object.keys(s.stories || {}).length >= (window.STORIES || []).length],
  ['clean', 'Sin errores pendientes', 'Vacía tu cuaderno de errores', s => !!s.cleaned]
];
function checkAch() {
  const got = [];
  ACH.forEach(([id, t, d, f]) => { if (!S.ach[id] && f(S)) { S.ach[id] = today(); got.push([t, d]); } });
  if (got.length) save();
  return got;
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
function tone(notes, type = 'sine', gap = 0.09, vol = 0.16) {
  if (!S.set.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.22);
    });
  } catch (e) {}
}
const beep = ok => ok ? tone([660, 880]) : tone([300, 220], 'triangle');
const fanfare = () => tone([523, 659, 784, 1047, 784, 1047], 'sine', 0.11, 0.18);
const comboSnd = n => tone([523, 659, 784, 1047].map(f => f * (1 + Math.min(n, 30) / 60)), 'square', 0.06, 0.07);
document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (b) say(b.dataset.say, b.dataset.slow === '1');
});

/* ================= efectos ================= */
function toast(html, cls = '') {
  const t = document.createElement('div');
  t.className = 'toast ' + cls;
  t.innerHTML = html;
  document.body.appendChild(t);
  setTimeout(() => t.classList.add('out'), 2300);
  setTimeout(() => t.remove(), 2800);
}
function floatXP(n, x, y) {
  const f = document.createElement('div');
  f.className = 'fxp'; f.textContent = '+' + n + ' XP';
  f.style.left = (x || innerWidth / 2) + 'px'; f.style.top = (y || 90) + 'px';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), 1100);
}
function confetti(n = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('div'); c.className = 'conf';
  const cols = ['#1b3fa8', '#e5383b', '#f4b400', '#1f9d55', '#ffffff', '#7a3fd1'];
  c.innerHTML = Array.from({ length: n }, () => `<i style="left:${Math.random() * 100}%;background:${rnd(cols)};animation-delay:${Math.random() * 0.6}s;animation-duration:${1.6 + Math.random() * 1.4}s"></i>`).join('');
  document.body.appendChild(c);
  setTimeout(() => c.remove(), 3600);
}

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
  if (!S.onb) return onboarding();
  if (R) return renderRun();
  ({ home: renderHome, review: renderReview, guide: renderGuide, words: renderWords, settings: renderSettings, theory: renderTheoryPage, me: renderMe })[tab]();
}
function nav() {
  const b = (t, ic, label) => `<button class="${tab === t ? 'on' : ''}" data-tab="${t}">${ic}${label}</button>`;
  return `<nav class="nav"><div>${b('home', I.path, 'Aprender')}${b('review', I.cards, 'Practicar')}${b('guide', I.book, 'Gramática')}${b('words', I.abc, 'Palabras')}${b('me', I.trophy, 'Yo')}</div></nav>`;
}
app.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]');
  if (t) go(t.dataset.tab);
});

/* ================= bienvenida ================= */
let ob = 0;
function onboarding() {
  const steps = [
    () => `<div class="obw">${coq(140, 'bounce')}<h1>Bonjour !</h1><p>Soy <b>Pépin</b>, un pingüino parisino y tu entrenador de francés. Con tu castellano y tu catalán vas a aprender muchísimo más rápido de lo que crees.</p></div><button class="btn" id="ob-n">¡Vamos!</button>`,
    () => `<div class="obw">${coq(110)}<h1>¿Cómo te llamas?</h1><p>Así te animo por tu nombre.</p><input class="search" id="ob-name" maxlength="20" placeholder="Tu nombre" value="${esc(S.name)}" autocomplete="given-name"></div><button class="btn" id="ob-n">Continuar</button>`,
    () => `<div class="obw">${coq(100)}<h1>¿Cuánto quieres entrenar al día, ${esc(nm() || 'campeón')}?</h1>
      <div class="opts">${[[25, 'Tranquilo', '≈ 10 min'], [40, 'Normal', '≈ 15 min · recomendado'], [70, 'Intenso', '≈ 25 min'], [110, 'Modo bestia', '≈ 40 min']].map(([g, t, d]) => `<button class="opt ${S.goal === g ? 'sel' : ''}" data-goal="${g}"><b>${t}</b> · ${g} XP <span class="mute small">${d}</span></button>`).join('')}</div></div><button class="btn" id="ob-n">Continuar</button>`,
    () => `<div class="obw">${coq(100)}<h1>¿Qué francés sabes ya?</h1>
      <div class="opts"><button class="opt ${!S.set.free ? 'sel' : ''}" data-lvl="0"><b>Nada o casi nada</b><br><span class="mute small">Empiezo desde el principio, paso a paso</span></button>
      <button class="opt ${S.set.free ? 'sel' : ''}" data-lvl="1"><b>Ya tengo base</b><br><span class="mute small">Desbloqueo todas las lecciones y elijo yo</span></button></div></div><button class="btn" id="ob-n">¡Empezar!</button>`
  ];
  app.innerHTML = `<div class="run ob"><div class="rbody">${steps[ob]()}</div><div class="dots">${steps.map((_, i) => `<i class="${i === ob ? 'on' : ''}"></i>`).join('')}</div></div>`;
  app.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.goal = +b.dataset.goal; onboarding(); });
  app.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { S.set.free = b.dataset.lvl === '1'; onboarding(); });
  const nInp = document.getElementById('ob-name');
  if (nInp) nInp.onkeydown = e => { if (e.key === 'Enter') document.getElementById('ob-n').click(); };
  document.getElementById('ob-n').onclick = () => {
    if (nInp) S.name = nInp.value.trim().slice(0, 20);
    if (ob === 0) say('Bonjour ! Bienvenue !');
    if (ob < steps.length - 1) { ob++; onboarding(); return; }
    S.onb = true; save(); go('home');
  };
}

/* ================= inicio ================= */
function weekStrip() {
  const t = today(), names = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  let h = '';
  for (let i = 6; i >= 0; i--) {
    const d = t - i, dow = new Date(d * 864e5).getUTCDay(), x = S.days[d] || 0;
    h += `<span><i class="${x >= S.goal ? 'on' : x ? 'half' : ''} ${i === 0 ? 'now' : ''}">${x >= S.goal ? '✓' : ''}</i>${names[dow]}</span>`;
  }
  return `<div class="week">${h}</div>`;
}
function coachLine() {
  const n = nm(), xpT = S.days[today()] || 0, due = dueList().length, st = streakNow(), h = new Date().getHours();
  const hi = h < 13 ? 'Bonjour' : h < 20 ? 'Salut' : 'Bonsoir';
  if (!Object.keys(S.done).length) return `${hi}${n ? ' ' + n : ''} ! Tu primera lección dura unos 15 minutos. ¡Empecemos!`;
  if (xpT >= S.goal) return rnd([`¡Objetivo cumplido${n ? ', ' + n : ''}! Cada minuto extra es francés que se queda para siempre.`, `Très bien${n ? ' ' + n : ''} ! Hoy ya has cumplido. ¿Un contrarreloj para rematar?`]);
  if (due >= 10) return `${hi}${n ? ' ' + n : ''} ! Tienes ${due} palabras a punto de olvidarse. Repásalas primero: son 3 minutos.`;
  if (st >= 2) return rnd([`¡${st} días seguidos${n ? ', ' + n : ''}! No rompas la racha hoy.`, `${hi} ! Racha de ${st} días. Tu cerebro ya espera su dosis de francés.`]);
  return rnd([`${hi}${n ? ' ' + n : ''} ! Una lección al día y en unos meses estarás hablando francés.`, `${hi} ! ¿Sabías que «fenêtre» viene del mismo latín que «finestra»? Tu catalán te ayuda.`, `Allez${n ? ' ' + n : ''} ! Hoy toca aprender algo nuevo.`]);
}
function renderHome() {
  const nl = nextLesson(), due = dueList().length, xpT = S.days[today()] || 0, L = lvlInfo(S.xp);
  let card;
  if (nl) {
    card = `<div class="today"><span class="lv" style="background:${LEVELS[nl.lv].color}">${nl.lv} · Lección ${nl.idx + 1} de ${LS.length}</span>
      <h2>${esc(nl.t)}</h2><div class="mute small">${esc(nl.sub)}</div>
      <div class="goal"><i style="width:${Math.min(100, xpT / S.goal * 100)}%"></i></div>
      <div class="small mute">Objetivo diario: ${Math.min(xpT, S.goal)} / ${S.goal} XP${S.chest === today() ? ' · cofre abierto' : ' · al llegar, ¡cofre sorpresa!'}</div>
      ${weekStrip()}
      <div class="btns"><button class="btn" data-start="${nl.idx}">Empezar lección</button><button class="btn ${due ? 'red' : 'ghost'}" data-tab="review">Repaso${due ? ' · ' + due : ''}</button></div></div>`;
  } else {
    card = `<div class="today"><h2>¡Curso completado!</h2><p class="mute">Has terminado las ${LS.length} lecciones. Mantén el francés con el repaso, la contrarreloj y los exámenes.</p>${weekStrip()}<div class="btns"><button class="btn red" data-tab="review">Practicar${due ? ' · ' + due : ''}</button><button class="btn ghost" data-tab="me">Logros</button></div></div>`;
  }
  let lv = '';
  Object.keys(LEVELS).forEach(k => {
    const ls = LS.filter(l => l.lv === k), d = ls.filter(isDone).length, LV = LEVELS[k];
    lv += `<section class="level"><div class="lvh"><div class="badge" style="background:${LV.color}">${k}</div><div style="flex:1"><h3>${LV.name}</h3><div class="small mute">${LV.desc}</div><div class="bar"><i style="width:${d / ls.length * 100}%;background:${LV.color}"></i></div><div class="small mute">${d} / ${ls.length} lecciones</div></div></div>`;
    ls.forEach(l => {
      const done = isDone(l), un = unlocked(l), next = nl && nl.idx === l.idx;
      const st = done ? S.done[l.id].stars : 0;
      lv += `<button class="les ${done ? 'done' : ''} ${next ? 'next' : ''} ${un ? '' : 'lock'}" data-les="${l.idx}">
        <span class="n">${done ? I.check : un ? l.idx + 1 : I.lock}</span>
        <span class="t">${esc(l.t)}<small>${esc(l.sub)}</small></span>
        ${done ? `<span class="stars">${[1, 2, 3].map(i => `<span class="${i <= st ? '' : 'off'}">${I.star}</span>`).join('')}</span>` : ''}
      </button>`;
    });
    const exOpen = S.set.free || d === ls.length, ex = S.exams[k];
    lv += `<button class="les exam ${ex ? 'done' : ''} ${exOpen ? '' : 'lock'}" data-exam="${k}" style="--c:${LV.color}"><span class="n">${exOpen ? I.trophy : I.lock}</span><span class="t">Examen ${k}<small>${ex ? `Aprobado con ${ex}% · repetir para mejorar` : exOpen ? '25 preguntas · aprueba con un 80% y gana tu diploma' : 'Se abre al terminar todas las lecciones del nivel'}</small></span></button>`;
    lv += `</section>`;
  });
  app.innerHTML = `<header class="hero"><div class="top"><div class="stats"><span class="stat">${I.fire}${streakNow()}${S.freeze ? `<span class="frz">${I.shield}${S.freeze}</span>` : ''}</span><span class="stat">${I.xp}${S.xp}</span><span class="stat lvpill">Nv ${L.lv}</span></div><button class="gear" data-tab="settings" aria-label="Ajustes">${I.gear}</button></div>
    <div class="coach">${coq(78, 'bounce')}<div class="say">${esc(coachLine())}</div></div>${card}</header>
    <main class="content">${lv}</main>${nav()}`;
  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startLesson(+b.dataset.start));
  app.querySelectorAll('[data-les]').forEach(b => b.onclick = () => lessonSheet(LS[+b.dataset.les]));
  app.querySelectorAll('[data-exam]').forEach(b => b.onclick = () => examSheet(b.dataset.exam));
}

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
    <p class="small">${l.v.length} palabras · ${l.s.length} frases · unos 15-20 minutos</p>
    <button class="btn" id="m-go">${done ? 'Repetir lección' : 'Empezar'}</button>
    <button class="btn ghost" id="m-th">Leer solo la teoría</button>`,
    { '#m-go': () => startLesson(l.idx), '#m-th': () => { theoryOf = l.idx; go('theory'); } });
}
function examSheet(k) {
  const ls = LS.filter(l => l.lv === k);
  if (!(S.set.free || ls.every(isDone))) {
    modal(`<h3>Examen ${k} bloqueado</h3><p>Completa las ${ls.length} lecciones del nivel ${k} para presentarte. Te quedan ${ls.filter(l => !isDone(l)).length}.</p><button class="btn" data-close>Entendido</button>`);
    return;
  }
  modal(`<h3>Examen ${k}</h3><p>25 preguntas de todo el nivel: vocabulario, frases, huecos y escritura. Sin pistas. Aprueba con un 80% para ganar tu diploma y 150 XP.</p><button class="btn" id="m-ex">Empezar examen</button><button class="btn ghost" data-close>Ahora no</button>`,
    { '#m-ex': () => startExam(k) });
}

/* ================= generadores de ejercicios ================= */
function tokens(fr) {
  const t = fr.replace(/[.,!?;:«»"—]/g, ' ').split(/\s+/).filter(Boolean);
  if (t[0] && !PROPER.has(t[0])) t[0] = t[0][0].toLowerCase() + t[0].slice(1);
  return t;
}
const singleWords = ws => ws.filter(w => !/[ ,']/.test(w.fr.replace(/^(le|la|les|l') ?/i, '')));
const bareWord = fr => fr.replace(/^(le |la |les |l')/i, '');
function spellable(ws) { return ws.filter(w => { const b = bareWord(w.fr.split(',')[0]); return !/[ ']/.test(b) && b.length >= 3 && b.length <= 10; }); }
function typeable(ws) { return ws.filter(w => w.fr.split(' ').length <= 3); }

function lessonSteps(L) {
  const steps = [{ k: 'intro', L }];
  L.cards.forEach(c => steps.push({ k: 'card', c, lv: L.lv }));
  for (let i = 0; i < L.v.length; i += 4) {
    const chunk = L.v.slice(i, i + 4);
    chunk.forEach(w => steps.push({ k: 'word', w }));
    if (chunk.length >= 3) steps.push({ k: 'match', ws: chunk, pool: L.v });
    const w = rnd(chunk);
    steps.push(tts ? { k: 'listen', w, pool: L.v } : { k: 'quiz', w, dir: 0, pool: L.v });
  }
  steps.push({ k: 'mem', ws: pick(L.v, 6) });
  pick(L.v, 6).forEach((w, j) => steps.push({ k: 'quiz', w, dir: j % 2, pool: L.v }));
  pick(spellable(L.v), 2).forEach(w => steps.push({ k: 'spell', w }));
  pick(typeable(L.v), 3).forEach(w => steps.push({ k: 'type', w }));
  const ss = shuffle(L.s);
  ss.slice(0, 3).forEach(s => steps.push({ k: 'gap', s, pool: L.s, vpool: L.v }));
  ss.forEach((s, j) => steps.push({ k: 'ord', s, pool: L.s, listen: tts && j % 4 === 3 }));
  const short = L.s.filter(s => tokens(s.fr).length <= 7);
  pick(short.length >= 2 ? short : L.s, 2).forEach((s, j) => steps.push({ k: 'typeS', s, listen: tts && j === 0 }));
  steps.push({ k: 'mem', ws: pick(L.v, 6), title: 'Reto final: ¿las recuerdas todas?' });
  steps.push({ k: 'recap', L });
  return steps;
}

/* ================= runner ================= */
function begin(mode, steps, extra) {
  R = { mode, steps, i: 0, ok: 0, tot: 0, t0: Date.now(), xp: 0, combo: 0, maxc: 0, ...extra };
  window.scrollTo(0, 0);
  render();
}
function startLesson(i) { begin('lesson', lessonSteps(LS[i]), { li: i }); }
function doneSentences() { return LS.filter(isDone).flatMap(l => l.s); }
function startReview() {
  let due = dueList().sort((a, b) => S.srs[a].due - S.srs[b].due).slice(0, 20);
  let practice = false;
  if (!due.length) { due = pick(learned(), 12); practice = true; }
  if (!due.length) return;
  const ws = due.map(k => WORDS[k]);
  const pool = learned().map(k => WORDS[k]);
  const steps = [];
  if (ws.length >= 4) steps.push({ k: 'match', ws: pick(ws, Math.min(5, ws.length)), pool });
  shuffle(ws).forEach((w, j) => {
    const r = j % 4;
    steps.push(r === 0 && typeable([w]).length ? { k: 'type', w, srs: !practice } : r === 1 && tts ? { k: 'listen', w, pool, srs: !practice } : { k: 'quiz', w, dir: j % 2, pool, srs: !practice });
  });
  const ds = doneSentences();
  pick(ds, 2).forEach(s => steps.push({ k: 'gap', s, pool: ds, vpool: pool }));
  pick(ds, 3).forEach((s, j) => steps.push({ k: 'ord', s, pool: ds, listen: tts && j === 2 }));
  if (ds.length) steps.push({ k: 'typeS', s: rnd(ds.filter(s => tokens(s.fr).length <= 7).concat(ds).slice(0, 30)), listen: tts });
  if (ws.length >= 6) steps.push({ k: 'mem', ws: pick(ws, 6) });
  begin('review', steps, { practice });
}
function startMistakes() {
  const ks = pick(mistList(), 15);
  if (!ks.length) return;
  const steps = [];
  const pool = learned().map(k => WORDS[k]).concat(Object.values(WORDS)).slice(0, 400);
  ks.forEach((k, j) => {
    if (k.startsWith('s:')) { const s = SENTS[k.slice(2)]; steps.push(j % 2 ? { k: 'ord', s, pool: LS[s.l].s } : { k: 'typeS', s, listen: false }); }
    else { const w = WORDS[k]; steps.push(j % 2 && typeable([w]).length ? { k: 'type', w } : { k: 'quiz', w, dir: j % 3 ? 1 : 0, pool }); }
  });
  begin('mist', steps);
}
function startExam(k) {
  const ls = LS.filter(l => l.lv === k), ws = ls.flatMap(l => l.v), ss = ls.flatMap(l => l.s);
  const steps = [];
  pick(ws, 8).forEach((w, j) => steps.push({ k: 'quiz', w, dir: j % 2, pool: ws }));
  pick(ss, 5).forEach(s => steps.push({ k: 'gap', s, pool: ss, vpool: ws }));
  pick(ss, 5).forEach(s => steps.push({ k: 'ord', s, pool: ss }));
  pick(typeable(ws), 4).forEach(w => steps.push({ k: 'type', w }));
  if (tts) pick(ws, 2).forEach(w => steps.push({ k: 'listen', w, pool: ws }));
  pick(ss.filter(s => tokens(s.fr).length <= 7), 1).forEach(s => steps.push({ k: 'typeS', s, listen: tts }));
  begin('exam', shuffle(steps).map(s => ({ ...s, noretry: true })), { lv: k });
}
function startTimed() {
  let pool = learned().map(k => WORDS[k]);
  if (pool.length < 12) pool = LS.slice(0, 3).flatMap(l => l.v);
  R = { mode: 'timed', pool, score: 0, combo: 0, maxc: 0, end: Date.now() + 60000, steps: [{}], i: 0, ok: 0, tot: 0, xp: 0, t0: Date.now() };
  runTimed();
}
function next() {
  R.i++;
  window.scrollTo(0, 0);
  if (R.i >= R.steps.length) return finish();
  renderRun();
}
function markMist(key, ok) {
  if (ok) { if (S.mist[key]) { S.mist[key].n--; if (S.mist[key].n <= 0) { delete S.mist[key]; if (!mistList().length) S.cleaned = 1; } } }
  else S.mist[key] = { n: 2, d: today() };
}
function grade(st, ok, el) {
  if (!st.again) { R.tot++; if (ok) R.ok++; }
  if (!ok && !st.again && !st.noretry) R.steps.push({ ...st, again: true });
  if (st.w) markMist(st.w.fr, ok);
  if (st.s && !st.w) markMist('s:' + st.s.fr, ok);
  if (st.srs && !st.again) {
    const x = S.srs[st.w.fr];
    if (x) { if (ok) { x.b = Math.min(x.b + 1, INT.length - 1); x.due = today() + INT[x.b]; } else { x.b = 1; x.due = today() + 1; } }
  }
  if (ok) {
    R.combo++; R.maxc = Math.max(R.maxc, R.combo);
    if (R.combo > S.best) S.best = R.combo;
    const mult = 1 + Math.floor(R.combo / 5);
    const g = 2 * mult; R.xp += g;
    const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    floatXP(g, r ? r.left + r.width / 2 : null, r ? r.top : null);
    if (R.combo % 5 === 0) {
      comboSnd(R.combo);
      toast(`<div class="row">${coq(44, 'bounce')}<div><b>¡Combo x${R.combo}!</b><br>${esc(rnd(['Estás on fire', 'Imparable', 'Incroyable !', 'Qué cabeza', 'Sigue así', 'C\'est magnifique !']))}${nm() ? ', ' + esc(nm()) : ''}. XP x${mult}</div></div>`, 'combo');
    } else beep(true);
  } else { R.combo = 0; beep(false); }
  updCombo();
  save();
}
function updCombo() {
  const c = document.getElementById('cmb');
  if (!c) return;
  c.innerHTML = R.combo >= 2 ? `${I.fire}<b>${R.combo}</b>` : '';
  c.classList.toggle('hot', R.combo >= 5);
  c.classList.remove('pop'); void c.offsetWidth; if (R.combo >= 2) c.classList.add('pop');
}
function quit() {
  modal(`${coq(70)}<h3>¿Ya te vas${nm() ? ', ' + esc(nm()) : ''}?</h3><p>Perderás el progreso de esta sesión${R && R.xp ? ` (${R.xp} XP)` : ''}.</p><button class="btn" data-close>Seguir aprendiendo</button><button class="btn ghost" id="m-q" style="color:var(--bad)">Salir</button>`,
    { '#m-q': () => { R = null; render(); } });
}
function shell(body, foot) {
  const p = R.i / R.steps.length * 100;
  app.innerHTML = `<div class="run"><div class="rtop"><button class="x" id="r-x" aria-label="Salir">${I.x}</button><div class="prog"><i style="width:${p}%"></i></div><div class="cmb" id="cmb"></div></div>
    <div class="rbody">${body}</div><div class="rfoot">${foot || ''}</div></div>`;
  document.getElementById('r-x').onclick = quit;
  updCombo();
}
function feedback(ok, title, text, fr, extra) {
  const f = document.createElement('div');
  f.className = 'fb ' + (ok ? 'ok' : 'bad');
  f.innerHTML = `<div><div class="fbh">${coq(58, ok ? 'happy hop' : 'sad')}<h4>${title}</h4></div>${text ? `<div class="row">${fr ? `<button class="spk" data-say="${esc(fr)}" aria-label="Escuchar">${I.spk}</button>` : ''}<p style="margin:0">${text}</p></div>` : ''}${extra ? `<p class="small" style="margin:8px 0 0">${extra}</p>` : ''}<button class="btn ${ok ? 'green' : 'red'}" id="fb-n" style="margin-top:12px">Continuar</button></div>`;
  document.body.appendChild(f);
  const b = f.querySelector('#fb-n');
  b.focus({ preventScroll: true });
  b.onclick = () => { f.remove(); next(); };
}
const praises = ['¡Correcto!', '¡Muy bien!', 'Parfait !', 'Excellent !', '¡Genial!', 'Très bien !', 'Bravo !', 'Super !', '¡Eso es!', 'Magnifique !'];
const pickPraise = () => rnd(praises) + (nm() && Math.random() < 0.25 ? ' ' + nm() : '');
function renderRun() {
  const st = R.steps[R.i];
  ({ intro: runIntro, card: runCard, word: runWord, match: runMatch, listen: runListen, mem: runMem, quiz: runQuiz, spell: runSpell, type: runType, gap: runGap, ord: runOrd, typeS: runTypeS, recap: runRecap, story: runStory, sq: runSq })[st.k](st);
}
const kindLbl = (st, t) => `<div class="kind">${st.again ? 'Otra oportunidad · ' : ''}${t}</div>`;

/* --- intro --- */
function runIntro(st) {
  const L = st.L;
  shell(`<div class="intro">${coq(120, 'bounce')}<span class="lvtag" style="background:${LEVELS[L.lv].color}">${L.lv} · Lección ${L.idx + 1}</span><h2>${esc(L.t)}</h2>
    <p class="mute">${nm() ? esc(nm()) + ', hoy' : 'Hoy'} vas a aprender:</p>
    <ul class="goals">${L.cards.map(c => `<li>${I.check}<span>${md(c.h)}</span></li>`).join('')}<li>${I.check}<span>${L.v.length} palabras nuevas y ${L.s.length} frases</span></li></ul>
    <p class="small mute">Cada 5 aciertos seguidos multiplicas tus XP.</p></div>`, `<button class="btn" id="r-n">¡Allons-y!</button>`);
  document.getElementById('r-n').onclick = next;
}
/* --- tarjeta de teoría --- */
function runCard(st) {
  shell(`${kindLbl(st, 'Gramática · ' + st.lv)}${renderCard(st.c)}`, `<button class="btn" id="r-n">Entendido</button>`);
  document.getElementById('r-n').onclick = next;
}
/* --- palabra nueva --- */
function runWord(st) {
  const w = st.w;
  shell(`${kindLbl(st, 'Palabra nueva')}<div class="wcard">
    <button class="bigspk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button>
    <div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}</div>
    ${w.ca ? `<div class="ca"><b>CA</b> ${esc(w.ca)}</div>` : ''}
    <p class="small mute" style="margin-top:14px">Repítela en voz alta 2 veces</p></div>`, `<button class="btn" id="r-n">Siguiente</button>`);
  document.getElementById('r-n').onclick = next;
  if (S.set.auto) setTimeout(() => say(w.fr), 250);
}
/* --- emparejar rápido --- */
function runMatch(st) {
  const ws = st.ws, L = shuffle(ws), Rr = shuffle(ws);
  shell(`${kindLbl(st, 'Empareja')}<p class="q" style="font-size:20px">Toca una palabra y su traducción</p>
    <div class="match"><div>${L.map(w => `<button class="mt fr" data-fr="${esc(w.fr)}">${esc(w.fr)}</button>`).join('')}</div><div>${Rr.map(w => `<button class="mt" data-es="${esc(w.fr)}">${esc(w.es)}</button>`).join('')}</div></div>`, '');
  let sel = null, done = 0, errs = 0;
  const all = [...app.querySelectorAll('.mt')];
  all.forEach(b => b.onclick = () => {
    if (b.classList.contains('ok')) return;
    if (b.dataset.fr) say(b.dataset.fr);
    if (!sel || (sel.dataset.fr && b.dataset.fr) || (sel.dataset.es && b.dataset.es)) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    const a = sel; sel = null; a.classList.remove('sel');
    const fa = a.dataset.fr || a.dataset.es, fb = b.dataset.fr || b.dataset.es;
    if (fa === fb) {
      a.classList.add('ok'); b.classList.add('ok'); done++; tone([700 + done * 80], 'sine', 0.05, 0.12);
      if (done === ws.length) {
        const ok = errs === 0;
        setTimeout(() => {
          if (!st.again) { R.tot++; if (ok) R.ok++; }
          if (ok) { R.combo++; R.maxc = Math.max(R.maxc, R.combo); R.xp += 4; floatXP(4); if (R.combo > S.best) S.best = R.combo; } else R.combo = 0;
          updCombo();
          document.querySelector('.rfoot').innerHTML = `<button class="btn green" id="r-n">${ok ? '¡Perfecto! ' : '¡Hecho! '}Continuar</button>`;
          document.getElementById('r-n').onclick = next;
        }, 300);
      }
    } else {
      errs++; beep(false);
      [a, b].forEach(x => { x.classList.add('bad'); setTimeout(() => x.classList.remove('bad'), 450); });
    }
  });
}
/* --- escuchar y elegir --- */
function runListen(st) {
  const w = st.w;
  const others = shuffle(st.pool.filter(x => x.fr !== w.fr));
  const opts = shuffle([w, ...others.slice(0, 3)]);
  shell(`${kindLbl(st, 'Escucha y elige lo que oyes')}<div class="listen"><button class="bigspk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk alt" data-say="${esc(w.fr)}" data-slow="1" aria-label="Escuchar despacio">${I.slow}</button></div>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o.fr)}</button>`).join('')}</div>`);
  setTimeout(() => say(w.fr), 300);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i].fr === w.fr;
    bs.forEach(x => { x.disabled = true; if (opts[+x.dataset.i].fr === w.fr) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    grade(st, ok, b);
    feedback(ok, ok ? pickPraise() : 'Era otra:', `<b>${esc(w.fr)}</b> = ${esc(w.es)}`, w.fr);
  });
}
/* --- memory --- */
function runMem(st) {
  const cards = shuffle(st.ws.flatMap((w, j) => [{ j, t: w.fr, fr: 1 }, { j, t: w.es }]));
  shell(`${kindLbl(st, 'Memory')}<p class="q" style="font-size:20px">${st.title || 'Encuentra las parejas: francés y su significado'}</p>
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
      setTimeout(() => { ea.classList.remove('open'); eb.classList.remove('open'); ea.classList.add('ok'); eb.classList.add('ok'); tone([600 + found * 90], 'sine', 0.05, 0.12); }, 250);
      if (found === st.ws.length) {
        setTimeout(() => {
          const perfect = moves <= st.ws.length + 3;
          const g = perfect ? 8 : 4; R.xp += g; floatXP(g);
          if (perfect) fanfare();
          document.querySelector('.rfoot').innerHTML = `<button class="btn green" id="r-n">${perfect ? '¡Memoria de elefante! +8 XP' : '¡Hecho! +4 XP'}</button>`;
          document.getElementById('r-n').onclick = next;
        }, 450);
      }
    } else {
      busy = true;
      setTimeout(() => { ea.classList.add('bad'); eb.classList.add('bad'); }, 250);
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
  shell(`${kindLbl(st, toEs ? '¿Qué significa?' : '¿Cómo se dice en francés?')}${prompt}
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(toEs ? o.es : o.fr)}</button>`).join('')}</div>`);
  if (toEs && S.set.auto) setTimeout(() => say(w.fr), 250);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i].fr === w.fr;
    bs.forEach(x => { x.disabled = true; if (opts[+x.dataset.i].fr === w.fr) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    grade(st, ok, b);
    say(w.fr);
    feedback(ok, ok ? pickPraise() : 'Casi…', `<b>${esc(w.fr)}</b> = ${esc(w.es)}${w.ca ? ` <span style="opacity:.75">(ca: ${esc(w.ca)})</span>` : ''}`, w.fr);
  });
}
/* --- deletrear con letras --- */
function runSpell(st) {
  const w = st.w, target = bareWord(w.fr.split(',')[0]).trim();
  const letters = [...target];
  const extra = pick([...'aeioursnltéè'].filter(c => !letters.includes(c)), 2);
  const bank = shuffle([...letters, ...extra]).map((t, i) => ({ t, i }));
  let chosen = [];
  shell(`${kindLbl(st, 'Deletrea la palabra')}<div class="bubble">${esc(w.es)}</div>
    <div class="spellans" id="ans"></div><div class="bank" id="bank">${bank.map(b => `<button class="tile let" data-b="${b.i}">${esc(b.t)}</button>`).join('')}</div>`,
    `<div class="btns" style="grid-template-columns:minmax(0,1fr) minmax(0,2fr)"><button class="btn ghost" id="r-u">Borrar</button><button class="btn" id="r-c" disabled>Comprobar</button></div>`);
  const ans = document.getElementById('ans'), chk = document.getElementById('r-c');
  const draw = () => {
    ans.innerHTML = letters.map((_, i) => `<span class="slot">${chosen[i] != null ? esc(bank[chosen[i]].t) : ''}</span>`).join('');
    app.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('used', chosen.includes(+b.dataset.b)));
    chk.disabled = chosen.length !== letters.length;
  };
  draw();
  app.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const i = +b.dataset.b; if (chosen.includes(i) || chosen.length >= letters.length) return; chosen.push(i); tone([500 + chosen.length * 40], 'sine', 0.05, 0.06); draw(); });
  document.getElementById('r-u').onclick = () => { chosen.pop(); draw(); };
  chk.onclick = () => {
    const got = chosen.map(i => bank[i].t).join('');
    const ok = got === target;
    app.querySelectorAll('.tile').forEach(t => t.disabled = true); chk.disabled = true;
    grade(st, ok, chk); say(w.fr);
    feedback(ok, ok ? pickPraise() : 'Se escribe así:', `<b>${esc(target)}</b> = ${esc(w.es)}`, w.fr);
  };
}
/* --- escribir con teclado --- */
const ACC = ['é', 'è', 'ê', 'à', 'â', 'ç', 'ù', 'û', 'î', 'ï', 'ô', 'œ', 'ë', "'", '-'];
function typingUI(placeholder) {
  return `<div class="typebox"><textarea id="ty" rows="2" lang="fr" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder)}"></textarea>
    <div class="acc">${ACC.map(c => `<button class="ak" data-k="${esc(c)}" tabindex="-1">${esc(c)}</button>`).join('')}</div></div>`;
}
function bindTyping(onSubmit) {
  const ty = document.getElementById('ty'), chk = document.getElementById('r-c');
  ty.oninput = () => { chk.disabled = !ty.value.trim(); };
  ty.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (ty.value.trim()) chk.click(); } };
  app.querySelectorAll('.ak').forEach(b => {
    b.onmousedown = e => e.preventDefault();
    b.onclick = () => {
      const s = ty.selectionStart ?? ty.value.length, e2 = ty.selectionEnd ?? s;
      ty.value = ty.value.slice(0, s) + b.dataset.k + ty.value.slice(e2);
      ty.selectionStart = ty.selectionEnd = s + b.dataset.k.length;
      ty.focus({ preventScroll: true }); ty.oninput();
    };
  });
  chk.onclick = () => { ty.disabled = true; chk.disabled = true; onSubmit(ty.value); };
  setTimeout(() => ty.focus({ preventScroll: true }), 300);
}
function checkTyped(input, answers, allowNoArticle) {
  const g = clean(input);
  const list = answers.map(clean);
  if (list.includes(g)) return { ok: true };
  if (list.map(deacc).includes(deacc(g))) return { ok: true, note: 'Correcto, pero ¡ojo con los acentos!' };
  if (allowNoArticle) {
    const bare = list.map(a => a.replace(/^(le |la |les |l')/, ''));
    if (bare.includes(g) || bare.map(deacc).includes(deacc(g))) return { ok: true, note: 'Bien. Recuerda aprenderla con su artículo.' };
  }
  const near = list.find(a => lev(deacc(a), deacc(g)) <= Math.max(1, Math.floor(a.length / 10)));
  if (near) return { ok: true, note: 'Casi perfecto: revisa la ortografía.' };
  return { ok: false };
}
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function runType(st) {
  const w = st.w;
  shell(`${kindLbl(st, 'Escríbelo en francés')}<div class="bubble">${esc(w.es)}</div>${typingUI('Escribe en francés…')}`,
    `<button class="btn" id="r-c" disabled>Comprobar</button>`);
  bindTyping(v => {
    const answers = w.fr.split(', ').concat(w.fr.includes(',') ? [w.fr] : []);
    const r = checkTyped(v, answers, true);
    if (r.ok) { S.typed++; }
    grade(st, r.ok, document.getElementById('ty')); say(w.fr);
    feedback(r.ok, r.ok ? pickPraise() : 'La respuesta era:', `<b>${esc(w.fr)}</b> = ${esc(w.es)}`, w.fr, r.note || (!r.ok ? `Tú escribiste: «${esc(v)}»` : ''));
  });
}
function runTypeS(st) {
  const s = st.s;
  const head = st.listen
    ? `${kindLbl(st, 'Dictado: escribe lo que oyes')}<div class="listen"><button class="bigspk" data-say="${esc(s.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk alt" data-say="${esc(s.fr)}" data-slow="1" aria-label="Escuchar despacio">${I.slow}</button></div>`
    : `${kindLbl(st, 'Traduce al francés')}<div class="bubble">${esc(s.es)}</div>`;
  shell(`${head}${typingUI(st.listen ? 'Escribe la frase…' : 'Escribe la traducción…')}`, `<button class="btn" id="r-c" disabled>Comprobar</button>`);
  if (st.listen) setTimeout(() => say(s.fr), 400);
  bindTyping(v => {
    const r = checkTyped(v, [s.fr], false);
    const loose = !r.ok && lev(deacc(clean(s.fr)), deacc(clean(v))) <= Math.max(2, Math.floor(clean(s.fr).length / 8));
    const ok = r.ok || loose;
    if (ok) S.typed++;
    grade(st, ok, document.getElementById('ty')); say(s.fr);
    feedback(ok, ok ? pickPraise() : 'La frase correcta:', `<b>${esc(s.fr)}</b><br><span style="opacity:.8">${esc(s.es)}</span>`, s.fr, r.note || (loose ? 'Casi perfecto: compara letra a letra.' : !ok ? `Tú escribiste: «${esc(v)}»` : ''));
  });
}
/* --- completar el hueco --- */
function runGap(st) {
  const s = st.s, tk = tokens(s.fr);
  const low = t => t[0] === t[0].toLowerCase();
  const cand = tk.map((t, i) => i).filter(i => low(tk[i]) && tk[i].replace(/[^a-zà-ÿœ]/gi, '').length >= 3);
  const gi = cand.length ? rnd(cand) : 0, ans = tk[gi];
  const used = new Set(tk.map(norm));
  const pool = [...new Set(st.pool.flatMap(x => tokens(x.fr)).concat((st.vpool || []).map(w => bareWord(w.fr)).filter(x => !x.includes(' '))))].filter(t => !used.has(norm(t)) && t.length >= 2 && low(t));
  const opts = shuffle([ans, ...pick(pool, 3)]);
  shell(`${kindLbl(st, 'Completa la frase')}<div class="gapq">${tk.map((t, i) => i === gi ? '<span class="gap" id="gp">____</span>' : esc(t)).join(' ')}</div><p class="mute" style="margin:0 0 16px">${esc(s.es)}</p>
    <div class="opts two">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const ok = norm(opts[+b.dataset.i]) === norm(ans);
    bs.forEach(x => { x.disabled = true; if (norm(opts[+x.dataset.i]) === norm(ans)) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    const gp = document.getElementById('gp'); gp.textContent = ans; gp.classList.add(ok ? 'gok' : 'gbad');
    grade(st, ok, b); say(s.fr);
    feedback(ok, ok ? pickPraise() : 'Faltaba:', `<b>${esc(s.fr)}</b>`, s.fr);
  });
}
/* --- ordenar frase --- */
function runOrd(st) {
  const s = st.s, want = tokens(s.fr);
  const wantSet = new Set(want.map(norm));
  const extra = shuffle([...new Set(st.pool.filter(x => x !== s).flatMap(x => tokens(x.fr)))].filter(t => !wantSet.has(norm(t)))).slice(0, want.length > 5 ? 3 : 2);
  const bank = shuffle([...want, ...extra]).map((t, i) => ({ t, i }));
  let chosen = [];
  const head = st.listen
    ? `${kindLbl(st, 'Dictado · escucha y ordena')}<div class="listen"><button class="bigspk" data-say="${esc(s.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk alt" data-say="${esc(s.fr)}" data-slow="1" aria-label="Escuchar despacio">${I.slow}</button></div>`
    : `${kindLbl(st, 'Ordena la frase en francés')}<div class="bubble">${esc(s.es)}</div>`;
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
    chosen.push(i); tone([440 + chosen.length * 30], 'sine', 0.05, 0.05); draw();
  });
  chk.onclick = () => {
    const got = chosen.map(i => norm(bank[i].t)).join(' ');
    const ok = got === want.map(norm).join(' ');
    app.querySelectorAll('.tile').forEach(t => t.disabled = true);
    chk.disabled = true;
    grade(st, ok, chk);
    say(s.fr);
    feedback(ok, ok ? pickPraise() : 'Solución correcta:', `<b>${esc(s.fr)}</b><br><span style="opacity:.8">${esc(s.es)}</span>`, s.fr);
  };
}
/* --- resumen --- */
function runRecap(st) {
  const L = st.L;
  shell(`${kindLbl(st, 'Resumen de la lección')}<h2 style="margin:0 0 6px;font-size:26px">Lo que te llevas hoy</h2><p class="mute" style="margin:0 0 10px">Toca para escuchar. Estas palabras volverán en tu repaso diario.</p>
    <div class="panel" style="margin:0">${L.v.map(w => `<div class="word"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}</div></div></div>`).join('')}</div>`,
    `<button class="btn green" id="r-n">Terminar lección</button>`);
  document.getElementById('r-n').onclick = next;
}


/* --- historias --- */
const STORIES = window.STORIES || [];
const storyOpen = h => S.set.free || h.lv === 'A1' || LS.some(l => l.lv === h.lv && isDone(l));
function startStory(i) {
  const h = STORIES[i];
  const lines = h.lines.map(l => ({ fr: l.fr.replace(/^—\s*/, ''), es: l.es.replace(/^—\s*/, '') }));
  const steps = [{ k: 'story', h }];
  h.qs.forEach(q => steps.push({ k: 'sq', q, h }));
  pick(lines.filter(l => tokens(l.fr).length <= 9 && tokens(l.fr).length >= 3), 2).forEach(s => steps.push({ k: 'ord', s, pool: lines }));
  pick(lines.filter(l => tokens(l.fr).length <= 8), 1).forEach(s => steps.push({ k: 'typeS', s, listen: tts }));
  begin('story', steps, { si: i });
}
function sayAll(lines) {
  if (!tts) return;
  try {
    speechSynthesis.cancel();
    lines.forEach(l => { const u = new SpeechSynthesisUtterance(plain(l)); u.lang = 'fr-FR'; if (voice) u.voice = voice; u.rate = S.set.rate; speechSynthesis.speak(u); });
  } catch (e) {}
}
function runStory(st) {
  const h = st.h;
  shell(`${kindLbl(st, 'Historia · ' + h.lv)}<h2 style="margin:0 0 4px;font-size:28px">${esc(h.t)}</h2><p class="small mute" style="margin:0 0 10px">Toca una línea para ver la traducción. Luego vienen preguntas.</p>
    <button class="btn ghost" id="s-all" style="margin-bottom:12px">${I.spk.replace('width="22"', 'width="20" style="display:inline;vertical-align:-4px;margin-right:6px"')}Escuchar la historia</button>
    <div class="story">${h.lines.map((l, i) => `<div class="sl" data-l="${i}"><button class="spk" data-say="${esc(l.fr.replace(/^—\s*/, ''))}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(l.fr)}</div><div class="es">${esc(l.es)}</div></div></div>`).join('')}</div>`,
    `<button class="btn" id="r-n">He terminado de leer</button>`);
  document.getElementById('s-all').onclick = () => sayAll(h.lines.map(l => l.fr.replace(/^—\s*/, '')));
  app.querySelectorAll('.sl').forEach(d => d.onclick = e => { if (!e.target.closest('.spk')) d.classList.toggle('show'); });
  document.getElementById('r-n').onclick = next;
}
function runSq(st) {
  const [q, ok, ...bad] = st.q;
  const opts = shuffle([ok, ...bad]);
  shell(`${kindLbl(st, 'Comprensión · ' + st.h.t)}<div class="prompt"><div class="w" style="color:var(--ink);font-size:24px">${esc(q)}</div></div>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>
    <details class="small mute" style="margin-top:16px"><summary>Volver a leer la historia</summary>${st.h.lines.map(l => `<p style="margin:6px 0">${esc(l.fr)}</p>`).join('')}</details>`);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const good = opts[+b.dataset.i] === ok;
    bs.forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === ok) x.classList.add('ok'); });
    if (!good) b.classList.add('bad');
    grade(st, good, b);
    feedback(good, good ? pickPraise() : 'La respuesta era:', `<b>${esc(ok)}</b>`);
  });
}

/* --- contrarreloj --- */
function runTimed() {
  if (!R) return;
  const w = rnd(R.pool), toEs = Math.random() < 0.6;
  const others = shuffle(R.pool.filter(x => x.fr !== w.fr && x.es !== w.es)).slice(0, 3);
  const opts = shuffle([w, ...others]);
  app.innerHTML = `<div class="run"><div class="rtop"><button class="x" id="r-x" aria-label="Salir">${I.x}</button><div class="prog timer"><i id="tbar"></i></div><div class="cmb" id="cmb"></div></div>
    <div class="rbody"><div class="row" style="justify-content:space-between"><div class="kind">Contrarreloj · ${toEs ? '¿Qué significa?' : '¿Cómo se dice?'}</div><div class="tscore" id="tsc">${R.score}</div></div>
    <div class="prompt"><div class="w" style="${toEs ? '' : 'color:var(--ink)'}">${esc(toEs ? w.fr : w.es)}</div></div>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(toEs ? o.es : o.fr)}</button>`).join('')}</div></div></div>`;
  document.getElementById('r-x').onclick = () => { clearInterval(R.tick); R = null; render(); };
  updCombo();
  const bar = document.getElementById('tbar');
  clearInterval(R.tick);
  const tickF = () => {
    if (!R) return;
    const left = R.end - Date.now();
    bar.style.width = Math.max(0, left / 600) + '%';
    bar.style.background = left < 10000 ? 'var(--bad)' : 'var(--gold)';
    if (left <= 0) { clearInterval(R.tick); finishTimed(); }
  };
  R.tick = setInterval(tickF, 100); tickF();
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i].fr === w.fr;
    b.classList.add(ok ? 'ok' : 'bad');
    R.tot++;
    if (ok) { R.ok++; R.score++; R.combo++; R.maxc = Math.max(R.maxc, R.combo); if (R.combo > S.best) S.best = R.combo; R.end += 1000; floatXP(1, null, 120); if (R.combo % 5 === 0) comboSnd(R.combo); else beep(true); }
    else { R.combo = 0; R.end -= 2000; beep(false); markMist(w.fr, false); }
    setTimeout(runTimed, ok ? 180 : 600);
  });
}
function finishTimed() {
  const sc = R.score, rec = sc > S.timed;
  if (rec) S.timed = sc;
  addXP(sc + 5);
  const got = checkAch();
  R = null;
  app.innerHTML = `<div class="run"><div class="res">${coq(120, rec ? 'bounce' : '')}<h2>${rec ? '¡Nuevo récord!' : '¡Tiempo!'}</h2>
    <div class="big" style="font-size:72px">${sc}</div><p class="mute">aciertos · récord: ${S.timed}</p><p class="small mute">Cada acierto suma 1 segundo y cada fallo resta 2.</p></div>
    <div class="rfoot"><button class="btn" id="t-again">Otra vez</button><button class="btn ghost" id="t-out" style="margin-top:10px">Salir</button></div></div>`;
  if (rec) { fanfare(); confetti(); }
  document.getElementById('t-again').onclick = startTimed;
  document.getElementById('t-out').onclick = () => go('review');
  showAch(got);
}

/* --- resultado --- */
function finish() {
  const acc = R.tot ? R.ok / R.tot : 1;
  const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
  const mins = Math.max(1, Math.round((Date.now() - R.t0) / 60000));
  const lvBefore = lvlInfo(S.xp).lv;
  let bonus = 0, ttl, line, mode = R.mode, passed = false;
  const examLv = R.lv;
  if (mode === 'lesson') {
    const L = LS[R.li], first = !isDone(L);
    bonus = (first ? 30 : 10) + stars * 5;
    const prev = S.done[L.id];
    S.done[L.id] = { stars: Math.max(stars, prev ? prev.stars : 0), n: (prev ? prev.n : 0) + 1, d: today() };
    if (acc === 1 && R.tot >= 10) S.perfect = 1;
    let nw = 0;
    L.v.forEach(w => { if (!S.srs[w.fr]) { S.srs[w.fr] = { b: 1, due: today() + 1 }; nw++; } });
    ttl = acc === 1 ? 'Parfait ! ¡Sin un fallo!' : first ? '¡Lección completada!' : '¡Lección repasada!';
    line = nw ? `${nw} palabras nuevas entran en tu repaso diario. Mañana te las vuelvo a preguntar${nm() ? ', ' + nm() : ''}.` : 'Las palabras ya estaban en tu repaso.';
  } else if (mode === 'exam') {
    const pct = Math.round(acc * 100); passed = pct >= 80;
    if (passed) { S.exams[R.lv] = Math.max(S.exams[R.lv] || 0, pct); bonus = 150; } else bonus = 20;
    ttl = passed ? `¡Diploma ${R.lv} conseguido!` : 'Casi… ¡a la próxima!';
    line = passed ? `Has aprobado el nivel ${R.lv} con un ${pct}%. Eres oficialmente nivel ${R.lv} en esta app.` : `Has sacado un ${pct}%. Necesitas un 80%. Repasa tu cuaderno de errores y vuelve a intentarlo.`;
  } else if (mode === 'story') {
    const h = STORIES[R.si]; const first = !S.stories[h.id];
    S.stories[h.id] = Math.max(S.stories[h.id] || 0, Math.round(acc * 100));
    bonus = first ? 30 : 10; ttl = '¡Historia completada!'; line = `Has leído «${h.t}» y has respondido ${Math.round(acc * 100)}% bien.`;
  } else if (mode === 'mist') {
    bonus = 15; ttl = '¡Errores corregidos!'; line = `Te quedan ${mistList().length} en el cuaderno. Cada error se borra al acertarlo 2 veces.`;
  } else {
    bonus = 15 + Math.round(acc * 10);
    ttl = R.practice ? '¡Práctica hecha!' : '¡Repaso completado!';
    line = R.practice ? 'No tenías palabras pendientes: has practicado palabras al azar.' : 'Cada palabra que aciertas vuelve más tarde: así pasa a la memoria de largo plazo.';
  }
  const xp = R.xp + bonus, maxc = R.maxc;
  addXP(xp);
  const lvAfter = lvlInfo(S.xp).lv;
  const got = checkAch();
  const chestReady = (S.days[today()] || 0) >= S.goal && S.chest !== today();
  R = null;
  app.innerHTML = `<div class="run"><div class="res">
    ${coq(110, 'bounce')}
    <div class="bigstars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">${I.bigstar}</span>`).join('')}</div>
    <h2>${ttl}</h2><p class="mute">${esc(line)}</p>
    <div class="kpis"><div class="kpi"><b>+${xp}</b><span class="small mute">XP</span></div><div class="kpi"><b>${Math.round(acc * 100)}%</b><span class="small mute">aciertos</span></div><div class="kpi"><b>${maxc}</b><span class="small mute">mejor combo</span></div></div>
    <p class="small mute">${mins} min · racha ${streakNow()} días · ${Math.min(S.days[today()] || 0, 9999)} / ${S.goal} XP hoy</p>
  </div><div class="rfoot"><button class="btn" id="r-home">${chestReady ? 'Abrir cofre del día' : 'Continuar'}</button>${mode === 'lesson' && dueList().length ? `<button class="btn ghost" id="r-rev" style="margin-top:10px">Hacer el repaso (${dueList().length})</button>` : ''}</div></div>`;
  document.getElementById('r-home').onclick = () => chestReady ? openChest() : go('home');
  const rv = document.getElementById('r-rev'); if (rv) rv.onclick = startReview;
  confetti(passed ? 120 : 60); fanfare();
  const after = () => showAch(got);
  if (lvAfter > lvBefore) {
    setTimeout(() => { modal(`<div style="text-align:center">${coq(110, 'bounce')}<h3 style="font-size:28px">¡Nivel ${lvAfter}!</h3><p>Ahora eres <b>${title(lvAfter)}</b>${nm() ? ', ' + esc(nm()) : ''}. ¡Sigue así!</p><button class="btn" data-close>¡Genial!</button></div>`); fanfare(); confetti(80); after(); }, 700);
  } else after();
  if (passed) setTimeout(() => modal(`<div style="text-align:center"><div class="diploma"><span>Diplôme</span><b>Nivel ${examLv}</b><small>Français ràpid · ${new Date().toLocaleDateString('es-ES')}</small></div><p>Lo tienes guardado en tu perfil.</p><button class="btn" data-close>¡Merci !</button></div>`), 1400);
}
function showAch(list) {
  list.forEach(([t, d], i) => setTimeout(() => { toast(`<div class="row"><span class="medal">${I.trophy}</span><div><b>Logro: ${esc(t)}</b><br>${esc(d)}</div></div>`, 'ach'); tone([784, 988, 1175], 'sine', 0.08, 0.14); }, 1200 + i * 2600));
}
function openChest() {
  const xp = 15 + (Math.random() * 30 | 0), frz = Math.random() < 0.25 && S.freeze < 3;
  const m = modal(`<div style="text-align:center"><h3>Cofre del día</h3><p>Has cumplido tu objetivo. ¡Ábrelo!</p><button class="chest" id="ch">${chestSVG()}</button><p class="small mute">Toca el cofre</p></div>`);
  m.onclick = null;
  m.querySelector('#ch').onclick = () => {
    S.chest = today(); addXP(xp); if (frz) { S.freeze++; save(); }
    tone([392, 523, 659, 784, 1047], 'sine', 0.08, 0.18); confetti(90);
    m.querySelector('div').innerHTML = `<div style="text-align:center">${coq(100, 'bounce')}<h3>+${xp} XP</h3>${frz ? `<p>${I.shield} ¡Y un <b>protector de racha</b>! Si un día no puedes entrenar, tu racha no se pierde.</p>` : '<p>¡Vuelve mañana para otro cofre!</p>'}<button class="btn" id="ch-ok">¡Bien!</button></div>`;
    m.querySelector('#ch-ok').onclick = () => { m.remove(); go('home'); };
  };
}
const chestSVG = () => `<svg width="140" height="120" viewBox="0 0 140 120"><rect x="15" y="50" width="110" height="60" rx="8" fill="#a0522d"/><path d="M15 55c0-25 20-40 55-40s55 15 55 40z" fill="#c8733a"/><rect x="15" y="50" width="110" height="10" fill="#f4b400"/><rect x="60" y="45" width="20" height="28" rx="4" fill="#f4b400"/><circle cx="70" cy="60" r="4" fill="#7a3b12"/><rect x="25" y="60" width="8" height="50" fill="#f4b400"/><rect x="107" y="60" width="8" height="50" fill="#f4b400"/></svg>`;

/* ================= practicar ================= */
function renderReview() {
  const due = dueList().length, n = learned().length, mi = mistList().length;
  const boxes = [0, 0, 0, 0];
  learned().forEach(k => { const b = S.srs[k].b; boxes[b <= 1 ? 0 : b <= 3 ? 1 : b <= 5 ? 2 : 3]++; });
  const lbl = ['Nuevas', 'Aprendiendo', 'Consolidadas', 'Dominadas'], cl = ['#e5383b', '#f4b400', '#2f5be0', '#1f9d55'];
  const tom = Object.keys(S.srs).filter(k => S.srs[k].due === today() + 1).length;
  app.innerHTML = `<div class="pagehead"><h1>Practicar</h1><p>Repasa justo antes de olvidar, corrige tus errores y pica tu récord.</p></div>
  <main class="content" style="padding-top:4px">
    <div class="panel"><div class="row" style="align-items:flex-end"><div class="big">${due}</div><div class="mute" style="padding-bottom:4px">palabras para repasar hoy</div></div>
      <p class="small mute" style="margin:8px 0 14px">${n ? `Mañana: ${tom} · Total aprendidas: ${n}` : 'Completa tu primera lección para empezar a acumular palabras.'}</p>
      <button class="btn ${due ? 'red' : ''}" id="rv" ${n ? '' : 'disabled'}>${due ? 'Empezar repaso' : 'Práctica libre'}</button></div>
    <div class="modes">
      <button class="mode" id="md-t"><span style="background:#f4b400">${I.clock}</span><b>Contrarreloj</b><small>60 segundos. Récord: ${S.timed}</small></button>
      <button class="mode" id="md-m" ${mi ? '' : 'disabled'}><span style="background:#e5383b">${I.pen}</span><b>Mis errores</b><small>${mi ? mi + ' por corregir' : '¡Cuaderno vacío!'}</small></button>
    </div>
    <div class="panel"><h3>Historias</h3><p class="small mute" style="margin:0 0 6px">Lecturas con audio y preguntas de comprensión. Se abren al empezar cada nivel.</p>
      ${STORIES.map((h, i) => { const o = storyOpen(h), d = S.stories[h.id]; return `<button class="les ${d ? 'done' : ''} ${o ? '' : 'lock'}" data-story="${i}"><span class="n">${d ? I.check : o ? I.book : I.lock}</span><span class="t">${esc(h.t)}<small>${h.lv} · ${h.lines.length} líneas · ${h.qs.length} preguntas${d ? ' · ' + d + '%' : ''}</small></span></button>`; }).join('')}</div>
    ${n ? `<div class="panel"><h3>Tu memoria</h3>${boxes.map((b, i) => `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span>${lbl[i]}</span><b>${b}</b></div><div class="goal" style="margin:4px 0 0;height:12px"><i style="width:${n ? b / n * 100 : 0}%;background:${cl[i]}"></i></div></div>`).join('')}
      <p class="small mute" style="margin:8px 0 0">Una palabra queda «dominada» tras acertarla varias veces en días distintos (intervalos de 1, 3, 7, 14, 30… días).</p></div>` : ''}
    ${mi ? `<div class="panel"><h3>Cuaderno de errores</h3>${mistList().slice(0, 8).map(k => k.startsWith('s:') ? `<div class="word"><button class="spk" data-say="${esc(k.slice(2))}">${I.spk}</button><div><div class="fr">${esc(k.slice(2))}</div><div class="es">${esc(SENTS[k.slice(2)].es)}</div></div></div>` : `<div class="word"><button class="spk" data-say="${esc(k)}">${I.spk}</button><div><div class="fr">${esc(k)}</div><div class="es">${esc(WORDS[k].es)}</div></div></div>`).join('')}${mi > 8 ? `<p class="small mute">y ${mi - 8} más…</p>` : ''}</div>` : ''}
    <div class="panel"><h3>Método para aprender más rápido</h3><ul style="margin:0;padding-left:20px">
      <li><b>Primero el repaso</b>, luego la lección nueva.</li>
      <li><b>Repite en voz alta</b> cada frase después del audio.</li>
      <li><b>Escribe</b>: escribir fija la ortografía y los acentos.</li>
      <li><b>Usa tu catalán</b>: busca la palabra «prima» (fenêtre → finestra).</li>
      <li>Mejor 15 minutos cada día que dos horas el domingo.</li></ul></div>
  </main>${nav()}`;
  const b = document.getElementById('rv'); if (b) b.onclick = startReview;
  document.getElementById('md-t').onclick = startTimed;
  document.getElementById('md-m').onclick = startMistakes;
  app.querySelectorAll('[data-story]').forEach(b => b.onclick = () => { const h = STORIES[+b.dataset.story]; if (storyOpen(h)) startStory(+b.dataset.story); else modal(`<h3>Historia bloqueada</h3><p>Se abre al completar tu primera lección de nivel ${h.lv}.</p><button class="btn" data-close>Vale</button>`); });
}

/* ================= perfil ================= */
function renderMe() {
  const L = lvlInfo(S.xp), nAch = Object.keys(S.ach).length;
  const days = Object.keys(S.days).map(Number), t = today();
  let cal = '';
  for (let i = 34; i >= 0; i--) { const d = t - i, x = S.days[d] || 0; cal += `<i title="${x} XP" style="opacity:${x ? Math.min(1, 0.3 + x / S.goal * 0.7) : 1};background:${x ? 'var(--gold)' : 'var(--soft)'}"></i>`; }
  app.innerHTML = `<div class="pagehead"><div class="row">${coq(70)}<div><h1>${esc(nm() || 'Mi perfil')}</h1><p style="margin:2px 0 0">${title(L.lv)} · Nivel ${L.lv}</p></div></div></div>
  <main class="content" style="padding-top:4px">
    <div class="panel"><div class="row" style="justify-content:space-between"><b>Nivel ${L.lv}</b><span class="small mute">${L.rest} / ${L.need} XP</span></div><div class="goal"><i style="width:${L.rest / L.need * 100}%;background:var(--blue2)"></i></div><p class="small mute" style="margin:0">Próximo título: ${title(L.lv + 3 - ((L.lv - 1) % 3))}</p></div>
    <div class="grid3"><div class="kpi"><b>${streakNow()}</b><span>racha</span></div><div class="kpi"><b>${S.xp}</b><span>XP total</span></div><div class="kpi"><b>${learned().length}</b><span>palabras</span></div>
      <div class="kpi"><b>${Object.keys(S.done).length}</b><span>lecciones</span></div><div class="kpi"><b>${S.best}</b><span>mejor combo</span></div><div class="kpi"><b>${S.typed}</b><span>escritas bien</span></div></div>
    <div class="panel"><h3>Últimos 35 días</h3><div class="cal">${cal}</div><p class="small mute" style="margin:8px 0 0">${days.length} días activos en total${S.freeze ? ` · ${S.freeze} protector${S.freeze > 1 ? 'es' : ''} de racha` : ''}</p></div>
    <div class="panel"><h3>Diplomas</h3><div class="dips">${Object.keys(LEVELS).map(k => `<div class="dip ${S.exams[k] ? 'on' : ''}" style="--c:${LEVELS[k].color}"><b>${k}</b><small>${S.exams[k] ? S.exams[k] + '%' : '—'}</small></div>`).join('')}</div></div>
    <div class="panel"><h3>Logros · ${nAch} / ${ACH.length}</h3><div class="achs">${ACH.map(([id, t2, d]) => `<div class="achi ${S.ach[id] ? 'on' : ''}"><span class="medal">${I.trophy}</span><div><b>${esc(t2)}</b><small>${esc(d)}</small></div></div>`).join('')}</div></div>
  </main>${nav()}`;
}

/* ================= gramática ================= */
let theoryOf = 0;
function renderGuide() {
  let h = '';
  Object.keys(LEVELS).forEach(k => {
    h += `<div class="lvh" style="margin-top:18px"><div class="badge" style="background:${LEVELS[k].color};width:40px;height:40px;font-size:15px;border-radius:12px">${k}</div><h3>${LEVELS[k].name}</h3></div>`;
    LS.filter(l => l.lv === k).forEach(l => {
      const un = unlocked(l);
      h += `<button class="les ${un ? '' : 'lock'}" data-th="${l.idx}"><span class="n">${un ? l.idx + 1 : I.lock}</span><span class="t">${esc(l.t)}<small>${esc(l.cards.map(c => c.h).join(' · '))}</small></span></button>`;
    });
  });
  app.innerHTML = `<div class="pagehead"><h1>Gramática</h1><p>Toda la teoría de las ${LS.length} lecciones, para consultar cuando quieras.</p></div><main class="content" style="padding-top:0">${h}</main>${nav()}`;
  app.querySelectorAll('[data-th]').forEach(b => b.onclick = () => {
    const l = LS[+b.dataset.th];
    if (!unlocked(l)) return lessonSheet(l);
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
    const n = s => deacc(s.toLowerCase());
    const qq = n(q.trim());
    const list = all.filter(w => S.set.free || S.srs[w.fr]).filter(w => !qq || n(w.fr + ' ' + w.es + ' ' + w.ca).includes(qq)).slice(0, 250);
    const lbl = b => b <= 1 ? 'nueva' : b <= 3 ? 'aprendiendo' : b <= 5 ? 'consolidada' : 'dominada';
    document.getElementById('wl').innerHTML = list.length ? list.map(w => `<div class="word"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div></div><span class="box">${S.srs[w.fr] ? lbl(S.srs[w.fr].b) : LS[w.l].lv}</span></div>`).join('')
      : `<p class="mute">${learned().length ? 'Nada encontrado.' : 'Aún no hay palabras: completa tu primera lección.'}</p>`;
  };
  inp.oninput = () => { q = inp.value; draw(); };
  draw();
}

/* ================= ajustes ================= */
function renderSettings() {
  const sw = (id, on, t, d) => `<div class="setrow"><div><b>${t}</b><div class="small mute">${d}</div></div><button class="switch ${on ? 'on' : ''}" id="${id}" role="switch" aria-checked="${on}" aria-label="${t}"></button></div>`;
  app.innerHTML = `<div class="pagehead"><h1>Ajustes</h1><p>Tu progreso se guarda solo en este móvil.</p></div><main class="content" style="padding-top:0">
    <div class="panel">
      <div class="setrow"><div><b>Tu nombre</b><div class="small mute">Pépin te llama así</div></div><input class="search" id="s-name" style="width:150px;margin:0" maxlength="20" value="${esc(S.name)}"></div>
      <div class="setrow"><div><b>Objetivo diario</b><div class="small mute">${S.goal} XP al día</div></div><div class="row">${[25, 40, 70, 110].map(g => `<button class="chip ${S.goal === g ? 'on' : ''}" data-g="${g}">${g}</button>`).join('')}</div></div>
      ${sw('s-auto', S.set.auto, 'Audio automático', 'Pronuncia cada palabra al aparecer')}
      ${sw('s-sound', S.set.sound, 'Efectos de sonido', 'Sonidos de acierto, combos y recompensas')}
      ${sw('s-free', S.set.free, 'Modo libre', 'Desbloquea todas las lecciones y exámenes')}
      <div class="setrow"><div><b>Velocidad de la voz</b><div class="small mute" id="s-rv">${Math.round(S.set.rate * 100)} %</div></div><input type="range" id="s-rate" min="0.5" max="1.2" step="0.05" value="${S.set.rate}"></div>
      <div class="setrow"><div><b>Probar voz</b><div class="small mute">${tts ? (voice ? esc(voice.name) : 'Voz francesa del sistema') : 'Este navegador no tiene voz'}</div></div><button class="spk" data-say="Bonjour ! Je m'appelle Pépin. Bienvenue en France.">${I.spk}</button></div>
    </div>
    <div class="panel"><h3>Copia de seguridad</h3><p class="small mute" style="margin:0 0 10px">Copia este texto y guárdalo en Notas. Para recuperar tu progreso, pégalo aquí y pulsa «Restaurar».</p>
      <textarea id="s-data" spellcheck="false">${esc(JSON.stringify(S))}</textarea>
      <div class="btns" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><button class="btn ghost" id="s-copy">Copiar</button><button class="btn ghost" id="s-load">Restaurar</button></div>
      <button class="btn ghost" id="s-reset" style="margin-top:10px;color:var(--bad)">Borrar todo el progreso</button></div>
    <div class="panel"><h3>Si no oyes la voz en iPhone</h3><p class="small mute" style="margin:0">Quita el modo silencio y sube el volumen. Para una voz mejor: Ajustes › Accesibilidad › Contenido leído › Voces › Francés, y descarga «Thomas» o «Amélie» (mejorada). Funciona sin internet.</p></div>
    <p class="small mute" style="text-align:center">Français ràpid · ${LS.length} lecciones · ${Object.keys(WORDS).length} palabras · ${Object.keys(SENTS).length} frases · ${STORIES.length} historias</p>
  </main>${nav()}`;
  const tog = (id, k) => document.getElementById(id).onclick = () => { S.set[k] = !S.set[k]; save(); renderSettings(); };
  tog('s-auto', 'auto'); tog('s-sound', 'sound'); tog('s-free', 'free');
  document.getElementById('s-name').onchange = e => { S.name = e.target.value.trim().slice(0, 20); save(); };
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { S.goal = +b.dataset.g; save(); renderSettings(); });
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
      S = { ...def(), ...s, set: { ...def().set, ...(s.set || {}) } }; S.onb = true; save();
      modal(`<h3>Progreso restaurado</h3><p>${Object.keys(S.done).length} lecciones y ${learned().length} palabras.</p><button class="btn" data-close>Perfecto</button>`);
      renderSettings();
    } catch (e) { modal(`<h3>No se pudo restaurar</h3><p>El texto no es una copia válida. Pega exactamente lo que copiaste.</p><button class="btn" data-close>Vale</button>`); }
  };
  document.getElementById('s-reset').onclick = () => modal(`<h3>¿Borrar todo?</h3><p>Perderás lecciones, palabras, logros y racha. No se puede deshacer.</p><button class="btn red" id="m-del">Borrar todo</button><button class="btn ghost" data-close>Cancelar</button>`,
    { '#m-del': () => { S = def(); save(); ob = 0; go('home'); } });
}

/* ================= arranque ================= */
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
