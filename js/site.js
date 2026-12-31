{
const $ = i => document.getElementById(i), A = (s, r = document) => [...r.querySelectorAll(s)];
const DAY = 864e5, KEY = 'the-table-3', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, t) => a + (b - a) * t;

/* ---------- saved on this device ---------- */
const fresh = () => ({ l: 0, cart: {}, memo: {}, req: [], g: 2, d: 0, t: 0, occ: '', eat: 0, chg: 0 });
let S = fresh();
const load = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); if (x) S = { ...fresh(), ...x } } catch {} };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch {} };
load();

const T = (a, b) => S.l ? b : a;
const wa = (t, to = CAFE_WA) => `https://wa.me/${to}?text=` + encodeURIComponent(t);
const go = u => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.append(a); a.click(); a.remove() };
let tt; const toast = t => { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('toast').classList.remove('on'), 2400) };

/* ---------- menu ---------- */
const IT = {}; MENU.forEach(c => c.items.forEach(([id, en, ms, e, m, x]) => IT[id] = { id, cat: c.id, en, ms: ms || en, e, m, ...x }));
const nm = i => T(i.en, i.ms), price = i => i.p || 0, sold = i => !!i.out;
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
const first = () => HOURS.open, shut = d => wd(d) == HOURS.rest;
const times = d => { const n = myt(); if (shut(d)) return []; const all = ram(d) ? [1110, 1140, 1230] : Array.from({ length: (HOURS.lastTable - HOURS.open) / 30 + 1 }, (_, i) => HOURS.open + i * 30); return all.filter(m => m >= first(d) && (d > n.d || m > n.m + 30)) };

function now() {
  const n = myt(), e = $('now'), s = e.lastElementChild, on = !shut(n.d) && n.m >= first(n.d) && n.m < HOURS.close;
  e.classList.toggle('y', on);
  if (on) s.textContent = T('Open until ', 'Buka hingga ') + hr(HOURS.close);
  else { let d = n.d; if (shut(d) || n.m >= first(d)) do d += DAY; while (shut(d)); const k = (d - n.d) / DAY; s.textContent = T('Opens ', 'Buka ') + (k == 0 ? '' : k == 1 ? T('tomorrow ', 'esok ') : fd(d, { weekday: 'short' }) + ' ') + hr(first(d)) }
  $('notice').hidden = !NOTICE[0]; $('notice').textContent = T(...NOTICE);
  A('[data-hours]').forEach(x => x.textContent = T(`Open ${hr(HOURS.open)} to ${hr(HOURS.close)}, closed Thursdays.`, `Buka ${hr(HOURS.open)} hingga ${hr(HOURS.close)}, tutup Khamis.`).replace(/(\d) /g, '$1\u00a0')); A('[data-score]').forEach(x => x.textContent = RATING.score); A('[data-count]').forEach(x => x.textContent = T(`from ${RATING.count} Google reviews`, `daripada ${RATING.count} ulasan Google`)); A('[data-as]').forEach(x => x.textContent = T(`${RATING.count} Google reviews as The Table Specialty Coffee`, `${RATING.count} ulasan Google sebagai The Table Specialty Coffee`)); A('.rvw').forEach(x => x.href = REVIEW);
}

