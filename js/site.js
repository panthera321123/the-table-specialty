{
const $ = i => document.getElementById(i), A = (s, r = document) => [...r.querySelectorAll(s)];
const DAY = 864e5, KEY = 'the-table-2', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;

/* ---------- saved on this device ---------- */
const fresh = () => ({ l: 0, cart: {}, memo: {}, req: [], g: 2, d: 0, t: 0, occ: '', eat: 0, cafe: { mode: 'open', day: 0, late: 840, sold: {}, price: {}, link: '' } });
let S = fresh();
const load = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) S = { ...fresh(), ...x, cafe: { ...fresh().cafe, ...x.cafe } } } catch {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} };
load();

const T = (a, b) => S.l ? b : a;
const wa = (t, to = CAFE_WA) => `https://wa.me/${to}?text=` + encodeURIComponent(t);
const go = u => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove() };
let tt; const toast = t => { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 2400) };

/* ---------- menu ---------- */
const IT = {}; MENU.forEach(c => c.items.forEach(([id, en, ms, e, m, x]) => IT[id] = { id, cat: c.id, en, ms: ms || en, e, m, ...x }));
const nm = i => T(i.en, i.ms), price = i => +S.cafe.price[i.id] || i.p || 0, sold = i => !!S.cafe.sold[i.id];
const rm = n => 'RM' + (n % 1 ? n.toFixed(2) : n);
const items = () => Object.entries(S.cart).filter(([k, n]) => IT[k] && n > 0).map(([k, n]) => [IT[k], n]);
const count = () => items().reduce((a, [, n]) => a + n, 0);

/* ---------- Malaysia time, whatever the phone is set to ---------- */
const myt = () => { const t = new Date(Date.now() + 288e5); return { d: Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate()), m: t.getUTCHours() * 60 + t.getUTCMinutes() } };
const iso = d => new Date(d).toISOString().slice(0, 10), wd = d => new Date(d).getUTCDay();
const fd = (d, o) => new Date(d).toLocaleDateString(T('en-GB', 'ms-MY'), { timeZone: 'UTC', ...o }), long = d => fd(d, { weekday: 'long', day: 'numeric', month: 'long' });
const fm = m => { const h = m / 60 | 0, x = h > 12 ? h - 12 : h, n = String(m % 60).padStart(2, '0'); return S.l ? `${x}.${n} ${h < 13 ? 'tgh hari' : h < 19 ? 'petang' : 'malam'}` : `${x}:${n} pm` };
const hr = m => m == 720 ? T('12 pm', '12 tengah hari') : m % 60 ? fm(m) : T(`${m / 60 - 12} pm`, `${m / 60 - 12} ${m < 1140 ? 'petang' : 'malam'}`);
const ram = d => iso(d) >= RAMADAN[0] && iso(d) <= RAMADAN[1];
const mode = () => S.cafe.day == myt().d ? S.cafe.mode : 'open';
const first = d => { const base = wd(d) == 5 ? HOURS.friday : HOURS.open; return d == myt().d && mode() == 'late' ? Math.max(base, S.cafe.late) : base };
const shut = d => wd(d) == HOURS.rest || (d == myt().d && mode() == 'closed');
const times = d => { const n = myt(); if (shut(d)) return []; const all = ram(d) ? [1110, 1140, 1230, 1260] : Array.from({ length: (HOURS.lastTable - HOURS.open) / 30 + 1 }, (_, i) => HOURS.open + i * 30); return all.filter(m => m >= first(d) && (d > n.d || m > n.m + 30)) };

function now() {
  const n = myt(), e = $('now'), s = e.lastElementChild, on = !shut(n.d) && n.m >= first(n.d) && n.m < HOURS.close;
  e.classList.toggle('y', on && n.m < HOURS.lastCall); e.classList.toggle('x', mode() == 'closed');
  if (on) s.textContent = n.m >= HOURS.lastCall ? T('Last call has passed', 'Pesanan terakhir tamat') : T('Open now', 'Buka sekarang');
  else { let d = n.d; if (shut(d) || n.m >= first(d)) do d += DAY; while (shut(d)); const k = (d - n.d) / DAY; s.textContent = T('Opens ', 'Buka ') + (k == 0 ? '' : k == 1 ? T('tomorrow ', 'esok ') : fd(d, { weekday: 'short' }) + ' ') + hr(first(d)) }
  const m = mode(); $('notice').hidden = m == 'open'; if (m != 'open') $('notice').textContent = m == 'closed' ? T('We are closed today. See you soon!', 'Kami tutup hari ini. Jumpa lagi!') : T(`Today we open at ${hr(S.cafe.late)}.`, `Hari ini kami buka jam ${hr(S.cafe.late)}.`);
}

