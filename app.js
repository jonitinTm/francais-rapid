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
const coq = (sz = 84, mood = '', lk) => {
  const O = outfit(lk || lookOf());
  const m = mood || 'idle';
  const love = m.includes('love'), happy = /happy|cheer|dance|love/.test(m), sad = m.includes('sad'), sleep = m.includes('sleep'), wow = m.includes('wow'), think = m.includes('think');
  const dx = think ? 2 : 0, dy = think ? -3 : sad ? 2 : 0;
  const eyes = sleep ? '<path d="M35 44q6 4 12 0M53 44q6 4 12 0" stroke="#121a33" stroke-width="3" fill="none" stroke-linecap="round"/>'
    : love ? '<path d="M41 48l-6.5-6.5a3.8 3.8 0 0 1 6.5-4.2 3.8 3.8 0 0 1 6.5 4.2z" fill="#e5383b"/><path d="M59 48l-6.5-6.5a3.8 3.8 0 0 1 6.5-4.2 3.8 3.8 0 0 1 6.5 4.2z" fill="#e5383b"/>'
    : happy ? '<path d="M36 43q5-7 10 0M54 43q5-7 10 0" stroke="#121a33" stroke-width="3.4" fill="none" stroke-linecap="round"/>'
    : wow ? '<circle cx="41" cy="41" r="8" fill="#fff" stroke="#121a33" stroke-width="2"/><circle cx="59" cy="41" r="8" fill="#fff" stroke="#121a33" stroke-width="2"/><circle cx="41" cy="41" r="4.5" fill="#121a33"/><circle cx="59" cy="41" r="4.5" fill="#121a33"/>'
    : `<g class="eyes"><circle cx="${41 + dx}" cy="${42 + dy}" r="6" fill="#121a33"/><circle cx="${59 + dx}" cy="${42 + dy}" r="6" fill="#121a33"/><circle cx="${43 + dx}" cy="${40 + dy}" r="2" fill="#fff"/><circle cx="${61 + dx}" cy="${40 + dy}" r="2" fill="#fff"/></g>`
      + (sad ? '<path d="M33 33l12 3M67 33l-12 3" stroke="#121a33" stroke-width="2.6" stroke-linecap="round"/>' : '');
  const beak = happy ? '<path d="M43 50h14l-7 5z" fill="#ff9f1c"/><path d="M45 55h10l-5 6z" fill="#e8730c"/>'
    : wow ? '<ellipse cx="50" cy="55" rx="5" ry="6" fill="#e8730c"/><ellipse cx="50" cy="56" rx="2.6" ry="3.4" fill="#7a2e00"/>'
    : sad || sleep ? '<path d="M45 52h10l-5 4z" fill="#ff9f1c"/>' : '<path d="M43 50h14l-7 8z" fill="#ff9f1c"/>';
  const up = 'M20 58q-12-14-6-24 6 8 12 18z', down = 'M20 56q-10 10-6 24 6-6 10-14z';
  const upR = 'M80 58q12-14 6-24-6 8-12 18z', downR = 'M80 56q10 10 6 24-6-6-10-14z';
  const lUp = happy || wow, rUp = happy || wow || /wave|think/.test(m);
  const arms = `<g class="al"><path d="${lUp ? up : down}" fill="#22305a"/></g><g class="ar"><path d="${rUp ? upR : downR}" fill="#22305a"/></g>`;
  const extra = (sleep ? '<g class="zz" fill="#5ab0ff" font-weight="900" font-family="system-ui"><text x="72" y="26" font-size="12">z</text><text x="80" y="16" font-size="15">z</text><text x="88" y="6" font-size="18">Z</text></g>' : '')
    + (think ? '<g class="thk"><circle cx="80" cy="20" r="9" fill="#fff" stroke="#dfe4f0"/><text x="76" y="25" font-size="14" font-weight="900" fill="#2f5be0" font-family="system-ui">?</text><circle cx="72" cy="31" r="2.5" fill="#fff" stroke="#dfe4f0"/></g>' : '')
    + (/cheer|dance/.test(m) ? '<g class="spk2" fill="#f4b400"><path d="M8 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M90 40l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z"/></g>' : '')
    + (sad ? '<path d="M66 48q3 5 0 7-3-2 0-7z" fill="#5ab0ff" class="tear"/>' : '')
    + (love ? '<g class="hearts" fill="#ff5c8a"><path d="M14 30l-5-5a2.8 2.8 0 0 1 5-3 2.8 2.8 0 0 1 5 3z"/><path d="M86 22l-4-4a2.3 2.3 0 0 1 4-2.5 2.3 2.3 0 0 1 4 2.5z"/></g>' : '');
  return `<svg class="coq ${m}" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true">
  <g class="feet"><ellipse cx="38" cy="94" rx="9" ry="4" fill="#ff9f1c"/><ellipse cx="62" cy="94" rx="9" ry="4" fill="#ff9f1c"/></g>
  ${arms}
  <ellipse cx="50" cy="58" rx="31" ry="36" fill="#22305a"/>
  <path d="M50 30c-14 0-24 8-24 20 0 6 3 10 6 14-2 4-3 8-3 12 0 10 9 15 21 15s21-5 21-15c0-4-1-8-3-12 3-4 6-8 6-14 0-12-10-20-24-20z" fill="#fff"/>
  <circle cx="33" cy="52" r="4.5" fill="#ff8fa3" opacity=".7"/><circle cx="67" cy="52" r="4.5" fill="#ff8fa3" opacity=".7"/>
  ${eyes}${beak}
  ${O.under}${O.over}${extra}</svg>`;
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
  ach: {}, chest: -1, freeze: 0, mist: {}, exams: {}, timed: 0, typed: 0, stories: {}, cr: 0, own: [], look: {}, fav: {}, daily: null, cards: 0, spoken: 0, vf: 0, cdir: 0, moods: {}, diary: {}, pchat: {}, rain: 0, gen: '', letterSeen: 0, q: null, qdone: 0, vt: ['pr'], vg: 0, phon: {}, convs: {}, games: 0, nums: {},
  set: { free: false, sound: true, rate: 0.9, auto: true, theme: 'auto', big: false } });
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
  if (S.onb) quest('xp', n);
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
  ['clean', 'Sin errores pendientes', 'Vacía tu cuaderno de errores', s => !!s.cleaned],
  ['vg1', 'Al gimnasio', 'Completa un entrenamiento de verbos', s => s.vg >= 1],
  ['vg10', 'Conjugador', '10 entrenamientos de verbos', s => s.vg >= 10],
  ['vg30', 'Bescherelle humano', '30 entrenamientos de verbos', s => s.vg >= 30],
  ['cv1', 'Primera charla', 'Completa una conversación', s => Object.keys(s.convs || {}).length >= 1],
  ['cvall', 'Sociable', 'Completa todas las conversaciones', s => Object.keys(s.convs || {}).length >= (window.CONVS || []).length],
  ['ph3', 'Buen oído', '3 unidades de pronunciación', s => Object.keys(s.phon || {}).length >= 3],
  ['phall', 'Acento parisino', 'Todas las unidades de pronunciación', s => Object.keys(s.phon || {}).length >= (window.PHON || []).length],
  ['g10', 'Jugón', 'Juega 10 partidas de minijuegos', s => s.games >= 10],
  ['g50', 'Ludópata del francés', 'Juega 50 partidas', s => s.games >= 50],
  ['shop1', 'Coquet', 'Compra algo en la tienda de Pépin', s => (s.own || []).length >= 1],
  ['shop5', 'Fashion week', 'Compra 5 cosas en la tienda', s => (s.own || []).length >= 5],
  ['q10', 'Misionero', 'Cumple 10 misiones diarias', s => s.qdone >= 10],
  ['q50', 'Agente secreto', 'Cumple 50 misiones diarias', s => s.qdone >= 50],
  ['d1', 'Retador', 'Completa un reto del día', s => (s.dailyN || 0) >= 1],
  ['d7', 'Siete retos', 'Completa 7 retos del día', s => (s.dailyN || 0) >= 7],
  ['card100', 'Barajador', 'Repasa 100 tarjetas', s => (s.cards || 0) >= 100],
  ['speak20', 'Pico de oro', '20 frases dichas en voz alta', s => (s.spoken || 0) >= 20],
  ['vf25', 'Detector de mentiras', '25 aciertos en Verdadero o falso', s => (s.vf || 0) >= 25],
  ['fav10', 'Coleccionista', 'Marca 10 palabras favoritas', s => Object.keys(s.fav || {}).length >= 10],
  ['diary1', 'Querido diario', 'Escribe tu primera entrada del diario', s => (s.diaryN || 0) >= 1],
  ['diary7', 'Escritor constante', '7 entradas en tu diario', s => (s.diaryN || 0) >= 7],
  ['pchat', 'Amigo de Pépin', 'Completa todas las charlas con Pépin', s => Object.keys(s.pchat || {}).length >= 5],
  ['rain20', 'Atrapapalabras', 'Atrapa 20 palabras en la lluvia', s => (s.rain || 0) >= 20],
  ['mood7', 'Sincero', 'Dile a Pépin cómo estás 7 días', s => Object.keys(s.moods || {}).length >= 7]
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
  ({ home: renderHome, review: renderReview, guide: renderGuide, words: renderWords, settings: renderSettings, theory: renderTheoryPage, me: renderMe, verbs: renderVerbs, verb: renderVerb, phon: renderPhon, convs: renderConvs, stories: renderStories, shop: renderShop, pchats: renderPChats, diary: renderDiary }[tab] || renderHome)();
}
function nav() {
  const hl = { pchats: 'review', diary: 'review', verbs: 'review', verb: 'review', phon: 'review', convs: 'review', stories: 'review', shop: 'review', theory: 'guide', settings: 'home' }[tab] || tab;
  const b = (t, ic, label) => `<button class="${hl === t ? 'on' : ''}" data-tab="${t}">${ic}${label}</button>`;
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
    () => `<div class="obw tapme">${coq(140, 'wave')}<h1>Bonjour !</h1><p>Soy <b>Pépin</b>, un pingüino parisino y tu entrenador de francés. Con tu castellano y tu catalán vas a aprender muchísimo más rápido de lo que crees.</p></div><button class="btn" id="ob-n">¡Vamos!</button>`,
    () => `<div class="obw">${coq(110)}<h1>¿Cómo te llamas?</h1><p>Así te animo por tu nombre.</p><input class="search" id="ob-name" maxlength="20" placeholder="Tu nombre" value="${esc(S.name)}" autocomplete="given-name">
      <p class="small mute" style="margin:10px 0 6px">En francés, los adjetivos cambian: ¿cómo te hablo?</p><div class="row" style="justify-content:center">${[['m', 'content (masc.)'], ['f', 'contente (fem.)']].map(([k, t]) => `<button class="chip ${(S.gen || 'm') === k ? 'on' : ''}" data-gen="${k}">${t}</button>`).join('')}</div></div><button class="btn" id="ob-n">Continuar</button>`,
    () => `<div class="obw">${coq(100)}<h1>¿Cuánto quieres entrenar al día, ${esc(nm() || 'campeón')}?</h1>
      <div class="opts">${[[25, 'Tranquilo', '≈ 10 min'], [40, 'Normal', '≈ 15 min · recomendado'], [70, 'Intenso', '≈ 25 min'], [110, 'Modo bestia', '≈ 40 min']].map(([g, t, d]) => `<button class="opt ${S.goal === g ? 'sel' : ''}" data-goal="${g}"><b>${t}</b> · ${g} XP <span class="mute small">${d}</span></button>`).join('')}</div></div><button class="btn" id="ob-n">Continuar</button>`,
    () => `<div class="obw">${coq(100)}<h1>¿Qué francés sabes ya?</h1>
      <div class="opts"><button class="opt ${!S.set.free ? 'sel' : ''}" data-lvl="0"><b>Nada o casi nada</b><br><span class="mute small">Empiezo desde el principio, paso a paso</span></button>
      <button class="opt ${S.set.free ? 'sel' : ''}" data-lvl="1"><b>Ya tengo base</b><br><span class="mute small">Desbloqueo todas las lecciones y elijo yo</span></button></div></div><button class="btn" id="ob-n">¡Empezar!</button>`
  ];
  app.innerHTML = `<div class="run ob"><div class="rbody">${steps[ob]()}</div><div class="dots">${steps.map((_, i) => `<i class="${i === ob ? 'on' : ''}"></i>`).join('')}</div></div>`;
  app.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { S.goal = +b.dataset.goal; onboarding(); });
  app.querySelectorAll('[data-lvl]').forEach(b => b.onclick = () => { S.set.free = b.dataset.lvl === '1'; onboarding(); });
  app.querySelectorAll('[data-gen]').forEach(b => b.onclick = () => { const ni = document.getElementById('ob-name'); if (ni) S.name = ni.value.trim().slice(0, 20); S.gen = b.dataset.gen; onboarding(); });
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
  const qd = S.q && S.q.d === today() ? S.q.list.filter(x => !x.done).length : 3;
  if (xpT >= S.goal && qd && Math.random() < 0.5) return `¡Objetivo cumplido! Te ${qd === 1 ? 'queda 1 misión' : 'quedan ' + qd + ' misiones'} de hoy: cada una da 15 croissants.`;
  if (xpT >= S.goal) return rnd([`¡Objetivo cumplido${n ? ', ' + n : ''}! Cada minuto extra es francés que se queda para siempre.`, `Très bien${n ? ' ' + n : ''} ! Hoy ya has cumplido. ¿Un contrarreloj para rematar?`]);
  if (due >= 10) return `${hi}${n ? ' ' + n : ''} ! Tienes ${due} palabras a punto de olvidarse. Repásalas primero: son 3 minutos.`;
  if (st >= 2) return rnd([`¡${st} días seguidos${n ? ', ' + n : ''}! No rompas la racha hoy.`, `${hi} ! Racha de ${st} días. Tu cerebro ya espera su dosis de francés.`]);
  return rnd([`${hi}${n ? ' ' + n : ''} ! Una lección al día y en unos meses estarás hablando francés.`, `${hi} ! ¿Sabías que «fenêtre» viene del mismo latín que «finestra»? Tu catalán te ayuda.`, `Allez${n ? ' ' + n : ''} ! Hoy toca aprender algo nuevo.`]);
}
function homeMood() {
  const done = (S.days[today()] || 0) >= S.goal, h = new Date().getHours();
  if (done && (h >= 22 || h < 6)) return 'sleep';
  if (done) return 'dance';
  if (S.last < today() - 1 && Object.keys(S.done).length) return 'sad';
  return rnd(['wave', 'bounce', 'think']);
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
  app.innerHTML = `<header class="hero"><div class="top"><div class="stats"><span class="stat">${I.fire}${streakNow()}${S.freeze ? `<span class="frz">${I.shield}${S.freeze}</span>` : ''}</span><span class="stat">${I.xp}${S.xp}</span><button class="stat crstat" id="h-cr">${CRO}${S.cr || 0}</button><span class="stat lvpill">Nv ${L.lv}</span></div><button class="gear" data-tab="settings" aria-label="Ajustes">${I.gear}</button></div>
    <div class="coach">${coq(78, homeMood())}<div class="say">${esc(coachLine())}</div></div>${card}</header>
    <main class="content">
    <button class="quick" id="h-quick"><span>${IC.zap}</span><div><b>Tengo 3 minutos</b><small>Una ronda rápida de repaso para cualquier rato libre</small></div></button>
    ${letterNew() ? `<button class="letterb" id="h-let"><span>${coq(46, 'love')}</span><div><b>¡Tienes una carta de Pépin!</b><small>Toca para abrirla</small></div></button>` : ''}
    ${moodCard()}${dailyCard()}${visitCard()}${wodCard()}${questPanel()}
    <div class="hub" style="margin-bottom:6px">
      ${hubTile('hh-conv', '#1f9d55', IC.chat, 'Conversar', 'Elige qué responder')}
      ${hubTile('hh-verbs', '#7a3fd1', IC.verb, 'Verbos', 'Gimnasio de conjugación')}
      ${hubTile('hh-pchat', '#2f5be0', IC.chat, 'Charla con Pépin', 'Te pregunta por tu vida')}
      ${hubTile('hh-diary', '#d63384', I.pen, 'Mi diario', S.diary && S.diary[today()] ? '¡Hoy ya has escrito!' : 'Escribe 3 frases de hoy')}
    </div>
    ${lv}</main>${nav()}`;
  document.getElementById('h-quick').onclick = startQuick;
  document.getElementById('h-daily').onclick = startDaily;
  document.getElementById('hh-pchat').onclick = () => page('pchats', 'home');
  document.getElementById('hh-diary').onclick = () => page('diary', 'home');
  const hl2 = document.getElementById('h-let'); if (hl2) hl2.onclick = () => { showLetter(); setTimeout(renderHome, 50); };
  bindMood();
  document.getElementById('h-cr').onclick = () => page('shop', 'home');
  document.getElementById('hh-conv').onclick = () => page('convs', 'home');
  document.getElementById('hh-verbs').onclick = () => page('verbs', 'home');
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
  R = { mode, steps, i: 0, ok: 0, tot: 0, t0: Date.now(), xp: 0, combo: 0, maxc: 0, hints: mode === 'exam' || mode === 'daily' ? 0 : 3, wr: 0, ...extra };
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
    quest('combo', R.combo, true);
    const mult = 1 + Math.floor(R.combo / 5);
    const g = st.hinted ? 1 : 2 * mult; R.xp += g; R.wr = 0;
    if (R.combo === 4 && Math.random() < 0.6) setTimeout(() => peek(CHEERS_OK), 500);
    const r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    floatXP(g, r ? r.left + r.width / 2 : null, r ? r.top : null);
    if (R.combo % 5 === 0) {
      comboSnd(R.combo);
      toast(`<div class="row">${coq(44, R.combo >= 10 ? 'dance' : 'wow')}<div><b>¡Combo x${R.combo}!</b><br>${esc(rnd(['Estás on fire', 'Imparable', 'Incroyable !', 'Qué cabeza', 'Sigue así', 'C\'est magnifique !']))}${nm() ? ', ' + esc(nm()) : ''}. XP x${mult}</div></div>`, 'combo');
    } else beep(true);
  } else { R.combo = 0; beep(false); R.wr = (R.wr || 0) + 1; if (R.wr === 2) setTimeout(() => peek(CHEERS_BAD), 500); }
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
  modal(`${coq(70, 'sad')}<h3>¿Ya te vas${nm() ? ', ' + esc(nm()) : ''}?</h3><p>Perderás el progreso de esta sesión${R && R.xp ? ` (${R.xp} XP)` : ''}.</p><button class="btn" data-close>Seguir aprendiendo</button><button class="btn ghost" id="m-q" style="color:var(--bad)">Salir</button>`,
    { '#m-q': () => { R = null; render(); } });
}
function shell(body, foot) {
  const p = R.i / R.steps.length * 100;
  app.innerHTML = `<div class="run"><div class="rtop"><button class="x" id="r-x" aria-label="Salir">${I.x}</button><div class="prog"><i style="width:${p}%"></i></div><div class="cmb" id="cmb"></div>${hintable(R.steps[R.i]) ? `<button class="hintb" id="r-h" aria-label="Pedir ayuda">${BULB}<small>${R.hints}</small></button>` : ''}</div>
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
  ({ intro: runIntro, card: runCard, word: runWord, match: runMatch, listen: runListen, mem: runMem, quiz: runQuiz, spell: runSpell, type: runType, gap: runGap, ord: runOrd, typeS: runTypeS, recap: runRecap, story: runStory, sq: runSq, vq: runVq, vt: runVt, pair: runPair, pairlist: runPairList, conv: runConv, dintro: runDIntro, speak: runSpeak })[st.k](st);
}
const kindLbl = (st, t) => `<div class="kind">${st.again ? 'Otra oportunidad · ' : ''}${t}</div>`;

/* --- intro --- */
function runIntro(st) {
  const L = st.L;
  shell(`<div class="intro tapme">${coq(120, 'wave')}<span class="lvtag" style="background:${LEVELS[L.lv].color}">${L.lv} · Lección ${L.idx + 1}</span><h2>${esc(L.t)}</h2>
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
    if (r.ok) { S.typed++; quest('type'); }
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
    if (ok) { S.typed++; quest('type'); }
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
  st._ans = ans;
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
  addXP(sc + 5); quest('game');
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
  let bonus = 0, ttl, line, mode = R.mode, passed = false, cro = 0;
  const examLv = R.lv;
  if (mode === 'lesson') {
    const L = LS[R.li], first = !isDone(L);
    bonus = (first ? 30 : 10) + stars * 5;
    const prev = S.done[L.id];
    S.done[L.id] = { stars: Math.max(stars, prev ? prev.stars : 0), n: (prev ? prev.n : 0) + 1, d: today() };
    if (acc === 1 && R.tot >= 10) S.perfect = 1;
    let nw = 0;
    L.v.forEach(w => { if (!S.srs[w.fr]) { S.srs[w.fr] = { b: 1, due: today() + 1 }; nw++; } });
    addCro(first ? 10 : 5, true); cro = first ? 10 : 5; quest('lesson');
    ttl = acc === 1 ? 'Parfait ! ¡Sin un fallo!' : first ? '¡Lección completada!' : '¡Lección repasada!';
    line = nw ? `${nw} palabras nuevas entran en tu repaso diario. Mañana te las vuelvo a preguntar${nm() ? ', ' + nm() : ''}.` : 'Las palabras ya estaban en tu repaso.';
  } else if (mode === 'exam') {
    const pct = Math.round(acc * 100); passed = pct >= 80;
    if (passed) { S.exams[R.lv] = Math.max(S.exams[R.lv] || 0, pct); bonus = 150; addCro(100, true); cro = 100; } else bonus = 20;
    ttl = passed ? `¡Diploma ${R.lv} conseguido!` : 'Casi… ¡a la próxima!';
    line = passed ? `Has aprobado el nivel ${R.lv} con un ${pct}%. Eres oficialmente nivel ${R.lv} en esta app.` : `Has sacado un ${pct}%. Necesitas un 80%. Repasa tu cuaderno de errores y vuelve a intentarlo.`;
  } else if (mode === 'story') {
    const h = STORIES[R.si]; const first = !S.stories[h.id];
    S.stories[h.id] = Math.max(S.stories[h.id] || 0, Math.round(acc * 100));
    bonus = first ? 30 : 10; quest('story'); ttl = '¡Historia completada!'; line = `Has leído «${h.t}» y has respondido ${Math.round(acc * 100)}% bien.`;
  } else if (mode === 'verbs') {
    S.vg = (S.vg || 0) + 1; quest('verbs');
    bonus = 10 + Math.round(acc * 10); ttl = acc >= 0.9 ? '¡Conjugas como un nativo!' : '¡Entrenamiento hecho!';
    line = acc >= 0.9 ? 'Prueba a añadir otro tiempo verbal para subir el nivel.' : 'Repasa la tabla de los verbos que has fallado y vuelve a intentarlo.';
  } else if (mode === 'phon') {
    const p = PHON[R.pi]; S.phon = S.phon || {}; const first = !S.phon[p.id];
    S.phon[p.id] = Math.max(S.phon[p.id] || 0, Math.round(acc * 100)); quest('phon');
    bonus = first ? 25 : 10; ttl = acc >= 0.8 ? '¡Qué oído!' : '¡Unidad completada!';
    line = `«${p.t}»: ${Math.round(acc * 100)}% de aciertos. Repítela otro día: el oído se entrena como un músculo.`;
  } else if (mode === 'conv') {
    const c = CONVS[R.ci]; S.convs = S.convs || {}; const first = !S.convs[c.id];
    S.convs[c.id] = Math.max(S.convs[c.id] || 0, Math.round(acc * 100)); quest('conv');
    bonus = first ? 30 : 10; ttl = '¡Conversación superada!';
    line = `Has hablado con ${c.who} y has acertado a la primera el ${Math.round(acc * 100)}% de tus respuestas.`;
  } else if (mode === 'pchat') {
    S.pchat = S.pchat || {}; const first = !S.pchat[R.pi]; S.pchat[R.pi] = 1; quest('conv');
    bonus = first ? 20 : 8; ttl = '¡Qué buena charla!'; line = `A Pépin le ha encantado hablar contigo${nm() ? ', ' + nm() : ''}. ¡Vuelve a charlar cuando quieras!`;
  } else if (mode === 'daily') {
    const sc = Math.round(acc * 10), first = !(S.daily && S.daily.d === today());
    S.daily = { d: today(), p: Math.max(sc, first ? 0 : S.daily.p) }; S.dailyN = (S.dailyN || 0) + (first ? 1 : 0);
    if (first) { cro = sc >= 8 ? 30 : 15; addCro(cro, true); }
    bonus = 20; quest('review'); ttl = sc >= 8 ? '¡Reto superado!' : 'Reto completado';
    line = `Has sacado ${sc}/10.${first ? '' : ' (Los croissants del reto solo se dan una vez al día.)'} Mañana habrá un reto nuevo.`;
  } else if (mode === 'dict') {
    bonus = 15; quest('type'); ttl = '¡Dictado terminado!'; line = 'Escribir lo que oyes entrena a la vez el oído y la ortografía.';
  } else if (mode === 'speak') {
    bonus = 15; ttl = '¡Has hablado francés!'; line = 'Hablar en voz alta cada día es lo que más mejora el acento. ¡Repítelo mañana!';
  } else if (mode === 'fav') {
    bonus = 12; quest('review'); ttl = '¡Favoritas repasadas!'; line = 'Quita la estrella a las que ya domines para centrarte en las difíciles.';
  } else if (mode === 'quick') {
    quest('review'); bonus = 8; ttl = '¡3 minutos bien aprovechados!'; line = 'Los ratos cortos y frecuentes son los que más fijan la memoria.';
  } else if (mode === 'mist') {
    bonus = 15; ttl = '¡Errores corregidos!'; line = `Te quedan ${mistList().length} en el cuaderno. Cada error se borra al acertarlo 2 veces.`;
  } else {
    bonus = 15 + Math.round(acc * 10); quest('review');
    ttl = R.practice ? '¡Práctica hecha!' : '¡Repaso completado!';
    line = R.practice ? 'No tenías palabras pendientes: has practicado palabras al azar.' : 'Cada palabra que aciertas vuelve más tarde: así pasa a la memoria de largo plazo.';
  }
  const xp = R.xp + bonus, maxc = R.maxc;
  addXP(xp);
  const lvAfter = lvlInfo(S.xp).lv;
  const got = checkAch();
  const chestReady = (S.days[today()] || 0) >= S.goal && S.chest !== today();
  R = null;
  app.innerHTML = `<div class="run"><div class="res tapme">
    <div class="slidein">${coq(110, stars === 3 ? 'cheer' : stars === 2 ? 'dance' : 'love')}</div>
    <div class="bigstars">${[1, 2, 3].map(i => `<span class="${i <= stars ? '' : 'off'}">${I.bigstar}</span>`).join('')}</div>
    <h2>${ttl}</h2><p class="mute">${esc(line)}</p>
    <div class="kpis"><div class="kpi"><b>+${xp}</b><span class="small mute">XP</span></div><div class="kpi"><b>${Math.round(acc * 100)}%</b><span class="small mute">aciertos</span></div><div class="kpi"><b>${maxc}</b><span class="small mute">mejor combo</span></div>${cro ? `<div class="kpi"><b>+${cro}</b><span class="small mute">croissants</span></div>` : ''}</div>
    <p class="small mute">${mins} min · racha ${streakNow()} días · ${Math.min(S.days[today()] || 0, 9999)} / ${S.goal} XP hoy</p>
  </div><div class="rfoot"><button class="btn" id="r-home">${chestReady ? 'Abrir cofre del día' : 'Continuar'}</button>${mode === 'lesson' && dueList().length ? `<button class="btn ghost" id="r-rev" style="margin-top:10px">Hacer el repaso (${dueList().length})</button>` : ''}</div></div>`;
  document.getElementById('r-home').onclick = () => chestReady ? openChest() : go('home');
  const rv = document.getElementById('r-rev'); if (rv) rv.onclick = startReview;
  confetti(passed ? 120 : 60); fanfare();
  const after = () => showAch(got);
  if (lvAfter > lvBefore) {
    setTimeout(() => { modal(`<div style="text-align:center">${coq(110, 'dance')}<h3 style="font-size:28px">¡Nivel ${lvAfter}!</h3><p>Ahora eres <b>${title(lvAfter)}</b>${nm() ? ', ' + esc(nm()) : ''}. ¡Sigue así!</p><button class="btn" data-close>¡Genial!</button></div>`); fanfare(); confetti(80); after(); }, 700);
  } else after();
  if (passed) setTimeout(() => modal(`<div style="text-align:center"><div class="diploma"><span>Diplôme</span><b>Nivel ${examLv}</b><small>Français ràpid · ${new Date().toLocaleDateString('es-ES')}</small></div><p>Lo tienes guardado en tu perfil.</p><button class="btn" data-close>¡Merci !</button></div>`), 1400);
}
function showAch(list) {
  list.forEach(([t, d], i) => setTimeout(() => { toast(`<div class="row"><span class="medal">${I.trophy}</span><div><b>Logro: ${esc(t)}</b><br>${esc(d)}</div></div>`, 'ach'); tone([784, 988, 1175], 'sine', 0.08, 0.14); }, 1200 + i * 2600));
}
function openChest() {
  const xp = 15 + (Math.random() * 30 | 0), frz = Math.random() < 0.25 && S.freeze < 3, cr = 10 + (Math.random() * 16 | 0);
  const m = modal(`<div style="text-align:center"><h3>Cofre del día</h3><p>Has cumplido tu objetivo. ¡Ábrelo!</p><button class="chest" id="ch">${chestSVG()}</button><p class="small mute">Toca el cofre</p></div>`);
  m.onclick = null;
  m.querySelector('#ch').onclick = () => {
    S.chest = today(); addXP(xp); addCro(cr, true); if (frz) { S.freeze++; save(); }
    tone([392, 523, 659, 784, 1047], 'sine', 0.08, 0.18); confetti(90);
    m.querySelector('div').innerHTML = `<div style="text-align:center">${coq(100, 'bounce')}<h3>+${xp} XP · +${cr} croissants</h3>${frz ? `<p>${I.shield} ¡Y un <b>protector de racha</b>! Si un día no puedes entrenar, tu racha no se pierde.</p>` : '<p>¡Vuelve mañana para otro cofre!</p>'}<button class="btn" id="ch-ok">¡Bien!</button></div>`;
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
  const cvd = Object.keys(S.convs || {}).length, phd = Object.keys(S.phon || {}).length, hd = Object.keys(S.stories || {}).length;
  app.innerHTML = `<div class="pagehead"><h1>Practicar</h1><p>Repasa, juega, escucha y conversa. Todo cuenta para tu racha.</p></div>
  <main class="content" style="padding-top:4px">
    <div class="panel"><div class="row" style="align-items:flex-end"><div class="big">${due}</div><div class="mute" style="padding-bottom:4px">palabras para repasar hoy</div></div>
      <p class="small mute" style="margin:8px 0 14px">${n ? `Mañana: ${tom} · Total aprendidas: ${n}` : 'Completa tu primera lección para empezar a acumular palabras.'}</p>
      <button class="btn ${due ? 'red' : ''}" id="rv" ${n ? '' : 'disabled'}>${due ? 'Empezar repaso' : 'Práctica libre'}</button></div>
    <h3 class="shoph">Entrena</h3>
    <div class="hub">
      ${hubTile('h-verbs', '#7a3fd1', IC.verb, 'Verbos', `${VERBS.length} verbos · 6 tiempos`)}
      ${hubTile('h-conv', '#1f9d55', IC.chat, 'Conversaciones', `${cvd}/${CONVS.length} hechas`)}
      ${hubTile('h-phon', '#e07a00', IC.ear, 'Pronunciación', `${phd}/${PHON.length} sonidos`)}
      ${hubTile('h-story', '#2f5be0', I.book, 'Historias', `${hd}/${STORIES.length} leídas`)}
      ${hubTile('h-timed', '#f4b400', I.clock, 'Contrarreloj', `Récord: ${S.timed}`)}
      ${hubTile('h-mist', '#e5383b', I.pen, 'Mis errores', mi ? mi + ' por corregir' : '¡Cuaderno vacío!', !mi)}
    </div>
    <h3 class="shoph">Más actividades</h3>
    <div class="hub">
      ${hubTile('h-daily2', '#ff8a00', I.trophy, 'Reto del día', S.daily && S.daily.d === today() ? `Hoy: ${S.daily.p}/10` : '¡Aún no lo has hecho!')}
      ${hubTile('h-cards', '#2bb673', I.cards, 'Tarjetas', 'Dale la vuelta y evalúate')}
      ${hubTile('h-dict', '#5b6ee1', I.pen, 'Dictado', 'Escucha y escribe frases')}
      ${hubTile('h-speak', '#e5383b', IC.mic, 'Habla', 'Lee en voz alta y te escucho')}
      ${hubTile('h-fav', '#f4b400', IC.starI, 'Favoritas', `${Object.keys(S.fav || {}).length} marcadas con ★`)}
      ${hubTile('h-vf', '#0f9bb5', IC.vf, 'Verdadero o falso', `60 s · récord ${S.vf || 0}`)}
      ${hubTile('h-pchat', '#2f5be0', IC.chat, 'Charla con Pépin', `${Object.keys(S.pchat || {}).length}/${PCHATS.length} charlas`)}
      ${hubTile('h-diary', '#d63384', I.pen, 'Mi diario', `${Object.keys(S.diary || {}).length} entradas`)}
    </div>
    <h3 class="shoph">Juegos</h3>
    <div class="hub">
      ${hubTile('h-hang', '#0f9bb5', IC.hang, 'Ahorcado', 'Salva a Pépin del deshielo')}
      ${hubTile('h-lela', '#d63384', IC.lela, '¿Le o la?', 'Adivina el género')}
      ${hubTile('h-num', '#3a5bd9', IC.num, 'Números al oído', 'Escucha y escribe la cifra')}
      ${hubTile('h-rain', '#1f9d55', IC.rain, 'Lluvia de palabras', `Atrápalas · récord ${S.rain || 0}`)}
      ${hubTile('h-halves', '#7a3fd1', IC.halves, 'Une las mitades', 'Repara las frases de Gaston')}
      ${hubTile('h-shop', '#c8733a', IC.shop, 'Tienda', `${S.cr || 0} croissants`)}
    </div>
    ${n ? `<div class="panel"><h3>Tu memoria</h3>${boxes.map((b, i) => `<div style="margin:10px 0"><div class="row" style="justify-content:space-between"><span>${lbl[i]}</span><b>${b}</b></div><div class="goal" style="margin:4px 0 0;height:12px"><i style="width:${n ? b / n * 100 : 0}%;background:${cl[i]}"></i></div></div>`).join('')}
      <p class="small mute" style="margin:8px 0 0">Una palabra queda «dominada» tras acertarla varias veces en días distintos (intervalos de 1, 3, 7, 14, 30… días).</p></div>` : ''}
    ${mi ? `<div class="panel"><h3>Cuaderno de errores</h3>${mistList().slice(0, 8).map(k => k.startsWith('s:') ? `<div class="word"><button class="spk" data-say="${esc(k.slice(2))}">${I.spk}</button><div><div class="fr">${esc(k.slice(2))}</div><div class="es">${esc(SENTS[k.slice(2)].es)}</div></div></div>` : `<div class="word"><button class="spk" data-say="${esc(k)}">${I.spk}</button><div><div class="fr">${esc(k)}</div><div class="es">${esc(WORDS[k].es)}</div></div></div>`).join('')}${mi > 8 ? `<p class="small mute">y ${mi - 8} más…</p>` : ''}</div>` : ''}
    <div class="panel"><h3>Método para aprender más rápido</h3><ul style="margin:0;padding-left:20px">
      <li><b>Primero el repaso</b>, luego la lección nueva.</li>
      <li><b>Repite en voz alta</b> cada frase después del audio.</li>
      <li><b>Escribe</b>: escribir fija la ortografía y los acentos.</li>
      <li><b>Usa tu catalán</b>: busca la palabra «prima» (fenêtre → finestra).</li>
      <li><b>Ratos muertos</b>: en el bus, un «Tengo 3 minutos» o un ahorcado también cuentan.</li>
      <li>Mejor 15 minutos cada día que dos horas el domingo.</li></ul></div>
  </main>${nav()}`;
  const b = document.getElementById('rv'); if (b) b.onclick = startReview;
  const on = (id, f) => document.getElementById(id).onclick = f;
  on('h-verbs', () => page('verbs', 'review')); on('h-conv', () => page('convs', 'review')); on('h-phon', () => page('phon', 'review'));
  on('h-story', () => page('stories', 'review')); on('h-timed', startTimed); on('h-mist', startMistakes);
  on('h-daily2', startDaily); on('h-cards', startCards); on('h-dict', startDict); on('h-speak', startSpeak); on('h-fav', startFav); on('h-vf', startVF);
  on('h-pchat', () => page('pchats', 'review')); on('h-diary', () => page('diary', 'review')); on('h-rain', startRain); on('h-halves', startHalves);
  on('h-hang', startHang); on('h-lela', startGender); on('h-num', renderNumbersMenu); on('h-shop', () => page('shop', 'review'));
}

/* ================= perfil ================= */
function renderMe() {
  const L = lvlInfo(S.xp), nAch = Object.keys(S.ach).length;
  const days = Object.keys(S.days).map(Number), t = today();
  let cal = '';
  for (let i = 34; i >= 0; i--) { const d = t - i, x = S.days[d] || 0; cal += `<i title="${x} XP" style="opacity:${x ? Math.min(1, 0.3 + x / S.goal * 0.7) : 1};background:${x ? 'var(--gold)' : 'var(--soft)'}"></i>`; }
  app.innerHTML = `<div class="pagehead"><div class="row tapme">${coq(70, 'wave')}<div><h1>${esc(nm() || 'Mi perfil')}</h1><p style="margin:2px 0 0">${title(L.lv)} · Nivel ${L.lv}</p></div></div></div>
  <main class="content" style="padding-top:4px">
    <div class="panel"><div class="row" style="justify-content:space-between"><b>Nivel ${L.lv}</b><span class="small mute">${L.rest} / ${L.need} XP</span></div><div class="goal"><i style="width:${L.rest / L.need * 100}%;background:var(--blue2)"></i></div><p class="small mute" style="margin:0">Próximo título: ${title(L.lv + 3 - ((L.lv - 1) % 3))}</p></div>
    <div class="grid3"><div class="kpi"><b>${streakNow()}</b><span>racha</span></div><div class="kpi"><b>${S.xp}</b><span>XP total</span></div><div class="kpi"><b>${learned().length}</b><span>palabras</span></div>
      <div class="kpi"><b>${Object.keys(S.done).length}</b><span>lecciones</span></div><div class="kpi"><b>${S.best}</b><span>mejor combo</span></div><div class="kpi"><b>${S.typed}</b><span>escritas bien</span></div>
      <div class="kpi"><b>${S.cr || 0}</b><span>croissants</span></div><div class="kpi"><b>${S.vg || 0}</b><span>gimnasios</span></div><div class="kpi"><b>${S.games || 0}</b><span>partidas</span></div></div>
    <button class="btn ghost" id="me-shop" style="margin:4px 0 8px">Vestir a Pépin en la tienda</button>
    <button class="btn ghost" id="me-let" style="margin:0 0 8px">Leer la carta de Pépin</button>
    ${statsPanel()}
    <div class="panel"><h3>Tus amigos</h3><div class="friends tapme"><div>${coq(76, 'wave')}<b>Pépin</b><small>tu entrenador</small></div>${Object.keys(CAST).map(k => `<div>${pal(k, 76, 'talk')}<b>${CAST[k].n}</b><small>${CAST[k].d}</small></div>`).join('')}</div><p class="small mute" style="margin:6px 0 0">Tócalos para saludarlos.</p></div>
    <div class="panel"><h3>Últimos 35 días</h3><div class="cal">${cal}</div><p class="small mute" style="margin:8px 0 0">${days.length} días activos en total${S.freeze ? ` · ${S.freeze} protector${S.freeze > 1 ? 'es' : ''} de racha` : ''}</p></div>
    <div class="panel"><h3>Diplomas</h3><div class="dips">${Object.keys(LEVELS).map(k => `<div class="dip ${S.exams[k] ? 'on' : ''}" style="--c:${LEVELS[k].color}"><b>${k}</b><small>${S.exams[k] ? S.exams[k] + '%' : '—'}</small></div>`).join('')}</div></div>
    <div class="panel"><h3>Logros · ${nAch} / ${ACH.length}</h3><div class="achs">${ACH.map(([id, t2, d]) => `<div class="achi ${S.ach[id] ? 'on' : ''}"><span class="medal">${I.trophy}</span><div><b>${esc(t2)}</b><small>${esc(d)}</small></div></div>`).join('')}</div></div>
  </main>${nav()}`;
  document.getElementById('me-shop').onclick = () => page('shop', 'me');
  document.getElementById('me-let').onclick = showLetter;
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
  app.innerHTML = `<div class="pagehead"><h1>Gramática</h1><p>Toda la teoría de las ${LS.length} lecciones, para consultar cuando quieras.</p></div><main class="content" style="padding-top:0">
    <div class="hub">${hubTile('g-verbs', '#7a3fd1', IC.verb, 'Tablas de verbos', `${VERBS.length} verbos conjugados`)}${hubTile('g-phon', '#e07a00', IC.ear, 'Sonidos', 'Guía de pronunciación')}</div>${h}</main>${nav()}`;
  document.getElementById('g-verbs').onclick = () => page('verbs', 'guide');
  document.getElementById('g-phon').onclick = () => page('phon', 'guide');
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
let q = '', wf = 0;
function renderWords() {
  const all = Object.values(WORDS);
  app.innerHTML = `<div class="pagehead"><h1>Palabras</h1><p>${learned().length} aprendidas de ${all.length}. Busca en francés, castellano o catalán.</p></div>
    <main class="content" style="padding-top:0"><input class="search" id="q" type="search" placeholder="Buscar… (ej. casa, maison, finestra)" value="${esc(q)}" autocomplete="off">
    <div class="chips" style="margin:0 0 8px"><button class="chip ${wf ? '' : 'on'}" data-wf="0">Todas</button><button class="chip ${wf ? 'on' : ''}" data-wf="1">★ Favoritas (${Object.keys(S.fav || {}).length})</button></div><div id="wl"></div></main>${nav()}`;
  app.querySelectorAll('[data-wf]').forEach(b => b.onclick = () => { wf = +b.dataset.wf; renderWords(); });
  const inp = document.getElementById('q');
  const draw = () => {
    const n = s => deacc(s.toLowerCase());
    const qq = n(q.trim());
    const list = all.filter(w => wf ? (S.fav || {})[w.fr] : S.set.free || S.srs[w.fr]).filter(w => !qq || n(w.fr + ' ' + w.es + ' ' + w.ca).includes(qq)).slice(0, 250);
    const lbl = b => b <= 1 ? 'nueva' : b <= 3 ? 'aprendiendo' : b <= 5 ? 'consolidada' : 'dominada';
    document.getElementById('wl').innerHTML = list.length ? list.map(w => `<div class="word"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(w.fr)}</div><div class="es">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div></div><span class="box">${S.srs[w.fr] ? lbl(S.srs[w.fr].b) : LS[w.l].lv}</span><button class="fav ${(S.fav || {})[w.fr] ? 'on' : ''}" data-fav="${esc(w.fr)}" aria-label="Favorita">★</button></div>`).join('')
      : `<p class="mute">${wf ? 'Aún no tienes favoritas: toca la ★ de cualquier palabra.' : learned().length ? 'Nada encontrado.' : 'Aún no hay palabras: completa tu primera lección.'}</p>`;
    bindFav(document.getElementById('wl'));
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
      <div class="setrow"><div><b>Tema</b><div class="small mute">Claro, oscuro o como el móvil</div></div><div class="row">${[['auto', 'Auto'], ['light', 'Claro'], ['dark', 'Oscuro']].map(([k, t]) => `<button class="chip ${S.set.theme === k ? 'on' : ''}" data-th2="${k}">${t}</button>`).join('')}</div></div>
      ${sw('s-big', S.set.big, 'Texto grande', 'Letra más grande en toda la app')}
      <div class="setrow"><div><b>Háblame en</b><div class="small mute">Para los adjetivos: content / contente</div></div><div class="row">${[['m', 'Masculino'], ['f', 'Femenino']].map(([k, t]) => `<button class="chip ${(S.gen || 'm') === k ? 'on' : ''}" data-gen="${k}">${t}</button>`).join('')}</div></div>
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
  document.getElementById('s-big').onclick = () => { S.set.big = !S.set.big; save(); applyLook(); renderSettings(); };
  app.querySelectorAll('[data-gen]').forEach(b => b.onclick = () => { S.gen = b.dataset.gen; save(); renderSettings(); });
  app.querySelectorAll('[data-th2]').forEach(b => b.onclick = () => { S.set.theme = b.dataset.th2; save(); applyLook(); renderSettings(); });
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
      S = { ...def(), ...s, set: { ...def().set, ...(s.set || {}) } }; S.onb = true; save(); applyLook();
      modal(`<h3>Progreso restaurado</h3><p>${Object.keys(S.done).length} lecciones y ${learned().length} palabras.</p><button class="btn" data-close>Perfecto</button>`);
      renderSettings();
    } catch (e) { modal(`<h3>No se pudo restaurar</h3><p>El texto no es una copia válida. Pega exactamente lo que copiaste.</p><button class="btn" data-close>Vale</button>`); }
  };
  document.getElementById('s-reset').onclick = () => modal(`<h3>¿Borrar todo?</h3><p>Perderás lecciones, palabras, logros y racha. No se puede deshacer.</p><button class="btn red" id="m-del">Borrar todo</button><button class="btn ghost" data-close>Cancelar</button>`,
    { '#m-del': () => { S = def(); save(); ob = 0; go('home'); } });
}

/* ================= croissants, misiones y tienda ================= */
const CRO = '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 15c1-6 5-10 9-10s8 4 9 10l-3 1-2-5-2 6h-4l-2-6-2 5z" fill="#e8a23a" stroke="#a86416" stroke-width="1.3" stroke-linejoin="round"/></svg>';
function addCro(n, silent) {
  S.cr = (S.cr || 0) + n; save();
  if (!silent) toast(`<div class="row"><span class="medal" style="background:#fff3dc">${CRO}</span><div><b>+${n} croissants</b><br>Gástalos en la tienda de Pépin</div></div>`);
}
const seeded = seed => () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
const QUESTS = [
  ['xp', n => `Gana ${n} XP`, [30, 50, 80]],
  ['lesson', () => 'Completa una lección', [1]],
  ['review', () => 'Haz un repaso o «3 minutos»', [1]],
  ['combo', n => `Consigue un combo de ${n}`, [8, 12, 15]],
  ['type', n => `Escribe bien ${n} respuestas`, [5, 8, 12]],
  ['verbs', () => 'Entrena en el gimnasio de verbos', [1]],
  ['conv', () => 'Completa una conversación', [1]],
  ['phon', () => 'Practica una unidad de pronunciación', [1]],
  ['game', n => `Juega ${n} partidas de minijuegos`, [2, 3]],
  ['story', () => 'Lee una historia', [1]]
];
function quests() {
  const t = today();
  if (!S.q || S.q.d !== t) {
    const r = seeded(t * 7 + 3), ids = QUESTS.map(q => q[0]).filter(id => id !== 'xp');
    const pickd = ['xp'];
    while (pickd.length < 3) { const id = ids[Math.floor(r() * ids.length)]; if (!pickd.includes(id)) pickd.push(id); }
    S.q = { d: t, all: 0, list: pickd.map(id => { const Q = QUESTS.find(q => q[0] === id), n = Q[2][Math.floor(r() * Q[2].length)]; return { id, n, p: 0, done: 0 }; }) };
    save();
  }
  return S.q;
}
const questTxt = x => QUESTS.find(q => q[0] === x.id)[1](x.n);
function quest(id, amount = 1, max) {
  const Q = quests();
  Q.list.forEach(x => {
    if (x.id !== id || x.done) return;
    x.p = max ? Math.max(x.p, amount) : x.p + amount;
    if (x.p >= x.n) {
      x.p = x.n; x.done = 1; S.qdone = (S.qdone || 0) + 1;
      setTimeout(() => { addCro(15, true); toast(`<div class="row">${coq(44, 'bounce')}<div><b>¡Misión cumplida!</b><br>${esc(questTxt(x))} · +15 ${CRO.replace('width="20" height="20"', 'width="16" height="16" style="display:inline;vertical-align:-3px"')}</div></div>`, 'ach'); tone([660, 880, 1175], 'sine', 0.08, 0.14); }, 900);
    }
  });
  if (!Q.all && Q.list.every(x => x.done)) {
    Q.all = 1;
    setTimeout(() => { addCro(30, true); confetti(70); fanfare(); toast(`<div class="row">${coq(44, 'bounce')}<div><b>¡Las 3 misiones de hoy!</b><br>Bonus: +30 croissants</div></div>`, 'ach'); }, 3400);
  }
  save();
}
function questPanel() {
  const Q = quests();
  return `<div class="panel quests"><div class="row" style="justify-content:space-between"><h3 style="margin:0">Misiones de hoy</h3><span class="crpill">${CRO}<b>${S.cr || 0}</b></span></div>
    ${Q.list.map(x => `<div class="qrow ${x.done ? 'done' : ''}"><span class="qi">${x.done ? I.check : CRO}</span><div style="flex:1"><div class="qt">${esc(questTxt(x))}</div><div class="qbar"><i style="width:${x.p / x.n * 100}%"></i></div></div><span class="small mute">${x.p}/${x.n}</span></div>`).join('')}
    <p class="small mute" style="margin:8px 0 0">Cada misión da 15 croissants, y las tres juntas dan 30 más. Mañana habrá misiones nuevas.</p></div>`;
}

/* --- tienda de Pépin --- */
const SHOP = [
  ['hat', 'beret', 'Boina azul', 0], ['hat', 'beret-r', 'Boina roja', 40], ['hat', 'beret-k', 'Boina negra', 40], ['hat', 'beret-p', 'Boina rosa', 60],
  ['hat', 'chef', 'Gorro de chef', 120], ['hat', 'crown', 'Corona', 300], ['hat', 'none', 'Sin sombrero', 0],
  ['scarf', 'red', 'Bufanda roja', 0], ['scarf', 'blue', 'Bufanda azul', 40], ['scarf', 'green', 'Bufanda verde', 40], ['scarf', 'gold', 'Bufanda dorada', 90],
  ['scarf', 'tri', 'Bufanda tricolor', 150], ['scarf', 'bow', 'Pajarita', 110], ['scarf', 'none', 'Sin bufanda', 0],
  ['eyes', 'none', 'Sin gafas', 0], ['eyes', 'glasses', 'Gafas redondas', 80], ['eyes', 'sun', 'Gafas de sol', 120], ['eyes', 'mono', 'Monóculo', 160],
  ['body', 'none', 'Nada', 0], ['body', 'mari', 'Camiseta marinera', 140],
  ['hand', 'none', 'Nada', 0], ['hand', 'baguette', 'Baguette', 70], ['hand', 'flower', 'Flor', 50], ['hand', 'book', 'Libro', 90]
];
const SLOTS = { hat: 'Cabeza', scarf: 'Cuello', eyes: 'Ojos', body: 'Ropa', hand: 'En la mano' };
const lookOf = () => ({ hat: 'beret', scarf: 'red', eyes: 'none', body: 'none', hand: 'none', ...(S.look || {}) });
const owns = (slot, id) => SHOP.find(x => x[0] === slot && x[1] === id)[3] === 0 || (S.own || []).includes(slot + ':' + id);
function outfit(lk) {
  const B = { beret: '#2f5be0', 'beret-r': '#e5383b', 'beret-k': '#1d1d24', 'beret-p': '#ff7eb6' };
  const S2 = { red: '#e5383b', blue: '#2f5be0', green: '#1f9d55', gold: '#f4b400' };
  let under = '', over = '';
  if (lk.body === 'mari') under += '<path d="M29 75h42M30 81h40M33 87h34" stroke="#1b3fa8" stroke-width="3.2"/>';
  if (S2[lk.scarf] || lk.scarf === 'tri') {
    const f = lk.scarf === 'tri' ? 'url(#tri)' : S2[lk.scarf];
    under += (lk.scarf === 'tri' ? '<defs><linearGradient id="tri"><stop offset=".33" stop-color="#2f5be0"/><stop offset=".33" stop-color="#fff"/><stop offset=".66" stop-color="#fff"/><stop offset=".66" stop-color="#e5383b"/></linearGradient></defs>' : '')
      + `<path d="M24 62q26 10 52 0v7q-26 10-52 0z" fill="${f}"/><path d="M64 68l6 14-9-2z" fill="${lk.scarf === 'tri' ? '#e5383b' : f}"/>`;
  } else if (lk.scarf === 'bow') under += '<path d="M50 67l-11-6v12zM50 67l11-6v12z" fill="#e5383b"/><circle cx="50" cy="67" r="3" fill="#a51f22"/>';
  if (B[lk.hat]) over += `<ellipse cx="44" cy="22" rx="24" ry="8" fill="${B[lk.hat]}" transform="rotate(-10 44 22)"/><rect x="42" y="10" width="4" height="7" rx="2" fill="${B[lk.hat]}"/>`;
  else if (lk.hat === 'chef') over += '<circle cx="38" cy="12" r="9" fill="#fff" stroke="#cfd6e6"/><circle cx="50" cy="8" r="10" fill="#fff" stroke="#cfd6e6"/><circle cx="62" cy="12" r="9" fill="#fff" stroke="#cfd6e6"/><rect x="32" y="13" width="36" height="12" rx="3" fill="#fff" stroke="#cfd6e6"/>';
  else if (lk.hat === 'crown') over += '<path d="M31 25l2-16 9 8 8-12 8 12 9-8 2 16z" fill="#f4b400" stroke="#c98a00" stroke-width="1.5" stroke-linejoin="round"/><circle cx="50" cy="19" r="2.6" fill="#e5383b"/><circle cx="39" cy="21" r="2" fill="#2f5be0"/><circle cx="61" cy="21" r="2" fill="#2f5be0"/>';
  if (lk.eyes === 'glasses') over += '<circle cx="41" cy="42" r="9" fill="none" stroke="#3a2a1a" stroke-width="2.4"/><circle cx="59" cy="42" r="9" fill="none" stroke="#3a2a1a" stroke-width="2.4"/><path d="M50 41h0" stroke="#3a2a1a" stroke-width="2.4"/>';
  else if (lk.eyes === 'sun') over += '<path d="M31 37h38v4q0 9-9 9-7 0-8-8h-4q-1 8-8 8-9 0-9-9z" fill="#121a33"/><path d="M35 40l5 0" stroke="#5ab0ff" stroke-width="2" stroke-linecap="round"/>';
  else if (lk.eyes === 'mono') over += '<circle cx="59" cy="42" r="9" fill="#cfe8ff55" stroke="#c98a00" stroke-width="2.4"/><path d="M67 46q6 10 2 22" stroke="#c98a00" stroke-width="1.4" fill="none"/>';
  if (lk.hand === 'baguette') over += '<g transform="rotate(-50 86 62)"><rect x="70" y="58" width="34" height="9" rx="4.5" fill="#d9a05b"/><path d="M76 59l3 7M84 59l3 7M92 59l3 7" stroke="#a86416" stroke-width="1.6"/></g>';
  else if (lk.hand === 'flower') over += '<path d="M86 74q2-14 0-22" stroke="#1f9d55" stroke-width="2.4" fill="none"/><circle cx="86" cy="48" r="6" fill="#ff7eb6"/><circle cx="86" cy="48" r="2.4" fill="#f4b400"/>';
  else if (lk.hand === 'book') over += '<rect x="76" y="58" width="18" height="22" rx="2" fill="#7a3fd1"/><rect x="79" y="61" width="12" height="3" rx="1" fill="#fff"/>';
  return { under, over };
}
function renderShop() {
  const lk = lookOf();
  const card = ([slot, id, name, price]) => {
    const own = owns(slot, id), on = lk[slot] === id;
    const prev = { ...lk, [slot]: id };
    return `<button class="shopi ${on ? 'on' : ''}" data-it="${slot}:${id}">${coq(70, '', prev)}<b>${esc(name)}</b><small>${on ? 'Puesto' : own ? 'Tuyo · ponértelo' : `${CRO}${price}`}</small></button>`;
  };
  app.innerHTML = `${subhead('Tienda de Pépin', 'Gana croissants con lecciones, misiones y cofres, y viste a tu pingüino.')}
  <main class="content" style="padding-top:0">
    <div class="panel" style="text-align:center"><div class="shopstage">${coq(150, 'bounce')}</div><div class="crpill big">${CRO}<b>${S.cr || 0}</b> croissants</div></div>
    <div class="panel"><div class="row"><span class="medal" style="background:#e3f1ff">${I.shield}</span><div style="flex:1"><b>Protector de racha</b><div class="small mute">Si un día no entrenas, no pierdes la racha. Tienes ${S.freeze} de 3.</div></div><button class="chip" id="buy-frz" ${S.freeze >= 3 ? 'disabled' : ''}>${CRO.replace('width="20" height="20"', 'width="16" height="16" style="display:inline;vertical-align:-3px"')}120</button></div></div>
    ${Object.keys(SLOTS).map(sl => `<h3 class="shoph">${SLOTS[sl]}</h3><div class="shopg">${SHOP.filter(x => x[0] === sl).map(card).join('')}</div>`).join('')}
  </main>${nav()}`;
  app.querySelector('.back').onclick = () => go(backTo);
  document.getElementById('buy-frz').onclick = () => {
    if ((S.cr || 0) < 120) return modal(`${coq(70, 'sad')}<h3>Te faltan croissants</h3><p>Necesitas 120 y tienes ${S.cr || 0}. Completa misiones y lecciones para ganar más.</p><button class="btn" data-close>Vale</button>`);
    S.cr -= 120; S.freeze++; save(); tone([523, 784]); renderShop();
  };
  app.querySelectorAll('[data-it]').forEach(b => b.onclick = () => {
    const [slot, id] = b.dataset.it.split(':'), it = SHOP.find(x => x[0] === slot && x[1] === id);
    const wear = () => { S.look = { ...lookOf(), [slot]: id }; save(); tone([660, 990], 'sine', 0.07, 0.12); renderShop(); checkAndShow(); };
    if (owns(slot, id)) return wear();
    const prev = { ...lookOf(), [slot]: id };
    if ((S.cr || 0) < it[3]) return modal(`<div style="text-align:center">${coq(120, '', prev)}<h3>${esc(it[2])}</h3><p>Cuesta ${it[3]} croissants y tienes ${S.cr || 0}. ¡Te faltan ${it[3] - (S.cr || 0)}!</p><p class="small mute">Truco: las misiones diarias dan hasta 75 croissants al día.</p><button class="btn" data-close>Vale</button></div>`);
    modal(`<div style="text-align:center">${coq(130, 'bounce', prev)}<h3>${esc(it[2])}</h3><p>¿Lo compras por ${it[3]} croissants?</p><button class="btn" id="m-buy">Comprar y ponérmelo</button><button class="btn ghost" data-close style="margin-top:10px">Ahora no</button></div>`,
      { '#m-buy': () => { S.cr -= it[3]; S.own = (S.own || []).concat(slot + ':' + id); fanfare(); confetti(50); wear(); } });
  });
}
function checkAndShow() { showAch(checkAch()); }

/* ================= subpáginas ================= */
let backTo = 'review';
function subhead(t, p) {
  return `<div class="pagehead"><button class="back" aria-label="Volver"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>Volver</button><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div>`;
}
function page(t, from) { backTo = from || tab; tab = t; R = null; render(); window.scrollTo(0, 0); }
const bindBack = () => { const b = app.querySelector('.back'); if (b) b.onclick = () => go(backTo); };

/* ================= palabra del día y 3 minutos ================= */
function wordOfDay() {
  const nl = nextLesson(), upto = nl ? nl.idx : LS.length - 1;
  const pool = LS.slice(0, Math.max(upto + 1, 3)).flatMap(l => l.v).filter(w => w.fr.length < 30);
  const w = pool[Math.floor(seeded(today() * 13 + 5)() * pool.length)];
  const base = bareWord(w.fr.split(',')[0]).toLowerCase();
  const ex = Object.values(SENTS).find(s => s.fr.toLowerCase().includes(base) && s.fr.length < 70);
  return { w, ex };
}
function wodCard() {
  const { w, ex } = wordOfDay();
  return `<div class="panel wod"><div class="kind" style="margin:0">Palabra del día</div>
    <div class="row" style="margin:6px 0 2px"><button class="spk" data-say="${esc(w.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="wodw">${esc(w.fr)}</div><div class="mute">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div></div></div>
    ${ex ? `<div class="ex" style="margin-top:8px"><button class="spk" data-say="${esc(ex.fr)}" aria-label="Escuchar">${I.spk}</button><div><div class="fr">${esc(ex.fr)}</div><div class="es">${esc(ex.es)}</div></div></div>` : ''}</div>`;
}
function startQuick() {
  let pool = learned().map(k => WORDS[k]);
  if (pool.length < 8) pool = LS.slice(0, 2).flatMap(l => l.v);
  const ws = pick(pool, 8), steps = [];
  ws.forEach((w, j) => steps.push(j % 3 === 0 && typeable([w]).length ? { k: 'type', w } : j % 3 === 1 && tts ? { k: 'listen', w, pool } : { k: 'quiz', w, dir: j % 2, pool }));
  steps.splice(4, 0, { k: 'match', ws: pick(pool, 4), pool });
  const ds = doneSentences();
  if (ds.length) steps.push({ k: 'ord', s: rnd(ds), pool: ds });
  begin('quick', steps);
}

/* ================= gimnasio de verbos ================= */
const VERBS = window.VERBS || [];
const PRON = ['je', 'tu', 'il/elle', 'nous', 'vous', 'ils/elles'];
const TENSES = [['pr', 'Presente', 'Présent'], ['pc', 'Pasado', 'Passé composé'], ['im', 'Imperfecto', 'Imparfait'], ['fu', 'Futuro', 'Futur'], ['co', 'Condicional', 'Conditionnel'], ['sj', 'Subjuntivo', 'Subjonctif']];
const ENDS = { im: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], fu: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], co: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] };
const glue = (st, e) => st.endsWith('ge') && /^i/.test(e) ? st.slice(0, -1) + e : st + e;
function conj(v, t) {
  if (t === 'pr') return v.pr;
  if (t === 'im') return v.im || ENDS.im.map(e => glue(v.pr[3].replace(/ons$/, ''), e));
  if (t === 'fu' || t === 'co') return ENDS[t].map(e => v.fs + e);
  if (t === 'sj') {
    if (v.sj) return v.sj;
    const a = v.pr[5].replace(/ent$/, ''), b = v.pr[3].replace(/ons$/, '');
    return ['e', 'es', 'e', 'ions', 'iez', 'ent'].map((e, i) => i === 3 || i === 4 ? glue(b, e) : a + e);
  }
  if (t === 'pc') {
    const aux = VERBS.find(x => x.inf === v.aux).pr, et = v.aux === 'être';
    return aux.map((a, i) => a + ' ' + v.pp + (et && i >= 3 ? 's' : ''));
  }
}
const elide = f => /^[aeiouyhéèêàâîôûœ]/i.test(f);
function withPron(f, i, t) {
  let p = i === 2 ? 'il' : i === 5 ? 'ils' : PRON[i];
  if (i === 0 && elide(f)) p = "j'";
  const s = p === "j'" ? p + f : p + ' ' + f;
  return t === 'sj' ? (/^[ie]/.test(s) ? "qu'" + s : 'que ' + s) : s;
}
function renderVerbs() {
  const vt = S.vt || ['pr'];
  app.innerHTML = `${subhead('Gimnasio de verbos', `${VERBS.length} verbos esenciales en 6 tiempos. Elige los tiempos y entrena: tipo test y escribiendo.`)}
  <main class="content" style="padding-top:0">
    <div class="coachrow tapme">${pal('coco', 80, 'lift')}<div class="say2">${esc(rnd(['¡Cocorico! Los verbos son los músculos del idioma. ¡A entrenar!', 'Sin verbos no hay frases. ¡12 repeticiones y a la ducha!', '¿Te atreves con el subjuntivo hoy? ¡Allez !', 'Presente, pasado, futuro… ¡Calienta bien y vamos!']))}</div></div>
    <div class="panel"><h3>¿Qué tiempos entrenas?</h3><div class="chips">${TENSES.map(([k, es, fr]) => `<button class="chip ${vt.includes(k) ? 'on' : ''}" data-vt="${k}">${es}</button>`).join('')}</div>
    <p class="small mute" style="margin:10px 0">Consejo: domina el presente antes de pasar al pasado y al futuro.</p>
    <button class="btn" id="vg-go">Entrenar 12 conjugaciones</button></div>
    <div class="panel"><h3>Tabla de verbos</h3><p class="small mute" style="margin:0 0 6px">Toca un verbo para ver y escuchar todas sus formas.</p>
    <div class="vlist">${VERBS.map((v, i) => `<button class="vchip" data-v="${i}"><b>${esc(v.inf)}</b><small>${esc(v.es)}</small></button>`).join('')}</div></div>
  </main>${nav()}`;
  bindBack();
  app.querySelectorAll('[data-vt]').forEach(b => b.onclick = () => {
    let a = (S.vt || ['pr']).slice(); const k = b.dataset.vt;
    a = a.includes(k) ? a.filter(x => x !== k) : a.concat(k);
    if (!a.length) a = [k];
    S.vt = a; save(); renderVerbs();
  });
  app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { verbOf = +b.dataset.v; page('verb', 'verbs'); backTo = 'verbs'; });
  document.getElementById('vg-go').onclick = startVerbs;
}
let verbOf = 0;
function renderVerb() {
  const v = VERBS[verbOf];
  app.innerHTML = `${subhead(esc(v.inf), `${esc(v.es)} · participio: <b>${esc(v.pp)}</b> · auxiliar: <b>${v.aux}</b>`)}
  <main class="content" style="padding-top:0">${TENSES.map(([k, es, fr]) => { const f = conj(v, k); return `<div class="panel"><div class="conj" style="margin:0"><div class="h">${fr} <span class="mute small">· ${es}</span></div><div class="g">${f.map((x, i) => { const s = withPron(x, i, k); return `<button data-say="${esc(s)}">${esc(s)}</button>`; }).join('')}</div></div></div>`; }).join('')}
  <button class="btn" id="v-tr">Entrenar este verbo</button></main>${nav()}`;
  app.querySelector('.back').onclick = () => page('verbs', 'review');
  document.getElementById('v-tr').onclick = () => startVerbs([v]);
  say(v.inf);
}
function startVerbs(only) {
  const vt = S.vt || ['pr'], vs = Array.isArray(only) ? only : VERBS, steps = [];
  for (let j = 0; j < 12; j++) {
    const v = rnd(vs), t = rnd(vt), i = Math.random() * 6 | 0;
    steps.push({ k: j % 3 === 2 ? 'vt' : 'vq', v, t, i, noretry: false });
  }
  begin('verbs', steps);
}
function verbHead(st) {
  const [, es, fr] = TENSES.find(x => x[0] === st.t);
  return `<div class="vhead"><span class="vt">${fr}</span><div class="vinf">${esc(st.v.inf)} <span class="mute">· ${esc(st.v.es)}</span></div></div>`;
}
function runVq(st) {
  const f = conj(st.v, st.t), ans = f[st.i];
  const wrong = new Set();
  f.forEach(x => { if (x !== ans) wrong.add(x); });
  TENSES.map(x => x[0]).filter(x => x !== st.t).forEach(t2 => { const y = conj(st.v, t2)[st.i]; if (y !== ans) wrong.add(y); });
  const opts = shuffle([ans, ...pick([...wrong], 3)]);
  const pre = withPron('·', st.i, st.t).replace('·', '');
  shell(`${kindLbl(st, 'Conjuga')}${verbHead(st)}<div class="bubble" style="font-size:24px;text-align:center">${esc(pre)} <span class="gap">____</span></div>
    <div class="opts">${opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('')}</div>`);
  const bs = [...app.querySelectorAll('.opt')];
  bs.forEach(b => b.onclick = () => {
    const ok = opts[+b.dataset.i] === ans;
    bs.forEach(x => { x.disabled = true; if (opts[+x.dataset.i] === ans) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    const full = withPron(ans, st.i, st.t);
    grade(st, ok, b); say(full);
    feedback(ok, ok ? pickPraise() : 'Era:', `<b>${esc(full)}</b>`, full);
  });
}
function runVt(st) {
  const f = conj(st.v, st.t), ans = f[st.i];
  const pre = withPron('·', st.i, st.t).replace('·', '');
  shell(`${kindLbl(st, 'Escribe la forma')}${verbHead(st)}<div class="bubble" style="font-size:22px;text-align:center">${esc(pre)} …</div>${typingUI('Escribe solo el verbo…')}`, `<button class="btn" id="r-c" disabled>Comprobar</button>`);
  bindTyping(v => {
    const g = clean(v).replace(/^(que |qu')/, '').replace(/^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/, '');
    const r = checkTyped(g, [ans], false);
    if (r.ok) { S.typed++; quest('type'); }
    const full = withPron(ans, st.i, st.t);
    grade(st, r.ok, document.getElementById('ty')); say(full);
    feedback(r.ok, r.ok ? pickPraise() : 'Se escribe:', `<b>${esc(full)}</b>`, full, r.note || (!r.ok ? `Tú escribiste: «${esc(v)}»` : ''));
  });
}

/* ================= pronunciación ================= */
const PHON = window.PHON || [];
const parseCards = th => { const cards = []; let cur = null; th.trim().split('\n').map(x => x.trim()).filter(Boolean).forEach(x => { if (x.startsWith('# ')) { cur = { h: x.slice(2), lines: [] }; cards.push(cur); } else if (cur) cur.lines.push(x); }); return cards; };
function renderPhon() {
  app.innerHTML = `${subhead('Pronunciación', 'Aprende a oír los sonidos que no existen en castellano. Escucha y elige la palabra que has oído.')}
  <main class="content" style="padding-top:0">${tts ? '' : '<div class="panel"><b>Sin voz</b><p class="small mute" style="margin:4px 0 0">Este navegador no tiene voz francesa: puedes leer la teoría, pero los ejercicios de oído no funcionarán.</p></div>'}
  ${PHON.map((p, i) => { const d = (S.phon || {})[p.id]; return `<button class="les ${d ? 'done' : ''}" data-ph="${i}"><span class="n">${d ? I.check : I.spk}</span><span class="t">${esc(p.t)}<small>${p.pairs.slice(0, 3).map(x => x[0].fr + ' / ' + x[1].fr).join(' · ')}${d ? ' · ' + d + '%' : ''}</small></span></button>`; }).join('')}
  </main>${nav()}`;
  bindBack();
  app.querySelectorAll('[data-ph]').forEach(b => b.onclick = () => startPhon(+b.dataset.ph));
}
function startPhon(i) {
  const p = PHON[i], steps = parseCards(p.th).map(c => ({ k: 'card', c, lv: 'Sonido' }));
  if (tts) { const prs = shuffle(p.pairs.concat(p.pairs)).slice(0, 10); prs.forEach(pr => steps.push({ k: 'pair', pr, side: Math.random() < 0.5 ? 0 : 1 })); }
  steps.push({ k: 'pairlist', p });
  begin('phon', steps, { pi: i });
}
function runPair(st) {
  const tgt = st.pr[st.side];
  shell(`${kindLbl(st, '¿Qué palabra oyes?')}<div class="listen"><button class="bigspk" data-say="${esc(tgt.fr)}" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk alt" data-say="${esc(tgt.fr)}" data-slow="1" aria-label="Escuchar despacio">${I.slow}</button></div>
    <div class="pairs">${st.pr.map((x, i) => `<button class="opt pairo" data-i="${i}"><b>${esc(x.fr)}</b><small>${esc(x.es)}</small></button>`).join('')}</div>`);
  setTimeout(() => say(tgt.fr), 300);
  const bs = [...app.querySelectorAll('.pairo')];
  bs.forEach(b => b.onclick = () => {
    const ok = +b.dataset.i === st.side;
    bs.forEach(x => { x.disabled = true; if (+x.dataset.i === st.side) x.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    grade(st, ok, b);
    const o = st.pr[1 - st.side];
    feedback(ok, ok ? pickPraise() : 'Has oído la otra', `Era <b>${esc(tgt.fr)}</b> (${esc(tgt.es)}), no <b>${esc(o.fr)}</b>.`, tgt.fr, `<button class="chip" data-say="${esc(o.fr)}" style="margin-top:4px">Escuchar «${esc(o.fr)}»</button>`);
  });
}
function runPairList(st) {
  shell(`${kindLbl(st, 'Repite en voz alta')}<p class="q" style="font-size:20px">Escucha cada pareja y repítela tú. Exagera la diferencia: así la boca aprende.</p>
    ${st.p.pairs.map(pr => `<div class="prow">${pr.map(x => `<button class="pcell" data-say="${esc(x.fr)}">${I.spk}<span><b>${esc(x.fr)}</b><small>${esc(x.es)}</small></span></button>`).join('')}</div>`).join('')}`,
    `<button class="btn" id="r-n">Terminar</button>`);
  document.getElementById('r-n').onclick = next;
}

/* ================= conversaciones ================= */
const CONVS = window.CONVS || [];
const convOpen = c => S.set.free || c.lv === 'A1' || LS.some(l => l.lv === c.lv && isDone(l));
function renderConvs() {
  app.innerHTML = `${subhead('Conversaciones', 'Situaciones reales: tú eliges qué contestar. Toca una burbuja para ver la traducción.')}
  <main class="content" style="padding-top:0">${CONVS.map((c, i) => { const o = convOpen(c), d = (S.convs || {})[c.id]; return `<button class="les ${d ? 'done' : ''} ${o ? '' : 'lock'}" data-cv="${i}"><span class="n" style="${o && !d ? `background:${LEVELS[c.lv].color};color:#fff` : ''}">${d ? I.check : o ? c.lv : I.lock}</span><span class="t">${esc(c.t)}<small>Con ${esc(c.who)} · ${c.turns.filter(x => x.ok).length} respuestas${d ? ' · ' + d + '%' : ''}</small></span></button>`; }).join('')}</main>${nav()}`;
  bindBack();
  app.querySelectorAll('[data-cv]').forEach(b => b.onclick = () => {
    const c = CONVS[+b.dataset.cv];
    if (!convOpen(c)) return modal(`<h3>Conversación bloqueada</h3><p>Se abre al completar tu primera lección de nivel ${c.lv}.</p><button class="btn" data-close>Vale</button>`);
    begin('conv', [{ k: 'conv', c, noretry: true }], { ci: +b.dataset.cv });
  });
}
function runConv(st) {
  const c = st.c;
  shell(`${kindLbl(st, c.lv + ' · ' + c.t)}<div class="chat" id="chat"></div><div id="copts" class="opts"></div>`, `<div id="cfoot"></div>`);
  const chat = document.getElementById('chat'), copts = document.getElementById('copts');
  let k = 0;
  const bubble = (who, fr, es) => {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.innerHTML = `${who === 'npc' ? `<div class="av pav">${c.who === 'Pépin' ? coq(40) : pal(castFor(c.who), 40, 'talk')}</div>` : ''}<div class="mb"><div class="fr">${esc(fr)}</div><div class="es">${esc(es)}</div></div><button class="spk" data-say="${esc(fr)}" aria-label="Escuchar">${I.spk}</button>`;
    d.querySelector('.mb').onclick = () => d.classList.toggle('show');
    chat.appendChild(d);
    d.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };
  const typing = () => { const d = document.createElement('div'); d.className = 'msg npc typing'; d.innerHTML = `<div class="av pav">${c.who === 'Pépin' ? coq(40, 'think') : pal(castFor(c.who), 40, 'talk')}</div><div class="mb"><i></i><i></i><i></i></div>`; chat.appendChild(d); d.scrollIntoView({ behavior: 'smooth', block: 'end' }); return d; };
  const step = () => {
    if (k >= c.turns.length) {
      copts.innerHTML = '';
      document.getElementById('cfoot').innerHTML = `<button class="btn green" id="r-n">¡Conversación terminada!</button>`;
      document.getElementById('r-n').onclick = next;
      return;
    }
    const t = c.turns[k];
    if (t.n) {
      const ty = typing();
      setTimeout(() => { ty.remove(); bubble('npc', t.n, t.es); if (S.set.auto) say(t.n); k++; setTimeout(step, 700 + t.n.length * 18); }, 650);
    } else {
      const opts = shuffle([t.ok, ...t.bad]);
      let missed = false;
      copts.innerHTML = `<div class="kind" style="margin:6px 0 0">Tu respuesta:</div>` + opts.map((o, i) => `<button class="opt" data-i="${i}">${esc(o)}</button>`).join('');
      copts.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const ok = opts[+b.dataset.i] === t.ok;
        if (!ok) {
          b.classList.add('bad'); b.disabled = true;
          if (!missed) { missed = true; grade({ noretry: true }, false, b); }
          return;
        }
        if (!missed) grade({ noretry: true }, true, b);
        copts.innerHTML = '';
        bubble('me', t.ok, t.es); say(t.ok); k++;
        setTimeout(step, 900 + t.ok.length * 15);
      });
      copts.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };
  step();
}

/* ================= minijuegos ================= */
function gameDone(xp) { S.games = (S.games || 0) + 1; addXP(xp); quest('game'); checkAndShow(); }
const backBtn = `<button class="x" id="g-x" aria-label="Salir">${I.x}</button>`;
/* --- ahorcado sobre el hielo --- */
function hangSVG(miss) {
  const w = 86 - miss * 11;
  return `<svg viewBox="0 0 200 120" width="100%" height="130" aria-hidden="true"><rect x="0" y="92" width="200" height="28" fill="#5ab0ff" opacity=".45"/>
  <path d="M0 96q25-6 50 0t50 0 50 0 50 0v24H0z" fill="#2f5be0" opacity=".35"/>
  ${w > 0 ? `<path d="M${100 - w} 92h${w * 2}l-6 10h-${w * 2 - 12}z" fill="#eaf6ff" stroke="#9fd0ff"/>` : ''}
  <g transform="translate(70 ${miss >= 7 ? 54 : 20 + miss * 2}) scale(.6)">${coq(100, miss >= 5 ? 'sad' : '').replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg>`;
}
function startHang() {
  let pool = learned().map(k => WORDS[k]);
  if (pool.length < 15) pool = LS.slice(0, Math.max(3, Object.keys(S.done).length + 2)).flatMap(l => l.v);
  let cands = spellable(pool);
  if (cands.length < 5) cands = spellable(LS.slice(0, 6).flatMap(l => l.v));
  const w = rnd(cands), word = bareWord(w.fr.split(',')[0]).trim();
  const G = { w, word, got: new Set(), miss: 0, over: false };
  const KEYS = 'azertyuiopqsdfghjklmwxcvbn'.split('');
  const draw = () => {
    const hidden = [...word].map(ch => /[a-zœ]/i.test(deacc(ch)) && !G.got.has(deacc(ch.toLowerCase())[0]));
    const won = !hidden.includes(true);
    const shown = [...word].map((ch, j) => hidden[j] && !G.over ? '_' : ch);
    app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div style="flex:1;font-weight:800">Ahorcado en el hielo</div><span class="small mute">${7 - G.miss} vidas</span></div>
      <div class="rbody">${hangSVG(G.miss)}<div class="bubble" style="text-align:center">${esc(w.es)}</div>
      <div class="hword">${shown.map(c => `<span>${c === '_' ? '' : esc(c)}</span>`).join('')}</div>
      ${G.over || won ? '' : `<div class="kbd">${KEYS.map(k => `<button class="kk ${G.got.has(k) ? (deacc(word.toLowerCase()).includes(k) ? 'good' : 'badk') : ''}" data-k="${k}" ${G.got.has(k) ? 'disabled' : ''}>${k}</button>`).join('')}</div>`}</div>
      <div class="rfoot" id="hfoot"></div></div>`;
    document.getElementById('g-x').onclick = () => go('review');
    app.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k; G.got.add(k);
      if (deacc(word.toLowerCase()).includes(k)) tone([600, 760], 'sine', 0.05, 0.1); else { G.miss++; beep(false); }
      if (G.miss >= 7) G.over = true;
      if (G.over) beep(false);
      draw();
    });
    if (won || G.over) {
      const xp = won ? 6 + (7 - G.miss) : 2;
      say(w.fr);
      document.getElementById('hfoot').innerHTML = `<p style="text-align:center;margin:0 0 10px"><b>${won ? '¡Salvado! +' + xp + ' XP' : 'Pépin se ha mojado…'}</b><br><span class="mute">${esc(w.fr)} = ${esc(w.es)}</span></p><button class="btn ${won ? 'green' : ''}" id="h-n">Otra palabra</button>`;
      if (won) { fanfare(); confetti(40); }
      if (!G.paid) { G.paid = 1; gameDone(xp); }
      document.getElementById('h-n').onclick = startHang;
    }
  };
  draw();
}
/* --- ¿le o la? --- */
function startGender() {
  const all = Object.values(WORDS).filter(w => /^(le|la) [^,]+$/.test(w.fr) && w.fr.split(' ').length <= 3);
  const lpool = all.filter(w => S.srs[w.fr]);
  const pool = lpool.length >= 20 ? lpool : all.filter(w => LS[w.l].idx <= Math.max(10, Object.keys(S.done).length + 5));
  const qs = pick(pool, 15);
  let i = 0, ok = 0, combo = 0, best = 0, lastG = null;
  const draw = () => {
    if (i >= qs.length) {
      const xp = ok + Math.floor(best / 3) * 2;
      gameDone(xp);
      app.innerHTML = `<div class="run"><div class="res">${pal('gaston', 110, ok >= 9 ? 'happy' : 'sad')}<h2>${ok >= 13 ? '¡Ojo de experto!' : ok >= 9 ? '¡Bien!' : 'Sigue practicando'}</h2><div class="big" style="font-size:64px">${ok}/15</div><p class="mute">+${xp} XP · mejor racha ${best}</p>
        <p class="small mute">Truco: las palabras en <b>-tion, -té, -ure, -ette</b> suelen ser femeninas; en <b>-ment, -age, -eau, -isme</b>, masculinas.</p></div>
        <div class="rfoot"><button class="btn" id="g-a">Otra partida</button><button class="btn ghost" id="g-o" style="margin-top:10px">Salir</button></div></div>`;
      if (ok >= 12) { fanfare(); confetti(); }
      document.getElementById('g-a').onclick = startGender; document.getElementById('g-o').onclick = () => go('review');
      return;
    }
    const w = qs[i], noun = w.fr.slice(3);
    app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div class="prog"><i style="width:${i / qs.length * 100}%"></i></div><div class="cmb ${combo >= 5 ? 'hot' : ''}">${combo >= 2 ? I.fire + '<b>' + combo + '</b>' : ''}</div></div>
      <div class="rbody"><div class="row" style="justify-content:center">${pal('gaston', 76, lastG === null ? 'talk' : lastG ? 'happy' : 'sad')}</div><div class="kind" style="text-align:center">¿Le o la? · ${i + 1}/15 · con Gaston</div><div class="gword" style="margin-top:14px">${esc(noun)}</div><div class="mute" style="text-align:center">${esc(w.es)}</div>
      <div class="lela"><button class="lb le" data-g="le">le</button><button class="lb la" data-g="la">la</button></div></div></div>`;
    document.getElementById('g-x').onclick = () => go('review');
    app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      const good = w.fr.startsWith(b.dataset.g + ' ');
      b.classList.add(good ? 'ok' : 'bad');
      app.querySelectorAll('[data-g]').forEach(x => x.disabled = true);
      say(w.fr);
      lastG = good;
      if (good) { ok++; combo++; best = Math.max(best, combo); combo % 5 === 0 ? comboSnd(combo) : beep(true); }
      else { combo = 0; beep(false); markMist(w.fr, false); }
      i++; setTimeout(draw, good ? 550 : 1300);
    });
  };
  draw();
}
/* --- números al oído --- */
function num2fr(n) {
  const U = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const T = { 20: 'vingt', 30: 'trente', 40: 'quarante', 50: 'cinquante', 60: 'soixante' };
  const lt100 = x => {
    if (x < 20) return U[x];
    if (x < 70) { const t = Math.floor(x / 10) * 10, u = x % 10; return T[t] + (u === 0 ? '' : u === 1 ? ' et un' : '-' + U[u]); }
    if (x < 80) return 'soixante' + (x === 71 ? ' et onze' : '-' + U[x - 60]);
    if (x === 80) return 'quatre-vingts';
    return 'quatre-vingt-' + U[x - 80];
  };
  const lt1000 = x => {
    if (x < 100) return lt100(x);
    const c = Math.floor(x / 100), r = x % 100;
    return (c === 1 ? 'cent' : U[c] + ' cent' + (r ? '' : 's')) + (r ? ' ' + lt100(r) : '');
  };
  if (n < 1000) return lt1000(n);
  const m = Math.floor(n / 1000), r = n % 1000;
  return (m === 1 ? 'mille' : lt1000(m).replace(/cents$/, 'cent') + ' mille') + (r ? ' ' + lt1000(r) : '');
}
function renderNumbersMenu() {
  app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div style="flex:1;font-weight:800">Números al oído</div></div><div class="rbody">
    <div class="tapme" style="display:flex;justify-content:center">${pal('mimi', 100, 'talk')}</div><p class="q" style="font-size:20px;text-align:center">Mimi dice un número en francés y tú lo escribes en cifras.${tts ? '' : ' (Sin voz: lo verás escrito.)'}</p>
    <div class="opts">${[['0 a 20', 0, 20], ['0 a 100 (¡el 70, 80 y 90!)', 0, 100], ['100 a 1000', 100, 1000], ['Años y precios (1000 a 2099)', 1000, 2099]].map(([t, a, b], i) => `<button class="opt" data-r="${a},${b}"><b>${t}</b>${(S.nums || {})[a + '-' + b] ? ` <span class="mute small">· récord ${(S.nums || {})[a + '-' + b]}/10</span>` : ''}</button>`).join('')}</div></div></div>`;
  document.getElementById('g-x').onclick = () => go('review');
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const [a, c] = b.dataset.r.split(',').map(Number); playNumbers(a, c); });
}
function playNumbers(a, b) {
  let i = 0, ok = 0, lastN = null;
  const round = () => {
    if (i >= 10) {
      const key = a + '-' + b; S.nums = S.nums || {}; const rec = ok > (S.nums[key] || 0); if (rec) S.nums[key] = ok;
      const xp = ok + 4; gameDone(xp);
      app.innerHTML = `<div class="run"><div class="res">${pal('mimi', 110, ok >= 7 ? 'happy' : 'sad')}<h2>${rec ? '¡Nuevo récord!' : ok >= 8 ? '¡Muy buen oído!' : '¡Hecho!'}</h2><div class="big" style="font-size:64px">${ok}/10</div><p class="mute">+${xp} XP</p>
        <p class="small mute">Recuerda: 70 = soixante-dix (60+10), 80 = quatre-vingts (4×20), 90 = quatre-vingt-dix (4×20+10). En Bélgica y Suiza dicen septante y nonante.</p></div>
        <div class="rfoot"><button class="btn" id="g-a">Otra vez</button><button class="btn ghost" id="g-o" style="margin-top:10px">Cambiar nivel</button></div></div>`;
      if (rec) { fanfare(); confetti(); }
      document.getElementById('g-a').onclick = () => playNumbers(a, b); document.getElementById('g-o').onclick = renderNumbersMenu;
      return;
    }
    const n = a + Math.floor(Math.random() * (b - a + 1)), words = num2fr(n);
    app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div class="prog"><i style="width:${i * 10}%"></i></div><span class="small mute">${ok} ✓</span></div><div class="rbody">
      <div class="row" style="justify-content:center">${pal('mimi', 64, lastN === null ? 'talk' : lastN ? 'happy' : 'sad')}</div><div class="kind">Número ${i + 1} de 10</div>${tts ? `<div class="listen"><button class="bigspk" id="nsay" aria-label="Escuchar">${I.spk.replace(/22/g, '34')}</button><button class="bigspk alt" id="nslow" aria-label="Despacio">${I.slow}</button></div>` : `<div class="bubble" style="text-align:center;font-size:22px">${esc(words)}</div>`}
      <input class="numin" id="nin" inputmode="numeric" pattern="[0-9]*" autocomplete="off" placeholder="Escribe la cifra"></div>
      <div class="rfoot"><button class="btn" id="r-c" disabled>Comprobar</button></div></div>`;
    document.getElementById('g-x').onclick = () => go('review');
    const sayN = slow => say(String(n), slow);
    if (tts) { document.getElementById('nsay').onclick = () => sayN(); document.getElementById('nslow').onclick = () => sayN(true); setTimeout(sayN, 300); }
    const inp = document.getElementById('nin'), chk = document.getElementById('r-c');
    inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); chk.disabled = !inp.value; };
    inp.onkeydown = e => { if (e.key === 'Enter' && inp.value) chk.click(); };
    setTimeout(() => inp.focus({ preventScroll: true }), 350);
    chk.onclick = () => {
      const good = +inp.value === n; if (good) ok++; lastN = good;
      inp.disabled = true; chk.disabled = true; beep(good);
      const f = document.createElement('div');
      f.className = 'fb ' + (good ? 'ok' : 'bad');
      f.innerHTML = `<div><div class="fbh">${coq(58, good ? 'happy hop' : 'sad')}<h4>${good ? pickPraise() : 'Era el ' + n}</h4></div><div class="row"><button class="spk" data-say="${n}">${I.spk}</button><p style="margin:0"><b>${n}</b> = ${esc(words)}</p></div><button class="btn ${good ? 'green' : 'red'}" id="fb-n" style="margin-top:12px">Continuar</button></div>`;
      document.body.appendChild(f);
      f.querySelector('#fb-n').onclick = () => { f.remove(); i++; round(); };
    };
  };
  round();
}