/* ---------- the intro: his shopfront by day and by evening, and a door you can open ---------- */
const AR = 2304 / 2448, DR = { x: 951 / 2304, y: 567 / 2448, w: 938 / 2304, h: 1173 / 2448 }, UD = 1389 / 2304, VD = 1072 / 2448; // where the door sits in the photo
const HOLE = [[236, 106], [637, 118], [640, 880], [450, 902], [284, 926], [284, 772], [236, 772], [236, 560], [243, 520], [259, 516], [260, 500], [252, 478], [236, 472]];
const LAMPS = [[.2, .1, [[1019, 262], [1502, 252], [1505, 398], [1023, 404]]], [.38, .1, [[460, 634], [1016, 656], [1022, 1297], [468, 1332]]], [.54, .1, HOLE.map(([a, b]) => [a + 951, b + 567])]]; // sign, window, door, in photo pixels
let W = {}, ready = 0, dusk = 0, going = 0, ajar = 0, last0 = '', auto = 0;
const io = t => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, sm = (x, a, b) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) };
const isNight = () => { const h = myt().m / 60; return h >= 19 || h < 7 };
const img = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => (window.createImageBitmap ? createImageBitmap(i) : Promise.resolve(i)).catch(() => i).then(ok); i.onerror = no; i.src = `img/${f}.webp` });
async function walkInit() {
  dusk = isNight() ? 1 : 0; document.documentElement.classList.toggle('still', still); if (still) return;
  const m = innerWidth <= 860 ? '-m' : '', get = async t => { const r = await Promise.all([img('shop' + t + m), img('door' + t), img('leaf-l' + t), img('leaf-r' + t)]); return { shop: r[0], door: r[1], l: r[2], r: r[3] } };
  if (!$('poster').complete) await new Promise(r => $('poster').onload = $('poster').onerror = r); // the photo and headline come first, the film loads after
  try { const a = dusk ? '-n' : '', b = dusk ? '' : '-n'; const [x, ...f] = await Promise.all([get(a), ...['t0', 't1', 't2', 't3', 't9'].map(img)]); W[dusk ? 'n' : 'd'] = x; W.in = f; ready = 1; $('stage').classList.add('live'); walk(1); W[dusk ? 'd' : 'n'] = await get(b); ready = 2; dusk ? (peek(1.6), setTimeout(sky, 14000)) : setTimeout(sky, 1100) } catch { document.documentElement.classList.add('still') }
}
function sky() { // the street turns to evening, the lamps come on one by one, then morning comes back
  const t0 = performance.now(), up = dusk < .5; if (!up) peek(0); going = up ? 1 : -1;
  const f = t => { const k = clamp((t - t0) / (up ? 3000 : 2400)); if (prog() > .02) { dusk = up ? (k > .45 ? 1 : 0) : (k > .5 ? 0 : 1); going = 0; walk(1); return setTimeout(wait, 1500) } dusk = up ? k : 1 - k; walk(1); if (k < 1) requestAnimationFrame(f); else { going = 0; if (up) peek(1.6); setTimeout(wait, up ? 14000 : 4500) } };
  const wait = () => { if (document.hidden || $('home').hidden || prog() > .02) return setTimeout(wait, 1200); requestAnimationFrame(sky) };
  requestAnimationFrame(f);
}
const track = () => $('walk').offsetHeight - $('stage').offsetHeight, prog = () => clamp(-$('walk').getBoundingClientRect().top / Math.max(1, track()));
// draw only the part of a photo that is on screen: much lighter when zoomed in
function part(c, im, x, y, w, h, vw, vh) {
  const kx = im.width / w, ky = im.height / h, a = Math.max(0, -x), b = Math.max(0, -y), r = Math.min(w, vw - x), d = Math.min(h, vh - y);
  if (r > a && d > b) c.drawImage(im, a * kx, b * ky, (r - a) * kx, (d - b) * ky, x + a, y + b, r - a, d - b);
}
function leaf(c, im, x, y, w, h, left, th, cy) { // a glass door on its hinge, drawn in strips so it keeps its perspective
  const N = 30, D = w * 2.4, hx = left ? x : x + w, k = im.width / N;
  const at = t => { const s = D / (D + t * w * Math.sin(th)); return [hx + (left ? 1 : -1) * t * w * Math.cos(th) * s, s] };
  for (let i = 0; i < N; i++) { const a = at(i / N), b = at((i + 1) / N), s = (a[1] + b[1]) / 2, x0 = Math.min(a[0], b[0]), ww = Math.abs(b[0] - a[0]); if (ww < .2) continue; const sx = left ? i * k : im.width - (i + 1) * k; c.drawImage(im, sx, 0, k, im.height, x0 - .4, cy + (y - cy) * s, ww + .8, h * s) }
}
const DISH = [[.3184, .3811, .4383, 370 / 625], [0, .5466, .4797, 555 / 684], [.4537, .6057, .4972, 466 / 709]]; // where each dish sits on his red table
function room(c, vw, vh, wide, p, op) { // his red table: empty when you walk in, set one dish at a time
  const [f, ...D] = W.in, full = D.pop(), ar = f.height / f.width, e = sm(p, .56, .84);
  const m = Math.max(vw / f.width, vh / f.height) * mix(1.22, 1, io(clamp((p - .38) / .62))), cw = f.width * m, ch = f.height * m;
  const Fw = wide ? Math.max(vw * .62, Math.min(vw * .74, vh * 1.36)) : vw * 1.12, Fh = Fw * ar, Fx = wide ? vw - Fw : (vw - Fw) * .5, Fy = wide ? vh - Fh * .975 : vh - 62 - Fh * .97;
  const w = mix(cw, Fw, e), h = w * ar, x = mix((vw - cw) * (wide ? .62 : .66), Fx, e), y = mix((vh - ch) * mix(.2, .5, sm(p, .3, .7)), Fy, e);
  c.fillStyle = '#17110e'; c.fillRect(0, 0, vw, vh); if (y + h < vh) { c.fillStyle = '#c9452b'; c.fillRect(0, y + h - 1, vw, vh) }
  part(c, f, x, y, w, h, vw, vh);
  c.save(); c.beginPath(); c.rect(Math.max(0, x), 0, vw, vh); c.clip();
  D.forEach((im, i) => { const k = clamp((p - (.68 + i * .075)) / .09); if (k <= 0) return; const q = 1 - (1 - k) ** 3, [a, b, s, r] = DISH[i], dw = w * s, dh = dw * r, S = mix(1.16, 1, q), cx = x + w * a + dw / 2, cy = y + h * b + dh / 2;
    c.globalAlpha = q * .38; c.fillStyle = '#3d0a04'; c.beginPath(); c.ellipse(cx, cy + dh * .1, dw * .5, dh * .47, 0, 0, 7); c.fill(); c.globalAlpha = Math.min(1, k * 3); c.drawImage(im, cx - dw * S / 2, cy - dh * S / 2 - (1 - q) * h * .2, dw * S, dh * S); c.globalAlpha = 1 }); c.restore();
  { const k = sm(p, .915, .96); if (k > 0) { c.globalAlpha = k; part(c, full, x, y, w, h, vw, vh); c.globalAlpha = 1 } }
  if (e > 0) { const al = clamp((wide ? x : y) / 50), fade = (x0, y0, x1, y1, X, Y, w, h) => { const g = c.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, `rgba(23,17,14,${al})`); g.addColorStop(1, 'rgba(23,17,14,0)'); c.fillStyle = g; c.fillRect(X, Y, w, h) }; if (wide) fade(x, 0, x + w * .34, 0, x - 1, 0, w * .34 + 1, vh); else fade(0, Math.max(0, y), 0, y + h * .3, 0, Math.max(0, y) - 1, vw, y + h * .3 - Math.max(0, y) + 1) }
  const w0 = 1 - sm(op, .12, .75); if (w0 > 0) { const g = c.createLinearGradient(0, 0, 0, vh); g.addColorStop(0, `rgba(58,30,14,${.92 * w0})`); g.addColorStop(.42, `rgba(236,160,86,${.86 * w0})`); g.addColorStop(1, `rgba(74,34,16,${.9 * w0})`); c.fillStyle = g; c.fillRect(0, 0, vw, vh) } // warm lamplight before your eyes adjust
}
function walk(force) {
  if ($('home').hidden) return; const root = document.documentElement, st = $('stage'), vw = st.clientWidth, vh = st.clientHeight, p = still ? 0 : prog(), over = $('walk').getBoundingClientRect().bottom;
  root.classList.toggle('intro', over > 70); root.classList.toggle('outside', !still && p < .7); if (over < 0 || still) return;
  const key = [p, vw, vh, dusk, ajar].join(); if (!force && key === last0) return; last0 = key;
  const gone = sm(p, 0, .16), arr = sm(p, .82, .94); $('hello').style.opacity = 1 - gone; $('hello').style.transform = `translateY(${gone * 40}px)`; $('hello').style.visibility = $('doorway').style.visibility = gone >= 1 ? 'hidden' : ''; $('shade').style.opacity = 1 - gone;
  $('ask').style.opacity = arr; $('ask').style.visibility = arr > 0 ? 'visible' : 'hidden'; $('ask').style.transform = `translateY(${(1 - arr) * 24}px)`;
  const wide = vw > 860, W0 = Math.max(vw, vh * AR), H0 = W0 / AR, x0 = -(W0 - vw) * (wide ? .5 : .7), y0 = -(H0 - vh) * .1; // same framing as the poster picture
  if (!$('doorway').dataset.k || $('doorway').dataset.k != vw + 'x' + vh) { const s = $('doorway').style; $('doorway').dataset.k = vw + 'x' + vh; s.left = x0 + W0 * (DR.x + DR.w * .25) + 'px'; s.top = y0 + H0 * (DR.y + DR.h * .09) + 'px'; s.width = W0 * DR.w * .435 + 'px'; s.height = Math.min(H0 * DR.h * .68, vh) + 'px' }
  if (!ready) return;
  const q = Math.min(devicePixelRatio || 1, wide ? 1.25 : 2), cv = $('cv'), c = cv.getContext('2d'); if (cv.width != Math.round(vw * q) || cv.height != Math.round(vh * q)) { cv.width = Math.round(vw * q); cv.height = Math.round(vh * q) }
  c.setTransform(q, 0, 0, q, 0, 0);
  const W1 = Math.max(vw / .1753, vh / .336) * 1.16, z = io(clamp(p / .8)), w = W0 * (W1 / W0) ** z, h = w / AR, k = 1 - (1 - z) ** 1.6;
  let x = mix(x0 + UD * W0, vw / 2, k) - UD * w, y = mix(y0 + VD * H0, vh / 2, k) - VD * h; x = clamp(x, vw - w, 0); y = clamp(y, vh - h, 0);
  const cy = y + VD * h, op = Math.max(io(clamp((p - .38) / .42)), ajar * .09), X = x + w * DR.x, Y = y + h * DR.y, u = w * DR.w / 938, uy = h * DR.h / 1173;
  const inDoor = X + 262 * u < 0 && Y + 122 * uy < 0 && X + 634 * u > vw && Y + 876 * uy > vh;
  const scene = (A, a) => { c.globalAlpha = a; if (!inDoor) { part(c, A.shop, x, y, w, h, vw, vh); if (w > A.shop.width * 1.05) part(c, A.door, X, Y, 938 * u, 1173 * uy, vw, vh) } c.globalAlpha = 1 };
  if (dusk <= 0 || !W.n) scene(W.d || W.n, 1); else if (dusk >= 1 || !W.d) scene(W.n || W.d, 1);
  else if (going < 0) { scene(W.n, 1); scene(W.d, sm(1 - dusk, 0, 1)) }
  else { scene(W.d, 1); c.globalCompositeOperation = 'multiply'; const g = sm(dusk, 0, .42), m = (a, b) => Math.round(mix(a, b, g)); c.fillStyle = `rgb(${m(255, 34)},${m(255, 38)},${m(255, 56)})`; c.fillRect(0, 0, vw, vh); c.globalCompositeOperation = 'source-over';
    LAMPS.forEach(([t, d, P], i) => { let a = sm(dusk, t, t + d); if (a <= 0) return; if (i < 2 && a < 1) a *= Math.sin(a * 23) > -.2 ? 1 : .25; c.save(); c.beginPath(); P.forEach(([a, b], k) => c[k ? 'lineTo' : 'moveTo'](x + a * w / 2304, y + b * h / 2448)); c.closePath(); c.clip(); scene(W.n, a); c.restore() }); scene(W.n, sm(dusk, .74, 1)) }
  if (op > 0) {
    if (dusk > 0) { const gx = X + 440 * u, gy = Y + 930 * uy, r = 760 * u, g = c.createRadialGradient(gx, gy, 0, gx, gy, r); g.addColorStop(0, `rgba(255,176,92,${.5 * dusk * Math.min(1, op * 5)})`); g.addColorStop(1, 'rgba(255,150,70,0)'); c.save(); c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(gx - r, gy - r, r * 2, r * 2); c.restore() } // warm light falls on the pavement
    const A = dusk > .5 && W.n ? W.n : W.d || W.n; c.save(); c.beginPath(); HOLE.forEach(([a, d], i) => c[i ? 'lineTo' : 'moveTo'](X + a * u, Y + d * uy)); c.closePath(); if (z < 1) c.clip();
    room(c, vw, vh, wide, p, op);
    const th = op * 1.72; if (th < 1.56) { leaf(c, A.l, X + 232 * u, Y + 100 * uy, 220 * u, 832 * uy, 1, th, cy); leaf(c, A.r, X + 440 * u, Y + 100 * uy, 204 * u, 832 * uy, 0, th, cy) }
    c.restore();
  }
}
function come() { // one tap walks you in; touching the page hands control back
  if (still) { $('ask').scrollIntoView(); return } const a = scrollY, b = scrollY + $('walk').getBoundingClientRect().top + track() * .97, t0 = performance.now(), me = ++auto;
  const f = t => { if (me != auto) return; const k = clamp((t - t0) / 5000); scrollTo(0, mix(a, b, io(k))); if (k < 1) requestAnimationFrame(f); else $('yes').focus({ preventScroll: true }) }; requestAnimationFrame(f);
}
['wheel', 'touchstart', 'keydown'].forEach(e => addEventListener(e, () => auto++, { passive: true }));
$('come').onclick = $('doorway').onclick = come;
let pkTo = 0, pkOn = 0;
function peek(v) { pkTo = v; if (pkOn || still) return; pkOn = 1; const f = () => { ajar += (pkTo - ajar) * .07; if (Math.abs(pkTo - ajar) < .004) { ajar = pkTo; pkOn = 0 } walk(); if (pkOn) requestAnimationFrame(f) }; requestAnimationFrame(f) } // the doors open a little on their own once the lamps are on
[$('doorway'), $('come')].forEach(b => { b.onpointerenter = e => e.pointerType == 'mouse' && peek(2.6); b.onpointerleave = () => peek(dusk > .9 ? 1.6 : 0) });

