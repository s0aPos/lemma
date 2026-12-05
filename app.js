/* Lemma — free structured university mathematics.
   Single-page app: hash routing, local accounts, personalized plans, spaced review. */
(function () {
'use strict';

const LEMMA = window.LEMMA = window.LEMMA || {};
LEMMA.raw = LEMMA.raw || [];
LEMMA.addCourse = function (c) { LEMMA.raw.push(c); };
LEMMA.resources = LEMMA.resources || [];

/* ---------- utilities ---------- */
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { toast('Could not save — browser storage is full or blocked.'); } },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};
const pad2 = n => String(n).padStart(2, '0');
const ymd = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const parseYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); };
const diffDays = (a, b) => Math.round((parseYmd(a) - parseYmd(b)) / 86400000);
const fmt = (s, opts) => parseYmd(s).toLocaleDateString(undefined, opts || { month: 'short', day: 'numeric' });
const hm = m => m >= 90 ? (Math.round(m / 30) / 2) + ' h' : m + ' min';
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let toastTimer;
function toast(msg) { const t = $('#toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- math + markup rendering ---------- */
function tex(t, display) {
  if (window.katex) { try { return window.katex.renderToString(t, { displayMode: !!display, throwOnError: false, strict: false }); } catch (e) {} }
  return '<code>' + esc(t) + '</code>';
}
function inline(s) {
  const math = [];
  s = String(s);
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { math.push('<span class="math-block" style="display:block">' + tex(t, true) + '</span>'); return '\u0000' + (math.length - 1) + '\u0000'; });
  s = s.replace(/\$([^$\n]+?)\$/g, (_, t) => { math.push(tex(t, false)); return '\u0000' + (math.length - 1) + '\u0000'; });
  s = esc(s);
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
       .replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>')
       .replace(/`([^`]+)`/g, '<code>$1</code>')
       .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => math[+i]);
}
const BOX = { def: 'Definition', thm: 'Theorem', key: 'Key idea', warn: 'Common pitfall', note: 'Note' };
function md(src) {
  if (!src) return '';
  const lines = String(src).split('\n'); const out = []; let para = [], list = null, i = 0;
  const fp = () => { if (para.length) { out.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } };
  const fl = () => { if (list) { out.push('<' + list.t + '>' + list.items.map(x => '<li>' + inline(x) + '</li>').join('') + '</' + list.t + '>'); list = null; } };
  while (i < lines.length) {
    const t = lines[i].trim(); let m;
    if (!t) { fp(); fl(); i++; continue; }
    if (t.startsWith('$$')) {
      fp(); fl(); let buf = t;
      if (!(t.length > 4 && t.endsWith('$$'))) { i++; while (i < lines.length && !lines[i].trim().endsWith('$$')) { buf += '\n' + lines[i]; i++; } if (i < lines.length) buf += '\n' + lines[i].trim(); }
      out.push('<div class="math-block">' + tex(buf.replace(/^\$\$/, '').replace(/\$\$$/, ''), true) + '</div>'); i++; continue;
    }
    if (t.startsWith('#### ')) { fp(); fl(); out.push('<h4>' + inline(t.slice(5)) + '</h4>'); i++; continue; }
    if ((m = t.match(/^!(def|thm|key|warn|note)\s*(.*?)\s*::\s*(.*)$/))) {
      fp(); fl(); let body = m[3]; i++;
      while (i < lines.length && lines[i].trim() && !/^(!|\$\$|- |\d+\. |#### |> )/.test(lines[i].trim())) { body += ' ' + lines[i].trim(); i++; }
      const label = BOX[m[1]] + (m[2] ? ' · ' + m[2] : '');
      out.push('<div class="box box-' + m[1] + '"><div class="box-label">' + inline(label) + '</div><div>' + inline(body) + '</div></div>'); continue;
    }
    if ((m = t.match(/^- (.*)$/))) { fp(); if (!list || list.t !== 'ul') { fl(); list = { t: 'ul', items: [] }; } list.items.push(m[1]); i++; continue; }
    if ((m = t.match(/^\d+\. (.*)$/))) { fp(); if (!list || list.t !== 'ol') { fl(); list = { t: 'ol', items: [] }; } list.items.push(m[1]); i++; continue; }
    if (t.startsWith('> ')) { fp(); fl(); out.push('<div class="box box-note"><div>' + inline(t.slice(2)) + '</div></div>'); i++; continue; }
    if (list) { list.items[list.items.length - 1] += ' ' + t; i++; continue; }
    para.push(t); i++;
  }
  fp(); fl();
  return out.join('');
}

/* ---------- course parsing ---------- */
let COURSES = [], BYID = {}, LESSON = {};
function parseCourse(c) {
  const course = Object.assign({}, c, { semesters: [], lessons: [] });
  let sem = null, unit = null, les = null, sec = 'body', q = null, buf = [];
  const ensureSem = () => { if (!sem) { sem = { title: c.length === 'Year' ? 'Semester 1' : 'Course', units: [] }; course.semesters.push(sem); } };
  const ensureUnit = () => { ensureSem(); if (!unit) { unit = { title: 'Unit 1', lessons: [] }; sem.units.push(unit); } };
  const flush = () => {
    if (!les) { buf = []; return; }
    const t = buf.join('\n').trim();
    if (sec === 'body') les.body = t;
    else if (sec === 'example') les.example = t;
    else if (sec === 'solution') les.solution = t;
    else if (sec === 'read') les.read = t.split('\n').map(s => s.trim()).filter(Boolean).map(l => { const p = l.split('|').map(s => s.trim()); return { t: p[0], u: p[1] || '' }; });
    buf = [];
  };
  for (const line of String(c.text || '').replace(/\r/g, '').split('\n')) {
    if (/^### /.test(line)) {
      flush(); ensureUnit();
      const p = line.slice(4).split('|').map(s => s.trim());
      les = { id: p[0], title: p[1] || p[0], min: parseInt(p[2], 10) || 60, body: '', example: '', solution: '', practice: [], read: [], unit: unit.title, sem: sem.title, course: c.id };
      unit.lessons.push(les); course.lessons.push(les); sec = 'body'; q = null; continue;
    }
    if (/^## /.test(line)) { flush(); les = null; ensureSem(); unit = { title: line.slice(3).trim(), lessons: [] }; sem.units.push(unit); continue; }
    if (/^# /.test(line)) { flush(); les = null; unit = null; sem = { title: line.slice(2).trim(), units: [] }; course.semesters.push(sem); continue; }
    if (!les) continue;
    const m = line.match(/^@(example|solution|practice|read|end)\s*$/);
    if (m) { flush(); sec = m[1] === 'end' ? 'none' : m[1]; q = null; continue; }
    if (sec === 'practice') {
      if (line.startsWith('? ')) { q = { q: line.slice(2), a: '', m: 'q' }; les.practice.push(q); }
      else if (line.startsWith('= ') && q) { q.a = line.slice(2); q.m = 'a'; }
      else if (q) q[q.m] += '\n' + line;
      continue;
    }
    if (sec !== 'none') buf.push(line);
  }
  flush();
  course.lessons.forEach((l, i) => { l.key = c.id + '/' + l.id; l.index = i; });
  delete course.text;
  return course;
}
function initCourses() {
  COURSES = LEMMA.raw.map(parseCourse).sort((a, b) => (a.order || 99) - (b.order || 99));
  BYID = {}; LESSON = {};
  COURSES.forEach(c => { BYID[c.id] = c; c.lessons.forEach(l => { LESSON[l.key] = l; }); });
  LEMMA.courses = COURSES;
}

/* ---------- accounts (stored in this browser) ---------- */
const hex = buf => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => new Uint8Array(h.match(/.{2}/g).map(x => parseInt(x, 16)));
async function hashPw(pw, salt) {
  if (!(window.crypto && crypto.subtle)) throw new Error('Secure login needs HTTPS.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: unhex(salt), iterations: 120000, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}
const users = () => store.get('lemma.users', {});
function currentEmail() { const s = store.get('lemma.session', null); return s && users()[s] ? s : null; }
function currentUser() { const e = currentEmail(); return e ? Object.assign({ email: e }, users()[e]) : null; }
const dataKey = () => 'lemma.data.' + (currentEmail() || 'guest');
const blankData = () => ({ progress: {}, practice: {}, notes: {}, enrolled: [], plan: null, checks: {}, activity: {} });
function getData() { return Object.assign(blankData(), store.get(dataKey(), {})); }
function saveData(d) { store.set(dataKey(), d); }
function touch(d) { const t = today(); d.activity[t] = (d.activity[t] || 0) + 1; }
async function signup(name, email, pw) {
  email = email.trim().toLowerCase(); name = name.trim();
  if (!name) throw new Error('Please enter your name.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address.');
  if (pw.length < 8) throw new Error('Use a password with at least 8 characters.');
  const u = users(); if (u[email]) throw new Error('An account with that email already exists on this device. Try logging in.');
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  u[email] = { name, salt, hash: await hashPw(pw, salt), created: today() };
  store.set('lemma.users', u);
  const guest = store.get('lemma.data.guest', null);
  store.set('lemma.session', email);
  if (guest && Object.keys(guest.progress || {}).length) { saveData(Object.assign(blankData(), guest)); store.del('lemma.data.guest'); }
}
async function login(email, pw) {
  email = email.trim().toLowerCase(); const u = users()[email];
  if (!u) throw new Error('No account with that email on this device.');
  if (await hashPw(pw, u.salt) !== u.hash) throw new Error('Incorrect password.');
  store.set('lemma.session', email);
}
function logout() { store.del('lemma.session'); }

/* ---------- progress helpers ---------- */
function courseProgress(c, d) {
  d = d || getData();
  const done = c.lessons.filter(l => d.progress[l.key]).length;
  return { done, total: c.lessons.length, pct: c.lessons.length ? Math.round(100 * done / c.lessons.length) : 0 };
}
function streak(d) {
  let n = 0, day = today();
  if (!d.activity[day]) day = addDays(day, -1);
  while (d.activity[day]) { n++; day = addDays(day, -1); }
  return n;
}
const INTERVALS = [1, 3, 7, 14];
function markPractice(k, got) {
  const d = getData(); const r = d.practice[k] || { box: 0 };
  if (got) { if (r.q) { r.box = (r.box || 0) + 1; r.due = addDays(today(), INTERVALS[Math.min(r.box, 3)]); if (r.box >= 3) r.q = false; } r.s = 'got'; }
  else { r.s = 'missed'; r.box = 0; r.q = true; r.due = addDays(today(), 1); }
  r.last = today(); d.practice[k] = r; touch(d); saveData(d);
}
function problemByKey(k) { const [lk, i] = k.split('#'); const l = LESSON[lk]; return l && l.practice[+i] ? { lesson: l, p: l.practice[+i], i: +i } : null; }
function dueReviews(d) { const t = today(); return Object.keys(d.practice).filter(k => d.practice[k].q && d.practice[k].due <= t && problemByKey(k)); }
function upcomingReviews(d) { const t = today(); return Object.keys(d.practice).filter(k => d.practice[k].q && d.practice[k].due > t && problemByKey(k)); }

/* ---------- learning tracks ---------- */
const TRACKS = [
  { id: 'calc3', title: 'Calculus III & Vector Calculus', sym: '∇', desc: 'Multivariable calculus through Green, Stokes and the divergence theorem — then the analysis behind it.', courses: ['multivariable'] },
  { id: 'eng', title: 'Engineering & Physics Math', sym: '∮', desc: 'The applied core after Calc 2: vector calculus, linear algebra, ODEs and PDEs.', courses: ['multivariable', 'linalg-de', 'pde'] },
  { id: 'data', title: 'Data Science & ML Foundations', sym: 'λ', desc: 'Linear algebra, gradients and optimization, probability, and the numerics that make it run.', courses: ['linalg-de', 'multivariable', 'probability', 'numerical-analysis'] },
  { id: 'major', title: 'Math Major Core', sym: 'ε', desc: 'Learn to write proofs, then build rigorous analysis, linear algebra and abstract algebra.', courses: ['proofs-analysis', 'linalg-de', 'abstract-algebra'] },
  { id: 'pure', title: 'Pure Math Explorer', sym: 'ℂ', desc: 'Proofs, groups and rings, number theory, topology and complex analysis.', courses: ['proofs-analysis', 'abstract-algebra', 'number-theory', 'topology', 'complex-analysis'] },
  { id: 'applied', title: 'Applied Mathematics', sym: '∂', desc: 'Vector calculus, differential equations, complex methods and numerical computation.', courses: ['multivariable', 'linalg-de', 'pde', 'complex-analysis', 'numerical-analysis'] }
];

/* ---------- plan generation ---------- */
function buildPlan(o) {
  const queues = o.courses.map(sel => {
    const c = BYID[sel.id]; if (!c) return [];
    let idx = c.lessons.findIndex(l => l.id === sel.start); if (idx < 0) idx = 0;
    const load = Math.round(c.hours * 60 * c.weeks * 0.85 / c.lessons.length / 15) * 15;
    return c.lessons.slice(idx).map(l => ({ key: l.key, min: Math.max(l.min, load) }));
  }).filter(q => q.length);
  const cap = Math.max(60, o.hours * 60);
  const parallel = queues.length > 1 && o.hours >= 7;
  let rr = 0;
  const next = () => {
    if (!queues.length) return null;
    const q = parallel ? queues.slice(0, 2)[rr++ % Math.min(2, queues.length)] : queues[0];
    const it = q.shift(); if (!q.length) queues.splice(queues.indexOf(q), 1); return it;
  };
  const weeks = []; let pending = next(), w = 0;
  while (pending && w < 300) {
    const items = []; let used = 0;
    const rev = [].concat(weeks[w - 1] ? weeks[w - 1].keys : [], weeks[w - 3] ? weeks[w - 3].keys : []);
    if (rev.length) { const m = Math.min(Math.round(cap * 0.2), 15 + 10 * rev.length); items.push({ t: 'review', keys: rev, min: m }); used += m; }
    const keys = [];
    const checkpoint = (w + 1) % 4 === 0;
    const budget = cap - (checkpoint ? 30 : 0);
    while (pending && (keys.length === 0 || used + pending.min <= budget * 1.1)) { items.push({ t: 'lesson', key: pending.key, min: pending.min }); keys.push(pending.key); used += pending.min; pending = next(); }
    if (checkpoint) { items.push({ t: 'checkpoint', min: 30 }); used += 30; }
    weeks.push({ n: w + 1, items, keys, min: used }); w++;
  }
  if (weeks.length) {
    const last = weeks.length;
    const rev = [].concat(weeks[last - 1].keys, weeks[last - 3] ? weeks[last - 3].keys : []);
    weeks.push({ n: last + 1, keys: [], items: [{ t: 'review', keys: rev, min: 45 }, { t: 'checkpoint', min: 60, final: true }], min: 105 });
  }
  const days = (o.days && o.days.length ? o.days : [1, 3, 5]).slice().sort((a, b) => a - b);
  weeks.forEach(wk => { let i = 0; wk.items.forEach(it => { it.day = it.t === 'checkpoint' ? days[days.length - 1] : days[i++ % days.length]; }); });
  return { created: today(), track: o.track, courses: o.courses, hours: o.hours, days, start: o.start, target: o.target || '', weeks };
}
function weekStart(plan, n) { return addDays(plan.start, (n - 1) * 7); }
function dateFor(plan, n, day) { const s = weekStart(plan, n); for (let i = 0; i < 7; i++) { const d = addDays(s, i); if (parseYmd(d).getDay() === day) return d; } return s; }
function currentWeek(plan) { const n = Math.floor(diffDays(today(), plan.start) / 7) + 1; return Math.max(1, Math.min(n, plan.weeks.length)); }
function itemDone(d, wk, i) { const it = wk.items[i]; if (it.t === 'lesson') return !!d.progress[it.key]; return !!d.checks['w' + wk.n + '-' + i]; }
function planStats(d, plan) {
  let total = 0, done = 0, behind = 0; const cw = currentWeek(plan);
  plan.weeks.forEach(wk => wk.items.forEach((it, i) => { total++; const ok = itemDone(d, wk, i); if (ok) done++; else if (wk.n < cw && it.t === 'lesson') behind++; }));
  return { total, done, pct: total ? Math.round(100 * done / total) : 0, behind, end: addDays(plan.start, plan.weeks.length * 7 - 1), cw };
}

/* ---------- chrome: header & footer ---------- */
function renderTop() {
  const u = currentUser(); const h = location.hash || '#/';
  const on = p => (h === p || h.startsWith(p + '/')) ? ' class="on"' : '';
  $('#topbar').innerHTML = `<div class="container">
    <a class="brand" href="#/"><span class="logo" aria-hidden="true">∴</span>Lemma</a>
    <nav class="nav" id="nav" aria-label="Main">
      <a href="#/courses"${on('#/courses')}>Courses</a>
      <a href="#/tracks"${on('#/tracks')}>Tracks</a>
      <a href="#/method"${on('#/method')}>How to study</a>
      <a href="#/resources"${on('#/resources')}>Resources</a>
      ${u ? `<a href="#/dashboard"${on('#/dashboard')}>Dashboard</a><a href="#/review"${on('#/review')}>Review</a>` : ''}
    </nav>
    <div class="top-actions">
      <button class="btn btn-icon" data-act="theme" aria-label="Toggle dark mode" title="Toggle dark mode">${document.documentElement.getAttribute('data-theme') === 'dark' ? '☀' : '☾'}</button>
      ${u ? `<a class="avatar" href="#/profile" title="Your profile" aria-label="Your profile">${esc(u.name.charAt(0).toUpperCase())}</a>`
          : `<a class="btn btn-sm hide-sm" href="#/login">Log in</a><a class="btn btn-primary btn-sm" href="#/signup">Sign up free</a>`}
      <button class="btn btn-icon menu-btn" data-act="menu" aria-label="Open menu">☰</button>
    </div></div>`;
}
function renderFooter() {
  $('#footer').innerHTML = `<div class="container"><div class="grid">
    <div><a class="brand" href="#/"><span class="logo" aria-hidden="true">∴</span>Lemma</a>
      <p style="margin-top:14px;max-width:30em">A free, structured path through university mathematics — built around worked examples, practice, and spaced review.</p>
      <p class="small faint">Course text, examples and problems are original to Lemma. External resources belong to their authors.</p></div>
    <div><h4>Learn</h4><ul><li><a href="#/courses">All courses</a></li><li><a href="#/tracks">Learning tracks</a></li><li><a href="#/practice">Mixed practice</a></li><li><a href="#/review">Review queue</a></li></ul></div>
    <div><h4>Guides</h4><ul><li><a href="#/method">How to study math</a></li><li><a href="#/resources">Free resources</a></li><li><a href="#/faq">FAQ</a></li></ul></div>
    <div><h4>Account</h4><ul>${currentUser() ? '<li><a href="#/dashboard">Dashboard</a></li><li><a href="#/plan">My plan</a></li><li><a href="#/profile">Profile & data</a></li>' : '<li><a href="#/signup">Create account</a></li><li><a href="#/login">Log in</a></li>'}</ul></div>
  </div><div class="divider"></div><div class="row between small"><span>© ${new Date().getFullYear()} Lemma · Free forever</span><span>Share it: <a href="#/" data-act="share-site">copy site link</a></span></div></div>`;
}
function setView(html, title) {
  const m = $('#main'); m.innerHTML = html;
  document.title = (title ? title + ' · ' : '') + 'Lemma — Free University Mathematics';
  renderTop(); renderFooter();
  if (!location.hash.includes('#q=')) window.scrollTo(0, 0);
}

/* ---------- components ---------- */
function courseCard(c, d) {
  const p = courseProgress(c, d);
  return `<a class="card" href="#/course/${c.id}">
    <div class="row" style="gap:14px;margin-bottom:16px"><div class="icon-tile" aria-hidden="true">${esc(c.symbol)}</div>
      <div class="row" style="gap:6px"><span class="badge ${c.length === 'Year' ? 'year' : ''}">${c.length === 'Year' ? 'Year-long' : 'Semester'}</span><span class="badge">${esc(c.level)}</span></div></div>
    <h3>${esc(c.title)}</h3>
    <p class="muted small" style="flex:1">${esc(c.short)}</p>
    <div class="row between small faint"><span>${c.lessons.length} lessons · ${c.weeks} weeks</span><span>${esc(c.area)}</span></div>
    ${p.done ? `<div class="bar" style="margin-top:12px" aria-label="${p.pct}% complete"><i style="width:${p.pct}%"></i></div>` : ''}
  </a>`;
}
function ring(pct, label, sm) { return `<div class="ring-wrap"><div class="ring${sm ? ' sm' : ''}" style="--p:${pct}" role="img" aria-label="${pct}% ${esc(label || '')}"><span>${pct}%</span></div></div>`; }
function problemHTML(k, p, n, opts) {
  opts = opts || {};
  const d = opts.d || getData(); const r = d.practice[k];
  const st = r ? (r.s === 'got' ? '<span class="status-got small">✓ Got it last time</span>' : '<span class="status-missed small">↻ In your review queue</span>') : '';
  return `<div class="problem" data-k="${esc(k)}">
    <div class="row between" style="align-items:flex-start"><div class="prose" style="flex:1"><span class="qnum">${n}.</span>${opts.source ? '' : ''}${md(p.q)}</div>${st}</div>
    <div class="row" style="margin-top:6px"><button class="btn btn-sm" data-act="show-answer">Show answer</button></div>
    <div class="answer hide"><div class="prose">${md(p.a)}</div>
      ${opts.source ? `<p class="small faint" style="margin:6px 0 0">From: <a href="#/lesson/${opts.source.course}/${opts.source.id}">${esc(BYID[opts.source.course].title)} — ${esc(opts.source.title)}</a></p>` : ''}
      <div class="row" style="margin-top:12px"><span class="small muted">How did you do?</span>
        <button class="btn btn-sm btn-ok" data-act="got">✓ Got it</button><button class="btn btn-sm btn-bad" data-act="missed">✗ Missed it</button></div></div>
  </div>`;
}

/* ---------- views ---------- */
const V = {};

V.home = function () {
  const d = getData(); const u = currentUser();
  const nL = COURSES.reduce((s, c) => s + c.lessons.length, 0);
  const nP = COURSES.reduce((s, c) => s + c.lessons.reduce((t, l) => t + l.practice.length, 0), 0);
  const nY = COURSES.filter(c => c.length === 'Year').length;
  const year = COURSES.filter(c => c.length === 'Year');
  const areas = [...new Set(COURSES.map(c => c.area))];
  setView(`
  <section class="hero"><div class="container hero-grid">
    <div>
      <span class="eyebrow">Free · Structured · Self-paced</span>
      <h1>University mathematics, <span class="grad">one solid step at a time.</span></h1>
      <p class="lead">Lemma picks up where Calculus II ends and turns upper-level university math into clear lessons, worked examples and practice — then builds you a week-by-week plan with spaced review, so what you learn actually sticks.</p>
      <div class="row" style="margin-top:28px;gap:16px">
        <a class="btn btn-primary btn-lg" href="${u ? (d.plan ? '#/dashboard' : '#/plan/new') : '#/signup'}">${u ? (d.plan ? 'Go to my dashboard' : 'Build my study plan') : 'Start free — build my plan'}</a>
        <a class="btn btn-lg" href="#/courses">Browse ${COURSES.length} courses</a>
      </div>
      <p class="small faint" style="margin-top:18px">No payment, no ads. Just sign up and start.</p>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="raised pad float" style="top:0;left:0;right:30px"><div class="small faint">Stokes' theorem</div><div class="formula">${tex('\\oint_{\\partial S} \\mathbf F\\cdot d\\mathbf r = \\iint_S (\\nabla\\times\\mathbf F)\\cdot d\\mathbf S', true)}</div></div>
      <div class="raised pad-sm float row" style="top:190px;right:0;gap:16px"><div class="ring sm" style="--p:68"><span>68%</span></div><div><b>Week 9 of 34</b><div class="small muted">Linear Algebra & DE</div></div></div>
      <div class="raised pad-sm float" style="top:300px;left:0;width:250px"><div class="tiny faint" style="text-transform:uppercase;letter-spacing:.08em;font-weight:700">Next up</div><b>Eigenvalues & eigenvectors</b><div class="bar" style="margin-top:10px"><i style="width:40%"></i></div></div>
      <div class="raised pad-sm float" style="top:445px;left:70px;right:0"><div class="row between"><span><b>Review queue</b><br><span class="small muted">4 problems due today</span></span><span class="btn btn-sm">Start review</span></div></div>
    </div>
  </div></section>

  <section class="section-sm"><div class="container"><div class="grid g4">
    <div class="raised stat"><b>${COURSES.length}</b><span>courses</span></div>
    <div class="raised stat"><b>${nY}</b><span>full year-long courses</span></div>
    <div class="raised stat"><b>${nL}</b><span>structured lessons</span></div>
    <div class="raised stat"><b>${nP}</b><span>practice problems with answers</span></div>
  </div></div></section>

  <section class="section"><div class="container">
    <div class="center" style="max-width:720px;margin:0 auto 40px"><span class="eyebrow">How Lemma works</span><h2>From “where do I start?” to a plan you can follow</h2>
      <p class="muted">Self-study fails for predictable reasons: no structure, no feedback, and forgetting last month's material. Lemma is designed around each one.</p></div>
    <div class="grid g4">
      ${[['1', 'Pick a goal', 'Choose a learning track — calculus, engineering, data science, CS, or the math-major core — or build your own course mix.'],
         ['2', 'Get a weekly plan', 'Tell us your hours, study days and deadline. Lemma schedules every lesson and reserves time for review and checkpoints.'],
         ['3', 'Learn actively', 'Each lesson has a clear explanation, definitions and theorems, a worked example to attempt first, and practice with answers.'],
         ['4', 'Review what you miss', 'Problems you miss return on a spaced schedule — 1, 3, 7 then 14 days — until you get them right repeatedly.']]
        .map(s => `<div class="card"><div class="step-n">${s[0]}</div><h3>${s[1]}</h3><p class="muted small">${s[2]}</p></div>`).join('')}
    </div>
  </div></section>

  <section class="section"><div class="container">
    <div class="row between" style="margin-bottom:28px;align-items:flex-end"><div><span class="eyebrow">Flagship courses</span><h2>Three full university years of mathematics</h2><p class="muted" style="margin:0">Each year-long course covers two semesters of upper-level university mathematics — starting at Calculus III.</p></div><a class="btn" href="#/courses">See all courses →</a></div>
    <div class="grid g3">${year.map(c => courseCard(c, d)).join('')}</div>
  </div></section>

  <section class="section"><div class="container">
    <div class="grid g2" style="align-items:center">
      <div><span class="eyebrow">Built on learning research</span><h2>Study the way memory actually works</h2>
        <p class="muted">Lemma's structure follows well-supported findings from cognitive science, applied honestly — these techniques help on average, not magically.</p>
        <a class="btn" href="#/method">Read the full study guide →</a></div>
      <div class="grid g2">
        ${[['⟲', 'Spaced practice', 'Revisit material over weeks instead of cramming it once.'], ['⇄', 'Mixed practice', 'Checkpoints mix problem types so you learn to choose the method.'], ['✎', 'Worked examples', 'Study a full solution, then solve problems on your own.'], ['?', 'Retrieval', 'Recall answers before checking them — it shows what you really know.']]
          .map(x => `<div class="raised-sm pad-sm"><div class="icon-tile" style="width:44px;height:44px;font-size:1.2rem;margin-bottom:10px">${x[0]}</div><b>${x[1]}</b><p class="small muted" style="margin:.3rem 0 0">${x[2]}</p></div>`).join('')}
      </div>
    </div>
  </div></section>

  <section class="section"><div class="container">
    <div class="center" style="margin-bottom:34px"><span class="eyebrow">Learning tracks</span><h2>Choose a destination</h2></div>
    <div class="grid g3">${TRACKS.map(trackCard).join('')}</div>
  </div></section>

  <section class="section"><div class="container">
    <div class="center" style="margin-bottom:30px"><span class="eyebrow">The catalog</span><h2>Every course, by area</h2></div>
    <div class="grid g3">${areas.map(a => `<div class="raised pad"><h3>${esc(a)}</h3>${COURSES.filter(c => c.area === a).map(c => `<a class="lesson-row" href="#/course/${c.id}"><span class="icon-tile" style="width:36px;height:36px;font-size:1rem;border-radius:11px">${esc(c.symbol)}</span><span>${esc(c.title)}</span><span class="mins">${c.lessons.length} lessons</span></a>`).join('')}</div>`).join('')}</div>
  </div></section>

  <section class="section"><div class="container narrow">
    <div class="center" style="margin-bottom:30px"><span class="eyebrow">Questions</span><h2>Frequently asked</h2></div>
    ${faqHTML()}
  </div></section>

  <section class="section-sm"><div class="container"><div class="raised pad-lg center">
    <h2>Your next theorem is one lesson away.</h2>
    <p class="muted">Build a free plan in under two minutes — or just open a course and start reading.</p>
    <div class="row" style="justify-content:center;margin-top:20px"><a class="btn btn-primary btn-lg" href="${u ? '#/plan/new' : '#/signup'}">Build my plan</a><button class="btn btn-lg" data-act="share-site">Share Lemma</button></div>
  </div></div></section>`, '');
};

const FAQ = [
  ['Is Lemma really free?', 'Yes. Every course, lesson, practice problem and plan is free. There are no ads, trials or payments.'],
  ['What level are the courses?', 'Lemma starts where single-variable calculus ends. The entry point is Calculus III (multivariable and vector calculus); from there you move to linear algebra, differential equations and proof-based courses such as real analysis, abstract algebra, topology and complex analysis. Each course lists its prerequisites.'],
  ['Do I need an account?', 'No — you can read every lesson as a guest, and your progress is saved in your browser. An account adds a personalized weekly plan, a dashboard and your own profile.'],
  ['Where is my data stored?', 'Accounts and progress are stored privately in your own browser on this device (passwords are salted and hashed, never stored in plain text). Nothing is sent to a server. Use Profile → Export to move your progress to another device or browser.'],
  ['How do the personalized plans work?', 'You choose a goal, your weekly hours, study days and a start date. Lemma schedules every lesson in order, adds spaced-review sessions for material from one and three weeks earlier, and inserts a mixed checkpoint every four weeks. If you fall behind, regenerate the plan from where you are.'],
  ['How long does a year-long course take?', 'At about 6–8 hours a week, a year-long course takes roughly 30–40 weeks, similar to a university academic year. More hours per week means a shorter plan.'],
  ['Can I share courses with friends or students?', 'Yes — every course and lesson has its own link. Use the Share button on a course page, or copy the address from your browser. Anyone can open it; they create their own free account for plans.'],
  ['What should I use alongside Lemma?', 'Each lesson links to free textbooks and video lectures (OpenStax, MIT OpenCourseWare, and others). The Resources page collects the best free material in one place.']
];
function faqHTML() { return `<div class="faq">${FAQ.map(f => `<details><summary>${esc(f[0])}</summary><div>${esc(f[1])}</div></details>`).join('')}</div>`; }
function trackCard(t) {
  return `<div class="card"><div class="row" style="gap:14px;margin-bottom:14px"><div class="icon-tile" aria-hidden="true">${t.sym}</div><h3 style="margin:0">${esc(t.title)}</h3></div>
    <p class="muted small">${esc(t.desc)}</p>
    <div class="track-courses">${t.courses.map(id => BYID[id] ? `<a class="chip" href="#/course/${id}">${esc(BYID[id].title)}</a>` : '').join('')}</div>
    <div class="row between" style="margin-top:16px"><span class="small faint">${t.courses.reduce((s, id) => s + (BYID[id] ? BYID[id].weeks : 0), 0)} weeks at the suggested pace</span><a class="btn btn-sm btn-primary" href="#/plan/new?track=${t.id}">Plan this track</a></div></div>`;
}
V.tracks = function () {
  setView(`<section class="section"><div class="container">
    <span class="eyebrow">Learning tracks</span><h1>Choose a destination</h1>
    <p class="muted lead" style="max-width:44em">A track is an ordered set of courses that leads somewhere specific. Pick one and Lemma will turn it into a week-by-week plan around your schedule — or build a custom mix.</p>
    <div class="grid g3" style="margin-top:34px">${TRACKS.map(trackCard).join('')}
      <div class="card"><div class="row" style="gap:14px;margin-bottom:14px"><div class="icon-tile">+</div><h3 style="margin:0">Build my own</h3></div><p class="muted small" style="flex:1">Pick any combination of courses, choose where to start in each, and set your own pace.</p><a class="btn btn-sm btn-primary" href="#/plan/new?track=custom" style="align-self:flex-end">Custom plan</a></div>
    </div></div></section>`, 'Learning tracks');
};
V.faq = function () { setView(`<section class="section"><div class="container narrow"><span class="eyebrow">Help</span><h1>Frequently asked questions</h1><div style="margin-top:28px">${faqHTML()}</div></div></section>`, 'FAQ'); };

V.courses = function (q) {
  const d = getData();
  const areas = ['All', ...new Set(COURSES.map(c => c.area))];
  setView(`<section class="section"><div class="container">
    <span class="eyebrow">Catalog</span><h1>All courses</h1>
    <p class="muted" style="max-width:44em">${COURSES.length} upper-level courses, from Calculus III to proof-based analysis, algebra and topology. Year-long courses span two semesters.</p>
    <div class="raised pad" style="margin:28px 0 34px">
      <div class="field" style="margin-bottom:16px"><label for="q">Search courses and lessons</label><input id="q" type="search" placeholder="Try “eigenvalues”, “series”, “groups”…" value="${esc(q.q || '')}" autocomplete="off"></div>
      <div class="row" style="gap:8px" role="group" aria-label="Filter by area">${areas.map(a => `<button class="chip" data-act="area" data-v="${esc(a)}" aria-pressed="${a === 'All'}">${esc(a)}</button>`).join('')}</div>
      <div class="row" style="gap:8px;margin-top:10px" role="group" aria-label="Filter by length">${['Any length', 'Year', 'Semester'].map(a => `<button class="chip" data-act="len" data-v="${a}" aria-pressed="${a === 'Any length'}">${a === 'Year' ? 'Year-long' : a}</button>`).join('')}</div>
    </div>
    <div id="results"></div></div></section>`, 'Courses');
  const st = { area: 'All', len: 'Any length' };
  const draw = () => {
    const term = ($('#q').value || '').trim().toLowerCase();
    const list = COURSES.filter(c => (st.area === 'All' || c.area === st.area) && (st.len === 'Any length' || c.length === st.len));
    let html = '';
    const match = list.filter(c => !term || (c.title + ' ' + c.short + ' ' + c.area).toLowerCase().includes(term));
    html += match.length ? `<div class="grid g3">${match.map(c => courseCard(c, d)).join('')}</div>` : '';
    if (term.length > 2) {
      const hits = [];
      list.forEach(c => c.lessons.forEach(l => { if ((l.title + ' ' + l.unit).toLowerCase().includes(term) || l.body.toLowerCase().includes(term)) hits.push(l); }));
      if (hits.length) html += `<h3 style="margin-top:40px">Matching lessons (${hits.length})</h3><div class="raised pad">${hits.slice(0, 40).map(l => `<a class="lesson-row" href="#/lesson/${l.course}/${l.id}"><span class="check ${d.progress[l.key] ? 'done' : ''}">✓</span><span><b>${esc(l.title)}</b><br><span class="small faint">${esc(BYID[l.course].title)} · ${esc(l.unit)}</span></span><span class="mins">${l.min} min</span></a>`).join('')}</div>`;
    }
    $('#results').innerHTML = html || '<div class="raised empty">No courses or lessons match. Try a different word.</div>';
  };
  LEMMA._catalog = { st, draw };
  $('#q').addEventListener('input', draw); draw();
};

V.course = function (id) {
  const c = BYID[id]; if (!c) return V.notfound();
  const d = getData(); const p = courseProgress(c, d);
  const nextL = c.lessons.find(l => !d.progress[l.key]) || c.lessons[0];
  const enrolled = d.enrolled.includes(c.id);
  const nP = c.lessons.reduce((t, l) => t + l.practice.length, 0);
  setView(`<section class="course-hero"><div class="container">
    <p class="small"><a href="#/courses">Courses</a> / ${esc(c.area)}</p>
    <div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:34px;align-items:start" id="ch">
      <div>
        <div class="row" style="gap:8px;margin-bottom:12px"><span class="badge ${c.length === 'Year' ? 'year' : ''}">${c.length === 'Year' ? 'Year-long · 2 semesters' : 'One semester'}</span><span class="badge">${esc(c.level)}</span><span class="badge">${esc(c.area)}</span></div>
        <h1 style="font-size:clamp(2rem,4vw,3rem)">${esc(c.title)}</h1>
        <div class="prose muted">${md(c.description)}</div>
        <div class="row" style="margin-top:22px">
          <a class="btn btn-primary btn-lg" href="#/lesson/${c.id}/${nextL.id}">${p.done ? 'Continue: ' + esc(nextL.title) : 'Start lesson 1'}</a>
          <button class="btn" data-act="enroll" data-id="${c.id}">${enrolled ? '✓ Enrolled' : '+ Enroll'}</button>
          <button class="btn" data-act="share" data-id="${c.id}">Share course</button>
        </div>
      </div>
      <div class="raised pad">
        <div class="row" style="gap:20px;margin-bottom:18px">${ring(p.pct, 'complete', true)}<div><b>${p.done} of ${p.total} lessons</b><div class="small muted">${p.done ? 'Keep going!' : 'Not started yet'}</div></div></div>
        <table class="table small"><tbody>
          <tr><td class="faint">Length</td><td><b>${c.weeks} weeks</b> at ~${c.hours} h/week</td></tr>
          <tr><td class="faint">Lessons</td><td><b>${c.lessons.length}</b> in ${c.semesters.reduce((s, x) => s + x.units.length, 0)} units</td></tr>
          <tr><td class="faint">Practice</td><td><b>${nP}</b> problems with answers</td></tr>
          <tr><td class="faint">Prerequisites</td><td>${c.prereqs.map(x => BYID[x] ? `<a href="#/course/${x}">${esc(BYID[x].title)}</a>` : esc(x)).join(', ')}</td></tr>
        </tbody></table>
      </div>
    </div></div></section>
  <section class="section-sm"><div class="container"><div class="grid" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:34px;align-items:start" id="cb">
    <div class="syllabus"><h2>Syllabus</h2>
      ${c.semesters.map((s, si) => `${c.semesters.length > 1 ? `<h3 style="margin-top:${si ? 30 : 10}px" class="muted">${esc(s.title)}</h3>` : ''}
        ${s.units.map((u, ui) => { const dn = u.lessons.filter(l => d.progress[l.key]).length; return `<details class="acc" ${(si === 0 && ui === 0) || u.lessons.some(l => l.key === nextL.key) ? 'open' : ''}><summary><span>${esc(u.title)}</span><span class="small faint" style="font-weight:500">${dn}/${u.lessons.length}</span></summary><div class="acc-body">
          ${u.lessons.map(l => `<a class="lesson-row" href="#/lesson/${c.id}/${l.id}"><span class="check ${d.progress[l.key] ? 'done' : ''}" aria-label="${d.progress[l.key] ? 'Completed' : 'Not completed'}">✓</span><span>${l.index + 1}. ${esc(l.title)}</span><span class="mins">${l.min} min</span></a>`).join('')}
        </div></details>`; }).join('')}`).join('')}
    </div>
    <div>
      <div class="raised pad" style="margin-bottom:26px"><h3>What you'll be able to do</h3><ul class="prose small" style="padding-left:1.2rem">${c.outcomes.map(o => `<li>${inline(o)}</li>`).join('')}</ul></div>
      <div class="raised pad"><h3>Core resources</h3><p class="small muted">Free references that pair well with this course.</p>
        ${c.resources.map(r => `<div style="margin-bottom:12px"><a href="${esc(r.u)}" target="_blank" rel="noopener"><b>${esc(r.t)}</b></a><div class="small faint">${esc(r.d || '')}</div></div>`).join('')}</div>
    </div></div></div></section>`, c.title);
  if (window.innerWidth < 900) { ['#ch', '#cb'].forEach(s => { const e = $(s); if (e) e.style.gridTemplateColumns = '1fr'; }); }
};

V.lesson = function (cid, lid) {
  const c = BYID[cid]; const l = c && c.lessons.find(x => x.id === lid); if (!l) return V.notfound();
  const d = getData(); const done = !!d.progress[l.key];
  const prev = c.lessons[l.index - 1], next = c.lessons[l.index + 1];
  const unitObj = c.semesters.flatMap(s => s.units).find(u => u.lessons.includes(l));
  const side = c.semesters.map(s => (c.semesters.length > 1 ? `<div class="tiny faint" style="text-transform:uppercase;letter-spacing:.08em;font-weight:800;margin:14px 10px 6px">${esc(s.title)}</div>` : '') + s.units.map(u => `<div class="small" style="font-weight:700;margin:10px 10px 4px">${esc(u.title)}</div>` + (u === unitObj ? u.lessons.map(x => `<a href="#/lesson/${c.id}/${x.id}" class="${x === l ? 'cur' : ''}"><span class="check ${d.progress[x.key] ? 'done' : ''}">✓</span><span>${esc(x.title)}</span></a>`).join('') : `<a href="#/lesson/${c.id}/${u.lessons[0].id}" class="small">${u.lessons.length} lessons →</a>`)).join('')).join('');
  const reads = (l.read || []).concat((c.resources || []).slice(0, 2).map(r => ({ t: r.t, u: r.u })));
  setView(`<div class="container"><div class="lesson-layout">
    <aside class="lesson-side raised pad-sm" aria-label="Course outline"><a href="#/course/${c.id}" style="font-weight:800;color:var(--text)"><span class="icon-tile" style="width:32px;height:32px;font-size:.95rem;border-radius:10px">${esc(c.symbol)}</span>${esc(c.title)}</a><div class="bar" style="margin:8px 10px"><i style="width:${courseProgress(c, d).pct}%"></i></div>${side}</aside>
    <article>
      <p class="small"><a href="#/courses">Courses</a> / <a href="#/course/${c.id}">${esc(c.title)}</a> / ${esc(l.unit)}</p>
      <h1 style="font-size:clamp(1.8rem,3.4vw,2.6rem)">${esc(l.title)}</h1>
      <div class="row small muted" style="margin-bottom:26px;gap:10px"><span class="badge">Lesson ${l.index + 1} of ${c.lessons.length}</span><span class="badge">~${l.min} min</span>${c.semesters.length > 1 ? `<span class="badge">${esc(l.sem)}</span>` : ''}${done ? '<span class="badge done">✓ Completed</span>' : ''}</div>
      <div class="raised pad-lg prose">${md(l.body)}</div>
      ${l.example ? `<section class="panel raised pad"><div class="panel-title"><div class="icon-tile">✎</div><div><h2 style="font-size:1.35rem;margin:0">Worked example</h2><div class="small muted">Try it on paper first, then compare with the full solution.</div></div></div>
        <div class="prose">${md(l.example)}</div>
        <button class="btn" data-act="toggle-solution">Show solution</button>
        <div class="reveal hide inset pad prose" id="solution">${md(l.solution)}</div></section>` : ''}
      ${l.practice.length ? `<section class="panel"><div class="panel-title"><div class="icon-tile">?</div><div><h2 style="font-size:1.35rem;margin:0">Practice</h2><div class="small muted">Solve each one before revealing the answer. Problems you miss go into your <a href="#/review">review queue</a>.</div></div></div>
        ${l.practice.map((p, i) => problemHTML(l.key + '#' + i, p, i + 1, { d })).join('')}</section>` : ''}
      ${reads.length ? `<section class="panel raised pad"><div class="panel-title"><div class="icon-tile">❏</div><h2 style="font-size:1.35rem;margin:0">Read & watch</h2></div>
        <ul class="prose" style="margin:0">${reads.map(r => `<li>${r.u ? `<a href="${esc(r.u)}" target="_blank" rel="noopener">${esc(r.t)}</a>` : esc(r.t)}</li>`).join('')}</ul></section>` : ''}
      <section class="panel raised pad no-print"><div class="panel-title"><div class="icon-tile">✐</div><div><h2 style="font-size:1.35rem;margin:0">Your notes</h2><div class="small muted">Saved automatically${currentUser() ? '' : ' in this browser'}. Write the key idea in your own words.</div></div></div>
        <label for="note" class="hide">Notes</label><textarea id="note" data-note="${esc(l.key)}" placeholder="In my own words…">${esc(d.notes[l.key] || '')}</textarea></section>
      <div class="raised pad panel row between no-print"><div><b>${done ? 'Lesson complete.' : 'Finished the lesson and practice?'}</b><div class="small muted">${done ? 'Completed ' + fmt(d.progress[l.key], { month: 'long', day: 'numeric' }) : 'Mark it complete to update your plan and progress.'}</div></div>
        <button class="btn ${done ? '' : 'btn-primary'}" data-act="complete" data-k="${esc(l.key)}">${done ? 'Mark as not complete' : '✓ Mark complete'}</button></div>
      <nav class="lesson-nav no-print" aria-label="Lesson navigation">
        ${prev ? `<a class="btn" href="#/lesson/${c.id}/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}
        ${next ? `<a class="btn btn-primary" href="#/lesson/${c.id}/${next.id}">${esc(next.title)} →</a>` : `<a class="btn btn-primary" href="#/course/${c.id}">Back to course</a>`}
      </nav>
    </article></div></div>`, l.title + ' — ' + c.title);
};