/* ================= hub de práctica ================= */
function hubTile(id, color, icon, t, d, dis) {
  return `<button class="hubt" id="${id}" style="--c:${color}" ${dis ? 'disabled' : ''}><span>${icon}</span><b>${t}</b><small>${d}</small></button>`;
}
const IC = {
  verb: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h3v10H4zM17 7h3v10h-3zM7 12h10M1 10v4M23 10v4"/></svg>',
  ear: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/></svg>',
  chat: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 10h8M8 13h5" stroke-linecap="round"/></svg>',
  hang: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 21h12M6 21V3h9v3"/><circle cx="15" cy="9" r="2.5"/><path d="M15 12v4M12 14h6"/></svg>',
  lela: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><text x="1" y="17" font-size="12" font-weight="900" font-family="system-ui">le/la</text></svg>',
  num: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><text x="1" y="17" font-size="13" font-weight="900" font-family="system-ui">123</text></svg>',
  shop: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M4 8h16l-1.5 12h-13zM8 8a4 4 0 0 1 8 0"/></svg>',
  mic: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
  starI: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z"/></svg>',
  vf: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="m2 12 4 4 6-8M14 8l7 8M21 8l-7 8"/></svg>',
  rain: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M7 15a4 4 0 0 1 .5-8A6 6 0 0 1 19 9a3 3 0 0 1-1 6z" fill="currentColor"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/></svg>',
  halves: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"><path d="M3 7h8l-2 5 2 5H3zM21 7h-8l2 5-2 5h8z"/></svg>',
  zap: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>'
};
function renderStories() {
  app.innerHTML = `${subhead('Historias', 'Lecturas con audio y preguntas de comprensión. Se abren al empezar cada nivel.')}
  <main class="content" style="padding-top:0">${STORIES.map((h, i) => { const o = storyOpen(h), d = S.stories[h.id]; return `<button class="les ${d ? 'done' : ''} ${o ? '' : 'lock'}" data-story="${i}"><span class="n">${d ? I.check : o ? I.book : I.lock}</span><span class="t">${esc(h.t)}<small>${h.lv} · ${h.lines.length} líneas · ${h.qs.length} preguntas${d ? ' · ' + d + '%' : ''}</small></span></button>`; }).join('')}</main>${nav()}`;
  bindBack();
  app.querySelectorAll('[data-story]').forEach(b => b.onclick = () => { const h = STORIES[+b.dataset.story]; if (storyOpen(h)) startStory(+b.dataset.story); else modal(`<h3>Historia bloqueada</h3><p>Se abre al completar tu primera lección de nivel ${h.lv}.</p><button class="btn" data-close>Vale</button>`); });
}