/* ---------- walk in through the door ---------- */
const HOLE = [[236, 106], [637, 118], [640, 880], [450, 902], [284, 926], [284, 772], [236, 772], [236, 560], [243, 520], [259, 516], [260, 500], [252, 478], [236, 472]];
const DR = { x: .41345, y: .2315, w: .40778, h: .47895 }, AR = 1447 / 1540;
let walkReady = 0, W = {}, p0 = null;
function walkInit() {
  if (still) { document.documentElement.classList.add('still'); return }
  const m = innerWidth <= 860 ? '-m' : '', src = { shop: 'shop' + m, door: 'door', l: 'leaf-l', r: 'leaf-r', in: 'feast' + m };
  Promise.all(Object.entries(src).map(([k, f]) => new Promise((ok, no) => { const i = new Image(); i.onload = () => (window.createImageBitmap ? createImageBitmap(i) : Promise.resolve(i)).catch(() => i).then(b => { W[k] = b; ok() }); i.onerror = no; i.src = `img/${f}.webp` }))).then(() => { walkReady = 1; $('stage').classList.add('live'); walk() }).catch(() => document.documentElement.classList.add('still'));
}
const io = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
// draw only the part of a photo that is on screen: much lighter when zoomed in
function part(c, im, x, y, w, h, vw, vh) {
  const kx = im.width / w, ky = im.height / h, a = Math.max(0, -x), b = Math.max(0, -y), r = Math.min(w, vw - x), d = Math.min(h, vh - y);
  if (r > a && d > b) c.drawImage(im, a * kx, b * ky, (r - a) * kx, (d - b) * ky, x + a, y + b, r - a, d - b);
}
function leaf(c, im, x, y, w, h, left, th, cy) { // a glass door on its hinge, drawn in strips so it keeps its perspective
  const N = 30, D = w * 2.4, hx = left ? x : x + w, k = im.width / N; let px = null;
  const at = t => { const s = D / (D + t * w * Math.sin(th)); return [hx + (left ? 1 : -1) * t * w * Math.cos(th) * s, s] };
  for (let i = 0; i < N; i++) { const a = at(i / N), b = at((i + 1) / N), s = (a[1] + b[1]) / 2, x0 = Math.min(a[0], b[0]), ww = Math.abs(b[0] - a[0]); if (ww < .2) continue; const sx = left ? i * k : im.width - (i + 1) * k; c.drawImage(im, sx, 0, k, im.height, x0 - .4, cy + (y - cy) * s, ww + .8, h * s) }
}
function walk() {
  const st = $('stage'), tr = $('walk'); if ($('home').hidden) return; if (still) { st.style.setProperty('--ph', $('panel').offsetHeight + 'px'); return }
  const vw = st.clientWidth, vh = st.clientHeight, hh = st.offsetTop, r = tr.getBoundingClientRect(), top = parseFloat(getComputedStyle(st).top) || 0;
  if (r.bottom < 0 || (walkReady && p0 === r.top + vw * 1e-4 + vh * 1e-7)) return; p0 = walkReady ? r.top + vw * 1e-4 + vh * 1e-7 : null; const p = clamp((top - r.top) / Math.max(1, tr.offsetHeight - vh)), wide = innerWidth > 860;
  const ph = $('panel').offsetHeight, move = (x, y, gone) => { $('panel').style.transform = `translate(${x}px,${y}px)`; $('panel').style.visibility = gone ? 'hidden' : '' }; st.style.setProperty('--ph', ph + 'px');
  const ins = clamp((p - .74) / .14); $('inside').style.opacity = ins;
  if (!walkReady) { const o = io(clamp(p / .3)); wide ? move(-o * vw * .42, 0, o >= 1) : move(0, o * ph, o >= 1); return }
  const q = Math.min(devicePixelRatio || 1, wide ? 1.25 : 2), cv = $('cv'), c = cv.getContext('2d'); if (cv.width != Math.round(vw * q) || cv.height != Math.round(vh * q)) { cv.width = Math.round(vw * q); cv.height = Math.round(vh * q) }
  c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, vw, vh);
  const R = wide ? [vw * .42, 0, vw * .58, vh] : [0, 0, vw, vh - ph];
  const S0 = Math.max(R[2], R[3] * AR), v0 = wide ? .5 : .36, S1 = Math.max(vw / .1756, vh / .3363) * 1.16;
  const z = io(clamp(p / .8)), w = S0 * (S1 / S0) ** z, h = w / AR, ud = .6038, vd = .4377, H0 = S0 / AR;
  const oy0 = clamp(R[3] / 2 - v0 * H0, R[3] - H0, 0), ox0 = Math.max(R[0] + (R[2] - S0) * .5, vw - S0), k = 1 - (1 - z) ** 1.6;
  let x = mix(ox0 + ud * S0, vw / 2, k) - ud * w, y = mix(oy0 + vd * H0, vh / 2, k) - vd * h; x = Math.max(x, vw - w); y = Math.min(y, 0); if (wide) y = Math.max(y, vh - h); else x = Math.min(x, 0);
  const dy = y + vd * h; // the red panel is pushed away by the photo's own edge
  if (wide) { const g = clamp(R[0] + x - ox0, 0, R[0]); move(g - R[0], 0, g <= 0) } else { const g = clamp(R[3] + y + h - oy0 - H0, R[3], vh); move(0, g - R[3], g >= vh) }
  c.save(); c.beginPath(); c.rect(0, 0, vw, vh); c.clip();
  const op = io(clamp((p - .4) / .42));
  const X = x + w * DR.x, Y = y + h * DR.y, u = w * DR.w / 938, uy = h * DR.h / 1173;
  if (z < 1) { const inDoor = X + 62 * u < 0 && Y + 62 * uy < 0 && X + 876 * u > vw && Y + 1111 * uy > vh; if (!inDoor) part(c, W.shop, x, y, w, h, vw, vh); if (w > 900) part(c, W.door, X, Y, 938 * u, 1173 * uy, vw, vh); c.beginPath(); HOLE.forEach(([a, d], i) => c[i ? 'lineTo' : 'moveTo'](X + a * u, Y + d * uy)); c.closePath(); c.clip() }
  if (op > 0) { const f = W.in, sc = mix(1.22, 1, io(clamp((p - .4) / .6))), m = Math.max(vw / f.width, vh / f.height) * sc, fw = f.width * m, fh = f.height * m; part(c, f, (vw - fw) * (wide ? .5 : .62), (vh - fh) * .62, fw, fh, vw, vh); c.fillStyle = `rgba(16,12,9,${.78 * (1 - op)})`; c.fillRect(0, 0, vw, vh) }
  if (z < 1) {
    const th = op * 1.72; if (th < 1.56) { leaf(c, W.l, X + 232 * u, Y + 100 * uy, 220 * u, 832 * uy, 1, th, dy); leaf(c, W.r, X + 440 * u, Y + 100 * uy, 204 * u, 832 * uy, 0, th, dy) }
  }
  c.restore();
}

/* ---------- four big plates ---------- */
let star = 0;
function stars() {
  $('reel').innerHTML = STARS.map((s, i) => { const t = T(s.en, s.ms), p = s.add.length > 1; return `<article class="star" data-i="${i}" style="color:${s.fg}"><div><h3>${t[0]}</h3><p>${t[1]}</p><div class="acts"><button class="btn w" data-add="${s.add}">${p ? T('Add both to my table', 'Tambah kedua-duanya') : T('Add to my table', 'Tambah ke meja saya')}</button></div></div><img ${i ? 'loading="lazy"' : ''} src="img/${s.img}.webp" width="900" height="1138" alt="${t[0]}"></article>` }).join('');
  $('plates').innerHTML = STARS.map((s, i) => `<button class="plate" data-i="${i}" aria-label="${T(s.en, s.ms)[0]}" aria-pressed="false"><img src="img/d-${s.img == 'cake' ? 'cheesecake' : s.img == 'rose' ? 'rosecake' : s.img}.webp" width="62" height="62" alt=""></button>`).join('');
  pick(star, 1);
}
function pick(i, jump) { star = i; const s = STARS[i], e = $('stars'); e.style.setProperty('--sb', s.bg); e.style.setProperty('--sf', s.fg); A('.plate').forEach((b, k) => b.setAttribute('aria-pressed', k == i)); if (jump != null) $('reel').scrollTo({ left: i * $('reel').clientWidth, behavior: jump || still ? 'instant' : 'smooth' }) }
$('reel').addEventListener('scroll', () => { const i = Math.round($('reel').scrollLeft / $('reel').clientWidth); if (i != star && STARS[i]) pick(i) }, { passive: true });
$('plates').onclick = e => { const b = e.target.closest('button'); if (b) { const i = +b.dataset.i; $('reel').scrollTo({ left: i * $('reel').clientWidth, behavior: still ? 'instant' : 'smooth' }) } };