V.login = function () {
  if (currentUser()) { location.hash = '#/dashboard'; return; }
  setView(`<div class="container auth-wrap"><div class="raised pad-lg auth-card">
    <h1 style="font-size:2rem">Welcome back</h1><p class="muted">Log in to see your plan and progress.</p>
    <form data-form="login" novalidate>
      <div class="field"><label for="le">Email</label><input id="le" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="lp">Password</label><input id="lp" name="pw" type="password" autocomplete="current-password" required></div>
      <div class="err" id="err"></div>
      <button class="btn btn-primary btn-lg" style="width:100%;margin-top:8px" type="submit">Log in</button>
    </form>
    <div class="divider"></div>
    <p class="small muted center">New to Lemma? <a href="#/signup">Create a free account</a></p>
    <p class="tiny faint center">Accounts live in this browser. On a new device, log in after importing your data from Profile → Export.</p>
  </div></div>`, 'Log in');
};
V.signup = function () {
  if (currentUser()) { location.hash = '#/dashboard'; return; }
  setView(`<div class="container auth-wrap"><div class="raised pad-lg auth-card">
    <h1 style="font-size:2rem">Create your free account</h1><p class="muted">Get a personalized study plan, a dashboard and a review queue.</p>
    <form data-form="signup" novalidate>
      <div class="field"><label for="sn">Name</label><input id="sn" name="name" type="text" autocomplete="name" required></div>
      <div class="field"><label for="se">Email</label><input id="se" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="sp">Password <span class="faint small">(8+ characters)</span></label><input id="sp" name="pw" type="password" autocomplete="new-password" minlength="8" required></div>
      <div class="err" id="err"></div>
      <button class="btn btn-primary btn-lg" style="width:100%;margin-top:8px" type="submit">Create account</button>
    </form>
    <div class="divider"></div>
    <p class="small muted center">Already have an account? <a href="#/login">Log in</a></p>
    <p class="tiny faint center">Your account and progress are stored privately in this browser; your password is salted and hashed. Any progress you made as a guest is carried over.</p>
  </div></div>`, 'Sign up');
};