/* people, day and time: the only three things a booking needs */
let A1 = null;
function ask() {
  const n = myt(), h = n.m / 60, days = Array.from({ length: 16 }, (_, i) => n.d + i * DAY).filter(d => times(d).length).slice(0, 12); A1 = A1 || { g: 2, d: 0, t: 0 }; if (!days.includes(A1.d)) A1.d = days[0]; const ts = times(A1.d); if (!ts.includes(A1.t)) A1.t = ts.includes(1170) ? 1170 : ts[ts.length - 1];
  $('hi').textContent = h < 12 ? T('Good morning.', 'Selamat pagi.') : h < 14 ? T('Good afternoon.', 'Selamat tengah hari.') : h < 19 ? T('Good afternoon.', 'Selamat petang.') : T('Good evening.', 'Selamat malam.');
  const sel = (id, k, lab, O, v) => `<select id="${id}" data-k="${k}" aria-label="${lab}">${O.map(([a, b]) => `<option value="${a}" ${a == v ? 'selected' : ''}>${b}</option>`).join('')}</select>`, dn = d => d == n.d ? T('today', 'hari ini') : d == n.d + DAY ? T('tomorrow', 'esok') : d < n.d + 7 * DAY ? fd(d, { weekday: 'long' }) : fd(d, { weekday: 'short', day: 'numeric', month: 'short' });
  const ppl = Array.from({ length: 20 }, (_, i) => [i + 1, i + 1]), up = s => s[0].toUpperCase() + s.slice(1);
  $('q').innerHTML = `${T('A table for ', 'Meja untuk ')}${sel('ag', 'g', T('Guests', 'Tetamu'), ppl, A1.g)}${T('', ' orang')} ${sel('ad', 'd', T('Day', 'Hari'), days.map(d => [d, dn(d)]), A1.d)}${T(' at ', ' jam ')}<span>${sel('at', 't', T('Time', 'Masa'), ts.map(t => [t, fm(t)]), A1.t)}?</span>`;
  if ($('qbs')) { $('qbs').innerHTML = [[T('People', 'Orang'), sel('bg', 'g', T('People', 'Orang'), ppl, A1.g)], [T('Day', 'Hari'), sel('bd', 'd', T('Day', 'Hari'), days.map(d => [d, up(dn(d))]), A1.d)], [T('Time', 'Masa'), sel('bt', 't', T('Time', 'Masa'), ts.map(t => [t, fm(t)]), A1.t)]].map(([l, s]) => `<label><span>${l}</span>${s}</label>`).join(''); $('qw').textContent = long(A1.d) + ', ' + fm(A1.t) }
  const r = document.createElement('span'); r.style.cssText = 'position:absolute;visibility:hidden;white-space:pre'; $('q').append(r); A('select', $('q')).forEach(s => { r.textContent = s.selectedOptions[0].text; s.style.width = Math.ceil(r.getBoundingClientRect().width) + 4 + 'px' }); r.remove();
}
$('q').onchange = e => { A1[e.target.dataset.k] = +e.target.value; const id = e.target.id; ask(); $(id).focus({ preventScroll: true }) };
$('quick').onchange = e => { if (e.target.dataset.k) $('q').onchange(e) };
/* the last step: a name, then WhatsApp */
let qn = '';
const useAsk = () => { S.g = A1.g; S.d = A1.d; S.t = A1.t; if (ram(S.d)) S.occ = 'iftar'; else if (S.occ == 'iftar') S.occ = ''; pg = null; save() };
function quick(focused) {
  ask(); const d = $('quick'), k = count();
  d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><form class="ob" novalidate><h2>${T('Book a table', 'Tempah meja')}</h2><p class="lead" id="qw"></p><div class="qb"><div id="qbs"></div></div>${k ? `<p class="hint">${T(`Your ${k} saved dish${k > 1 ? 'es go' : ' goes'} in the message too.`, `${k} hidangan pilihan anda turut dihantar.`)}</p>` : ''}<label style="margin-top:22px">${T('Your name', 'Nama anda')}<input id="qn" autocomplete="name" maxlength="60" value="${esc(qn)}"></label><label>${T('Birthday, baby chair, allergies? (optional)', 'Hari jadi, kerusi bayi, alahan? (pilihan)')}<input id="qo" maxlength="160"></label><p class="err" id="qe" role="alert"></p><button class="btn big full">${T('Send it on WhatsApp', 'Hantar di WhatsApp')}</button><p class="hint">${T('The café replies there to confirm. ', 'Kafe akan membalas di sana untuk mengesahkan. ')}<a href="#book" id="qf">${T('Pick another date', 'Pilih tarikh lain')}</a></p></form>`;
  ask(); d.showModal(); focused ? $('qn').focus() : $('bg').focus();
  $('qn').oninput = () => { qn = $('qn').value.trim(); $('qe').textContent = ''; $('qn').removeAttribute('aria-invalid') };
  $('qf').onclick = useAsk;
  d.querySelector('form').onsubmit = e => { e.preventDefault(); if (!times(A1.d).includes(A1.t)) { d.close(); ask(); return toast(T('That time has just passed. Please choose another.', 'Masa itu baru sahaja berlalu. Sila pilih yang lain.')) } if (!qn) { $('qe').textContent = T('Please add your name.', 'Sila isi nama anda.'); $('qn').setAttribute('aria-invalid', 'true'); return $('qn').focus() } const o = $('qo').value.trim(); useAsk(); S.occ = ram(S.d) ? 'iftar' : ''; S.chg = 0; if (count()) S.eat = 1; sendBook(qn, o); d.close(); location.hash = 'book' };
}
$('quick').onclick = e => { if (e.target == $('quick') || e.target.closest('[data-x]')) $('quick').close() };
$('yes').onclick = () => quick(1); $('bookb').onclick = () => quick(0);

/* ---------- talk to the café: common questions, already typed ---------- */
const QS = [['Do you have a table right now?', 'Ada meja kosong sekarang?'], ['Where can I park?', 'Di mana boleh letak kereta?'], ['Can we celebrate a birthday there?', 'Boleh sambut hari jadi di sana?'], ['What cakes do you have today?', 'Kek apa yang ada hari ini?']];
$('talkb').onclick = () => { const d = $('talk'); d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><div class="ob"><h2>${T('Ask the café', 'Tanya kafe')}</h2><p class="hint">${T('Tap one and it opens in WhatsApp, already typed.', 'Tekan satu dan ia dibuka di WhatsApp, siap ditaip.')}</p><div class="qs">${QS.map(q => `<a target="_blank" rel="noopener" href="${wa(T('Hi The Table! ', 'Hai The Table! ') + T(...q))}">${T(...q)}</a>`).join('')}</div><div class="acts"><a class="btn full" target="_blank" rel="noopener" href="${wa(T('Hi The Table!', 'Hai The Table!'))}">${T('Ask something else', 'Tanya soalan lain')}</a><a class="btn o full" href="tel:+${CAFE_WA}">${T('Call 018-471 0719', 'Telefon 018-471 0719')}</a></div></div>`; d.showModal() };
$('talk').onclick = e => { if (e.target == $('talk') || e.target.closest('[data-x],a')) $('talk').close() };