/* ---------- the coffee table book ---------- */
let leafs = [], at = 0, one = 0;
const face = (p, back) => { if (!p) return `<div class="fc ${back ? 'b' : ''}"></div>`; const t = T(p.en, p.ms), w = t && `<div class="wd">${p.n ? `<b>${Array.isArray(p.n) ? T(...p.n) : p.n}</b>` : ''}<h3>${t[0]}</h3><p>${t[1]}</p>${p.book ? `<a class="btn w" href="#book">${T('Book a table', 'Tempah meja')}</a>` : ''}</div>`; return `<div class="fc ${back ? 'b' : ''} ${p.dark ? 'dark' : ''} ${p.red ? 'red' : ''} ${p.cover && !p.red ? 'cov' : ''}">${p.img ? `<img loading="lazy" draggable="false" src="img/${p.img}.webp" width="900" height="1138" alt="${p.alt ? T(...p.alt) : ''}">` : ''}${w || ''}</div>` };
function book() {
  one = innerWidth <= 860; const L = one ? BOOK.map(p => [p]) : Array.from({ length: BOOK.length / 2 }, (_, i) => [BOOK[i * 2], BOOK[i * 2 + 1]]);
  $('bk').innerHTML = L.map(l => `<div class="lf">${face(l[0])}${face(l[1], 1)}</div>`).join(''); leafs = A('.lf', $('bk')); at = clamp(at, 0, max()); turn(at, 1);
}
const max = () => one ? leafs.length - 1 : leafs.length;
function turn(n, quiet) {
  const was = at; at = clamp(n, 0, max());
  leafs.forEach((f, i) => { const over = i < at; f.style.transform = over ? 'rotateY(-180deg)' : ''; const mv = !quiet && ((i >= was && i < at) || (i >= at && i < was)); f.style.zIndex = mv ? 50 : over ? i : leafs.length - i; if (mv) setTimeout(() => f.style.zIndex = i < at ? i : leafs.length - i, 860); const live = one ? i == at : i == at || i == at - 1; A('a', f).forEach(a => a.tabIndex = live ? 0 : -1) });
  $('bk').classList.toggle('shut', !one && at == 0); $('bk').classList.toggle('done', !one && at == max());
  $('bprev').disabled = at == 0; $('bnext').disabled = at == max(); $('bpos').textContent = `${at + 1} / ${max() + 1}`;
}
$('bprev').onclick = () => turn(at - 1); $('bnext').onclick = () => turn(at + 1);
$('bk').onkeydown = e => { if (e.key == 'ArrowRight') turn(at + 1); if (e.key == 'ArrowLeft') turn(at - 1) };
{ let sx = null, sy, dg, tm, lf, dir;
  const bk = $('bk');
  bk.onpointerdown = e => { if (e.target.closest('a')) return; sx = e.clientX; sy = e.clientY; dg = 0; lf = null; tm = Date.now() };
  addEventListener('pointermove', e => { if (sx == null) return; const d = e.clientX - sx; if (!dg && Math.abs(d) < 8) return; if (!dg) { dg = 1; dir = d < 0 ? 1 : -1; lf = dir > 0 ? (at < max() ? leafs[at] : null) : (at > 0 ? leafs[at - 1] : null); if (lf) { lf.style.transition = 'none'; lf.style.zIndex = 60 } } if (lf && !still) { const k = clamp(Math.abs(d) / (bk.clientWidth * (one ? .9 : .8))) * (Math.sign(d) == -dir ? 1 : 0); lf.style.transform = `rotateY(${dir > 0 ? -180 * k : -180 + 180 * k}deg)` } });
  const end = e => { if (sx == null) return; const d = e.clientX - sx, r = bk.getBoundingClientRect(); sx = null; if (lf) { lf.style.transition = ''; lf.offsetWidth }
    if (dg) turn(at + (Math.abs(d) > 46 && Math.sign(d) == -dir ? dir : 0)); else if (Date.now() - tm < 500 && Math.abs(e.clientY - sy) < 10) turn(at + (e.clientX > r.left + r.width * (one ? .3 : .5) ? 1 : -1)) };
  addEventListener('pointerup', end); addEventListener('pointercancel', e => { if (sx == null) return; sx = null; if (lf) lf.style.transition = ''; turn(at) }) }

/* ---------- reviews ---------- */
const revs = () => $('rv').innerHTML = REVIEWS.map(r => `<li><span class="st5" role="img" aria-label="${T('5 out of 5 stars', '5 daripada 5 bintang')}">★★★★★</span><p>“${r[2]}”</p><b>${r[0]}</b><span class="f">${r[1] == 1 ? T('A month ago', 'Sebulan lalu') : r[1] + T(' months ago', ' bulan lalu')}, <a href="https://maps.google.com/maps?cid=${r[3]}" target="_blank" rel="noopener">${T('on Google', 'di Google')}</a></span></li>`).join('');

/* ---------- the menu ---------- */
const plus = i => { const n = S.cart[i.id] || 0; return `<button class="pl ${n ? 'on' : ''}" data-add="${i.id}" ${sold(i) ? 'disabled' : ''} aria-label="${T('Add', 'Tambah')} ${esc(nm(i))}${n ? ', ' + n + T(' on your table', ' di meja anda') : ''}">${n || '+'}</button>` };
const pr = i => sold(i) ? `<span class="price">${T('Sold out today', 'Habis hari ini')}</span>` : price(i) ? `<span class="price">${rm(price(i))}</span>` : '';
function menu() {
  $('tabs').innerHTML = MENU.map(c => `<button data-c="${c.id}">${T(c.en, c.ms)}</button>`).join('');
  $('mlist').innerHTML = MENU.map(c => { const I = c.items.map(x => IT[x[0]]), all = I.filter(i => i.i), side = all.length && all.length < 3, ph = c.pic ? [] : all, no = I.filter(i => !ph.includes(i));
    return `<section id="m-${c.id}" class="${side ? 'side2' : ''} n${ph.length}"><h2>${T(c.en, c.ms)}</h2>${c.pic ? `<img class="cpic" loading="lazy" src="img/${c.pic}.webp" width="900" height="933" alt="${T(...c.alt)}">` : ''}${ph.length ? `<div class="cards">${ph.map(i => `<article class="card ${sold(i) ? 'sold' : ''}"><button class="ph" data-item="${i.id}" aria-label="${esc(nm(i))}"><img loading="lazy" src="img/d-${i.i}.webp" width="520" height="520" alt=""></button>${sold(i) ? `<span class="tagn">${T('Sold out', 'Habis')}</span>` : i.n ? `<span class="tagn">${T('New', 'Baharu')}</span>` : ''}${plus(i)}<h3>${nm(i)}</h3><p>${T(i.e, i.m)}</p>${pr(i)}</article>`).join('')}</div>` : ''}${no.length ? `<div class="rows">${no.map(i => `<div class="row ${sold(i) ? 'sold' : ''}">${i.i ? `<img loading="lazy" src="img/d-${i.i}.webp" width="60" height="60" alt="">` : ''}<div><h3>${nm(i)}</h3><p>${T(i.e, i.m)}</p></div>${pr(i)}${plus(i)}</div>`).join('')}</div>` : ''}</section>` }).join('');
  spy();
}
function spy() { if ($('menu').hidden) return; const y = innerHeight * .4; let c = MENU[0].id; A('#mlist section').forEach(s => { if (s.getBoundingClientRect().top < y) c = s.id.slice(2) }); A('#tabs button').forEach(b => { const on = b.dataset.c == c, was = b.hasAttribute('aria-current'); if (on && !was) { b.setAttribute('aria-current', 'true'); $('tabs').scrollTo({ left: b.offsetLeft - 20, behavior: still ? 'instant' : 'smooth' }) } else if (!on) b.removeAttribute('aria-current') }) }
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) $('m-' + b.dataset.c).scrollIntoView({ behavior: still ? 'instant' : 'smooth' }) };
function add(id, n = 1) { if (sold(IT[id])) return toast(T('Sold out today, sorry.', 'Maaf, habis hari ini.')); S.cart[id] = clamp((S.cart[id] || 0) + n, 0, 20); if (!S.cart[id]) { delete S.cart[id]; delete S.memo[id] } last = n > 0 ? id : ''; changed() }
let last = '';
function changed() { save(); A('.pl').forEach(b => { const i = IT[b.dataset.add]; if (i) b.outerHTML = plus(i) }); tray(); if ($('order').open) order(); slab() }
function tray() { const n = count(); $('tray').hidden = !n || !$('cafe').hidden || (!$('book').hidden && !!S.eat); $('trayn').textContent = n; $('tray').classList.remove('bump'); $('tray').offsetWidth; if (n) $('tray').classList.add('bump') }

/* the table that sets itself, with the real dishes */
function table(g, tag, fall) {
  const P = items().flatMap(([i, n]) => [[i, n]]), a = Math.ceil(g / 2), seat = n => '<i></i>'.repeat(Math.min(n, 10));
  const empty = Math.max(0, Math.min(g, 12) - items().filter(([i]) => !i.d).reduce((s, [, n]) => s + n, 0));
  return `<div class="tt">${g ? `<div class="seats n">${seat(a)}</div><div class="seats s">${seat(g - a)}</div>` : ''}<div class="top2 ${tag ? 'tg' : ''}">${P.map(([i, n]) => `<div class="dishp ${i.d ? 'dr' : ''} ${i.id == fall ? 'drop' : ''}">${i.i ? `<img src="img/d-${i.i}.webp" alt="">` : esc(nm(i))}${n > 1 ? `<b>${n}</b>` : ''}</div>`).join('')}${g ? '<div class="dishp e"></div>'.repeat(empty) : ''}${tag ? `<span class="card2">${tag}</span>` : ''}</div></div>`;
}