V.planNew = function (q) {
  const u = currentUser(); if (!u) { store.set('lemma.after', location.hash); location.hash = '#/signup'; return; }
  const d = getData(); const old = d.plan;
  const trackId = q.track || (old && old.track) || 'calc3';
  const sel = trackId === 'custom' ? (old && old.track === 'custom' ? old.courses.map(x => x.id) : []) : (TRACKS.find(t => t.id === trackId) || TRACKS[0]).courses;
  const startOpts = c => `<option value="${c.lessons[0].id}">From the beginning</option>` + c.semesters.map(s => s.units.map(u2 => `<option value="${u2.lessons[0].id}">${esc((c.semesters.length > 1 ? s.title.split(':')[0] + ' · ' : '') + u2.title)}</option>`).join('')).join('');
  const days = old ? old.days : [1, 2, 4, 6];
  setView(`<section class="section"><div class="container narrow">
    <span class="eyebrow">Personalized plan</span><h1>Build your study plan</h1>
    <p class="muted">Answer four questions. You can change everything later and regenerate as often as you like.</p>
    <form data-form="plan" class="grid" style="gap:30px;margin-top:30px">
      <div class="raised pad"><h3>1. What's your goal?</h3>
        <div class="opt-grid">${TRACKS.map(t => `<label class="opt"><input type="radio" name="track" value="${t.id}" ${t.id === trackId ? 'checked' : ''}><strong>${t.sym} ${esc(t.title)}</strong><span class="small muted">${t.courses.map(id => BYID[id] ? BYID[id].title : '').join(' → ')}</span></label>`).join('')}
          <label class="opt"><input type="radio" name="track" value="custom" ${trackId === 'custom' ? 'checked' : ''}><strong>+ Build my own</strong><span class="small muted">Choose any courses below.</span></label></div></div>
      <div class="raised pad"><h3>2. Courses & where to start</h3><p class="small muted">Already know some of it? Start later in a course. Courses run in the order shown.</p>
        <div id="course-picks">${COURSES.map(c => `<div class="row" style="padding:10px 0;border-bottom:1px solid rgba(127,140,160,.15);gap:12px">
          <label class="row" style="gap:10px;margin:0;flex:1;min-width:220px;font-weight:600"><input type="checkbox" name="c" value="${c.id}" ${sel.includes(c.id) ? 'checked' : ''} style="width:20px;height:20px;accent-color:var(--accent)"> ${esc(c.symbol)} ${esc(c.title)} <span class="badge">${c.weeks} wk</span></label>
          <select name="start-${c.id}" aria-label="Where to start in ${esc(c.title)}" style="max-width:320px">${startOpts(c)}</select></div>`).join('')}</div></div>
      <div class="raised pad"><h3>3. Your schedule</h3>
        <div class="field"><label for="hours">Hours per week: <span id="hv">${old ? old.hours : 6}</span></label><input type="range" id="hours" name="hours" min="2" max="20" step="1" value="${old ? old.hours : 6}"><div class="row between tiny faint"><span>2 h — light</span><span>6–8 h — like a university course</span><span>20 h — intensive</span></div></div>
        <label>Study days</label><div class="days">${DAY.map((n, i) => `<label class="opt"><input type="checkbox" name="day" value="${i}" ${days.includes(i) ? 'checked' : ''}>${n}</label>`).join('')}</div></div>
      <div class="raised pad"><h3>4. Dates</h3><div class="grid g2">
        <div class="field"><label for="start">Start date</label><input type="date" id="start" name="start" value="${today()}" required></div>
        <div class="field"><label for="target">Target finish date <span class="faint small">(optional)</span></label><input type="date" id="target" name="target" value="${old && old.target ? old.target : ''}"></div></div>
        <div class="inset pad-sm small" id="estimate"></div></div>
      <div class="err" id="err"></div>
      <div class="row"><button type="submit" class="btn btn-primary btn-lg">${old ? 'Regenerate my plan' : 'Create my plan'}</button>${old ? '<a class="btn btn-lg" href="#/plan">Cancel</a>' : ''}</div>
    </form></div></section>`, 'Build your plan');
  const form = $('form[data-form=plan]');
  const est = () => {
    const o = readPlanForm(form); $('#hv').textContent = o.hours;
    if (!o.courses.length) { $('#estimate').innerHTML = 'Pick at least one course to see an estimate.'; return; }
    const p = buildPlan(o); const lessons = p.weeks.reduce((s, w) => s + w.keys.length, 0);
    const end = addDays(o.start, p.weeks.length * 7 - 1);
    let msg = `<b>${lessons} lessons over ${p.weeks.length} weeks</b> — estimated finish <b>${fmt(end, { month: 'long', day: 'numeric', year: 'numeric' })}</b>.`;
    if (o.target) { const need = diffDays(end, o.target); msg += need > 0 ? ` <span class="status-missed">That's ${Math.ceil(need / 7)} week(s) after your target — add hours or start later in a course.</span>` : ` <span class="status-got">On track for your target.</span>`; }
    $('#estimate').innerHTML = msg;
  };
  form.addEventListener('input', est); form.addEventListener('change', e => {
    if (e.target.name === 'track') { const t = TRACKS.find(x => x.id === e.target.value); $$('input[name=c]', form).forEach(cb => { cb.checked = t ? t.courses.includes(cb.value) : false; }); }
    est();
  });
  if (old) old.courses.forEach(x => { const s = form.querySelector(`select[name="start-${x.id}"]`); if (s) s.value = x.start; });
  est();
};
function readPlanForm(f) {
  const fd = new FormData(f);
  const track = fd.get('track') || 'custom';
  const t = TRACKS.find(x => x.id === track);
  let ids = fd.getAll('c');
  if (t) ids = t.courses.filter(id => ids.includes(id)).concat(ids.filter(id => !t.courses.includes(id)));
  return { track, courses: ids.map(id => ({ id, start: fd.get('start-' + id) })), hours: +fd.get('hours') || 6, days: fd.getAll('day').map(Number), start: fd.get('start') || today(), target: fd.get('target') || '' };
}