/* ---------- spin the table ---------- */
{ const N = SPIN.length, st = 360 / N; let ang = 0, v = 0, run = 0, drag = null, lt = 0, seen = -1;
  const at = () => ((Math.round(-ang / st) % N) + N) % N, draw = () => { $('ring').style.transform = `rotate(${ang}deg)`; A('.sp', $('ring')).forEach(e => e.firstElementChild.style.transform = `rotate(${-ang - e.dataset.i * st}deg)`); const i = at(); if (i != seen) { seen = i; $('hubn').textContent = nm(IT[SPIN[i]]); A('.sp', $('ring')).forEach(e => e.classList.toggle('on', e.dataset.i == i)); if (drag || run) navigator.vibrate?.(6) } };
  window.__spin = () => { $('ring').innerHTML = SPIN.map((id, i) => `<div class="sp" data-i="${i}" style="transform:rotate(${i * st}deg)"><img loading="lazy" src="img/d-${IT[id].i}.webp" width="110" height="110" alt=""></div>`).join(''); seen = -1; $('huba').textContent = ORDERING ? T('Add', 'Tambah') : T('Save', 'Simpan'); draw() };
  const settle = () => { const to = Math.round(ang / st) * st, f = () => { if (drag || run) return; ang += (to - ang) * .16; if (Math.abs(to - ang) < .08) { ang = to; draw(); return } draw(); requestAnimationFrame(f) }; still ? (ang = to, draw()) : f() };
  const roll = () => { if (run) return; run = 1; const f = () => { if (drag) { run = 0; return } ang += v; v *= .982; draw(); if (Math.abs(v) > .35) requestAnimationFrame(f); else { run = 0; settle() } }; requestAnimationFrame(f) };
  const a = e => { const r = $('rt').getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI };
  $('rt').onpointerdown = e => { if (e.target.closest('button')) return; drag = { a: a(e), g: ang }; v = 0; lt = performance.now(); $('rt').setPointerCapture(e.pointerId) };
  $('rt').onpointermove = e => { if (!drag) return; let d = a(e) - drag.a; d = ((d + 540) % 360) - 180; const n = performance.now(); ang += d; v = mix(v, d / Math.max(1, n - lt) * 16, .5); drag.a = a(e); lt = n; draw() };
  $('rt').onpointerup = $('rt').onpointercancel = () => { if (!drag) return; drag = null; v = clamp(v, -26, 26); Math.abs(v) > 1.5 && !still ? roll() : settle() };
  $('spgo').onclick = () => { if (run) return; if (still) { ang -= st * (1 + Math.floor(Math.random() * (N - 1))); return settle() } v = 15 + Math.random() * 9; roll() };
  $('huba').onclick = () => { if (run) return; const i = IT[SPIN[at()]]; if (!ORDERING && S.cart[i.id]) return picks(); add(i.id); toast(nm(i) + SAVED()) } }

const SAVED = () => ORDERING ? T(' is on your table.', ' ada di meja anda.') : T(' is saved for your visit.', ' disimpan untuk lawatan anda.');