/* a closer look at one dish */
function item(id) {
  const i = IT[id], d = $('item'); let n = 1; d.classList.add('item');
  d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><img src="img/${i.i == 'nero' || i.i == 'lamb' || i.i == 'tomyum' || i.i == 'butter' ? i.i : 'd-' + i.i}.webp" width="900" height="900" alt="${esc(nm(i))}"><div class="ib"><h2>${nm(i)}</h2><p>${T(i.e, i.m)}</p><p class="price">${price(i) ? rm(price(i)) : T('Ask us for the price', 'Tanya kami harganya')}</p>${sold(i) ? `<p><b>${T('Sold out today', 'Habis hari ini')}</b></p>` : `<label>${T('A note for the kitchen (optional)', 'Nota untuk dapur (pilihan)')}<input id="im" maxlength="80" value="${esc(S.memo[id] || '')}" placeholder="${i.d ? T('Less sweet, less ice', 'Kurang manis, kurang ais') : T('Less spicy, sauce on the side', 'Kurang pedas, sos asing')}"></label><div class="ibf"><div class="stp m"><button data-n="-1" aria-label="${T('Fewer', 'Kurang')}">−</button><output>1</output><button data-n="1" aria-label="${T('More', 'Lagi')}">+</button></div><button class="btn" id="ia">${T('Add to my table', 'Tambah ke meja saya')}</button></div>`}</div>`;
  d.onclick = e => { const b = e.target.closest('button'); if (e.target == d || b?.hasAttribute('data-x')) return d.close(); if (b?.dataset.n) { n = clamp(n + +b.dataset.n, 1, 20); d.querySelector('output').textContent = n } if (b?.id == 'ia') { const v = $('im').value.trim(); if (v) S.memo[id] = v; else delete S.memo[id]; add(id, n); d.close(); toast(nm(i) + T(' is on your table.', ' ada di meja anda.')) } };
  d.showModal();
}

/* the order */
let how = 'pick', pd = 0, pt = 0, on = '', oo = '';
const total = () => { let s = 0, un = 0; items().forEach(([i, n]) => price(i) ? s += price(i) * n : un += n); return [s, un] };
const list = () => items().map(([i, n]) => `${n} × ${nm(i)}${price(i) ? ' (' + rm(price(i) * n) + ')' : ''}${S.memo[i.id] ? '\n    ' + S.memo[i.id] : ''}`).join('\n');
const totLine = () => { const [s, un] = total(); return s && !un ? rm(s) : s ? rm(s) + T(' + items the café will price', ' + item yang akan dihargakan oleh kafe') : T('The café will confirm it', 'Kafe akan mengesahkannya') };
const mark = () => T('(Sent from the Panthera demo website)', '(Dihantar dari laman demo Panthera)');
const pickTimes = d => { const n = myt(); if (shut(d) || ram(d)) return []; const r = []; for (let m = first(d) + 30; m <= HOURS.lastCall; m += 30) if (d > n.d || m >= n.m + 30) r.push(m); return r };
const orderText = () => [T("Hi The Table! I'd like to order for pick-up.", 'Hai The Table! Saya ingin memesan untuk diambil.'), T('Name', 'Nama') + ': ' + (on || '…'), T('Pick up', 'Ambil') + ': ' + long(pd) + ', ' + (pt ? fm(pt) : '…'), '', list(), '', T('Total', 'Jumlah') + ': ' + totLine(), oo && T('Note', 'Nota') + ': ' + oo, mark()].filter(x => x !== '' || 1).filter(x => x !== false && x != null).join('\n').replace(/\n{3,}/g, '\n\n');
function order(first1) {
  const d = $('order'), I = items(), top = d.scrollTop; if (!I.length) { if (d.open) d.close(); return }
  const n = myt(), days = Array.from({ length: 8 }, (_, k) => n.d + k * DAY).filter(x => pickTimes(x).length); if (!days.includes(pd)) pd = days[0]; const ts = pickTimes(pd); if (!ts.includes(pt)) pt = ts[0];
  const mate = I.map(([i]) => i.w).find(w => w && !S.cart[w] && !sold(IT[w])), link = S.cafe.link;
  d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><div class="ob"><h2>${T('Your table', 'Meja anda')}</h2>${table(0, '', last)}<ul class="ol">${I.map(([i, q]) => `<li><div><b>${nm(i)}</b><small>${price(i) ? rm(price(i) * q) : T('Price to be confirmed', 'Harga akan disahkan')}${S.memo[i.id] ? ', ' + esc(S.memo[i.id]) : ''}</small></div><div class="stp m"><button data-q="${i.id}" data-n="-1" aria-label="${T('One less', 'Kurang satu')} ${esc(nm(i))}">−</button><output>${q}</output><button data-q="${i.id}" data-n="1" aria-label="${T('One more', 'Tambah satu')} ${esc(nm(i))}">+</button></div></li>`).join('')}</ul>${mate ? `<div class="pair"><img src="img/d-${IT[mate].i || 'brownie'}.webp" width="52" height="52" alt=""><span>${T('Goes well with ', 'Sedap bersama ')}${nm(IT[mate])}</span><button class="btn s" data-add="${mate}">${T('Add', 'Tambah')}</button></div>` : ''}<p class="tot"><span>${T('Total', 'Jumlah')}</span><span style="text-align:right">${totLine()}</span></p>
  <div class="seg" role="group"><button data-h="pick" aria-pressed="${how == 'pick'}">${T('Pick up', 'Ambil sendiri')}</button><button data-h="eat" aria-pressed="${how == 'eat'}">${T('Eat in', 'Makan di kafe')}</button></div>
  ${how == 'eat' ? `<p>${T('Book a table and these dishes go in the same message, so the kitchen knows before you arrive.', 'Tempah meja dan hidangan ini dihantar dalam mesej yang sama, supaya dapur tahu sebelum anda tiba.')}</p><div class="acts"><button class="btn full" id="oeat">${T('Choose a day and time', 'Pilih hari dan masa')}</button></div>`
  : link ? `<p>${T("Orders are handled on the café's own ordering page.", 'Pesanan diuruskan di halaman pesanan kafe sendiri.')}</p><div class="acts"><a class="btn full" href="${esc(link)}" target="_blank" rel="noopener">${T('Continue to ordering', 'Teruskan ke halaman pesanan')}</a></div>`
  : `<div class="pk"><label>${T('Day', 'Hari')}<select id="opd">${days.map(x => `<option value="${x}" ${x == pd ? 'selected' : ''}>${x == n.d ? T('Today', 'Hari ini') : fd(x, { weekday: 'short', day: 'numeric', month: 'short' })}</option>`).join('')}</select></label><label>${T('Time', 'Masa')}<select id="opt">${ts.map(x => `<option value="${x}" ${x == pt ? 'selected' : ''}>${fm(x)}</option>`).join('')}</select></label></div><label>${T('Name', 'Nama')}<input id="on" autocomplete="name" maxlength="60" value="${esc(on)}"></label><label>${T('Anything else? (optional)', 'Ada lagi? (pilihan)')}<input id="oo" maxlength="160" value="${esc(oo)}"></label><details class="msg"><summary>${T('See your WhatsApp message', 'Lihat mesej WhatsApp anda')}</summary><p id="osum"></p></details><p class="err" id="oerr" role="alert"></p><button class="btn full" id="osend">${T('Send it on WhatsApp', 'Hantar di WhatsApp')}</button>`}</div>`;
  if ($('osum')) $('osum').textContent = orderText(); if (!d.open) d.showModal(); else d.scrollTop = top; last = '';
}
$('order').addEventListener('input', e => { if (e.target.id == 'on') on = e.target.value.trim(); if (e.target.id == 'oo') oo = e.target.value.trim(); if ($('osum')) $('osum').textContent = orderText() });
$('order').addEventListener('change', e => { if (e.target.id == 'opd') { pd = +e.target.value; order() } if (e.target.id == 'opt') { pt = +e.target.value; $('osum').textContent = orderText() } });
$('order').onclick = e => { const b = e.target.closest('button'); if (e.target == $('order')) return $('order').close(); if (!b) return;
  if (b.hasAttribute('data-x')) $('order').close(); else if (b.dataset.q) add(b.dataset.q, +b.dataset.n); else if (b.dataset.h) { how = b.dataset.h; order() }
  else if (b.id == 'oeat') { $('order').close(); S.eat = 1; save(); location.hash = 'book'; slab() }
  else if (b.id == 'osend') { if (!on) { $('oerr').textContent = T('Please add your name.', 'Sila isi nama anda.'); $('on').setAttribute('aria-invalid', 'true'); $('on').focus(); return } go(wa(orderText())); log({ k: 'order', name: on, d: pd, t: pt, text: list(), tot: totLine(), note: oo }); S.cart = {}; S.memo = {}; save(); $('order').close(); menu(); tray(); slab(); toast(T('Order ready in WhatsApp. Press send there.', 'Pesanan sedia di WhatsApp. Tekan hantar di sana.')) } };