/* ================= personajes ================= */
const CAST = {
  mimi: { n: 'Mimi', d: 'la gata parisina' },
  gaston: { n: 'Gaston', d: 'el caracol de Borgoña' },
  coco: { n: 'Coco', d: 'el gallo entrenador' }
};
function pal(who, sz = 70, mood = '') {
  const happy = /happy|cheer/.test(mood), sad = mood.includes('sad');
  let b = '';
  if (who === 'mimi') {
    const eyes = happy ? '<path d="M33 51q5-6 10 0M57 51q5-6 10 0" stroke="#121a33" stroke-width="3" fill="none" stroke-linecap="round"/>'
      : `<g class="eyes"><ellipse cx="38" cy="50" rx="5.5" ry="7" fill="#2bb673"/><ellipse cx="38" cy="${sad ? 52 : 50}" rx="2" ry="5" fill="#121a33"/><ellipse cx="62" cy="50" rx="5.5" ry="7" fill="#2bb673"/><ellipse cx="62" cy="${sad ? 52 : 50}" rx="2" ry="5" fill="#121a33"/></g>`;
    b = `<ellipse cx="50" cy="96" rx="30" ry="14" fill="#8d95a8"/>
      <g class="ears"><path d="M21 42 25 11 45 30z" fill="#8d95a8"/><path d="M79 42 75 11 55 30z" fill="#8d95a8"/><path d="M27 34l2-15 10 11z" fill="#ffb3c6"/><path d="M73 34l-2-15-10 11z" fill="#ffb3c6"/></g>
      <circle cx="50" cy="56" r="32" fill="#a3abbd"/><ellipse cx="50" cy="68" rx="16" ry="11" fill="#eef0f5"/>
      <circle cx="30" cy="62" r="4.5" fill="#ff8fa3" opacity=".6"/><circle cx="70" cy="62" r="4.5" fill="#ff8fa3" opacity=".6"/>
      ${eyes}<path d="M46 62h8l-4 4z" fill="#ff7e9d"/>
      ${sad ? '<path d="M43 72q7-5 14 0" stroke="#121a33" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M50 66q-4 6-8 2M50 66q4 6 8 2" stroke="#121a33" stroke-width="2" fill="none" stroke-linecap="round"/>'}
      <path d="M32 66l-16-3M32 70l-15 3M68 66l16-3M68 70l15 3" stroke="#5d6683" stroke-width="1.6" stroke-linecap="round"/>
      <g transform="translate(71 27)"><path d="M0 0l-9-6v12zM0 0l9-6v12z" fill="#e5383b"/><circle r="2.6" fill="#a51f22"/></g>`;
  } else if (who === 'gaston') {
    const eye = (x, y) => happy ? `<path d="M${x - 4} ${y + 1}q4-5 8 0" stroke="#121a33" stroke-width="2.6" fill="none" stroke-linecap="round"/>` : `<circle cx="${x + 1}" cy="${y + (sad ? 1 : 0)}" r="3.2" fill="#121a33"/>`;
    b = `<ellipse cx="54" cy="90" rx="42" ry="8" fill="#8bc34a"/>
      <circle cx="62" cy="60" r="28" fill="#d9822b"/>
      <path d="M62 60m-3 0a3 3 0 1 1 6 0a8 8 0 1 1-16 0a13 13 0 1 1 26 0a18 18 0 1 1-36 0a23 23 0 1 1 46 0" stroke="#8a4b12" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M8 92q-2-36 14-42 14 4 14 42z" fill="#9ccc65"/>
      <g class="stalk"><path d="M17 52 11 28" stroke="#9ccc65" stroke-width="4.5" stroke-linecap="round"/><circle cx="11" cy="26" r="7" fill="#fff" stroke="#9ccc65" stroke-width="2"/>${eye(11, 26)}</g>
      <g class="stalk s2"><path d="M27 52l5-24" stroke="#9ccc65" stroke-width="4.5" stroke-linecap="round"/><circle cx="32" cy="26" r="7" fill="#fff" stroke="#9ccc65" stroke-width="2"/>${eye(32, 26)}</g>
      <path d="M12 68q4-5 9 0 5-5 9 0-5 4-9 1-4 3-9-1z" fill="#5a3a1a"/>
      ${sad ? '<path d="M16 78q5-4 10 0" stroke="#3a5a1a" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M15 75q6 5 12 0" stroke="#3a5a1a" stroke-width="2" fill="none" stroke-linecap="round"/>'}
      <circle cx="12" cy="74" r="3" fill="#ff8fa3" opacity=".6"/><circle cx="31" cy="74" r="3" fill="#ff8fa3" opacity=".6"/>`;
  } else {
    const eyes = happy ? '<path d="M39 45q4-5 8 0M53 45q4-5 8 0" stroke="#121a33" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
      : `<g class="eyes"><circle cx="43" cy="45" r="4" fill="#121a33"/><circle cx="57" cy="45" r="4" fill="#121a33"/><circle cx="44.3" cy="43.6" r="1.3" fill="#fff"/><circle cx="58.3" cy="43.6" r="1.3" fill="#fff"/></g>`;
    b = `<g class="al"><path d="M28 78q-18-8-16-26 10 6 18 16z" fill="#fff" stroke="#dfe4f0" stroke-width="1.5"/></g>
      <g class="ar"><path d="M72 78q18-8 16-26-10 6-18 16z" fill="#fff" stroke="#dfe4f0" stroke-width="1.5"/></g>
      <path d="M22 102q0-36 28-40 28 4 28 40z" fill="#2f5be0"/><path d="M27 82h46" stroke="#fff" stroke-width="5"/><path d="M25 90h50" stroke="#e5383b" stroke-width="5"/>
      <path d="M36 24q2-13 8-4 3-11 8-2 6-9 9 3 4 3-1 8H36z" fill="#e5383b"/>
      <ellipse cx="50" cy="46" rx="20" ry="22" fill="#fff" stroke="#dfe4f0" stroke-width="1.5"/>
      <rect x="30" y="31" width="40" height="7" rx="3" fill="#e5383b"/>
      ${eyes}<path d="M44 52h12l-6 8z" fill="#f4b400"/><path d="M48 60q-3 9 2 10 5-1 2-10z" fill="#e5383b"/>`;
  }
  return `<svg class="pal ${who} ${mood}" width="${sz}" height="${sz}" viewBox="0 0 100 104" aria-hidden="true">${b}</svg>`;
}
const castFor = who => /^(La |Madame|Camille|Chloé|L'agent)/.test(who) ? 'mimi' : /(Léo|Julien|Lambert|Le voisin)/.test(who) ? 'coco' : 'gaston';
const FACTS = [
  ['mimi', 'En Francia se dan dos besos (la bise)… ¡pero en algunas regiones son tres o cuatro!', 'On se fait la bise ?'],
  ['gaston', 'Los franceses comen unas 16.000 toneladas de caracoles al año. Yo me escondo, por si acaso.', 'Je suis un escargot de Bourgogne.'],
  ['coco', 'El gallo (le coq) es el símbolo de Francia porque en latín «gallus» significa gallo y galo.', 'Cocorico !'],
  ['mimi', '«Avoir un chat dans la gorge» significa tener carraspera. ¡En castellano es una rana!', "J'ai un chat dans la gorge."],
  ['gaston', '«Faire la grasse matinée» = quedarse en la cama hasta tarde. Mi deporte favorito.', 'Je fais la grasse matinée.'],
  ['coco', 'En Francia, «bon appétit» se dice antes de comer, y «santé !» al brindar.', 'Santé !'],
  ['mimi', '«Poser un lapin» (poner un conejo) es dejar plantado a alguien.', "Il m'a posé un lapin."],
  ['gaston', 'La baguette es patrimonio de la UNESCO desde 2022. Los franceses compran unos 6.000 millones al año.', 'Une baguette, s\'il vous plaît.'],
  ['coco', '«Ça marche !» significa «¡vale, funciona!». Se usa muchísimo.', 'Ça marche !'],
  ['mimi', 'La «Belle Époque» fue un periodo de esplendor en París, de 1871 a 1914.', 'Paris, la Ville Lumière.'],
  ['gaston', '«Avancer comme un escargot» = ir lentísimo. ¡Qué injusticia!', "J'avance comme un escargot."],
  ['coco', 'El francés se habla en los cinco continentes: unos 320 millones de personas.', 'Je parle français !'],
  ['mimi', '«Donner sa langue au chat» es rendirse en una adivinanza. ¡A mí me la dan siempre!', 'Je donne ma langue au chat.'],
  ['gaston', 'En Quebec dicen «char» para coche y «magasiner» para ir de compras.', 'On va magasiner ?'],
  ['coco', 'La Tour Eiffel crece unos 15 cm en verano por el calor del metal.', 'La tour Eiffel est magnifique.'],
  ['mimi', '«Les doigts dans le nez» (los dedos en la nariz) = hacer algo facilísimo.', "C'était les doigts dans le nez !"]
];
function visitCard() {
  const r = seeded(today() * 31 + 11), f = FACTS[Math.floor(r() * FACTS.length)], c = CAST[f[0]];
  return `<div class="panel visit" id="visit"><div class="vpal">${pal(f[0], 74, 'talk')}</div><div style="flex:1"><div class="kind" style="margin:0">Hoy te visita ${c.n}, ${c.d}</div><p style="margin:4px 0 6px">${esc(f[1])}</p>
    <button class="chip" data-say="${esc(f[2])}" style="height:auto;padding:6px 10px;text-align:left">${I.spk.replace('width="22" height="22"', 'width="16" height="16" style="display:inline;vertical-align:-3px"')} ${esc(f[2])}</button></div></div>`;
}
/* Pépin reacciona cuando lo tocas */
const PEPIN_SAYS = ['Coucou !', 'On y va ?', 'Allez, allez !', 'Tu es génial !', 'Encore une leçon ?', 'Je t\'adore !', 'Bravo !', 'Ooh là là !', 'Courage !', 'C\'est parti !'];
document.addEventListener('click', e => {
  const c = e.target.closest('.coach .coq, .tapme .coq, .tapme .pal, .vpal .pal');
  if (!c) return;
  const prev = c.getAttribute('class'), mv = rnd(['dance', 'cheer', 'wave', 'wow', 'spin']);
  const isPal = prev.startsWith('pal');
  c.setAttribute('class', isPal ? prev.split(' ').slice(0, 2).join(' ') + ' cheer' : 'coq ' + mv);
  say(isPal ? rnd(['Bonjour !', 'Salut !', 'Ça va ?', 'Hé !']) : rnd(PEPIN_SAYS));
  tone([700, 900, 1100].slice(0, 2 + (Math.random() * 2 | 0)), 'sine', 0.07, 0.08);
  clearTimeout(c._t); c._t = setTimeout(() => c.setAttribute('class', prev), 1600);
});

/* ================= reto del día ================= */
function spick(a, n, r) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
function startDaily() {
  const r = seeded(today() * 17 + 9), nl = nextLesson(), upto = Math.max(nl ? nl.idx : LS.length, 3);
  const ls = LS.slice(0, upto), ws = ls.flatMap(l => l.v), ss = ls.flatMap(l => l.s);
  const steps = [];
  spick(ws, 3, r).forEach((w, j) => steps.push({ k: 'quiz', w, dir: j % 2, pool: ws }));
  spick(ws, 2, r).forEach(w => steps.push(tts ? { k: 'listen', w, pool: ws } : { k: 'quiz', w, dir: 1, pool: ws }));
  spick(typeable(ws), 2, r).forEach(w => steps.push({ k: 'type', w }));
  spick(ss, 1, r).forEach(s => steps.push({ k: 'gap', s, pool: ss, vpool: ws }));
  spick(ss.filter(s => tokens(s.fr).length <= 9), 2, r).forEach(s => steps.push({ k: 'ord', s, pool: ss }));
  begin('daily', [{ k: 'dintro' }].concat(steps.map(s => ({ ...s, noretry: true }))));
}
function runDIntro(st) {
  shell(`<div class="intro tapme">${coq(120, 'wave')}<h2>Reto del día</h2><p class="mute">10 preguntas iguales para todo el mundo hoy y sin segundas oportunidades. Si sacas 8 o más, ganas croissants extra.</p>
    ${S.daily && S.daily.d === today() ? `<p><b>Hoy ya lo has hecho: ${S.daily.p}/10.</b> Puedes intentar mejorarlo.</p>` : ''}</div>`, `<button class="btn" id="r-n">¡Acepto el reto!</button>`);
  document.getElementById('r-n').onclick = next;
}
function dailyCard() {
  const d = S.daily && S.daily.d === today() ? S.daily : null;
  return `<button class="quick daily" id="h-daily"><span>${I.trophy}</span><div><b>Reto del día${d ? ` · ${d.p}/10` : ''}</b><small>${d ? (d.p >= 8 ? '¡Superado! Vuelve mañana para uno nuevo' : 'Hecho. ¿Lo intentas otra vez?') : '10 preguntas, sin segundas oportunidades'}</small></div></button>`;
}

/* ================= tarjetas ================= */
function startCards() {
  let keys = Object.keys(S.fav || {}).filter(k => WORDS[k]);
  keys = keys.concat(dueList().filter(k => !keys.includes(k)));
  if (keys.length < 20) keys = keys.concat(shuffle(learned().filter(k => !keys.includes(k))));
  let ws = keys.slice(0, 20).map(k => WORDS[k]);
  if (ws.length < 6) ws = (nextLesson() || LS[0]).v.slice(0, 12);
  const C = { q: shuffle(ws), i: 0, known: 0, again: 0, seen: 0, dir: S.cdir || 0 };
  const draw = () => {
    if (!C.q.length) {
      const xp = 5 + Math.ceil(C.seen / 2); addXP(xp); quest('review'); S.cards = (S.cards || 0) + C.seen; save();
      app.innerHTML = `<div class="run"><div class="res">${coq(110, 'dance')}<h2>¡Mazo terminado!</h2><p class="mute">${C.seen} tarjetas · ${C.known} a la primera · ${C.again} repetidas</p><div class="big" style="font-size:56px">+${xp} XP</div></div>
        <div class="rfoot"><button class="btn" id="c-a">Otro mazo</button><button class="btn ghost" id="c-o" style="margin-top:10px">Salir</button></div></div>`;
      fanfare(); confetti(50); checkAndShow();
      document.getElementById('c-a').onclick = startCards; document.getElementById('c-o').onclick = () => go('review');
      return;
    }
    const w = C.q[0], front = C.dir ? w.es : w.fr;
    const ex = Object.values(SENTS).find(s => s.fr.toLowerCase().includes(bareWord(w.fr.split(',')[0]).toLowerCase()) && s.fr.length < 70);
    app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div style="flex:1;font-weight:800">Tarjetas</div><button class="chip" id="c-dir">${C.dir ? 'ES → FR' : 'FR → ES'}</button></div>
      <div class="rbody"><div class="small mute" style="text-align:center">Quedan ${C.q.length} · toca la tarjeta para darle la vuelta</div>
      <div class="fcard" id="fc"><div class="ff front"><div class="fw">${esc(front)}</div>${C.dir ? '' : `<button class="spk" data-say="${esc(w.fr)}">${I.spk}</button>`}</div>
      <div class="ff back"><div class="fw">${esc(w.fr)}</div><div class="mute">${esc(w.es)}${w.ca ? ` · <i>${esc(w.ca)}</i>` : ''}</div>${ex ? `<div class="small" style="margin-top:10px"><b>${esc(ex.fr)}</b><br><span class="mute">${esc(ex.es)}</span></div>` : ''}<button class="spk" data-say="${esc(w.fr)}">${I.spk}</button>
      <button class="fav ${(S.fav || {})[w.fr] ? 'on' : ''}" data-fav="${esc(w.fr)}" aria-label="Favorita">★</button></div></div></div>
      <div class="rfoot"><div class="btns three" id="c-b" style="visibility:hidden"><button class="btn red" data-c="0">Otra vez</button><button class="btn" data-c="1">Lo sé</button><button class="btn green" data-c="2">Fácil</button></div></div></div>`;
    document.getElementById('g-x').onclick = () => go('review');
    document.getElementById('c-dir').onclick = () => { C.dir = S.cdir = C.dir ? 0 : 1; save(); draw(); };
    const fc = document.getElementById('fc');
    if (!C.dir && S.set.auto) setTimeout(() => say(w.fr), 200);
    fc.onclick = e => { if (e.target.closest('.spk,.fav')) return; fc.classList.toggle('flip2'); document.getElementById('c-b').style.visibility = 'visible'; if (C.dir && fc.classList.contains('flip2')) say(w.fr); };
    bindFav(fc);
    app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => {
      const v = +b.dataset.c, x = S.srs[w.fr]; C.q.shift();
      if (v === 0) { C.q.splice(Math.min(3, C.q.length), 0, w); C.again++; if (x) { x.b = 1; x.due = today() + 1; } beep(false); }
      else { C.seen++; if (!w._again) C.known++; if (x) { x.b = Math.min(x.b + v, INT.length - 1); x.due = today() + INT[x.b]; } tone(v === 2 ? [660, 880, 1100] : [660, 880]); }
      if (v === 0) w._again = 1; else delete w._again;
      save(); draw();
    });
  };
  draw();
}
function bindFav(root) {
  (root || app).querySelectorAll('[data-fav]').forEach(b => b.onclick = e => {
    e.stopPropagation();
    S.fav = S.fav || {}; const k = b.dataset.fav;
    if (S.fav[k]) delete S.fav[k]; else { S.fav[k] = 1; tone([880, 1175], 'sine', 0.06, 0.1); }
    b.classList.toggle('on', !!S.fav[k]); save();
  });
}

/* ================= favoritas ================= */
function startFav() {
  const ws = Object.keys(S.fav || {}).filter(k => WORDS[k]).map(k => WORDS[k]);
  if (!ws.length) return modal(`${coq(80, 'think')}<h3>Aún no tienes favoritas</h3><p>En la pestaña <b>Palabras</b> o en las tarjetas, toca la estrella ★ de las palabras que te cuesten. Luego las entrenas aquí.</p><button class="btn" data-close>Vale</button>`);
  const pool = ws.length >= 4 ? ws : ws.concat(Object.values(WORDS).slice(0, 40));
  const steps = [];
  if (ws.length >= 4) steps.push({ k: 'match', ws: pick(ws, Math.min(5, ws.length)), pool });
  shuffle(ws).slice(0, 15).forEach((w, j) => steps.push(j % 3 === 0 && typeable([w]).length ? { k: 'type', w } : j % 3 === 1 && tts ? { k: 'listen', w, pool } : { k: 'quiz', w, dir: j % 2, pool }));
  if (ws.length >= 6) steps.push({ k: 'mem', ws: pick(ws, 6) });
  begin('fav', steps);
}

/* ================= dictado ================= */
function sentPool() { const ds = doneSentences(); return ds.length >= 8 ? ds : LS.slice(0, 3).flatMap(l => l.s); }
function startDict() {
  if (!tts) return modal(`<h3>Sin voz</h3><p>Este navegador no tiene voz francesa, así que el dictado no funciona aquí.</p><button class="btn" data-close>Vale</button>`);
  const ss = sentPool(), short = ss.filter(s => tokens(s.fr).length <= 8);
  const steps = pick(short.length >= 6 ? short : ss, 5).map(s => ({ k: 'typeS', s, listen: true }));
  pick(ss, 3).forEach(s => steps.splice(1 + (Math.random() * steps.length | 0), 0, { k: 'ord', s, pool: ss, listen: true }));
  begin('dict', steps);
}

/* ================= habla ================= */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function startSpeak() {
  const ss = sentPool().filter(s => tokens(s.fr).length <= 8);
  begin('speak', pick(ss.length >= 6 ? ss : sentPool(), 6).map(s => ({ k: 'speak', s, noretry: true })));
}
function runSpeak(st) {
  const s = st.s, words = tokens(s.fr);
  shell(`${kindLbl(st, 'Dilo en voz alta')}<div class="tapme" style="display:flex;justify-content:center">${coq(80, 'think')}</div>
    <div class="bubble speakb"><div class="row"><button class="spk" data-say="${esc(s.fr)}">${I.spk}</button><button class="spk" data-say="${esc(s.fr)}" data-slow="1">${I.slow}</button></div><div class="sfr" id="sfr">${words.map(w => `<span>${esc(w)}</span>`).join(' ')}</div><div class="mute small">${esc(s.es)}</div></div>
    ${SR ? `<button class="mic" id="mic" aria-label="Hablar"><svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button><p class="small mute" id="mic-t" style="text-align:center">Toca el micro y lee la frase</p>`
      : `<p class="small mute" style="text-align:center">Escucha, repítela en voz alta 2 o 3 veces imitando la melodía, y evalúate con sinceridad.</p>`}`,
    `<div class="btns" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><button class="btn ghost" id="sp-no">Me cuesta</button><button class="btn green" id="sp-ok">Me sale bien</button></div>`);
  if (S.set.auto) setTimeout(() => say(s.fr), 300);
  let done = false;
  const end = (ok, note) => {
    if (done) return; done = true;
    if (ok) S.spoken = (S.spoken || 0) + 1;
    grade(st, ok, document.getElementById('sfr'));
    feedback(ok, ok ? rnd(['¡Qué acento!', 'Parfait !', '¡Te ha entendido!', 'Bravo !']) : 'Sigue practicando', `<b>${esc(s.fr)}</b>`, s.fr, note || '');
  };
  document.getElementById('sp-ok').onclick = () => end(true);
  document.getElementById('sp-no').onclick = () => end(false, 'Escúchala despacio con la tortuga y repítela por trozos.');
  const mic = document.getElementById('mic');
  if (!mic) return;
  mic.onclick = () => {
    let rec;
    try { rec = new SR(); } catch (e) { document.getElementById('mic-t').textContent = 'El micro no está disponible: evalúate con los botones.'; return; }
    rec.lang = 'fr-FR'; rec.interimResults = false; rec.maxAlternatives = 3;
    mic.classList.add('on'); document.getElementById('mic-t').textContent = 'Te escucho…';
    rec.onresult = e => {
      const alts = [...e.results[0]].map(a => clean(a.transcript));
      let best = 0, bestAlt = alts[0];
      alts.forEach(a => { const got = a.split(' ').map(deacc); const m = words.filter(w => got.includes(deacc(clean(w)))).length / words.length; if (m > best) { best = m; bestAlt = a; } });
      const got = bestAlt.split(' ').map(deacc);
      document.getElementById('sfr').innerHTML = words.map(w => `<span class="${got.includes(deacc(clean(w))) ? 'hit' : 'miss'}">${esc(w)}</span>`).join(' ');
      const pct = Math.round(best * 100);
      document.getElementById('mic-t').innerHTML = `He entendido: «${esc(bestAlt)}» · <b>${pct}%</b>`;
      setTimeout(() => end(pct >= 70, `Coincidencia: ${pct}%. Las palabras en rojo son las que no he reconocido.`), 900);
    };
    rec.onerror = () => { document.getElementById('mic-t').textContent = 'No he podido escucharte (el reconocimiento de voz necesita internet). Evalúate con los botones.'; };
    rec.onend = () => mic.classList.remove('on');
    try { rec.start(); } catch (e) {}
  };
}

/* ================= verdadero o falso ================= */
function startVF() {
  let pool = learned().map(k => WORDS[k]);
  if (pool.length < 12) pool = LS.slice(0, 3).flatMap(l => l.v);
  const G = { score: 0, combo: 0, end: Date.now() + 60000 };
  let tick;
  const round = () => {
    const w = rnd(pool), truth = Math.random() < 0.5, other = rnd(pool.filter(x => x.es !== w.es));
    const shown = truth ? w.es : other.es;
    app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div class="prog timer"><i id="tbar"></i></div><div class="tscore">${G.score}</div></div>
      <div class="rbody"><div class="row" style="justify-content:center">${pal('gaston', 70, G.combo >= 5 ? 'happy' : 'talk')}</div><div class="kind" style="text-align:center">¿Verdadero o falso?</div>
      <div class="vfq"><div class="fw">${esc(w.fr)}</div><div class="vfeq">=</div><div class="vfes">${esc(shown)}</div></div>
      <div class="lela"><button class="lb vft" data-v="1">✓</button><button class="lb vff" data-v="0">✗</button></div></div></div>`;
    document.getElementById('g-x').onclick = () => { clearInterval(tick); go('review'); };
    const bar = document.getElementById('tbar');
    clearInterval(tick);
    const tf = () => { const left = G.end - Date.now(); bar.style.width = Math.max(0, left / 600) + '%'; bar.style.background = left < 10000 ? 'var(--bad)' : 'var(--gold)'; if (left <= 0) { clearInterval(tick); over(); } };
    tick = setInterval(tf, 100); tf();
    app.querySelectorAll('[data-v]').forEach(b => b.onclick = () => {
      const good = (b.dataset.v === '1') === truth;
      b.classList.add(good ? 'ok' : 'bad');
      if (good) { G.score++; G.combo++; G.end += 1000; G.combo % 5 === 0 ? comboSnd(G.combo) : beep(true); }
      else { G.combo = 0; G.end -= 3000; beep(false); if (!truth) markMist(w.fr, false); }
      setTimeout(round, good ? 150 : 700);
    });
  };
  const over = () => {
    const rec = G.score > (S.vf || 0); if (rec) S.vf = G.score;
    gameDone(G.score + 3);
    app.innerHTML = `<div class="run"><div class="res">${pal('gaston', 120, rec ? 'happy' : 'talk')}<h2>${rec ? '¡Nuevo récord!' : '¡Tiempo!'}</h2><div class="big" style="font-size:72px">${G.score}</div><p class="mute">aciertos · récord ${S.vf || 0}</p><p class="small mute">Cada acierto suma 1 segundo; cada fallo resta 3.</p></div>
      <div class="rfoot"><button class="btn" id="g-a">Otra vez</button><button class="btn ghost" id="g-o" style="margin-top:10px">Salir</button></div></div>`;
    if (rec) { fanfare(); confetti(); }
    document.getElementById('g-a').onclick = startVF; document.getElementById('g-o').onclick = () => go('review');
  };
  round();
}

/* ================= estadísticas ================= */
function statsPanel() {
  const t = today(), days = [], names = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
  for (let i = 6; i >= 0; i--) days.push([t - i, S.days[t - i] || 0]);
  const mx = Math.max(S.goal, ...days.map(d => d[1]));
  const tot = days.reduce((a, d) => a + d[1], 0);
  return `<div class="panel"><h3>Esta semana · ${tot} XP</h3><div class="chart">${days.map(([d, x]) => `<div class="cb"><span class="cv">${x || ''}</span><i style="height:${Math.max(3, x / mx * 100)}%;background:${x >= S.goal ? 'var(--ok)' : x ? 'var(--gold)' : 'var(--soft)'}"></i><small>${names[new Date(d * 864e5).getUTCDay()]}</small></div>`).join('')}<div class="cgoal" style="bottom:${S.goal / mx * 100}%"></div></div>
    <h3 style="margin-top:16px">Progreso por nivel</h3>${Object.keys(LEVELS).map(k => { const ls = LS.filter(l => l.lv === k), d = ls.filter(isDone).length; return `<div class="row" style="margin:6px 0"><b style="width:30px">${k}</b><div class="goal" style="flex:1;margin:0;height:12px"><i style="width:${d / ls.length * 100}%;background:${LEVELS[k].color}"></i></div><span class="small mute" style="width:44px;text-align:right">${d}/${ls.length}</span></div>`; }).join('')}</div>`;
}

/* ================= compañeros que ayudan ================= */
const BULB = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" fill="#ffe27a"/></svg>';
const OPT_KINDS = ['quiz', 'listen', 'gap', 'vq', 'sq'], TXT_KINDS = ['type', 'typeS', 'spell', 'vt', 'ord'];
function hintAns(st) {
  switch (st.k) {
    case 'quiz': return st.dir === 0 ? st.w.es : st.w.fr;
    case 'listen': return st.w.fr;
    case 'type': return st.w.fr.split(',')[0];
    case 'spell': return bareWord(st.w.fr.split(',')[0]).trim();
    case 'typeS': case 'ord': return st.s.fr;
    case 'gap': return st._ans;
    case 'vq': case 'vt': return conj(st.v, st.t)[st.i];
    case 'sq': return st.q[1];
  }
  return '';
}
const hintable = st => st && !R.noHints && (OPT_KINDS.includes(st.k) || TXT_KINDS.includes(st.k));
const gn = (m, f) => S.gen === 'f' ? f : m;
function helper(who, html, mood = 'talk') {
  document.querySelectorAll('.helper').forEach(h => h.remove());
  const d = document.createElement('div');
  d.className = 'helper';
  d.innerHTML = `${who === 'pepin' ? coq(56, mood === 'talk' ? 'think' : mood) : pal(who, 56, mood)}<div class="hb"><b>${who === 'pepin' ? 'Pépin' : CAST[who].n}</b> ${html}</div>`;
  const body = app.querySelector('.rbody');
  if (body) { body.appendChild(d); d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
}
function useHint() {
  const st = R.steps[R.i];
  if (!hintable(st)) return;
  if (R.hints <= 0) return helper('pepin', `Ya no quedan pistas en esta sesión${nm() ? ', ' + esc(nm()) : ''}. ¡Confío en ti!`, 'wave');
  const ans = hintAns(st);
  if (!ans) return;
  st.hinted = (st.hinted || 0) + 1; R.hints--;
  tone([880, 1320], 'sine', 0.06, 0.1);
  if (OPT_KINDS.includes(st.k)) {
    const wrong = [...app.querySelectorAll('.opt:not([disabled])')].filter(b => norm(b.textContent.trim()) !== norm(ans) && !b.classList.contains('gone'));
    pick(wrong, Math.max(1, wrong.length - 1)).forEach(b => { b.classList.add('gone'); b.disabled = true; });
    helper('gaston', `He quitado ${wrong.length > 2 ? 'dos respuestas falsas' : 'una respuesta falsa'}. Despacito y con buena letra…`);
  } else if (st.hinted === 1) {
    const ws = ans.split(' ');
    const pat = ws.length === 1 ? ans.slice(0, Math.max(1, Math.ceil(ans.length / 3))) + '…' : ws.map((w, i) => i === 0 ? w : w[0] + '…').join(' ');
    helper('mimi', `Miaou… empieza así: <span class="hpat">${esc(pat)}</span>`);
  } else {
    const ws = ans.split(' ');
    const pat = ws.map(w => w.length <= 3 ? w : w.slice(0, Math.ceil(w.length / 2)) + '…').join(' ');
    helper('coco', `¡Cocorico! Te doy más: <span class="hpat">${esc(pat)}</span>`);
  }
  const hb = document.getElementById('r-h'); if (hb) hb.querySelector('small').textContent = R.hints;
}
document.addEventListener('click', e => { if (e.target.closest('#r-h')) useHint(); });
/* aparece un compañero para animarte */
const CHEERS_BAD = [
  ['pepin', 'sad', n => `No pasa nada${n}. Los errores son la forma en que el cerebro aprende.`],
  ['mimi', 'talk', n => `Respira${n}. Lee la pregunta despacito, sin prisa.`],
  ['gaston', 'talk', n => `Yo voy lento y llego igual${n}. Toca la bombilla si necesitas ayuda.`],
  ['coco', 'lift', n => `¡Arriba${n}! Hasta los franceses dudan con esto.`]
];
const CHEERS_OK = [
  ['mimi', 'happy', n => `¡Miaou! Qué bien lo haces${n}.`],
  ['coco', 'lift', n => `¡Cocorico! Ese combo es de campeón${n}.`],
  ['gaston', 'happy', n => `¡Increíble${n}! Ni yo iría tan rápido.`],
  ['pepin', 'love', n => `¡Me encanta cómo aprendes${n}!`]
];
function peek(list) {
  if (document.querySelector('.peek')) return;
  const [who, mood, f] = rnd(list), n = nm() ? ', ' + nm() : '';
  const d = document.createElement('div');
  d.className = 'peek';
  d.innerHTML = `<div class="pb">${esc(f(n))}</div>${who === 'pepin' ? coq(64, mood) : pal(who, 64, mood)}`;
  document.body.appendChild(d);
  setTimeout(() => d.classList.add('out'), 3200);
  setTimeout(() => d.remove(), 3700);
}

/* ================= ¿cómo estás hoy? ================= */
const MOODS = [
  ['happy', n => `Je suis ${gn('content', 'contente')} !`, 'contento/a', 'Super ! Moi aussi je suis content de te voir.', 'happy'],
  ['tired', n => `Je suis ${gn('fatigué', 'fatiguée')}.`, 'cansado/a', 'Courage ! Aujourd\'hui, on fait une leçon tranquille.', 'sleep'],
  ['sad', n => `Je suis un peu triste.`, 'un poco triste', 'Oh… Je suis là. Un peu de français, ça change les idées.', 'love'],
  ['motiv', n => `Je suis ${gn('motivé', 'motivée')} !`, 'motivado/a', 'Génial ! Alors on va battre des records aujourd\'hui !', 'dance']
];
function moodCard() {
  const m = (S.moods || {})[today()];
  if (m) { const M = MOODS.find(x => x[0] === m); return `<div class="panel moodc tapme"><div class="row">${coq(60, M[4])}<div style="flex:1"><div class="kind" style="margin:0">Hoy estás: ${M[2]}</div><div class="fr" style="font-weight:700">${esc(M[1]())}</div><div class="small mute">${esc(M[3])}</div></div><button class="spk" data-say="${esc(M[1]())}">${I.spk}</button></div></div>`; }
  return `<div class="panel moodc"><div class="kind" style="margin:0 0 8px">Pépin pregunta: Comment ça va aujourd'hui${nm() ? ', ' + esc(nm()) : ''} ?</div>
    <div class="moods">${MOODS.map(M => `<button data-mood="${M[0]}">${coq(52, M[4] === 'love' ? 'sad' : M[4] === 'dance' ? 'wow' : M[4])}<small>${M[2]}</small></button>`).join('')}</div></div>`;
}
function bindMood() {
  app.querySelectorAll('[data-mood]').forEach(b => b.onclick = () => {
    const M = MOODS.find(x => x[0] === b.dataset.mood);
    S.moods = S.moods || {}; S.moods[today()] = M[0]; save();
    say(M[1]()); setTimeout(() => say(M[3]), 1800);
    tone([660, 990], 'sine', 0.07, 0.1);
    renderHome();
    toast(`<div class="row">${coq(44, M[4])}<div><b>${esc(M[1]())}</b><br>Así se dice «estoy ${M[2]}». Pépin: ${esc(M[3])}</div></div>`);
  });
}

/* ================= charla con Pépin ================= */
const PCHATS = [
  ['Comment ça va ?', `
N|Coucou {n} ! Comment ça va aujourd'hui ?|¡Hola {n}! ¿Qué tal hoy?
U|Ça va bien, merci ! Et toi ?|Je m'appelle mardi.|J'ai deux pingouins.|¡Bien, gracias! ¿Y tú?
N|Moi, ça va super ! J'ai mangé trois poissons ce matin.|¡Yo genial! He comido tres peces esta mañana.
U|Trois poissons ? Tu as faim, toi !|Je suis un poisson.|Il est midi et quart.|¿Tres peces? ¡Qué hambre tienes!
N|Hi hi ! Les pingouins mangent beaucoup. Et toi, tu as mangé quoi ?|¡Ji, ji! Los pingüinos comemos mucho. ¿Y tú qué has comido?
U|J'ai mangé du pain et un fruit.|Je mange le français.|Oui, je suis Pépin.|He comido pan y una fruta.
N|Très bien ! Allez, on apprend un peu de français ensemble ?|¡Muy bien! Venga, ¿aprendemos un poco de francés juntos?
U|Avec plaisir, Pépin !|Non, je suis une table.|Bonne année !|¡Con mucho gusto, Pépin!
`],
  ['Tu fin de semana', `
N|{n}, qu'est-ce que tu as fait ce week-end ?|{n}, ¿qué hiciste este fin de semana?
U|Je suis allé{e} au cinéma avec des amis.|Je vais naître demain.|J'ai quinze pieds.|Fui al cine con unos amigos.
N|Ah, super ! Tu as vu quel film ?|¡Ah, genial! ¿Qué película viste?
U|Une comédie française, très drôle !|Un poisson rouge.|Le lundi matin.|¡Una comedia francesa, muy divertida!
N|Moi, j'ai fait du patin sur la glace. C'est mon sport préféré !|Yo patiné sobre el hielo. ¡Es mi deporte favorito!
U|Normal, tu es un pingouin !|Je n'aime pas les films.|Je suis allé à la boulangerie hier soir demain.|¡Normal, eres un pingüino!
N|Ha ha ! Exactement. Le week-end prochain, on va à la plage ensemble ?|¡Ja, ja! Exacto. ¿El fin de semana que viene vamos juntos a la playa?
U|Bonne idée, mais il fait trop chaud pour toi !|Oui, à huit kilos.|Merci, docteur.|¡Buena idea, pero hace demasiado calor para ti!
`],
  ['Tus gustos', `
N|Dis-moi, {n}, qu'est-ce que tu aimes faire le soir ?|Dime, {n}, ¿qué te gusta hacer por la noche?
U|J'aime regarder des séries et lire.|J'aime le mardi rouge.|Je suis à la gare.|Me gusta ver series y leer.
N|Tu regardes des séries en français ?|¿Ves series en francés?
U|Pas encore, mais je vais essayer !|Oui, je suis une série.|Non, je suis grand.|¡Todavía no, pero lo voy a intentar!
N|Bonne idée ! Avec les sous-titres en français, c'est parfait pour apprendre.|¡Buena idea! Con subtítulos en francés es perfecto para aprender.
U|Merci pour le conseil, Pépin !|Je n'ai pas de sous-marin.|Il pleut des chats.|¡Gracias por el consejo, Pépin!
N|De rien ! Et n'oublie pas : un peu chaque jour, c'est le secret.|¡De nada! Y no lo olvides: un poco cada día es el secreto.
`],
  ['Planes para hoy', `
N|Salut {n} ! Qu'est-ce que tu vas faire aujourd'hui ?|¡Hola {n}! ¿Qué vas a hacer hoy?
U|Je vais travailler, puis je vais faire du sport.|J'ai fait demain.|Je vais être un pingouin.|Voy a trabajar y luego haré deporte.
N|Courageux ! Et ce soir, tu vas faire ta leçon de français ?|¡Qué valiente! ¿Y esta noche harás tu lección de francés?
U|Bien sûr, je ne veux pas perdre ma série !|Non, je déteste les pingouins.|Oui, à la plage du métro.|¡Claro, no quiero perder mi racha!
N|C'est ça l'esprit ! Je suis fier de toi.|¡Ese es el espíritu! Estoy orgulloso de ti.
U|Merci, tu es le meilleur prof !|Je suis fier de la table.|Au revoir, monsieur le poisson.|¡Gracias, eres el mejor profe!
N|Oh, tu me fais rougir ! À ce soir !|¡Oh, me haces sonrojar! ¡Hasta esta noche!
`],
  ['Un sueño', `
N|{n}, si tu pouvais vivre dans une ville française, tu choisirais laquelle ?|{n}, si pudieras vivir en una ciudad francesa, ¿cuál elegirías?
U|Je choisirais Paris, pour les musées.|Je choisirais un croissant.|Je choisis hier.|Elegiría París, por los museos.
N|Excellent choix ! Moi, je préférerais Brest, il fait plus frais.|¡Excelente elección! Yo preferiría Brest, hace más fresco.
U|Tu as raison, Paris est trop chaud pour un pingouin.|Brest est un fromage.|Je préférerais être mardi.|Tienes razón, París es demasiado caluroso para un pingüino.
N|Et qu'est-ce que tu ferais là-bas ?|¿Y qué harías allí?
U|Je me promènerais au bord de la Seine et je parlerais français tous les jours.|Je mangerais la tour Eiffel.|Je dormirais dans le métro avec les poissons.|Pasearía por la orilla del Sena y hablaría francés todos los días.
N|Quel beau rêve ! Avec ta motivation, tu y arriveras.|¡Qué sueño tan bonito! Con tu motivación, lo conseguirás.
`]
];
function startPChat(i) {
  const [t, txt] = PCHATS[i], n = nm() || 'mon ami';
  const lines = txt.replace(/\{n\}/g, n).replace(/\{e\}/g, S.gen === 'f' ? 'e' : '').trim().split('\n').map(x => x.split('|'));
  const c = { id: 'p' + i, lv: 'A1', t, who: 'Pépin', turns: lines.map(a => a[0] === 'N' ? { n: a[1], es: a[2] } : { ok: a[1], bad: [a[2], a[3]], es: a[4] }) };
  begin('pchat', [{ k: 'conv', c, noretry: true }], { pi: i, noHints: true });
}
function renderPChats() {
  app.innerHTML = `${subhead('Charla con Pépin', 'Pépin quiere saber de ti. Conversaciones fáciles y personales: te llama por tu nombre y te pregunta por tu vida.')}
  <main class="content" style="padding-top:0"><div class="coachrow tapme">${coq(80, 'love')}<div class="say2">${esc(nm() ? nm() + ', me' : 'Me')} encanta charlar contigo. ¡Elige un tema!</div></div>
  ${PCHATS.map((p, i) => { const d = (S.pchat || {})[i]; return `<button class="les ${d ? 'done' : ''}" data-pc="${i}"><span class="n">${d ? I.check : i + 1}</span><span class="t">${esc(p[0])}<small>${d ? 'Hecha · repítela cuando quieras' : 'Nueva'}</small></span></button>`; }).join('')}</main>${nav()}`;
  bindBack();
  app.querySelectorAll('[data-pc]').forEach(b => b.onclick = () => startPChat(+b.dataset.pc));
}

/* ================= diario en francés ================= */
const PROMPTS = [
  ['Qu\'est-ce que tu as mangé aujourd\'hui ?', '¿Qué has comido hoy?', ['J\'ai mangé…', 'J\'ai bu…', 'C\'était…'], ['mangé', 'bu', 'délicieux', 'pain', 'café']],
  ['Décris ta journée en trois phrases.', 'Describe tu día en tres frases.', ['Ce matin, je…', 'Ensuite, je…', 'Ce soir, je vais…'], ['matin', 'ensuite', 'soir', 'travaillé', 'suis allé']],
  ['Qui est la personne la plus importante pour toi ?', '¿Quién es la persona más importante para ti?', ['C\'est…', 'Il / Elle est…', 'J\'aime… parce que…'], ['parce que', 'gentil', 'drôle', 'toujours', 'aime']],
  ['Quel temps fait-il chez toi ?', '¿Qué tiempo hace donde estás?', ['Aujourd\'hui, il fait…', 'Il y a…', 'J\'aime quand…'], ['il fait', 'soleil', 'pluie', 'froid', 'chaud']],
  ['Quels sont tes projets pour le week-end ?', '¿Qué planes tienes para el fin de semana?', ['Samedi, je vais…', 'Dimanche, je voudrais…', 'Avec…'], ['je vais', 'samedi', 'dimanche', 'voudrais', 'amis']],
  ['Si tu gagnais au loto, qu\'est-ce que tu ferais ?', 'Si ganaras la lotería, ¿qué harías?', ['Si je gagnais au loto, je…', 'J\'achèterais…', 'Je voyagerais…'], ['achèterais', 'voyagerais', 'ferais', 'maison', 'si je']],
  ['Raconte un bon souvenir d\'enfance.', 'Cuenta un buen recuerdo de tu infancia.', ['Quand j\'étais petit(e)…', 'Je me souviens de…', 'C\'était…'], ['étais', 'souviens', 'c\'était', 'avait', 'jouais']],
  ['Pourquoi est-ce que tu apprends le français ?', '¿Por qué aprendes francés?', ['J\'apprends le français parce que…', 'Un jour, je voudrais…', 'J\'aime…'], ['parce que', 'voudrais', 'voyager', 'parler', 'aime']],
  ['Quel est ton plat préféré ? Comment on le prépare ?', '¿Cuál es tu plato favorito? ¿Cómo se prepara?', ['Mon plat préféré, c\'est…', 'D\'abord, on…', 'Puis…'], ['préféré', 'd\'abord', 'puis', 'faut', 'cuire']],
  ['Qu\'est-ce qui te rend heureux ou heureuse ?', '¿Qué te hace feliz?', ['Je suis heureux / heureuse quand…', 'J\'adore…', 'Ce qui me rend heureux, c\'est…'], ['quand', 'adore', 'heureux', 'heureuse', 'rend']]
];
const COMMON = [
  [/\bje ai\b/i, 'Se dice «j\'ai», no «je ai» (la e se elide delante de vocal).'],
  [/\bje aime\b/i, 'Se dice «j\'aime».'],
  [/\bje suis (\d+|vingt|trente|quarante|dix)[^.]*\bans\b/i, 'La edad va con avoir: «j\'ai … ans».'],
  [/\bbeaucoup (du|de la|des)\b/i, 'Tras «beaucoup» va solo «de»: «beaucoup de…».'],
  [/\bsi j'aurais\b|\bsi je serais\b/i, 'Tras «si» no va condicional: «si j\'avais…», «si j\'étais…».'],
  [/\bje vais à le\b|\bà le\b/i, '«à + le» se contrae en «au».'],
  [/\bde le\b/i, '«de + le» se contrae en «du».'],
  [/\bil y a (\w+ )?ans que\b/i, 'Bien, aunque «ça fait … ans que» o «depuis» también suenan muy natural.'],
  [/\bmuy\b|\bpero\b|\by\b(?! a)/i, 'Se te ha escapado alguna palabra en castellano. ¡Intenta decirla en francés!'],
  [/\bje suis allé (à|au) [^.]*hier\b/i, '¡Bien usado el passé composé!'],
  [/\bc'est très\b/i, 'Buen uso de «c\'est très…». Prueba también «c\'est vraiment…».']
];
function renderDiary() {
  const t = today(), P = PROMPTS[Math.floor(seeded(t * 5 + 1)() * PROMPTS.length)], entries = S.diary || {}, mine = entries[t];
  const old = Object.keys(entries).map(Number).sort((a, b) => b - a).filter(d => d !== t).slice(0, 15);
  app.innerHTML = `${subhead('Mi diario en francés', 'Cada día, una pregunta. Escribe 2 o 3 frases sobre tu vida: es la forma más personal de aprender.')}
  <main class="content" style="padding-top:0">
    <div class="coachrow tapme">${pal('mimi', 74, 'talk')}<div class="say2"><b>${esc(P[0])}</b><br><span class="mute small">${esc(P[1])}</span> <button class="chip" data-say="${esc(P[0])}" style="height:30px;vertical-align:middle">${I.spk.replace('width="22" height="22"', 'width="16" height="16"')}</button></div></div>
    <div class="panel"><div class="small mute" style="margin-bottom:6px">Para empezar puedes usar:</div><div class="chips">${P[2].map(x => `<button class="chip starter">${esc(x)}</button>`).join('')}</div>
      <div class="small mute" style="margin:10px 0 6px">Palabras útiles:</div><div class="chips">${P[3].map(x => `<span class="wchip">${esc(x)}</span>`).join('')}</div>
      ${typingUI('Écris ici en français…').replace('rows="2"', 'rows="5"')}
      <button class="btn" id="r-c" ${mine ? '' : 'disabled'} style="margin-top:10px">${mine ? 'Guardar cambios' : 'Guardar mi entrada de hoy'}</button><div id="dfb"></div></div>
    ${old.length ? `<h3 class="shoph">Entradas anteriores</h3>${old.map(d => `<div class="panel dent"><div class="small mute">${new Date(d * 864e5).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })} · ${esc(entries[d].p || '')}</div><p style="margin:6px 0 0;white-space:pre-wrap">${esc(entries[d].t)}</p></div>`).join('')}` : ''}
  </main>${nav()}`;
  bindBack();
  const ty = document.getElementById('ty');
  if (mine) ty.value = mine.t;
  app.querySelectorAll('.starter').forEach(b => b.onclick = () => { ty.value = (ty.value ? ty.value.trimEnd() + ' ' : '') + b.textContent.replace(/…$/, ' '); ty.focus(); ty.oninput(); });
  bindTyping(v => {
    const txt = v.trim(), words = txt.split(/\s+/).filter(Boolean).length;
    const first = !mine;
    S.diary = S.diary || {}; S.diary[t] = { t: txt, p: P[0] };
    const used = P[3].filter(w => deacc(txt.toLowerCase()).includes(deacc(w.toLowerCase())));
    const tips = COMMON.filter(([re]) => re.test(txt)).map(x => x[1]);
    if (first && words >= 5) { addXP(10 + Math.min(20, words)); addCro(10, true); quest('type'); S.diaryN = (S.diaryN || 0) + 1; }
    save(); checkAndShow();
    const good = words >= 12 ? '¡Qué texto tan completo!' : words >= 5 ? '¡Muy bien!' : 'Intenta escribir un poco más la próxima vez.';
    document.getElementById('dfb').innerHTML = `<div class="helper" style="margin-top:14px">${pal('mimi', 56, 'happy')}<div class="hb"><b>Mimi</b> ${good} Has escrito <b>${words} palabras</b>${used.length ? ` y has usado ${used.map(w => '«' + esc(w) + '»').join(', ')}` : ''}.${tips.length ? '<ul style="margin:6px 0 0;padding-left:18px">' + tips.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : ''}${first && words >= 5 ? `<br><b>+${10 + Math.min(20, words)} XP · +10 croissants</b>` : ''}</div></div>
      <button class="btn ghost" style="margin-top:10px" id="d-read">Escuchar mi texto</button>`;
    document.getElementById('d-read').onclick = () => say(txt);
    if (first && words >= 5) { fanfare(); confetti(40); }
    ty.disabled = false;
  });
  ty.onkeydown = null;
  if (mine) document.getElementById('r-c').disabled = false;
}

/* ================= lluvia de palabras ================= */
function startRain() {
  let pool = learned().map(k => WORDS[k]).filter(w => w.fr.length <= 18);
  if (pool.length < 10) pool = LS.slice(0, 3).flatMap(l => l.v).filter(w => w.fr.length <= 18);
  const G = { score: 0, lives: 3, drops: [], speed: 0.06, target: null, last: 0, raf: 0, over: false };
  app.innerHTML = `<div class="run rain"><div class="rtop">${backBtn}<div style="flex:1;font-weight:800">Lluvia de palabras</div><span id="rl" class="rlives"></span><div class="tscore" id="rs">0</div></div>
    <div class="rtarget"><span class="small mute">Toca la palabra francesa que significa:</span><b id="rt"></b></div>
    <div class="rfield" id="rf"><div class="rcoco">${pal('coco', 64, 'lift')}</div></div></div>`;
  const field = document.getElementById('rf');
  const H = () => field.clientHeight;
  const setTarget = () => { const live = G.drops.filter(d => !d.dead); const pick1 = live.length ? rnd(live).w : rnd(pool); G.target = pick1; document.getElementById('rt').textContent = pick1.es; };
  const lives = () => document.getElementById('rl').innerHTML = '♥'.repeat(G.lives) + '<span style="opacity:.25">' + '♥'.repeat(3 - G.lives) + '</span>';
  lives();
  const spawn = () => {
    const needTarget = G.target && !G.drops.some(d => !d.dead && d.w === G.target);
    const w = needTarget ? G.target : rnd(pool);
    const el = document.createElement('button');
    el.className = 'drop'; el.textContent = w.fr;
    const lanes = [8, 38, 66];
    const used = G.drops.filter(d => !d.dead && d.y < 90).map(d => d.lane);
    const lane = lanes.findIndex((_, i) => !used.includes(i)); const L2 = lane < 0 ? Math.random() * 3 | 0 : lane;
    el.style.left = lanes[L2] + '%';
    const d = { w, el, y: -50, lane: L2, dead: false };
    el.onclick = () => {
      if (d.dead || G.over) return;
      if (w === G.target || w.es === G.target.es) {
        d.dead = true; el.classList.add('pop'); G.score++; G.speed = Math.min(0.14, G.speed + 0.004);
        document.getElementById('rs').textContent = G.score; say(w.fr); beep(true);
        if (G.score % 5 === 0) { comboSnd(G.score); peek(CHEERS_OK); }
        setTimeout(() => el.remove(), 300); setTarget();
      } else { el.classList.add('shake'); beep(false); G.lives--; lives(); markMist(G.target.fr, false); if (G.lives <= 0) end(); }
    };
    field.appendChild(el); G.drops.push(d);
    if (!G.target) setTarget();
  };
  const loop = ts => {
    if (G.over || !document.getElementById('rf')) return;
    const dt = Math.min(50, ts - (G.last || ts)); G.last = ts;
    if (!G.drops.some(d => !d.dead && d.y < 70) && G.drops.filter(d => !d.dead).length < 4) spawn();
    G.drops.forEach(d => {
      if (d.dead) return;
      d.y += G.speed * dt; d.el.style.transform = `translateY(${d.y}px)`;
      if (d.y > H() - 40) {
        d.dead = true; d.el.remove();
        if (d.w === G.target) { G.lives--; lives(); beep(false); markMist(d.w.fr, false); if (G.lives <= 0) return end(); setTarget(); }
      }
    });
    G.drops = G.drops.filter(d => !d.dead || d.el.isConnected);
    G.raf = requestAnimationFrame(loop);
  };
  const end = () => {
    if (G.over) return; G.over = true; cancelAnimationFrame(G.raf);
    const rec = G.score > (S.rain || 0); if (rec) S.rain = G.score;
    gameDone(G.score + 3);
    app.innerHTML = `<div class="run"><div class="res">${pal('coco', 120, rec ? 'happy' : 'lift')}<h2>${rec ? '¡Nuevo récord!' : '¡Fin de la lluvia!'}</h2><div class="big" style="font-size:72px">${G.score}</div><p class="mute">palabras atrapadas · récord ${S.rain || 0}</p></div>
      <div class="rfoot"><button class="btn" id="g-a">Otra vez</button><button class="btn ghost" id="g-o" style="margin-top:10px">Salir</button></div></div>`;
    if (rec) { fanfare(); confetti(); }
    document.getElementById('g-a').onclick = startRain; document.getElementById('g-o').onclick = () => go('review');
  };
  document.getElementById('g-x').onclick = () => { G.over = true; cancelAnimationFrame(G.raf); go('review'); };
  G.raf = requestAnimationFrame(loop);
}

/* ================= frases revueltas por parejas: «Une las mitades» ================= */
function startHalves() {
  const ss = sentPool().filter(s => tokens(s.fr).length >= 4 && tokens(s.fr).length <= 10);
  const set = pick(ss, 5).map(s => { const tk = s.fr.split(' '), cut = Math.ceil(tk.length / 2); return { s, a: tk.slice(0, cut).join(' '), b: tk.slice(cut).join(' ') }; });
  const L = shuffle(set), Rr = shuffle(set);
  let sel = null, done = 0, errs = 0;
  app.innerHTML = `<div class="run"><div class="rtop">${backBtn}<div style="flex:1;font-weight:800">Une las mitades</div></div>
    <div class="rbody"><div class="coachrow tapme">${pal('gaston', 60, 'talk')}<div class="say2">¡Se me han roto las frases! Une cada principio con su final.</div></div>
    <div class="halves"><div>${L.map((x, i) => `<button class="hf a" data-h="${set.indexOf(x)}">${esc(x.a)}…</button>`).join('')}</div><div>${Rr.map(x => `<button class="hf b" data-h="${set.indexOf(x)}">…${esc(x.b)}</button>`).join('')}</div></div></div>
    <div class="rfoot" id="hfoot"></div></div>`;
  document.getElementById('g-x').onclick = () => go('review');
  app.querySelectorAll('.hf').forEach(b => b.onclick = () => {
    if (b.classList.contains('ok')) return;
    if (!sel || sel.classList.contains(b.classList.contains('a') ? 'a' : 'b')) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); return; }
    const a = sel; sel = null; a.classList.remove('sel');
    const ia = +(a.classList.contains('a') ? a : b).dataset.h, ib = +(a.classList.contains('a') ? b : a).dataset.h;
    if (ia === ib || set[ia].b === set[ib].b || set[ia].a === set[ib].a) {
      a.classList.add('ok'); b.classList.add('ok'); done++; say(set[ia].a + ' ' + set[ib].b); tone([600 + done * 90], 'sine', 0.05, 0.12);
      if (done === set.length) {
        const xp = errs === 0 ? 12 : 7; gameDone(xp); fanfare(); confetti(40);
        document.getElementById('hfoot').innerHTML = `<p style="text-align:center;margin:0 0 10px"><b>${errs === 0 ? '¡Perfecto! +12 XP' : '¡Hecho! +7 XP'}</b></p><button class="btn green" id="g-a">Otra ronda</button>`;
        document.getElementById('g-a').onclick = startHalves;
      }
    } else { errs++; beep(false); a.classList.add('bad'); b.classList.add('bad'); setTimeout(() => { a.classList.remove('bad'); b.classList.remove('bad'); }, 600); }
  });
}