function sortedItems(plan, wk) { return wk.items.map((it, i) => [it, i]).sort((a, b) => (dateFor(plan, wk.n, a[0].day) < dateFor(plan, wk.n, b[0].day) ? -1 : dateFor(plan, wk.n, a[0].day) > dateFor(plan, wk.n, b[0].day) ? 1 : a[1] - b[1])); }
function itemHTML(d, plan, wk, it, i, compact) {
  const done = itemDone(d, wk, i); const date = dateFor(plan, wk.n, it.day);
  let title = '', sub = '', link = '';
  if (it.t === 'lesson') { const l = LESSON[it.key]; if (!l) return ''; title = l.title; sub = BYID[l.course].title + ' · ' + l.unit + ' · lesson, worked example, practice and readings'; link = `#/lesson/${l.course}/${l.id}`; }
  else if (it.t === 'review') { title = 'Spaced review'; sub = 'Redo 2–3 practice problems from: ' + it.keys.map(k => LESSON[k] ? LESSON[k].title : '').filter(Boolean).join(' · '); link = '#/review'; }
  else { title = it.final ? 'Final cumulative checkpoint' : 'Mixed checkpoint'; sub = 'Mixed problems from everything you have completed — no hints about which method to use.'; link = '#/practice'; }
  const tag = { lesson: 'Lesson', review: 'Review', checkpoint: 'Checkpoint' }[it.t];
  return `<div class="week-item ${done ? 'done' : ''}">
    ${it.t === 'lesson' ? `<span class="check ${done ? 'done' : ''}" style="margin-top:2px">✓</span>` : `<input type="checkbox" class="tick" data-check="w${wk.n}-${i}" ${done ? 'checked' : ''} aria-label="Mark ${esc(title)} done">`}
    <div style="flex:1;min-width:0"><div class="tag">${tag} · ${hm(it.min)}</div><a href="${link}" style="font-weight:700;color:var(--text)">${esc(title)}</a>${compact ? '' : `<div class="small muted">${esc(sub)}</div>`}</div>
    <span class="day">${DAY[it.day]} ${fmt(date)}</span></div>`;
}