/* ---------- four big plates ---------- */
let star = 0;
function stars() {
  $('reel').innerHTML = STARS.map((s, i) => { const t = T(s.en, s.ms), p = s.add.length > 1; return `<article class="star" data-i="${i}" style="color:${s.fg}"><div><h3>${t[0]}</h3><p>${t[1]}</p><div class="acts"><button class="btn w" data-add="${s.add}">${ORDERING ? p ? T('Add both to my table', 'Tambah kedua-duanya') : T('Add to my table', 'Tambah ke meja saya') : T('Save it for my visit', 'Simpan untuk lawatan saya')}</button></div></div><img ${i ? 'loading="lazy"' : ''} src="img/${s.img}.webp" width="900" height="1138" alt="${t[0]}"></article>` }).join('');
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
const revs = () => $('rv').innerHTML = REVIEWS.map(r => `<li><span class="st5" role="img" aria-label="${T('5 out of 5 stars', '5 daripada 5 bintang')}">★★★★★</span><p>“${r[1]}”</p><b>${r[0]}</b><span class="f"><a href="https://maps.google.com/maps?cid=${r[2]}" target="_blank" rel="noopener">${T('on Google', 'di Google')}</a></span></li>`).join('');

/* ---------- the menu ---------- */
const plus = i => { const n = S.cart[i.id] || 0; return `<button class="pl ${n ? 'on' : ''}" data-add="${i.id}" ${sold(i) ? 'disabled' : ''} aria-label="${ORDERING ? T('Add', 'Tambah') : n ? T('Remove', 'Buang') : T('Save', 'Simpan')} ${esc(nm(i))}${ORDERING && n ? ', ' + n + T(' on your table', ' di meja anda') : ''}">${n ? ORDERING ? n : '✓' : '+'}</button>` };
const pr = i => sold(i) ? `<span class="price">${T('Sold out today', 'Habis hari ini')}</span>` : price(i) ? `<span class="price">${rm(price(i))}</span>` : '';
const hit = i => { const q = $('ms').value.trim().toLowerCase(); return !q || [i.en, i.ms, i.e, i.m, i.d ? 'drink minuman' : 'food makanan'].join(' ').toLowerCase().includes(q) };
function menu() {
  $('mlead').textContent = ORDERING ? T('Add what you like and watch your table fill up. Your order goes to us on WhatsApp.', 'Tekan tambah dan lihat meja anda terisi. Kami terima pesanan melalui WhatsApp.') : T('Save what looks good. It goes in your booking message, so the café knows what you came for.', 'Simpan apa yang menarik. Ia masuk dalam mesej tempahan supaya kafe tahu pilihan anda.'); $('ms').placeholder = T('Try matcha, lamb or cake', 'Cuba matcha, lamb atau kek');
  $('tabs').innerHTML = MENU.map(c => `<button data-c="${c.id}">${T(c.en, c.ms)}</button>`).join('');
  $('mlist').innerHTML = MENU.map(c => { const I = c.items.map(x => IT[x[0]]).filter(hit); if (!I.length) return ''; const all = I.filter(i => i.i), side = all.length && all.length < 3, ph = c.pic ? [] : all, no = I.filter(i => !ph.includes(i));
    return `<section id="m-${c.id}" class="${side ? 'side2' : ''} n${ph.length}"><h2>${T(c.en, c.ms)}</h2>${c.pic ? `<img class="cpic" loading="lazy" src="img/${c.pic}.webp" width="900" height="933" alt="${T(...c.alt)}">` : ''}${ph.length ? `<div class="cards">${ph.map(i => `<article class="card ${sold(i) ? 'sold' : ''}"><button class="ph" data-item="${i.id}" aria-label="${esc(nm(i))}"><img loading="lazy" src="img/d-${i.i}.webp" width="520" height="520" alt=""></button>${sold(i) ? `<span class="tagn">${T('Sold out', 'Habis')}</span>` : i.n ? `<span class="tagn">${T('New', 'Baharu')}</span>` : ''}${plus(i)}<h3>${nm(i)}</h3><p>${T(i.e, i.m)}</p>${pr(i)}</article>`).join('')}</div>` : ''}${no.length ? `<div class="rows">${no.map(i => `<div class="row ${sold(i) ? 'sold' : ''}">${i.i ? `<img loading="lazy" src="img/d-${i.i}.webp" width="60" height="60" alt="">` : ''}<div><h3>${nm(i)}</h3><p>${T(i.e, i.m)}</p></div>${pr(i)}${plus(i)}</div>`).join('')}</div>` : ''}</section>` }).join('');
  { const no = !$('mlist').children.length; $('none').hidden = !no; if (no) $('none').innerHTML = `${T("That's not on this list.", 'Itu tiada dalam senarai ini.')} <a target="_blank" rel="noopener" href="${wa(T('Hi The Table! Do you have ', 'Hai The Table! Ada ') + $('ms').value.trim() + '?')}">${T('Ask the café on WhatsApp', 'Tanya kafe di WhatsApp')}</a>`; A('#tabs button').forEach(b => b.disabled = !$('m-' + b.dataset.c)) }
  spy();
}
function spy() { if ($('menu').hidden) return; const y = innerHeight * .4; let c = $('mlist').firstElementChild?.id.slice(2); A('#mlist section').forEach(s => { if (s.getBoundingClientRect().top < y) c = s.id.slice(2) }); A('#tabs button').forEach(b => { const on = b.dataset.c == c, was = b.hasAttribute('aria-current'); if (on && !was) { b.setAttribute('aria-current', 'true'); $('tabs').scrollTo({ left: b.offsetLeft - 20, behavior: still ? 'instant' : 'smooth' }) } else if (!on) b.removeAttribute('aria-current') }) }
$('ms').oninput = menu;
$('tabs').onclick = e => { const b = e.target.closest('button'); if (b) $('m-' + b.dataset.c).scrollIntoView({ behavior: still ? 'instant' : 'smooth' }) };
function add(id, n = 1) { if (sold(IT[id])) return toast(T('Sold out today, sorry.', 'Maaf, habis hari ini.')); S.cart[id] = clamp((S.cart[id] || 0) + n, 0, ORDERING ? 20 : 1); if (!ORDERING && n > 0) S.eat = 1; if (!S.cart[id]) { delete S.cart[id]; delete S.memo[id] } last = n > 0 ? id : ''; changed() }
let last = '';
function changed() { save(); A('.pl').forEach(b => { const i = IT[b.dataset.add]; if (i) b.outerHTML = plus(i) }); tray(); if ($('order').open) ORDERING ? order() : picks(); slab() }
function tray() { const n = count(); $('tray').hidden = !n || (!$('book').hidden && !!S.eat); $('trayn').textContent = n; $('trayt').textContent = ORDERING ? T('Your table', 'Meja anda') : T('Saved for your visit', 'Disimpan untuk lawatan'); $('tray').classList.remove('bump'); $('tray').offsetWidth; if (n) $('tray').classList.add('bump') }

/* the table that sets itself, with the real dishes */
function table(g, tag, fall) {
  const P = items().flatMap(([i, n]) => [[i, n]]), a = Math.ceil(g / 2), seat = n => '<i></i>'.repeat(Math.min(n, 10));
  const empty = Math.max(0, Math.min(g, 12) - items().filter(([i]) => !i.d).reduce((s, [, n]) => s + n, 0));
  return `<div class="tt">${g ? `<div class="seats n">${seat(a)}</div><div class="seats s">${seat(g - a)}</div>` : ''}<div class="top2 ${tag ? 'tg' : ''}">${P.map(([i, n]) => `<div class="dishp ${i.d ? 'dr' : ''} ${i.id == fall ? 'drop' : ''}">${i.i ? `<img src="img/d-${i.i}.webp" alt="">` : esc(nm(i))}${n > 1 ? `<b>${n}</b>` : ''}</div>`).join('')}${g ? '<div class="dishp e"></div>'.repeat(empty) : ''}${tag ? `<span class="card2">${tag}</span>` : ''}</div></div>`;
}

/* a closer look at one dish */
function item(id) {
  const i = IT[id], d = $('item'); let n = 1; d.classList.add('item');
  d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><img src="img/${i.i == 'nero' || i.i == 'lamb' || i.i == 'tomyum' || i.i == 'butter' ? i.i : 'd-' + i.i}.webp" width="900" height="900" alt="${esc(nm(i))}"><div class="ib"><h2>${nm(i)}</h2><p>${T(i.e, i.m)}</p><p class="price">${price(i) ? rm(price(i)) : `<a target="_blank" rel="noopener" href="${wa(T('Hi The Table! How much is the ', 'Hai The Table! Berapa harga ') + nm(i) + '?')}">${T('Ask the price on WhatsApp', 'Tanya harga di WhatsApp')}</a>`}</p>${sold(i) ? `<p><b>${T('Sold out today', 'Habis hari ini')}</b></p>` : !ORDERING ? `<div class="acts"><button class="btn full" id="ip">${S.cart[id] ? T('Remove it from my visit', 'Buang daripada lawatan saya') : T('Save it for my visit', 'Simpan untuk lawatan saya')}</button></div>` : `<label>${T('A note for the kitchen (optional)', 'Nota untuk dapur (pilihan)')}<input id="im" maxlength="80" value="${esc(S.memo[id] || '')}" placeholder="${i.d ? T('Less sweet, less ice', 'Kurang manis, kurang ais') : T('Less spicy, sauce on the side', 'Kurang pedas, sos asing')}"></label><div class="ibf"><div class="stp m"><button data-n="-1" aria-label="${T('Fewer', 'Kurang')}">−</button><output>1</output><button data-n="1" aria-label="${T('More', 'Lagi')}">+</button></div><button class="btn" id="ia">${T('Add to my table', 'Tambah ke meja saya')}</button></div>`}</div>`;
  d.onclick = e => { const b = e.target.closest('button'); if (e.target == d || b?.hasAttribute('data-x')) return d.close(); if (b?.dataset.n) { n = clamp(n + +b.dataset.n, 1, 20); d.querySelector('output').textContent = n } if (b?.id == 'ip') { const on = S.cart[id]; add(id, on ? -1 : 1); d.close(); if (!on) toast(nm(i) + SAVED()) } if (b?.id == 'ia') { const v = $('im').value.trim(); if (v) S.memo[id] = v; else delete S.memo[id]; add(id, n); d.close(); toast(nm(i) + T(' is on your table.', ' ada di meja anda.')) } };
  d.showModal();
}

/* dishes saved for the visit */
function picks() {
  const d = $('order'), I = items(); if (!I.length) { if (d.open) d.close(); return }
  d.innerHTML = `<div class="sx"><button data-x aria-label="${T('Close', 'Tutup')}">×</button></div><div class="ob"><h2>${T('For your visit', 'Untuk lawatan anda')}</h2>${table(0, '', last)}<ul class="ol">${I.map(([i]) => `<li><div><b>${nm(i)}</b>${price(i) ? `<small>${rm(price(i))}</small>` : ''}</div><button class="lk rmv" data-q="${i.id}" data-n="-1" aria-label="${T('Remove', 'Buang')} ${esc(nm(i))}">${T('Remove', 'Buang')}</button></li>`).join('')}</ul><p class="hint">${T("This isn't an order. The list goes in your booking message, so the café knows what you're coming for.", 'Ini bukan pesanan. Senarai ini masuk dalam mesej tempahan supaya kafe tahu pilihan anda.')}</p><div class="acts"><button class="btn big full" id="oeat">${T('Book a table with these', 'Tempah meja dengan ini')}</button></div></div>`;
  if (!d.open) d.showModal(); last = '';
}
/* the order: only used when ORDERING is on */
let how = 'pick', pd = 0, pt = 0, on = '', oo = '';
const total = () => { let s = 0, un = 0; items().forEach(([i, n]) => price(i) ? s += price(i) * n : un += n); return [s, un] };
const list = () => items().map(([i, n]) => !ORDERING ? `- ${nm(i)}` : `${n} × ${nm(i)}${price(i) ? ' (' + rm(price(i) * n) + ')' : ''}${S.memo[i.id] ? '\n    ' + S.memo[i.id] : ''}`).join('\n');
const totLine = () => { const [s, un] = total(); return s && !un ? rm(s) : s ? rm(s) + T(' + items the café will price', ' + item yang akan dihargakan oleh kafe') : T('The café will confirm it', 'Kafe akan mengesahkannya') };
const mark = () => T('(Sent from the Panthera demo website)', '(Dihantar dari laman demo Panthera)');
const pickTimes = d => { const n = myt(); if (shut(d) || ram(d)) return []; const r = []; for (let m = first(d) + 30; m <= HOURS.lastPick; m += 30) if (d > n.d || m >= n.m + 30) r.push(m); return r };
const orderText = () => [T("Hi The Table! I'd like to order for pick-up.", 'Hai The Table! Saya ingin memesan untuk diambil.'), T('Name', 'Nama') + ': ' + (on || '…'), T('Pick up', 'Ambil') + ': ' + long(pd) + ', ' + (pt ? fm(pt) : '…'), '', list(), '', T('Total', 'Jumlah') + ': ' + totLine(), oo && T('Note', 'Nota') + ': ' + oo, mark()].filter(x => x !== '' || 1).filter(x => x !== false && x != null).join('\n').replace(/\n{3,}/g, '\n\n');
function order(first1) {
  const d = $('order'), I = items(), top = d.scrollTop; if (!I.length) { if (d.open) d.close(); return }
  const n = myt(), days = Array.from({ length: 8 }, (_, k) => n.d + k * DAY).filter(x => pickTimes(x).length); if (!days.includes(pd)) pd = days[0]; const ts = pickTimes(pd); if (!ts.includes(pt)) pt = ts[0];
  const mate = I.map(([i]) => i.w).find(w => w && !S.cart[w] && !sold(IT[w])), link = ORDER_LINK;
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
$('tray').onclick = () => ORDERING ? order() : picks();
document.addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (b && !b.closest('.star')) return add(b.dataset.add, !ORDERING && S.cart[b.dataset.add] ? -1 : 1); if (b) { b.dataset.add.split(',').forEach(i => add(i)); toast(ORDERING ? T('On your table.', 'Ada di meja anda.') : T('Saved for your visit.', 'Disimpan untuk lawatan anda.')) } const i = e.target.closest('[data-item]'); if (i) item(i.dataset.item) });

/* ---------- booking ---------- */
const OCC = [['', 'Just eating', 'Makan biasa'], ['bday', 'Birthday', 'Hari jadi'], ['fam', 'Family meal', 'Makan keluarga'], ['work', 'Work meeting', 'Mesyuarat'], ['iftar', 'Iftar', 'Iftar']];
let pg = null; // the calendar shows five weeks at a time, starting from this week
const week0 = () => { const n = myt().d; return n - wd(n) * DAY }, LASTDAY = () => week0() + 69 * DAY;
function cal() {
  const n = myt().d, w0 = week0(); pg = pg ?? clamp(Math.floor((S.d - w0) / (35 * DAY)), 0, 1);
  const a = w0 + pg * 35 * DAY, sun = Date.UTC(2026, 0, 4); let r = 0;
  const cells = Array.from({ length: 35 }, (_, i) => { const d = a + i * DAY, dt = new Date(d).getUTCDate(), ok = d >= n && d <= LASTDAY() && times(d).length, m = ram(d); if (m && ok) r = 1; return `<button type="button" data-d="${d}" ${ok ? '' : 'disabled'} aria-pressed="${d == S.d}" class="${m ? 'rm' : ''} ${d == n ? 'td' : ''}" aria-label="${long(d)}${m ? ', Ramadan' : ''}${wd(d) == HOURS.rest ? T(', closed', ', tutup') : ''}">${dt}${dt == 1 || i == 0 ? `<small>${fd(d, { month: 'short' })}</small>` : ''}</button>` }).join('');
  $('cal').innerHTML = `<div class="calh"><button type="button" data-m="0" ${pg ? '' : 'disabled'} aria-label="${T('Earlier dates', 'Tarikh lebih awal')}">‹</button><span>${fd(a, { month: 'long' })}${T(' to ', ' hingga ')}${fd(a + 34 * DAY, { month: 'long', year: 'numeric' })}</span><button type="button" data-m="1" ${pg ? 'disabled' : ''} aria-label="${T('Later dates', 'Tarikh seterusnya')}">›</button></div><div class="cg">${Array.from({ length: 7 }, (_, i) => `<span>${fd(sun + i * DAY, { weekday: 'short' }).slice(0, 3)}</span>`).join('')}${cells}</div><p class="key">${r ? `<span><i></i>${T('Ramadan (expected dates)', 'Ramadan (tarikh jangkaan)')}</span>` : ''}<span>${T('Closed on Thursdays.', 'Tutup setiap Khamis.')}</span></p>`;
}
$('cal').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.m) { pg = +b.dataset.m; cal(); $('cal').querySelector('.calh button:not(:disabled)')?.focus({ preventScroll: true }) } else { S.d = +b.dataset.d; if (ram(S.d)) S.occ = 'iftar'; else if (S.occ == 'iftar') S.occ = ''; books(); $('cal').querySelector('[aria-pressed=true]')?.focus({ preventScroll: true }) } };
const pre = () => S.eat && count();
const bookText = (name = $('fn').value.trim(), note = $('fo').value.trim()) => { const o = OCC.find(x => x[0] == S.occ); const was = S.chg && S.req.find(r => r.id == S.chg); return [was ? T("Hi The Table! I'd like to change my booking.", 'Hai The Table! Saya ingin menukar tempahan saya.') : T("Hi The Table! I'd like to book a table.", 'Hai The Table! Saya ingin menempah meja.'), was && T('It was', 'Asalnya') + ': ' + when(was) + ', ' + was.g + T(' people', ' orang') + '\n', T('Name', 'Nama') + ': ' + (name || '…'), T('Date', 'Tarikh') + ': ' + long(S.d), T('Time', 'Masa') + ': ' + (S.t ? fm(S.t) : '…'), T('Guests', 'Tetamu') + ': ' + S.g, S.occ && T('Occasion', 'Acara') + ': ' + T(o[1], o[2]), note && T('Note', 'Nota') + ': ' + note, pre() && '\n' + (ORDERING ? T('Please have ready:', 'Tolong sediakan:') : T("We'd like to try:", 'Kami ingin cuba:')) + '\n' + list() + '\n', mark()].filter(Boolean).join('\n') };
const say = () => { $('sum').textContent = bookText() };
function slab() { if (!S.d) return; const x = pre(); $('set').innerHTML = table(S.g, fd(S.d, { weekday: 'short', day: 'numeric', month: 'short' }) + (S.t ? ', ' + fm(S.t) : ''), last); if (!S.eat) A('.dishp:not(.e)', $('set')).forEach(e => e.remove()); if (!S.eat) { const n = Math.min(S.g, 12) - A('.dishp.e', $('set')).length, p = $('set').querySelector('.top2'); for (let i = 0; i < n; i++) p.insertAdjacentHTML('afterbegin', '<div class="dishp e"></div>') }
  $('sethint').innerHTML = x ? (ORDERING ? T(`${x} item${x > 1 ? 's' : ''} will be ready when you sit down. `, `${x} hidangan akan sedia apabila anda duduk. `) : T(`${x} saved dish${x > 1 ? 'es go' : ' goes'} in your message. `, `${x} hidangan pilihan masuk dalam mesej anda. `)) + `<button type="button" class="lk" id="noeat"><u>${T('Leave them out', 'Buang daripada tempahan')}</u></button>` : count() ? `<button type="button" class="lk" id="yeseat"><u>${T('Put the dishes I picked on this table', 'Letak hidangan pilihan saya di meja ini')}</u></button>` : `<a href="#menu">${T('Save dishes you want to try', 'Simpan hidangan yang anda ingin cuba')}</a>`; say() }
$('sethint').onclick = e => { const b = e.target.closest('button'); if (b) { S.eat = b.id == 'yeseat' ? 1 : 0; save(); slab(); tray() } };
function books() {
  const n = myt().d; if (!(S.d >= n) || S.d > LASTDAY() || !times(S.d).length) { S.d = n; while (!times(S.d).length) S.d += DAY; S.t = 0 } if (S.t && !times(S.d).includes(S.t)) S.t = 0;
  $('f').querySelector('.btn.full').textContent = S.chg ? T('Send the change on WhatsApp', 'Hantar perubahan di WhatsApp') : T('Send it on WhatsApp', 'Hantar di WhatsApp'); $('gn').textContent = S.g; $('gm').disabled = S.g < 2; $('gp').disabled = S.g > 19;
  const ts = times(S.d), part = (t, f) => { const x = ts.filter(f); return x.length ? `<p>${t}</p><div>` + x.map(m => `<button type="button" data-t="${m}" aria-pressed="${m == S.t}">${fm(m)}</button>`).join('') + '</div>' : '' };
  $('sl').innerHTML = ram(S.d) ? part(T('Iftar, be seated before Maghrib', 'Iftar, duduk sebelum Maghrib'), m => m < 1200) + part(T('After Maghrib', 'Selepas Maghrib'), m => m >= 1200) + `<p class="hint">${T('Ramadan hours and menu are not out yet. The café confirms both when it replies.', 'Waktu dan menu Ramadan belum diumumkan. Kafe akan mengesahkannya semasa membalas.')}</p>` : part(T('Afternoon', 'Petang'), m => m < 1080) + part(T('Dinner', 'Makan malam'), m => m >= 1080);
  $('occ').innerHTML = OCC.filter(o => o[0] != 'iftar' || ram(S.d)).map(o => `<button type="button" data-o="${o[0]}" aria-pressed="${o[0] == S.occ}">${T(o[1], o[2])}</button>`).join('');
  cal(); slab(); save();
}
$('gm').onclick = () => { S.g = Math.max(1, S.g - 1); books() }; $('gp').onclick = () => { S.g = Math.min(20, S.g + 1); books() };
$('sl').onclick = e => { const b = e.target.closest('button'); if (b) { S.t = +b.dataset.t; $('err').textContent = ''; books(); $('sl').querySelector('[aria-pressed=true]').focus({ preventScroll: true }) } };
$('occ').onclick = e => { const b = e.target.closest('button'); if (b) { S.occ = b.dataset.o; books() } };
$('fn').oninput = $('fo').oninput = () => { $('fn').removeAttribute('aria-invalid'); $('err').textContent = ''; say() };
$('f').onsubmit = e => { e.preventDefault(); const t = S.t; books(); if (!S.t) { $('err').textContent = t ? T('That time has just passed. Please choose another.', 'Masa itu baru sahaja berlalu. Sila pilih yang lain.') : T('Please choose a time.', 'Sila pilih masa.'); $('tl').focus(); $('tl').scrollIntoView({ block: 'center' }); return }
  const name = $('fn').value.trim(); if (!name) { $('err').textContent = T('Please add your name.', 'Sila isi nama anda.'); $('fn').setAttribute('aria-invalid', 'true'); $('fn').focus(); return }
  sendBook(name, $('fo').value.trim()); $('mine').scrollIntoView({ block: 'center', behavior: still ? 'instant' : 'smooth' }) };
function sendBook(name, note) { go(wa(bookText(name, note))); const old = S.req.find(r => r.id == S.chg); if (old) old.st = 'cancelled'; log({ k: 'book', name, d: S.d, t: S.t, g: S.g, occ: S.occ, note, text: pre() ? list() : '' }); if (S.eat) { S.cart = {}; S.memo = {}; S.eat = 0; menu(); tray() } S.t = 0; S.chg = 0; S.occ = ''; $('fo').value = ''; books(); mine(); toast(T('Booking ready in WhatsApp. Press send there.', 'Tempahan sedia di WhatsApp. Tekan hantar di sana.')) }

/* ---------- the guest's own requests, kept on their phone ---------- */
const log = r => { S.req.unshift({ id: Date.now(), st: 'sent', ...r }); S.req = S.req.slice(0, 30); save() };
const STAT = { sent: ['Waiting for the café', 'Menunggu kafe'], confirmed: ['Confirmed', 'Disahkan'], declined: ["The café can't do this one", 'Kafe tidak dapat menerima'], cancelled: ['Cancelled', 'Dibatalkan'] };
const kind = r => r.k == 'book' ? T(`Table for ${r.g}`, `Meja untuk ${r.g}`) : r.k == 'order' ? T('Pick-up order', 'Pesanan ambil sendiri') : T(`Catering for ${r.g}`, `Katering untuk ${r.g}`);
const when = r => long(r.d) + (r.t ? ', ' + fm(r.t) : '');
function mine() {
  const R = S.req.filter(r => r.d >= myt().d && r.st != 'cancelled').slice(0, 3);
  $('mine').innerHTML = R.map(r => `<article class="tk"><h3>${kind(r)}</h3><span class="st ${r.st}">${T(...STAT[r.st])}</span><p>${when(r)}${r.occ ? ', ' + T(...OCC.find(o => o[0] == r.occ).slice(1)).toLowerCase() : ''}</p>${r.st == 'declined' ? '' : `<div class="acts">${r.t ? `<button class="btn o s" data-r="${r.id}" data-a="ics">${T('Add to calendar', 'Tambah ke kalendar')}</button>` : ''}${r.k == 'book' ? `<button class="btn o s" data-r="${r.id}" data-a="share">${T('Tell your friends', 'Beritahu kawan')}</button><button class="btn o s" data-r="${r.id}" data-a="change">${T('Change it', 'Tukar')}</button>` : ''}<button class="btn o s" data-r="${r.id}" data-a="cancel">${T('Cancel it', 'Batalkan')}</button></div>`}</article>`).join('');
}
$('mine').onclick = e => { const b = e.target.closest('button'); if (!b) return; const r = S.req.find(x => x.id == b.dataset.r);
  if (b.dataset.a == 'ics') { const z = m => new Date(r.d + m * 6e4 - 288e5).toISOString().replace(/[-:]|\.\d+/g, ''), f = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Panthera//The Table demo//EN', 'BEGIN:VEVENT', 'UID:' + r.id + '@the-table-demo', 'DTSTAMP:' + z(0), 'DTSTART:' + z(r.t), 'DTEND:' + z(r.t + (r.k == 'book' ? 90 : 15)), 'SUMMARY:' + kind(r) + ', The Table', 'LOCATION:39 Jalan Green Hall\\, 10200 George Town\\, Penang', 'DESCRIPTION:' + T('Wait for the café to confirm on WhatsApp: 018-471 0719', 'Tunggu pengesahan kafe di WhatsApp: 018-471 0719'), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n')], { type: 'text/calendar' }), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = 'the-table.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3) }
  if (b.dataset.a == 'share') { const t = T(`Jom! Table for ${r.g} at The Table, ${when(r)}. 39 Jalan Green Hall, George Town.`, `Jom! Meja untuk ${r.g} di The Table, ${when(r)}. 39 Jalan Green Hall, George Town.`) + '\n' + PLACE; navigator.share ? navigator.share({ text: t }).catch(() => {}) : go('https://wa.me/?text=' + encodeURIComponent(t)) }
  if (b.dataset.a == 'change') { S.chg = r.id; S.g = r.g; S.d = r.d; S.t = r.t; S.occ = r.occ; pg = null; $('fn').value = r.name; $('fo').value = r.note || ''; books(); $('f').scrollIntoView({ behavior: still ? 'instant' : 'smooth' }); toast(T('Change what you need, then send.', 'Tukar apa yang perlu, kemudian hantar.')) }
  if (b.dataset.a == 'cancel') { go(wa([T('Hi The Table, I need to cancel this, sorry:', 'Hai The Table, maaf, saya perlu batalkan ini:'), kind(r), when(r), T('Name', 'Nama') + ': ' + r.name, mark()].join('\n'))); r.st = 'cancelled'; if (S.chg == r.id) { S.chg = 0; books() } save(); mine(); toast(T('Cancelled here. Press send in WhatsApp to tell the café.', 'Dibatalkan di sini. Tekan hantar di WhatsApp untuk beritahu kafe.')) } };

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
  const n = myt().d, base = Date.UTC(2026, 0, 4);
  const rows = [[[5, 6, 0, 1, 2, 3], hr(HOURS.open)], [[4], 0]], nmd = i => fd(base + i * DAY, { weekday: 'long' });
  $('days').innerHTML = rows.map(([ds, o]) => `<li class="${ds.includes(wd(n)) ? 't' : ''} ${o ? '' : 'x'}"><span>${ds.length > 1 ? nmd(ds[0]) + T(' to ', ' hingga ') + nmd(ds[ds.length - 1]) : nmd(ds[0])}</span><span>${o ? o + T(' to ', ' hingga ') + hr(HOURS.close) : T('Closed', 'Tutup')}</span></li>`).join('');
  const to = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('The Table Specialty Coffee, 39 Jalan Green Hall, George Town');
  $('from').innerHTML = [[T('Where I am now', 'Lokasi saya sekarang'), to], [T('Penang Town Hall, on foot', 'Dewan Bandaran, berjalan kaki'), to + '&travelmode=walking&origin=' + encodeURIComponent('Penang Town Hall, George Town')], [T('Fort Cornwallis, on foot', 'Fort Cornwallis, berjalan kaki'), to + '&travelmode=walking&origin=' + encodeURIComponent('Fort Cornwallis, George Town')], ['Waze', 'https://waze.com/ul?ll=5.4223081,100.3395382&navigate=yes']].map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join('');
  A('.chat').forEach(a => a.href = wa(T('Hi The Table, I have a question.', 'Hai The Table, saya ada pertanyaan.')));
}

/* ---------- language, pages, start ---------- */
A('[data-ms]').forEach(e => e.dataset.en = e.textContent);
function lang(x) { S.l = x; save(); document.documentElement.lang = ['en', 'ms'][x]; A('[data-ms]').forEach(e => e.textContent = x ? e.dataset.ms : e.dataset.en); A('[data-msl]').forEach(e => { e.dataset.enl = e.dataset.enl || e.getAttribute('aria-label'); e.setAttribute('aria-label', x ? e.dataset.msl : e.dataset.enl) }); A('.lang button').forEach((b, i) => b.setAttribute('aria-pressed', i == x)); $('err').textContent = $('cerr').textContent = ''; now(); ask(); __spin(); stars(); book(); revs(); menu(); books(); mine(); cater(); visit(); tray() }
document.querySelector('.lang').onclick = e => { const b = e.target.closest('button'); if (b) lang(b.dataset.l == 'ms' ? 1 : 0) };
const PG = ['home', 'menu', 'book', 'catering', 'visit'];
function route(e) {
  const h = location.hash.slice(1), p = PG.includes(h) ? h : 'home'; A('.page').forEach(s => s.hidden = s.id != p); A('dialog').forEach(d => d.open && d.close());
  A('.top a,.tabbar a').forEach(a => a.hash == '#' + (h == 'story' ? 'story' : p) || (a.closest('.tabbar') && a.hash == '#' + p) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (p == 'book') { mine(); books() } if (p != 'home') document.documentElement.classList.remove('intro', 'outside'); if (p == 'home') { ask(); pick(star, 1) } tray(); $('tray').classList.remove('bump');
  if (h == 'story' || h == 'spin') $(h).scrollIntoView(); else if (e) { scrollTo(0, 0); $(p).querySelector('h1')?.focus({ preventScroll: true }) } spy(); walk(1);
}
addEventListener('hashchange', route);
A('a[href="#story"]').forEach(a => a.addEventListener('click', () => { if (location.hash == '#story') $('story').scrollIntoView({ behavior: still ? 'instant' : 'smooth' }) }));
let tick = 0; const frame = () => { if (!tick) { tick = 1; requestAnimationFrame(() => { tick = 0; walk(); spy() }) } };
addEventListener('scroll', frame, { passive: true });
let vw0 = innerWidth; addEventListener('resize', () => { frame(); if (innerWidth != vw0) { const was = one; vw0 = innerWidth; pick(star, 1); if (was != (innerWidth <= 860)) { at = 0; book() } } });
addEventListener('storage', e => { if (e.key == KEY) { load(); menu(); books(); mine(); tray() } });
history.scrollRestoration = 'manual';
document.documentElement.classList.toggle('still', still);
lang(S.l ? 1 : 0); route(); walkInit(); setInterval(now, 3e4); document.fonts?.ready.then(ask);
}