$('tray').onclick = () => order();
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b && !b.closest('.star')) return add(b.dataset.add); if (b) { b.dataset.add.split(',').forEach(i => add(i)); toast(T('On your table.', 'Ada di meja anda.')) } const i = e.target.closest('[data-item]'); if (i) item(i.dataset.item) });

/* ---------- booking ---------- */
const OCC = [['', 'Just eating', 'Makan biasa'], ['bday', 'Birthday', 'Hari jadi'], ['fam', 'Family meal', 'Makan keluarga'], ['work', 'Work meeting', 'Mesyuarat'], ['iftar', 'Iftar', 'Iftar']];
let pg = null; // the calendar shows five weeks at a time, starting from this week
const week0 = () => { const n = myt().d; return n - wd(n) * DAY }, LASTDAY = () => week0() + 69 * DAY;
function cal() {
  const n = myt().d, w0 = week0(); pg = pg ?? clamp(Math.floor((S.d - w0) / (35 * DAY)), 0, 1);
  const a = w0 + pg * 35 * DAY, sun = Date.UTC(2026, 0, 4); let r = 0;
  const cells = Array.from({ length: 35 }, (_, i) => { const d = a + i * DAY, dt = new Date(d).getUTCDate(), ok = d >= n && d <= LASTDAY() && times(d).length, m = ram(d); if (m && ok) r = 1; return `<button type="button" data-d="${d}" ${ok ? '' : 'disabled'} aria-pressed="${d == S.d}" class="${m ? 'rm' : ''} ${d == n ? 'td' : ''}" aria-label="${long(d)}${m ? ', Ramadan' : ''}${wd(d) == HOURS.rest ? T(', closed', ', tutup') : ''}">${dt}${dt == 1 || i == 0 ? `<small>${fd(d, { month: 'short' })}</small>` : ''}</button>` }).join('');
  $('cal').innerHTML = `<div class="calh"><button type="button" data-m="0" ${pg ? '' : 'disabled'} aria-label="${T('Earlier dates', 'Tarikh lebih awal')}">‹</button><span>${fd(a, { month: 'long' })}${T(' to ', ' hingga ')}${fd(a + 34 * DAY, { month: 'long', year: 'numeric' })}</span><button type="button" data-m="1" ${pg ? 'disabled' : ''} aria-label="${T('Later dates', 'Tarikh seterusnya')}">›</button></div><div class="cg">${Array.from({ length: 7 }, (_, i) => `<span>${fd(sun + i * DAY, { weekday: 'short' }).slice(0, 3)}</span>`).join('')}${cells}</div><p class="key">${r ? `<span><i></i>${T('Ramadan (expected dates)', 'Ramadan (tarikh jangkaan)')}</span>` : ''}<span>${T('Closed on Thursdays. Fridays from 2 pm.', 'Tutup setiap Khamis. Jumaat dari 2 petang.')}</span></p>`;
}
$('cal').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.m) { pg = +b.dataset.m; cal(); $('cal').querySelector('.calh button:not(:disabled)')?.focus({ preventScroll: true }) } else { S.d = +b.dataset.d; if (ram(S.d)) S.occ = 'iftar'; else if (S.occ == 'iftar') S.occ = ''; books(); $('cal').querySelector('[aria-pressed=true]')?.focus({ preventScroll: true }) } };
const pre = () => S.eat && count();
const bookText = () => { const o = OCC.find(x => x[0] == S.occ); return [T("Hi The Table! I'd like to book a table.", 'Hai The Table! Saya ingin menempah meja.'), T('Name', 'Nama') + ': ' + ($('fn').value.trim() || '…'), T('Date', 'Tarikh') + ': ' + long(S.d), T('Time', 'Masa') + ': ' + (S.t ? fm(S.t) : '…'), T('Guests', 'Tetamu') + ': ' + S.g, S.occ && T('Occasion', 'Acara') + ': ' + T(o[1], o[2]), $('fo').value.trim() && T('Note', 'Nota') + ': ' + $('fo').value.trim(), pre() && '\n' + T('Please have ready:', 'Tolong sediakan:') + '\n' + list() + '\n', mark()].filter(Boolean).join('\n') };
const say = () => { $('sum').textContent = bookText() };
function slab() { if (!S.d) return; const x = pre(); $('set').innerHTML = table(S.g, fd(S.d, { weekday: 'short', day: 'numeric', month: 'short' }) + (S.t ? ', ' + fm(S.t) : ''), last); if (!S.eat) A('.dishp:not(.e)', $('set')).forEach(e => e.remove()); if (!S.eat) { const n = Math.min(S.g, 12) - A('.dishp.e', $('set')).length, p = $('set').querySelector('.top2'); for (let i = 0; i < n; i++) p.insertAdjacentHTML('afterbegin', '<div class="dishp e"></div>') }
  $('sethint').innerHTML = x ? T(`${x} item${x > 1 ? 's' : ''} will be ready when you sit down. `, `${x} hidangan akan sedia apabila anda duduk. `) + `<button type="button" class="lk" id="noeat"><u>${T('Leave them out', 'Buang daripada tempahan')}</u></button>` : count() ? `<button type="button" class="lk" id="yeseat"><u>${T('Put the dishes I picked on this table', 'Letak hidangan pilihan saya di meja ini')}</u></button>` : `<a href="#menu">${T('Pick dishes now, so the kitchen knows before you arrive', 'Pilih hidangan sekarang supaya dapur tahu sebelum anda tiba')}</a>`; say() }