V.dashboard = function () {
  const u = currentUser(); if (!u) { location.hash = '#/login'; return; }
  const d = getData(); const plan = d.plan;
  const due = dueReviews(d).length; const up = upcomingReviews(d).length;
  const st = streak(d);
  const enrolledIds = [...new Set([].concat(plan ? plan.courses.map(x => x.id) : [], d.enrolled, COURSES.filter(c => courseProgress(c, d).done).map(c => c.id)))].filter(id => BYID[id]);
  const totalDone = Object.keys(d.progress).length;
  let planHTML = '';
  if (plan) {
    const ps = planStats(d, plan); const wk = plan.weeks[ps.cw - 1];
    const nextItem = plan.weeks.flatMap(w => w.items.filter(it => it.t === 'lesson')).find(it => !d.progress[it.key]);
    const nl = nextItem && LESSON[nextItem.key];
    const started = diffDays(today(), plan.start) >= 0;
    planHTML = `<div class="grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:26px" id="dg">
      <div class="raised pad"><div class="row between"><div><span class="eyebrow" style="margin:0">${started ? 'This week' : 'Starts ' + fmt(plan.start, { month: 'long', day: 'numeric' })}</span><h2 style="font-size:1.5rem">Week ${ps.cw} of ${plan.weeks.length}</h2></div><a class="btn btn-sm" href="#/plan">Full plan</a></div>
        <p class="small muted">${fmt(weekStart(plan, ps.cw), { month: 'long', day: 'numeric' })} – ${fmt(addDays(weekStart(plan, ps.cw), 6), { month: 'long', day: 'numeric' })} · about ${Math.round(wk.min / 60 * 10) / 10} hours</p>
        ${sortedItems(plan, wk).map(([it, i]) => itemHTML(d, plan, wk, it, i)).join('')}
        ${ps.behind ? `<div class="box box-warn" style="margin-top:16px"><div class="box-label">Behind schedule</div><div>${ps.behind} lesson(s) from earlier weeks aren't complete. Catch up, or <a href="#/plan/new">regenerate your plan</a> from where you are.</div></div>` : ''}
      </div>
      <div class="grid" style="gap:26px;align-content:start">
        <div class="raised pad row" style="gap:22px">${ring(ps.pct, 'of plan complete')}<div><b>Plan progress</b><div class="small muted">${ps.done} of ${ps.total} items</div><div class="small muted">Finish: ${fmt(ps.end, { month: 'short', day: 'numeric', year: 'numeric' })}</div>${plan.target ? `<div class="small ${diffDays(ps.end, plan.target) > 0 ? 'status-missed' : 'status-got'}">Target: ${fmt(plan.target, { month: 'short', day: 'numeric', year: 'numeric' })}</div>` : ''}</div></div>
        ${nl ? `<div class="raised pad"><span class="eyebrow">Continue learning</span><h3>${esc(nl.title)}</h3><p class="small muted">${esc(BYID[nl.course].title)} · ${esc(nl.unit)} · ~${nl.min} min</p><a class="btn btn-primary" href="#/lesson/${nl.course}/${nl.id}">Open lesson →</a></div>` : '<div class="raised pad"><h3>Every lesson in your plan is complete!</h3><p class="muted small">Take the final checkpoint, then build a new plan.</p></div>'}
      </div></div>`;
  } else {
    planHTML = `<div class="raised pad-lg center"><div class="icon-tile" style="margin:0 auto 16px">✦</div><h2>Let's build your plan</h2><p class="muted">Choose a goal and schedule; Lemma lays out every week for you, with review built in.</p><a class="btn btn-primary btn-lg" href="#/plan/new">Build my study plan</a></div>`;
  }
  setView(`<section class="section-sm"><div class="container">
    <div class="row between" style="margin:10px 0 26px"><div><span class="eyebrow">Dashboard</span><h1 style="font-size:clamp(1.8rem,3.5vw,2.6rem);margin:0">Hi, ${esc(u.name.split(' ')[0])}.</h1></div>
      <div class="row"><a class="btn" href="#/practice">Mixed practice</a><a class="btn ${due ? 'btn-primary' : ''}" href="#/review">Review${due ? ' (' + due + ')' : ''}</a></div></div>
    <div class="grid g4" style="margin-bottom:26px">
      <div class="raised pad-sm kpi center"><b>${st}</b><span>day streak</span></div>
      <div class="raised pad-sm kpi center"><b>${totalDone}</b><span>lessons completed</span></div>
      <div class="raised pad-sm kpi center"><b>${due}</b><span>reviews due today</span></div>
      <div class="raised pad-sm kpi center"><b>${up}</b><span>reviews scheduled</span></div>
    </div>
    ${planHTML}
    <h2 style="margin-top:44px">Your courses</h2>
    ${enrolledIds.length ? `<div class="grid g3">${enrolledIds.map(id => courseCard(BYID[id], d)).join('')}</div>` : '<div class="raised empty">You haven\'t started a course yet. <a href="#/courses">Browse the catalog</a>.</div>'}
  </div></section>`, 'Dashboard');
  if (window.innerWidth < 900) { const g = $('#dg'); if (g) g.style.gridTemplateColumns = '1fr'; }
};