/* ================= carta de Pépin ================= */
function letterHTML() {
  const t = today(); let xp = 0, act = 0;
  for (let i = 0; i < 7; i++) { const x = S.days[t - i] || 0; xp += x; if (x) act++; }
  const n = nm() || (S.gen === 'f' ? 'chère amie' : 'cher ami');
  const words = learned().length, st = streakNow();
  const fr = [
    `${S.gen === 'f' ? 'Chère' : 'Cher'} ${n},`,
    act >= 5 ? `Quelle semaine ! Tu as appris le français ${act} jours sur 7 et tu as gagné ${xp} XP. Je suis très fier de toi.` : act ? `Cette semaine, tu as étudié ${act} jour${act > 1 ? 's' : ''} et tu as gagné ${xp} XP. C'est un bon début !` : `Tu m'as manqué cette semaine… Mais ce n'est pas grave : on recommence aujourd'hui, d'accord ?`,
    words ? `Tu connais déjà ${words} mots. Il y a quelques mois, tu n'en connaissais presque aucun !` : `Bientôt, tu connaîtras tes premiers mots. J'ai hâte !`,
    st >= 3 ? `Ta série de ${st} jours est magnifique. Continue comme ça !` : `Mon conseil : un petit peu chaque jour, même cinq minutes.`,
    `Mimi, Gaston et Coco t'embrassent. À très vite,`, `Pépin`
  ];
  const es = [
    `Querid${S.gen === 'f' ? 'a' : 'o'} ${nm() || (S.gen === 'f' ? 'amiga' : 'amigo')}:`,
    act >= 5 ? `¡Qué semana! Has estudiado francés ${act} de 7 días y has ganado ${xp} XP. Estoy muy orgulloso de ti.` : act ? `Esta semana has estudiado ${act} día${act > 1 ? 's' : ''} y has ganado ${xp} XP. ¡Es un buen comienzo!` : 'Te he echado de menos esta semana… Pero no pasa nada: empezamos de nuevo hoy, ¿vale?',
    words ? `Ya conoces ${words} palabras. ¡Hace unos meses casi no sabías ninguna!` : 'Pronto conocerás tus primeras palabras. ¡Qué ganas!',
    st >= 3 ? `Tu racha de ${st} días es magnífica. ¡Sigue así!` : 'Mi consejo: un poquito cada día, aunque sean cinco minutos.',
    'Mimi, Gaston y Coco te mandan un abrazo. Hasta muy pronto,', 'Pépin'
  ];
  return { fr, es };
}
function showLetter() {
  const L = letterHTML();
  S.letterSeen = today(); save();
  modal(`<div class="letter"><div class="stamp">${coq(54, 'love')}</div>${L.fr.map((x, i) => `<p class="${i === 0 ? 'lh' : i === L.fr.length - 1 ? 'sig' : ''}">${esc(x)}<span class="les2">${esc(L.es[i])}</span></p>`).join('')}</div>
    <div class="btns" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><button class="btn ghost" id="l-tr">Ver traducción</button><button class="btn ghost" id="l-say">Escuchar</button></div><button class="btn" data-close style="margin-top:10px">Merci, Pépin !</button>`);
  document.getElementById('l-tr').onclick = () => document.querySelector('.letter').classList.toggle('tr');
  document.getElementById('l-say').onclick = () => sayAll(L.fr);
}
const letterNew = () => (S.letterSeen || 0) <= today() - 7 && Object.keys(S.done).length > 0;

/* ================= arranque ================= */
function applyLook() {
  const r = document.documentElement;
  if (S.set.theme === 'auto') delete r.dataset.theme; else r.dataset.theme = S.set.theme;
  r.classList.toggle('bigtxt', !!S.set.big);
  const dark = S.set.theme === 'dark' || (S.set.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#0b1230' : '#1b3fa8';
}
applyLook();
render();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
}