$('sethint').onclick = e => { const b = e.target.closest('button'); if (b) { S.eat = b.id == 'yeseat' ? 1 : 0; save(); slab(); tray() } };
function books() {
  const n = myt().d; if (!(S.d >= n) || S.d > LASTDAY() || !times(S.d).length) { S.d = n; while (!times(S.d).length) S.d += DAY; S.t = 0 } if (S.t && !times(S.d).includes(S.t)) S.t = 0;
  $('gn').textContent = S.g; $('gm').disabled = S.g < 2; $('gp').disabled = S.g > 19;
  const ts = times(S.d), part = (t, f) => { const x = ts.filter(f); return x.length ? `<p>${t}</p><div>` + x.map(m => `<button type="button" data-t="${m}" aria-pressed="${m == S.t}">${fm(m)}</button>`).join('') + '</div>' : '' };
  $('sl').innerHTML = ram(S.d) ? part(T('Iftar, be seated before Maghrib', 'Iftar, duduk sebelum Maghrib'), m => m < 1200) + part(T('After Maghrib', 'Selepas Maghrib'), m => m >= 1200) + `<p class="hint">${T('Ramadan hours and menu are not out yet. The café confirms both when it replies.', 'Waktu dan menu Ramadan belum diumumkan. Kafe akan mengesahkannya semasa membalas.')}</p>` : part(T('Lunch', 'Makan tengah hari'), m => m < 900) + part(T('Afternoon coffee', 'Kopi petang'), m => m >= 900 && m < 1080) + part(T('Dinner', 'Makan malam'), m => m >= 1080);
  $('occ').innerHTML = OCC.filter(o => o[0] != 'iftar' || ram(S.d)).map(o => `<button type="button" data-o="${o[0]}" aria-pressed="${o[0] == S.occ}">${T(o[1], o[2])}</button>`).join('');
  cal(); slab(); save();
}
$('gm').onclick = () => { S.g = Math.max(1, S.g - 1); books() }; $('gp').onclick = () => { S.g = Math.min(20, S.g + 1); books() };
$('sl').onclick = e => { const b = e.target.closest('button'); if (b) { S.t = +b.dataset.t; $('err').textContent = ''; books(); $('sl').querySelector('[aria-pressed=true]').focus({ preventScroll: true }) } };
$('occ').onclick = e => { const b = e.target.closest('button'); if (b) { S.occ = b.dataset.o; books() } };
$('fn').oninput = $('fo').oninput = () => { $('fn').removeAttribute('aria-invalid'); $('err').textContent = ''; say() };
$('f').onsubmit = e => { e.preventDefault(); const t = S.t; books(); if (!S.t) { $('err').textContent = t ? T('That time has just passed. Please choose another.', 'Masa itu baru sahaja berlalu. Sila pilih yang lain.') : T('Please choose a time.', 'Sila pilih masa.'); $('tl').focus(); $('tl').scrollIntoView({ block: 'center' }); return }
  const name = $('fn').value.trim(); if (!name) { $('err').textContent = T('Please add your name.', 'Sila isi nama anda.'); $('fn').setAttribute('aria-invalid', 'true'); $('fn').focus(); return }
  go(wa(bookText())); log({ k: 'book', name, d: S.d, t: S.t, g: S.g, occ: S.occ, note: $('fo').value.trim(), text: pre() ? list() : '' }); if (S.eat) { S.cart = {}; S.memo = {}; S.eat = 0; menu(); tray() } S.t = 0; books(); mine(); $('mine').scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' }); toast(T('Booking ready in WhatsApp. Press send there.', 'Tempahan sedia di WhatsApp. Tekan hantar di sana.')) };

/* ---------- requests: the guest sees them, and so does the café's screen ---------- */
const log = r => { S.req.unshift({ id: Date.now(), st: 'sent', ...r }); S.req = S.req.slice(0, 30); save() };
const STAT = { sent: ['Waiting for the café', 'Menunggu kafe'], confirmed: ['Confirmed', 'Disahkan'], declined: ["The café can't do this one", 'Kafe tidak dapat menerima'], cancelled: ['Cancelled', 'Dibatalkan'] };
const kind = r => r.k == 'book' ? T(`Table for ${r.g}`, `Meja untuk ${r.g}`) : r.k == 'order' ? T('Pick-up order', 'Pesanan ambil sendiri') : T(`Catering for ${r.g}`, `Katering untuk ${r.g}`);
const when = r => long(r.d) + (r.t ? ', ' + fm(r.t) : '');
function mine() {
  const R = S.req.filter(r => !r.sample && r.d >= myt().d && r.st != 'cancelled').slice(0, 3);
  $('mine').innerHTML = R.map(r => `<article class="tk"><h3>${kind(r)}</h3><span class="st ${r.st}">${T(...STAT[r.st])}</span><p>${when(r)}${r.occ ? ', ' + T(...OCC.find(o => o[0] == r.occ).slice(1)).toLowerCase() : ''}</p>${r.st == 'declined' ? '' : `<div class="acts">${r.t ? `<button class="btn o s" data-r="${r.id}" data-a="ics">${T('Add to calendar', 'Tambah ke kalendar')}</button>` : ''}${r.k == 'book' ? `<button class="btn o s" data-r="${r.id}" data-a="share">${T('Tell your friends', 'Beritahu kawan')}</button>` : ''}<button class="btn o s" data-r="${r.id}" data-a="cancel">${T('Cancel it', 'Batalkan')}</button></div>`}</article>`).join('');
}
$('mine').onclick = e => { const b = e.target.closest('button'); if (!b) return; const r = S.req.find(x => x.id == b.dataset.r);
  if (b.dataset.a == 'ics') { const z = m => new Date(r.d + m * 6e4 - 288e5).toISOString().replace(/[-:]|\.\d+/g, ''), f = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Panthera//The Table demo//EN', 'BEGIN:VEVENT', 'UID:' + r.id + '@the-table-demo', 'DTSTAMP:' + z(0), 'DTSTART:' + z(r.t), 'DTEND:' + z(r.t + (r.k == 'book' ? 90 : 15)), 'SUMMARY:' + kind(r) + ', The Table', 'LOCATION:39 Jalan Green Hall\\, 10200 George Town\\, Penang', 'DESCRIPTION:' + T('Wait for the café to confirm on WhatsApp: 018-471 0719', 'Tunggu pengesahan kafe di WhatsApp: 018-471 0719'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar' }), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = 'the-table.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3) }
  if (b.dataset.a == 'share') { const t = T(`Jom! Table for ${r.g} at The Table, ${when(r)}. 39 Jalan Green Hall, George Town.`, `Jom! Meja untuk ${r.g} di The Table, ${when(r)}. 39 Jalan Green Hall, George Town.`) + '\n' + PLACE; navigator.share ? navigator.share({ text: t }).catch(() => {}) : go('https://wa.me/?text=' + encodeURIComponent(t)) }
  if (b.dataset.a == 'cancel') { go(wa([T('Hi The Table, I need to cancel this, sorry:', 'Hai The Table, maaf, saya perlu batalkan ini:'), kind(r), when(r), T('Name', 'Nama') + ': ' + r.name, mark()].join('\n'))); r.st = 'cancelled'; save(); mine(); toast(T('Cancelled here. Press send in WhatsApp to tell the café.', 'Dibatalkan di sini. Tekan hantar di WhatsApp untuk beritahu kafe.')) } };

/* ---------- catering ---------- */
const ME = [['Breakfast', 'Sarapan'], ['Lunch', 'Makan tengah hari'], ['Tea', 'Minum petang'], ['Dinner', 'Makan malam'], ['Coffee brewed on site', 'Kopi dibancuh di lokasi']], meals = new Set();
const cater = () => { $('cm').innerHTML = ME.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="${meals.has(i)}">${T(...m)}</button>`).join(''); $('cgn').textContent = $('cg').value; $('cd').min = iso(myt().d + DAY) };
$('cm').onclick = e => { const b = e.target.closest('button'); if (b) { const i = +b.dataset.i; meals.has(i) ? meals.delete(i) : meals.add(i); $('cerr').textContent = ''; cater(); A('button', $('cm'))[i].focus({ preventScroll: true }) } };
$('cg').oninput = () => $('cgn').textContent = $('cg').value;
$('cf').oninput = () => { $('cerr').textContent = ''; A('[aria-invalid]', $('cf')).forEach(x => x.removeAttribute('aria-invalid')) };
$('cf').onsubmit = e => { e.preventDefault(); const bad = (id, t) => { $('cerr').textContent = t; $(id).setAttribute?.('aria-invalid', 'true'); $(id).focus(); $(id).scrollIntoView({ block: 'center' }) };
  if (!meals.size) { bad('cml', T('Please choose what we should serve.', 'Sila pilih hidangan yang diperlukan.')); $('cml').removeAttribute('aria-invalid'); return } if (!$('cd').value) return bad('cd', T('Please choose a date.', 'Sila pilih tarikh.')); if (!$('cw').value.trim()) return bad('cw', T('Please tell us where.', 'Sila beritahu lokasi.')); if (!$('cn').value.trim()) return bad('cn', T('Please add a name.', 'Sila isi nama.'));
  const d = Date.parse($('cd').value + 'T00:00:00Z'), m = [...meals].sort().map(i => T(...ME[i])).join(', ');
  go(wa([T("Hi The Table! I'd like a price for catering.", 'Hai The Table! Saya ingin tahu harga katering.'), T('Name', 'Nama') + ': ' + $('cn').value.trim(), T('Serve', 'Hidangan') + ': ' + m, T('People', 'Orang') + ': ' + $('cg').value, T('Date', 'Tarikh') + ': ' + long(d), T('Where', 'Lokasi') + ': ' + $('cw').value.trim(), $('co').value.trim() && T('Note', 'Nota') + ': ' + $('co').value.trim(), mark()].filter(Boolean).join('\n')));
  log({ k: 'cater', name: $('cn').value.trim(), d, t: 0, g: +$('cg').value, text: m, note: $('cw').value.trim() }); toast(T('Request ready in WhatsApp. Press send there.', 'Permintaan sedia di WhatsApp. Tekan hantar di sana.')) };

/* ---------- find us ---------- */
function visit() {
  const n = myt().d, W2 = [5, 6, 0, 1, 2, 3, 4], base = Date.UTC(2026, 0, 4);
  const rows = [[[5], hr(HOURS.friday)], [[6, 0, 1, 2, 3], hr(HOURS.open)], [[4], 0]], nmd = i => fd(base + i * DAY, { weekday: 'long' });
  $('days').innerHTML = rows.map(([ds, o]) => `<li class="${ds.includes(wd(n)) ? 't' : ''} ${o ? '' : 'x'}"><span>${ds.length > 1 ? nmd(ds[0]) + T(' to ', ' hingga ') + nmd(ds[ds.length - 1]) : nmd(ds[0])}</span><span>${o ? o + T(' to ', ' hingga ') + hr(HOURS.close) : T('Closed', 'Tutup')}</span></li>`).join('');
  const to = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('The Table Specialty Coffee, 39 Jalan Green Hall, George Town');
  $('from').innerHTML = [[T('Where I am now', 'Lokasi saya sekarang'), to], [T('Penang Town Hall, on foot', 'Dewan Bandaran, berjalan kaki'), to + '&travelmode=walking&origin=' + encodeURIComponent('Penang Town Hall, George Town')], [T('Fort Cornwallis, on foot', 'Fort Cornwallis, berjalan kaki'), to + '&travelmode=walking&origin=' + encodeURIComponent('Fort Cornwallis, George Town')], ['Waze', 'https://waze.com/ul?ll=5.4223081,100.3395382&navigate=yes']].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('');
  A('.chat').forEach(a => a.href = wa(T('Hi The Table, I have a question.', 'Hai The Table, saya ada pertanyaan.')));
}

/* ---------- the café's screen ---------- */
function cafe() {
  const c = S.cafe, m = mode(), R = S.req.filter(r => r.st != 'cancelled');
  $('caf').innerHTML = `
  <section><div><h2>${T('Today', 'Hari ini')}</h2><p>${T('Opening late after Solat Jumaat? One tap and the whole site knows, including the booking page.', 'Buka lewat selepas Solat Jumaat? Satu tekan dan seluruh laman tahu, termasuk halaman tempahan.')}</p></div><div><div class="chips">${[['open', 'Open as usual', 'Buka seperti biasa'], ['late', 'Opening late', 'Buka lewat'], ['closed', 'Closed today', 'Tutup hari ini']].map(x => `<button data-mode="${x[0]}" aria-pressed="${m == x[0]}">${T(x[1], x[2])}</button>`).join('')}</div>${m == 'late' ? `<label style="margin-top:16px;max-width:240px">${T('We open at', 'Kami buka jam')}<select id="clate">${[780, 810, 840, 870, 900, 960, 1020, 1080].map(x => `<option value="${x}" ${x == c.late ? 'selected' : ''}>${fm(x)}</option>`).join('')}</select></label>` : ''}</div></section>
  <section><div><h2>${T('Requests', 'Permintaan')}</h2><p>${T('Bookings, orders and catering made on this device land here. Confirm one and the guest’s ticket changes too.', 'Tempahan, pesanan dan katering dari peranti ini masuk ke sini. Sahkan satu dan tiket tetamu turut berubah.')}</p></div><div>${R.length ? R.map(r => `<article class="tk" style="margin:0 0 14px"><h3>${r.sample ? T('Sample: ', 'Contoh: ') : ''}${kind(r)}</h3><span class="st ${r.st}">${r.st == 'sent' ? T('New', 'Baharu') : r.st == 'declined' ? T('Declined', 'Ditolak') : T(...STAT[r.st])}</span><p><b>${esc(r.name)}</b>, ${when(r)}${r.occ ? ', ' + T(...OCC.find(o => o[0] == r.occ).slice(1)).toLowerCase() : ''}${r.note ? '<br>' + esc(r.note) : ''}${r.text ? '<br><span style="white-space:pre-line">' + esc(r.text) + '</span>' : ''}${r.tot ? '<br>' + T('Total', 'Jumlah') + ': ' + esc(r.tot) : ''}</p><div class="acts">${r.st == 'sent' ? `<button class="btn s" data-r="${r.id}" data-a="confirmed">${T('Confirm', 'Sahkan')}</button><button class="btn o s" data-r="${r.id}" data-a="declined">${T("Can't do it", 'Tidak dapat')}</button>` : `<button class="btn o s" data-r="${r.id}" data-a="copy">${T('Copy the reply', 'Salin balasan')}</button>`}</div></article>`).join('') : `<div class="empty"><p>${T('Nothing yet. Book a table on the site and it lands here.', 'Belum ada. Tempah meja di laman dan ia akan masuk ke sini.')}</p><div class="acts"><a class="btn s" href="#book">${T('Book a table', 'Tempah meja')}</a><button class="btn o s" data-sample>${T('Add a sample', 'Tambah contoh')}</button></div></div>`}</div></section>
  <section><div><h2>${T('Menu and prices', 'Menu dan harga')}</h2><p>${T('Type your real prices and mark what has sold out. Then open the menu and look.', 'Isi harga sebenar anda dan tanda apa yang sudah habis. Kemudian buka menu dan lihat.')}</p><div class="acts"><button class="btn" data-send>${T('Send my prices to Panthera', 'Hantar harga saya kepada Panthera')}</button><a class="btn o" href="#menu">${T('Open the menu', 'Buka menu')}</a></div></div><div class="mt">${MENU.map(g => `<p class="mh">${T(g.en, g.ms)}</p>${g.items.map(x => { const i = IT[x[0]]; return `<div><span>${nm(i)}</span><label><input inputmode="decimal" data-price="${i.id}" value="${price(i) || ''}" aria-label="${T('Price of', 'Harga')} ${esc(nm(i))}"></label><button class="sw" data-sold="${i.id}" aria-pressed="${sold(i)}">${sold(i) ? T('Sold out', 'Habis') : T('Available', 'Ada')}</button></div>` }).join('')}`).join('')}</div></section>
  <section><div><h2>${T('Where orders go', 'Ke mana pesanan pergi')}</h2><p>${T('Orders go to WhatsApp for now. If you use online ordering in Genius POS, paste that page here and the order button opens it instead.', 'Buat masa ini pesanan pergi ke WhatsApp. Jika anda guna pesanan dalam talian Genius POS, tampal halaman itu di sini dan butang pesanan akan membukanya.')}</p></div><div><label>${T('Your ordering page', 'Halaman pesanan anda')}<input type="url" id="clink" placeholder="https://" value="${esc(c.link)}"></label><p class="hint">${T('Leave it empty to keep using WhatsApp.', 'Biarkan kosong untuk terus guna WhatsApp.')}</p></div></section>
  <section><div><h2>${T("What's in this demo", 'Apa dalam demo ini')}</h2></div><div><ul class="inc"><li><span>${T('Website, menu, booking and catering requests on WhatsApp, English and BM', 'Laman web, menu, tempahan dan permintaan katering di WhatsApp, Inggeris dan BM')}</span><b>${T('Website', 'Laman web')}</b></li><li><span>${T('Food ordering, or a link to your own ordering page', 'Pesanan makanan, atau pautan ke halaman pesanan anda')}</span><b>${T('Add-on', 'Tambahan')}</b></li><li><span>${T('This screen, working live on your own phone', 'Skrin ini, berfungsi secara langsung di telefon anda')}</span><b>${T('Quoted separately', 'Sebut harga berasingan')}</b></li></ul><p class="hint">${T('In this demo, everything you change is saved on this device only. Other people do not see it.', 'Dalam demo ini, semua perubahan disimpan pada peranti ini sahaja. Orang lain tidak melihatnya.')}</p><div class="acts"><button class="btn o s" data-reset>${T('Reset the demo', 'Set semula demo')}</button></div></div></section>`;
}
const reply = r => r.st == 'confirmed' ? T(`Hi ${r.name}, ${kind(r).toLowerCase()} on ${when(r)} is confirmed. See you at The Table!`, `Hai ${r.name}, ${kind(r).toLowerCase()} pada ${when(r)} telah disahkan. Jumpa di The Table!`) : T(`Hi ${r.name}, sorry, we can't do ${when(r)}. Would another time work?`, `Hai ${r.name}, maaf, kami tidak dapat menerima ${when(r)}. Boleh pilih masa lain?`);
const refresh = () => { save(); now(); menu(); books(); mine(); tray() };
$('caf').onclick = e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset, y = scrollY, back = s => { cafe(); scrollTo(0, y); $('caf').querySelector(s)?.focus({ preventScroll: true }) };
  if (D.mode) { S.cafe.mode = D.mode; S.cafe.day = myt().d; refresh(); back(`[data-mode=${D.mode}]`); toast(D.mode == 'open' ? T('Back to normal hours.', 'Kembali ke waktu biasa.') : T('The site shows it now.', 'Laman sudah menunjukkannya.')) }
  if (D.sold) { S.cafe.sold[D.sold] ? delete S.cafe.sold[D.sold] : (S.cafe.sold[D.sold] = 1, delete S.cart[D.sold]); refresh(); back(`[data-sold=${D.sold}]`) }
  if (D.a) { const r = S.req.find(x => x.id == D.r); if (D.a == 'copy') navigator.clipboard?.writeText(reply(r)).then(() => toast(T('Copied. Paste it in WhatsApp.', 'Disalin. Tampal di WhatsApp.')), () => toast(reply(r))); else { r.st = D.a; refresh(); back(`[data-r="${r.id}"]`); toast(T("Done. The guest's ticket changed too.", 'Siap. Tiket tetamu turut berubah.')) } }
  if ('sample' in D) { let d = myt().d + DAY; while (shut(d)) d += DAY; log({ k: 'book', name: 'Aina', d, t: 1170, g: 6, occ: 'bday', note: T('One baby chair please', 'Satu kerusi bayi'), text: '', sample: 1 }); back('[data-a=confirmed]') }
  if ('send' in D) { const L = Object.values(IT).filter(i => S.cafe.price[i.id]); if (!L.length) return toast(T('Type at least one price first.', 'Isi sekurang-kurangnya satu harga dahulu.')); go(wa(T("Hi Panthera, these are The Table's prices for the website:", 'Hai Panthera, ini harga The Table untuk laman web:') + '\n' + L.map(i => `${i.en}: ${rm(price(i))}`).join('\n'), PANTHERA_WA)) }
  if ('reset' in D) { const l = S.l; S = fresh(); S.l = l; refresh(); back('h2'); scrollTo(0, 0); toast(T('Demo reset.', 'Demo diset semula.')) } };
$('caf').addEventListener('change', e => { const t = e.target; if (t.id == 'clate') { S.cafe.late = +t.value; refresh() } if (t.id == 'clink') { const v = t.value.trim(); if (v && !/^https:\/\/\S+\.\S+/.test(v)) { toast(T('Use a full address that starts with https://', 'Guna alamat penuh yang bermula dengan https://')); return } S.cafe.link = v; save(); toast(v ? T('The order button opens that page now.', 'Butang pesanan kini membuka halaman itu.') : T('Orders go to WhatsApp.', 'Pesanan pergi ke WhatsApp.')) } if (t.dataset.price) { const v = parseFloat(t.value.replace(/[^\d.]/g, '')); if (v > 0 && v < 1e4) S.cafe.price[t.dataset.price] = Math.round(v * 100) / 100; else delete S.cafe.price[t.dataset.price]; t.value = price(IT[t.dataset.price]) || ''; save(); menu() } });

/* ---------- language, pages, start ---------- */
A('[data-ms]').forEach(e => e.dataset.en = e.textContent);
function lang(x) { S.l = x; save(); document.documentElement.lang = ['en', 'ms'][x]; A('[data-ms]').forEach(e => e.textContent = x ? e.dataset.ms : e.dataset.en); A('.lang button').forEach((b, i) => b.setAttribute('aria-pressed', i == x)); $('err').textContent = $('cerr').textContent = ''; now(); stars(); book(); revs(); menu(); books(); mine(); cater(); visit(); tray(); if (!$('cafe').hidden) cafe() }
document.querySelector('.lang').onclick = e => { const b = e.target.closest('button'); if (b) lang(b.dataset.l == 'ms' ? 1 : 0) };
const PG = ['home', 'menu', 'book', 'catering', 'visit', 'cafe'];
function route(e) {
  const h = location.hash.slice(1), p = PG.includes(h) ? h : 'home'; A('.page').forEach(s => s.hidden = s.id != p); A('dialog').forEach(d => d.open && d.close());
  A('.top a,.tabbar a').forEach(a => a.hash == '#' + (h == 'story' ? 'story' : p) || (a.closest('.tabbar') && a.hash == '#' + p) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (p == 'cafe') cafe(); if (p == 'book') { mine(); books() } if (p == 'home') pick(star, 1); tray(); $('tray').classList.remove('bump');
  if (h == 'story') $('story').scrollIntoView(); else if (e) { scrollTo(0, 0); $(p).querySelector('h1')?.focus({ preventScroll: true }) } spy(); walk();
}
addEventListener('hashchange', route);
A('a[href="#story"]').forEach(a => a.addEventListener('click', () => { if (location.hash == '#story') $('story').scrollIntoView({ behavior: still ? 'instant' : 'smooth' }) }));
let tick = 0; const frame = () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; walk(); spy() }) } };
addEventListener('scroll', frame, { passive: true });
let vw0 = innerWidth; addEventListener('resize', () => { frame(); if (innerWidth != vw0) { const was = one; vw0 = innerWidth; pick(star, 1); if (was != (innerWidth <= 860)) { at = 0; book() } } });
addEventListener('storage', e => { if (e.key == KEY) { load(); refresh(); if (!$('cafe').hidden) cafe() } });
history.scrollRestoration = 'manual';
lang(S.l ? 1 : 0); route(); walkInit(); setInterval(now, 3e4);
}