V.plan = function () {
  const u = currentUser(); if (!u) { location.hash = '#/login'; return; }
  const d = getData(); const plan = d.plan; if (!plan) { location.hash = '#/plan/new'; return; }
  const ps = planStats(d, plan);
  const track = TRACKS.find(t => t.id === plan.track);
  setView(`<section class="section-sm"><div class="container narrow">
    <span class="eyebrow">My plan</span><h1 style="font-size:clamp(1.9rem,3.6vw,2.7rem)">${esc(track ? track.title : 'Custom plan')}</h1>
    <p class="muted">${plan.courses.map(x => BYID[x.id] ? BYID[x.id].title : '').join(' → ')}<br>${plan.hours} hours/week on ${plan.days.map(x => DAY[x]).join(', ')} · ${fmt(plan.start, { month: 'long', day: 'numeric', year: 'numeric' })} – ${fmt(ps.end, { month: 'long', day: 'numeric', year: 'numeric' })}</p>
    <div class="row" style="margin:18px 0 30px"><a class="btn btn-primary" href="#/plan/new">Edit & regenerate</a><button class="btn" data-act="print">Print plan</button><span class="small muted">${ps.pct}% complete</span></div>
    ${plan.weeks.map(wk => { const dn = wk.items.filter((_, i) => itemDone(d, wk, i)).length; return `<details class="acc" ${wk.n === ps.cw ? 'open' : ''} id="week-${wk.n}"><summary><span>Week ${wk.n}${wk.n === ps.cw ? ' · <span class="grad">current</span>' : ''}</span><span class="small faint" style="font-weight:500">${fmt(weekStart(plan, wk.n))} · ${dn}/${wk.items.length} done</span></summary><div class="acc-body">${sortedItems(plan, wk).map(([it, i]) => itemHTML(d, plan, wk, it, i)).join('')}</div></details>`; }).join('')}
  </div></section>`, 'My plan');
};

V.review = function () {
  const d = getData(); const keys = dueReviews(d); const up = upcomingReviews(d);
  setView(`<section class="section-sm"><div class="container narrow">
    <span class="eyebrow">Spaced review</span><h1 style="font-size:clamp(1.9rem,3.6vw,2.7rem)">Review queue</h1>
    <p class="muted">Problems you mark “missed” come back after 1 day, then 3, 7 and 14 days as you get them right. Three correct reviews in a row and a problem graduates.</p>
    ${keys.length ? keys.map((k, n) => { const pb = problemByKey(k); return problemHTML(k, pb.p, n + 1, { d, source: pb.lesson }); }).join('')
      : `<div class="raised empty"><div class="icon-tile" style="margin:0 auto 14px">✓</div><b>Nothing due today.</b><p class="small">${up.length ? up.length + ' problem(s) are scheduled for later — next on ' + fmt(up.map(k => d.practice[k].due).sort()[0], { month: 'long', day: 'numeric' }) + '.' : 'Miss a practice problem in any lesson and it will show up here when it is due.'}</p><a class="btn" href="#/practice">Try mixed practice instead</a></div>`}
  </div></section>`, 'Review');
};

V.practice = function (q) {
  const d = getData();
  let pool = []; const doneL = Object.keys(d.progress).map(k => LESSON[k]).filter(Boolean);
  doneL.forEach(l => l.practice.forEach((p, i) => pool.push(l.key + '#' + i)));
  const fromDone = pool.length >= 4;
  if (!fromDone) {
    const ids = d.plan ? d.plan.courses.map(x => x.id) : (d.enrolled.length ? d.enrolled : ['multivariable']);
    ids.forEach(id => { const c = BYID[id]; if (c) c.lessons.slice(0, 6).forEach(l => l.practice.forEach((p, i) => pool.push(l.key + '#' + i))); });
  }
  const set = shuffle([...new Set(pool)]).slice(0, 8);
  setView(`<section class="section-sm"><div class="container narrow">
    <span class="eyebrow">Interleaved practice</span><h1 style="font-size:clamp(1.9rem,3.6vw,2.7rem)">Mixed practice</h1>
    <p class="muted">Eight problems drawn at random ${fromDone ? 'from lessons you have completed' : 'from the opening lessons of your courses (complete a few lessons to practice your own material)'}. The source lesson is hidden until you reveal the answer — part of the skill is recognizing which method applies.</p>
    <div class="row" style="margin-bottom:24px"><button class="btn" data-act="reshuffle">↻ New set</button></div>
    ${set.map((k, n) => { const pb = problemByKey(k); return pb ? problemHTML(k, pb.p, n + 1, { d, source: pb.lesson }) : ''; }).join('')}
  </div></section>`, 'Mixed practice');
};

V.resources = function () {
  const R = LEMMA.resources; const types = ['All', ...new Set(R.map(r => r.type))];
  setView(`<section class="section"><div class="container">
    <span class="eyebrow">Library</span><h1>Free resources</h1>
    <p class="muted" style="max-width:46em">The best free textbooks, lecture courses, tools and problem sets for learning university mathematics. Lemma lessons link to these where they fit; this page collects them in one place.</p>
    <div class="row" style="gap:8px;margin:26px 0 30px" role="group" aria-label="Filter resources">${types.map(t => `<button class="chip" data-act="rtype" data-v="${esc(t)}" aria-pressed="${t === 'All'}">${esc(t)}</button>`).join('')}</div>
    <div id="rlist" class="grid g3"></div></div></section>`, 'Resources');
  const draw = t => { $('#rlist').innerHTML = R.filter(r => t === 'All' || r.type === t).map(r => `<a class="card" href="${esc(r.u)}" target="_blank" rel="noopener"><span class="res type" style="font-size:.72rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:var(--accent2)">${esc(r.type)}</span><h3 style="margin-top:6px">${esc(r.t)}</h3><p class="small muted" style="flex:1">${esc(r.d)}</p><div class="row" style="gap:6px">${r.tags.map(x => `<span class="badge">${esc(x)}</span>`).join('')}</div></a>`).join(''); };
  LEMMA._rdraw = draw; draw('All');
};

V.method = function () {
  setView(`<section class="section"><div class="container narrow">
    <span class="eyebrow">Study guide</span><h1>How to self-study math effectively</h1>
    <p class="lead muted" style="font-size:1.15rem">The short version: spend most of your time solving problems yourself, study worked solutions when a topic is new, and keep returning to old material. Reading and watching videos should be the smaller part.</p>
    <div class="raised pad-lg prose" style="margin-top:30px">${md(METHOD)}</div>
    <div class="row" style="margin-top:30px"><a class="btn btn-primary btn-lg" href="#/plan/new">Build a plan that does this for me</a><a class="btn btn-lg" href="#/resources">Free resources</a></div>
  </div></section>`, 'How to study math');
};
const METHOD = `#### 1. Choose one main source and do the exercises
Pick one main course or textbook with plenty of exercises and checkable answers. Without a teacher, answers are your feedback. Every Lemma lesson ends with practice problems and full answers for exactly this reason.

#### 2. New topic? Alternate worked examples and problems
For new material, study a fully worked solution, then solve a similar problem yourself. A meta-analysis of 55 experiments found worked examples had a medium average effect on mathematics performance. Cover the solution and attempt each step before you look. As you get better, examples help less — shift toward solving problems cold.

#### 3. Space your practice
Several shorter sessions beat one long one. A 2025 meta-analysis found a small-to-medium benefit of spacing for mathematics learning. Your Lemma plan schedules review of material from one and three weeks earlier.

#### 4. Mix problem types
When every problem in a set uses the same method, you never practice *choosing* the method. In a randomized trial with 54 seventh-grade classes, students who did mixed (interleaved) practice scored far higher on a later test than those who did blocked practice. Lemma's checkpoints and Mixed practice page do this for you. It isn't magic: a large year-long study found early gains that faded by the end of the year on average, with lower-achieving students benefiting most.

#### 5. Retrieve, then check
Try to recall or solve before you look anything up, and redo missed problems a few days later. The evidence that self-testing helps in math specifically is still thin, but it is the most honest way to find out what you actually know — and it feeds Lemma's review queue.

#### 6. Be careful with AI help
In an experiment with nearly 1,000 high-school math students, those given a standard chatbot did much better during practice but **17% worse** on an exam without it. A tutor-style version that gave hints instead of answers avoided the harm. Use AI for hints and for checking *your* work — not for solutions.

#### A sample week (6 hours)
- **Session start (10 min):** a few old problems from mixed topics.
- **New material (15–20 min):** read the lesson and the worked example.
- **Practice (20–30 min):** solve the problems with answers hidden.
- **Close (5 min):** note what you got wrong and why in your lesson notes.
- **Once a week:** a mixed checkpoint. If you can't solve most of it unaided, review before moving on.

#### Sources
- [IES Practice Guide: Organizing Instruction and Study to Improve Student Learning](https://ies.ed.gov/ncee/WWC/PracticeGuide/1)
- [Barbieri et al. (2023), A meta-analysis of the worked examples effect on mathematics performance](https://link.springer.com/article/10.1007/s10648-023-09745-1)
- [A meta-analytic review of spacing and retrieval practice for mathematics learning (2025)](https://eric.ed.gov/?id=EJ1478558)
- [Rohrer et al., A randomized controlled trial of interleaved mathematics practice](https://ies.ed.gov/ncee/wwc/Study/88770)
- [NBER working paper on desirable difficulties in classrooms](https://www.nber.org/papers/w31853)
- [Bastani et al., Generative AI without guardrails can harm learning (PNAS 2025)](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education/)`;

V.profile = function () {
  const u = currentUser(); if (!u) { location.hash = '#/login'; return; }
  const d = getData();
  setView(`<section class="section-sm"><div class="container narrow">
    <span class="eyebrow">Profile</span><h1 style="font-size:clamp(1.9rem,3.6vw,2.7rem)">${esc(u.name)}</h1><p class="muted">${esc(u.email)} · member since ${fmt(u.created, { month: 'long', year: 'numeric' })}</p>
    <div class="grid g2" style="margin-top:24px">
      <div class="raised pad"><h3>Your data</h3><p class="small muted">${Object.keys(d.progress).length} lessons completed · ${Object.keys(d.practice).length} problems attempted · ${Object.keys(d.notes).filter(k => d.notes[k]).length} notes</p>
        <p class="small muted">Everything is stored in this browser. Export a backup to move it to another device, then import it there after creating an account.</p>
        <div class="row"><button class="btn" data-act="export">Export backup</button><label class="btn" style="margin:0">Import backup<input type="file" accept="application/json" id="importer" class="hide"></label></div></div>
      <div class="raised pad"><h3>Settings</h3>
        <form data-form="rename" class="field"><label for="nm">Display name</label><div class="row" style="flex-wrap:nowrap"><input id="nm" name="name" value="${esc(u.name)}"><button class="btn" type="submit">Save</button></div></form>
        <div class="row"><button class="btn" data-act="logout">Log out</button><button class="btn btn-bad" data-act="reset">Reset progress</button><button class="btn btn-bad" data-act="delete-account">Delete account</button></div>
        <p class="tiny faint" style="margin-top:12px">Reset and delete ask you to type a word to confirm and cannot be undone.</p>
        <div id="confirm"></div></div>
    </div></div></section>`, 'Profile');
};

V.notfound = function () { setView(`<section class="section"><div class="container narrow center"><div class="raised pad-lg"><h1>Page not found</h1><p class="muted">That page doesn't exist — maybe a link was mistyped.</p><a class="btn btn-primary" href="#/">Go home</a> <a class="btn" href="#/courses">Browse courses</a></div></div></section>`, 'Not found'); };

/* ---------- router ---------- */
function route() {
  const h = decodeURIComponent((location.hash || '#/').slice(1));
  const [path, qs] = h.split('?');
  const q = {}; (qs || '').split('&').filter(Boolean).forEach(p => { const [k, v] = p.split('='); q[k] = v || ''; });
  const p = path.split('/').filter(Boolean);
  const nav = $('#nav'); if (nav) nav.classList.remove('open');
  try {
    switch (p[0]) {
      case undefined: return V.home();
      case 'courses': return V.courses(q);
      case 'course': return V.course(p[1]);
      case 'lesson': return V.lesson(p[1], p[2]);
      case 'login': return V.login();
      case 'signup': return V.signup();
      case 'plan': return p[1] === 'new' ? V.planNew(q) : V.plan();
      case 'dashboard': return V.dashboard();
      case 'review': return V.review();
      case 'practice': return V.practice(q);
      case 'resources': return V.resources();
      case 'method': return V.method();
      case 'tracks': return V.tracks();
      case 'faq': return V.faq();
      case 'profile': return V.profile();
      default: return V.notfound();
    }
  } catch (e) { console.error('[Lemma]', e); setView(`<div class="container section"><div class="raised pad"><h2>Something went wrong</h2><p class="muted">${esc(e.message)}</p><a class="btn" href="#/">Home</a></div></div>`, 'Error'); }
}

/* ---------- events ---------- */
function shareLink(url, title) {
  if (navigator.share) { navigator.share({ title, url }).catch(() => {}); return; }
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast('Link copied — paste it anywhere to share.'), () => toast(url));
  else toast(url);
}
const baseUrl = () => location.href.split('#')[0];
const ACT = {
  theme() { const t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem('lemma.theme', t); } catch (e) {} renderTop(); },
  menu() { $('#nav').classList.toggle('open'); },
  'share-site'(el, e) { e.preventDefault(); shareLink(baseUrl(), 'Lemma — free university mathematics'); },
  share(el) { const c = BYID[el.dataset.id]; shareLink(baseUrl() + '#/course/' + c.id, c.title + ' on Lemma'); },
  enroll(el) { const d = getData(); const id = el.dataset.id; if (d.enrolled.includes(id)) { d.enrolled = d.enrolled.filter(x => x !== id); toast('Removed from your courses.'); } else { d.enrolled.push(id); toast('Enrolled! It now appears on your dashboard.'); } saveData(d); route(); },
  'toggle-solution'(el) { const s = $('#solution'); const hidden = s.classList.toggle('hide'); el.textContent = hidden ? 'Show solution' : 'Hide solution'; },
  'show-answer'(el) { const box = el.closest('.problem'); $('.answer', box).classList.remove('hide'); el.remove(); },
  got(el) { const box = el.closest('.problem'); markPractice(box.dataset.k, true); $('.answer .row', box).innerHTML = '<span class="status-got">✓ Nice — recorded.</span>'; },
  missed(el) { const box = el.closest('.problem'); markPractice(box.dataset.k, false); $('.answer .row', box).innerHTML = '<span class="status-missed">↻ Added to your review queue — it returns tomorrow.</span>'; },
  complete(el) { const d = getData(); const k = el.dataset.k; if (d.progress[k]) { delete d.progress[k]; toast('Marked as not complete.'); } else { d.progress[k] = today(); touch(d); const l = LESSON[k]; if (l && !d.enrolled.includes(l.course)) d.enrolled.push(l.course); toast('Lesson complete — nice work!'); } saveData(d); route(); },
  area(el) { const c = LEMMA._catalog; c.st.area = el.dataset.v; $$('[data-act=area]').forEach(b => b.setAttribute('aria-pressed', b === el)); c.draw(); },
  len(el) { const c = LEMMA._catalog; c.st.len = el.dataset.v; $$('[data-act=len]').forEach(b => b.setAttribute('aria-pressed', b === el)); c.draw(); },
  rtype(el) { $$('[data-act=rtype]').forEach(b => b.setAttribute('aria-pressed', b === el)); LEMMA._rdraw(el.dataset.v); },
  reshuffle() { route(); },
  print() { window.print(); },
  logout() { logout(); toast('Logged out.'); location.hash = '#/'; },
  export() { const u = currentUser(); const blob = new Blob([JSON.stringify({ app: 'lemma', version: 1, exported: today(), name: u.name, email: u.email, data: getData() }, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'lemma-backup-' + today() + '.json'; document.body.appendChild(a); a.click(); a.remove(); toast('Backup downloaded.'); },
  reset() { confirmBox('RESET', 'This clears your progress, notes, plan and reviews. Type RESET to confirm.', () => { saveData(blankData()); toast('Progress reset.'); route(); }); },
  'delete-account'() { confirmBox('DELETE', 'This permanently deletes your account and data from this browser. Type DELETE to confirm.', () => { const e = currentEmail(); const u = users(); delete u[e]; store.set('lemma.users', u); store.del('lemma.data.' + e); logout(); toast('Account deleted.'); location.hash = '#/'; }); }
};
function confirmBox(word, msg, fn) {
  const c = $('#confirm'); c.innerHTML = `<div class="inset pad-sm" style="margin-top:16px"><p class="small"><b>${esc(msg)}</b></p><div class="row" style="flex-wrap:nowrap"><input id="cw" aria-label="Type ${word} to confirm"><button class="btn btn-bad" id="cgo">Confirm</button></div></div>`;
  $('#cgo').onclick = () => { if ($('#cw').value.trim() === word) fn(); else toast('Type ' + word + ' exactly to confirm.'); };
}
const FORMS = {
  async login(f) { const e = $('#err', f); e.textContent = ''; try { await login(f.email.value, f.pw.value); const after = store.get('lemma.after', null); store.del('lemma.after'); location.hash = after || '#/dashboard'; toast('Welcome back!'); } catch (x) { e.textContent = x.message; } },
  async signup(f) { const e = $('#err', f); e.textContent = ''; const b = $('button[type=submit]', f); b.disabled = true; try { await signup(f.name.value, f.email.value, f.pw.value); store.del('lemma.after'); toast('Account created — welcome to Lemma!'); location.hash = '#/plan/new'; } catch (x) { e.textContent = x.message; } b.disabled = false; },
  plan(f) { const o = readPlanForm(f); const e = $('#err'); if (!o.courses.length) { e.textContent = 'Choose at least one course.'; return; } if (!o.days.length) { e.textContent = 'Choose at least one study day.'; return; } const d = getData(); d.plan = buildPlan(o); d.checks = {}; o.courses.forEach(x => { if (!d.enrolled.includes(x.id)) d.enrolled.push(x.id); }); saveData(d); toast('Your plan is ready.'); location.hash = '#/dashboard'; },
  rename(f) { const n = f.name.value.trim(); if (!n) return; const u = users(); u[currentEmail()].name = n; store.set('lemma.users', u); toast('Name updated.'); route(); }
};
function bind() {
  document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (!el) return; const fn = ACT[el.dataset.act]; if (fn) fn(el, e); });
  document.addEventListener('submit', e => { const f = e.target; if (f.dataset && f.dataset.form && FORMS[f.dataset.form]) { e.preventDefault(); FORMS[f.dataset.form](f); } });
  document.addEventListener('change', e => {
    const t = e.target;
    if (t.dataset && t.dataset.check) { const d = getData(); if (t.checked) { d.checks[t.dataset.check] = today(); touch(d); } else delete d.checks[t.dataset.check]; saveData(d); t.closest('.week-item').classList.toggle('done', t.checked); }
    if (t.id === 'importer' && t.files[0]) { const r = new FileReader(); r.onload = () => { try { const j = JSON.parse(r.result); if (j.app !== 'lemma' || !j.data) throw 0; const d = getData(); const x = j.data; ['progress', 'practice', 'notes', 'checks', 'activity'].forEach(k => Object.assign(d[k], x[k] || {})); d.enrolled = [...new Set(d.enrolled.concat(x.enrolled || []))]; if (x.plan && !d.plan) d.plan = x.plan; saveData(d); toast('Backup imported.'); route(); } catch (err) { toast('That file is not a Lemma backup.'); } }; r.readAsText(t.files[0]); }
  });
  let nt; document.addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.note) { clearTimeout(nt); nt = setTimeout(() => { const d = getData(); d.notes[t.dataset.note] = t.value; saveData(d); }, 400); } });
  window.addEventListener('hashchange', route);
}

function start() {
  initCourses();
  bind();
  route();
}
LEMMA.debug = { parseCourse, md, buildPlan, get courses() { return COURSES; } };
if (document.readyState === 'complete') start(); else document.addEventListener('DOMContentLoaded', start);
})();
