/* Núcleo: motor de diapositivas con transiciones, animaciones, fondo de red neuronal, gráficas y utilidades. */
'use strict';
const SLIDES = [];
let DATOS = null;      // /api/info  (modelo CIFAR-10)
let WK = null;         // /api/weka/info (Parte 1 en WEKA)
let ACTUAL = -1;
let LIMPIEZA = [];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.childElementCount > 1 ? t.content : t.content.firstElementChild; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
const alSalir = fn => LIMPIEZA.push(fn);
const esperar = ms => new Promise(r => setTimeout(r, ms));
const nombreClase = i => DATOS ? DATOS.clases_es[i] : String(i);
function reg(def) { SLIDES.push(def); }

/* ---- Modo estático (GitHub Pages): sin servidor, las demos reproducen resultados reales guardados ---- */
const ESTATICO = { v: false };
const urlImg = i => ESTATICO.v ? `img/${i}.png` : `/api/img/${i}.png`;
const urlFoto = n => ESTATICO.v ? `fotos/${n}.jpg` : `/api/foto/${n}.jpg`;
const urlCaptura = n => ESTATICO.v ? `capturas/${n}.png` : `/api/captura/${n}.png`;
const _cacheJSON = {};
async function cargarJSON(u) { if (!_cacheJSON[u]) _cacheJSON[u] = fetch(u).then(r => r.json()); return _cacheJSON[u]; }
async function jsonEstatico(ruta) {
  const [p, qs] = ruta.split('?'), q = new URLSearchParams(qs || '');
  if (p === '/api/info') return cargarJSON('datos/info.json');
  if (p === '/api/weka/info') return cargarJSON('datos/weka_info.json');
  if (p === '/api/muestra') { const pool = await cargarJSON('datos/muestra.json'); return [...pool].sort(() => Math.random() - .5).slice(0, Math.min(+q.get('n') || 40, pool.length)); }
  if (p === '/api/predecir') { const P = await cargarJSON('datos/predicciones.json'); const k = q.get('foto') ? `${q.get('foto').replace('.jpg', '')}|${q.get('metodo') || 'nearest'}` : `i${q.get('i')}`; return P[k] || { ok: false, error: 'No disponible en la versión web' }; }
  if (p === '/api/mapas') return cargarJSON(`mapas/${q.get('i')}.json`);
  if (p === '/api/celda') { const C = await cargarJSON('datos/celdas.json'); return C[`${q.get('real')}_${q.get('pred')}`] || { ok: true, total: 0, indices: [] }; }
  return { ok: false, error: 'No disponible en la versión web' };
}
function streamEstatico(ruta, onMsg, onFin) {
  let cancelado = false; const timers = [];
  (async () => {
    const R = await cargarJSON('datos/replays.json'), [p, qs] = ruta.split('?'), q = new URLSearchParams(qs || '');
    const lista = p === '/api/stream/weka' ? R.weka[q.get('exp')] : p === '/api/stream/e0' ? R.e0 : p === '/api/stream/matriz' ? R.matriz : null;
    if (!lista) { onMsg({ t: 'error', mensaje: 'Esta demostración solo corre en la versión local.' }); onFin && onFin(); return; }
    const total = Math.max(1, lista.at(-1).dt), esc_ = Math.min(1, (p.endsWith('e0') ? 9000 : 5000) / total);
    lista.forEach(m => timers.push(setTimeout(() => { if (!cancelado) onMsg(m.msg); }, m.dt * esc_)));
    timers.push(setTimeout(() => { if (!cancelado) onFin && onFin(); }, total * esc_ + 60));
  })();
  return () => { cancelado = true; timers.forEach(clearTimeout); };
}

const API = {
  async json(ruta, opc) { if (ESTATICO.v) return jsonEstatico(ruta); const r = await fetch(ruta, opc); return r.json(); },
  stream(ruta, onMsg, onFin) {
    if (ESTATICO.v) return streamEstatico(ruta, onMsg, onFin);
    const ctl = new AbortController();
    (async () => {
      try {
        const r = await fetch(ruta, { signal: ctl.signal }); const rd = r.body.getReader(); const dec = new TextDecoder(); let buf = '';
        for (;;) { const { done, value } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true }); let i;
          while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i); buf = buf.slice(i + 1); if (l.trim()) onMsg(JSON.parse(l)); } }
      } catch (e) { if (e.name !== 'AbortError') onMsg({ t: 'error', mensaje: 'Se perdió la conexión con el servidor.' }); }
      onFin && onFin();
    })();
    return () => ctl.abort();
  },
};

/* ---------------- animaciones ---------------- */
/** Reparte el retraso escalonado entre los elementos .r / .zoom de un contenedor. */
function escalonar(raiz, paso = 1) { let i = 0; $$('.r,.zoom', raiz).forEach(e => { e.style.setProperty('--i', i); i += paso; }); }
/** Cuenta animada: <b data-cuenta="85.41" data-dec="2" data-suf=" %">. */
function contar(raiz) {
  $$('[data-cuenta]', raiz).forEach(el => {
    const fin = parseFloat(el.dataset.cuenta), dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', pre = el.dataset.pre || '', t0 = performance.now() + 350, dur = +(el.dataset.dur || 1400);
    el.textContent = pre + (0).toFixed(dec) + suf;
    const paso = ahora => { const p = Math.min(1, Math.max(0, (ahora - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + (fin * e).toLocaleString('es-MX', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf; if (p < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
  });
}
/** Efecto de escritura. */
function teclear(el, texto, vel = 28) { el.textContent = ''; el.classList.add('cursor'); let i = 0; const t = setInterval(() => { el.textContent = texto.slice(0, ++i); if (i >= texto.length) { clearInterval(t); setTimeout(() => el.classList.remove('cursor'), 900); } }, vel); alSalir(() => clearInterval(t)); }
function tween(desde, hasta, ms, cb) { const t0 = performance.now(); let vivo = true; const f = ahora => { if (!vivo) return; const p = Math.min(1, (ahora - t0) / ms), e = 1 - Math.pow(1 - p, 3); cb(desde + (hasta - desde) * e); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); const stop = () => { vivo = false; }; alSalir(stop); return stop; }

/* ---------------- fondo: red neuronal viva ---------------- */
function fondoRed() {
  const cv = $('#fondo'), g = cv.getContext('2d'); let W, H, nodos = [], mx = -999, my = -999;
  const ajustar = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; const n = Math.round(Math.min(95, W * H / 17000)); nodos = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6, c: Math.random() })); };
  ajustar(); addEventListener('resize', ajustar); addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  (function dib() {
    if (!document.hidden) {
      g.clearRect(0, 0, W, H);
      for (const a of nodos) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
        const dx = a.x - mx, dy = a.y - my, d = Math.hypot(dx, dy); if (d < 140) { a.x += dx / d * .6; a.y += dy / d * .6; } }
      for (let i = 0; i < nodos.length; i++) { const a = nodos[i];
        for (let j = i + 1; j < nodos.length; j++) { const b = nodos[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 150) { g.strokeStyle = `rgba(${a.c > .5 ? '41,227,255' : '139,92,255'},${(1 - d / 150) * .28})`; g.lineWidth = 1; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); } }
        g.fillStyle = a.c > .5 ? 'rgba(41,227,255,.85)' : 'rgba(255,61,242,.7)'; g.beginPath(); g.arc(a.x, a.y, a.r, 0, 7); g.fill(); }
    }
    requestAnimationFrame(dib);
  })();
}

/* ---------------- navegación y transiciones ---------------- */
const GRUPOS = { 0: 'Inicio', 1: 'Parte 1 · WEKA', 2: 'Parte 2 · CNN', 3: 'Cierre' };
function irA(i, forzar) {
  if (i < 0 || i >= SLIDES.length || (i === ACTUAL && !forzar)) return;
  LIMPIEZA.forEach(f => { try { f(); } catch (e) { /* nada */ } }); LIMPIEZA = [];
  const dir = i >= ACTUAL ? 'd' : 'i', esc_ = $('#escena');
  $$('.slide', esc_).forEach(viejo => { viejo.classList.remove('ent-d', 'ent-i'); viejo.classList.add('sal-' + dir); setTimeout(() => viejo.remove(), 560); });
  ACTUAL = i; const s = SLIDES[i];
  const sec = h('<section class="slide"><div class="cuerpo"></div></section>'); sec.classList.add('ent-' + dir); esc_.appendChild(sec);
  const cuerpo = $('.cuerpo', sec);
  if (s.titulo) cuerpo.appendChild(h(`<div><div class="kick r ${s.grupo === 2 ? 'p2' : ''}">${s.kicker || GRUPOS[s.grupo]}</div><h1 class="t r">${s.titulo}</h1>${s.sub ? `<p class="sub r">${s.sub}</p>` : ''}</div>`));
  if (ESTATICO.v && s.vivo) { const sb = $('p.sub', cuerpo); if (sb) sb.insertAdjacentHTML('beforeend', ' <span class="chip am" style="margin-left:6px">versión web: reproduce resultados reales guardados</span>'); }
  const area = h('<div></div>'); cuerpo.appendChild(area);
  try { s.render(area, cuerpo); } catch (e) { area.appendChild(h(`<div class="card rj">Error al dibujar esta diapositiva: ${esc(e.message)}</div>`)); console.error(e); }
  escalonar(cuerpo); contar(cuerpo);
  $('#barra i').style.width = ((i + 1) / SLIDES.length * 100) + '%';
  $$('#puntos i').forEach((p, k) => p.classList.toggle('on', k === i));
  $('#etq').textContent = `${GRUPOS[s.grupo]} · ${i + 1}/${SLIDES.length}`;
  history.replaceState(null, '', '#' + s.id);
  if (window.alCambiarSlide) alCambiarSlide(i);
}

function construirNav() {
  const pts = $('#puntos'); pts.replaceChildren();
  SLIDES.forEach((s, i) => { const p = h(`<i class="p${s.grupo}" title="${esc(s.corto || s.titulo)}"></i>`); p.onclick = () => irA(i); pts.appendChild(p); });
  const rej = $('#indice .rej'); rej.replaceChildren();
  SLIDES.forEach((s, i) => { const t = h(`<div class="tj"><small>${i + 1} · ${GRUPOS[s.grupo]}</small><div style="margin-top:6px">${s.corto || s.titulo}</div></div>`); t.onclick = () => { $('#indice').classList.remove('on'); irA(i); }; rej.appendChild(t); });
}

async function iniciar() {
  fondoRed(); construirNav();
  document.addEventListener('fullscreenchange', () => document.body.classList.toggle('pc', !!document.fullscreenElement));
  ESTATICO.v = location.protocol === 'file:' || !(await fetch('api/muestra?n=1').then(r => r.ok).catch(() => false));
  $('#ant').onclick = () => irA(ACTUAL - 1); $('#sig').onclick = () => irA(ACTUAL + 1);
  $('#btn-indice').onclick = () => $('#indice').classList.toggle('on');
  $('#btn-expo').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.(); };
  $('#visor-x').onclick = () => $('#visor').classList.remove('on');
  document.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { irA(ACTUAL + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') irA(ACTUAL - 1);
    else if (e.key === 'f' || e.key === 'F') $('#btn-expo').click();
    else if (e.key === 'g' || e.key === 'G') toggleGuion();
    else if (e.key === 'i' || e.key === 'I') $('#btn-indice').click();
    else if (e.key === 'Escape') { $('#indice').classList.remove('on'); $('#visor').classList.remove('on'); }
    else if (e.key === 'Home') irA(0); else if (e.key === 'End') irA(SLIDES.length - 1);
  });
  const ini = Math.max(0, SLIDES.findIndex(s => s.id === location.hash.slice(1)));
  irA(ini);
  try {
    [DATOS, WK] = await Promise.all([API.json('/api/info'), API.json('/api/weka/info')]);
    $('#estado-srv').innerHTML = ESTATICO.v ? '<span class="am">● versión web · resultados reales guardados</span>' : '<span class="ok">● en línea</span>';
    irA(ACTUAL, true);
  } catch (e) { $('#estado-srv').innerHTML = '<span class="mal">● sin servidor</span>'; }
}

/* ---------------- gráfica de líneas (canvas) ---------------- */
function grafica(cv, series, o = {}) {
  const dpr = window.devicePixelRatio || 1, W = cv.clientWidth || 600, H = cv.clientHeight || 280;
  cv.width = W * dpr; cv.height = H * dpr; const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
  const m = { l: 56, r: 14, t: 16, b: 36 };
  const S = series.map(s => ({ ...s, pts: s.datos.map((d, i) => Array.isArray(d) ? d : [i + 1, d]).filter(p => p[1] != null && isFinite(p[1])) }));
  const ys = S.flatMap(s => s.pts.map(p => p[1])).concat((o.ref || []).map(r => r.y)), xs = S.flatMap(s => s.pts.map(p => p[0]));
  if (!xs.length) return;
  let x0 = o.xmin ?? Math.min(...xs), x1 = o.xmax ?? Math.max(...xs); if (x0 === x1) x1 = x0 + 1;
  let y0 = o.ymin ?? Math.min(...ys), y1 = o.ymax ?? Math.max(...ys);
  const T = o.log ? v => Math.log10(Math.max(v, 1e-14)) : v => v;
  if (o.log) { y0 = Math.pow(10, Math.floor(T(Math.max(y0, 1e-14)))); y1 = Math.pow(10, Math.ceil(T(y1))); if (y0 === y1) y1 = y0 * 10; } else if (y0 === y1) y1 = y0 + 1;
  const px = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), py = y => H - m.b - (T(y) - T(y0)) / (T(y1) - T(y0)) * (H - m.t - m.b);
  g.font = '11px Consolas,monospace'; g.strokeStyle = '#1d2c58'; g.lineWidth = 1;
  (o.zonas || []).forEach(z => { g.fillStyle = z.color || '#29e3ff18'; g.fillRect(px(z.x0), m.t, px(z.x1) - px(z.x0), H - m.t - m.b); if (z.label) { g.fillStyle = '#8fa3d9'; g.fillText(z.label, px(z.x0) + 4, m.t + 12); } });
  const marcas = []; if (o.log) { for (let e = Math.round(T(y0)); e <= Math.round(T(y1)); e++) marcas.push(Math.pow(10, e)); } else for (let i = 0; i <= 5; i++) marcas.push(y0 + (y1 - y0) * i / 5);
  g.fillStyle = '#8fa3d9';
  marcas.forEach(v => { const y = py(v); g.beginPath(); g.moveTo(m.l, y); g.lineTo(W - m.r, y); g.stroke(); g.textAlign = 'right'; g.fillText(o.pctY ? (v * 100).toFixed(0) + '%' : (o.log ? v.toExponential(0) : (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2))), m.l - 6, y + 4); });
  const nx = Math.min(8, Math.max(2, Math.round(x1 - x0)));
  for (let i = 0; i <= nx; i++) { const v = x0 + (x1 - x0) * i / nx; g.textAlign = 'center'; g.fillText((Math.abs(x1 - x0) > 20 ? v.toFixed(0) : v.toFixed(1)).replace(/\.0$/, ''), px(v), H - m.b + 15); }
  if (o.xlabel) { g.textAlign = 'center'; g.fillText(o.xlabel, (W + m.l) / 2, H - 4); }
  if (o.ylabel) { g.save(); g.translate(12, H / 2); g.rotate(-Math.PI / 2); g.textAlign = 'center'; g.fillText(o.ylabel, 0, 0); g.restore(); }
  (o.ref || []).forEach(r => { const y = py(r.y); g.strokeStyle = r.color || '#ff4d6d'; g.setLineDash([6, 4]); g.beginPath(); g.moveTo(m.l, y); g.lineTo(W - m.r, y); g.stroke(); g.setLineDash([]); g.fillStyle = r.color || '#ff4d6d'; g.textAlign = 'right'; g.fillText(r.label, W - m.r - 4, y - 5); g.strokeStyle = '#1d2c58'; });
  S.forEach(s => { g.strokeStyle = s.color || '#29e3ff'; g.shadowColor = s.color || '#29e3ff'; g.shadowBlur = 8; g.lineWidth = s.grosor || 2; g.setLineDash(s.dash || []); g.beginPath();
    s.pts.forEach((p, i) => { const x = px(p[0]), y = py(p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.stroke(); g.setLineDash([]); g.shadowBlur = 0;
    if (s.puntos) s.pts.forEach(p => { g.fillStyle = s.color; g.beginPath(); g.arc(px(p[0]), py(p[1]), s.radio || 3, 0, 7); g.fill(); }); });
  let lx = m.l + 8; g.textAlign = 'left'; const ly = m.t + 22;
  S.forEach(s => { if (!s.nombre) return; g.fillStyle = s.color || '#29e3ff'; g.fillRect(lx, ly - 4, 14, 3); g.fillStyle = '#dbe6ff'; g.fillText(s.nombre, lx + 19, ly); lx += 30 + g.measureText(s.nombre).width; });
  return { px, py };
}

/** Barras horizontales de probabilidad (0-100). */
function barras(raiz, items) {
  raiz.replaceChildren(...items.map(it => { const el = h(`<div class="bar ${it.clase || ''}"><span>${esc(it.etq)}</span><div class="f"><i style="width:0"></i></div><span class="v">${it.v.toFixed(1)} %</span></div>`);
    requestAnimationFrame(() => requestAnimationFrame(() => { $('i', el).style.width = Math.max(.6, it.v) + '%'; })); return el; }));
}

/**
 * Barras horizontales en escala logarítmica con línea de meta.
 * items: [{id, nombre, valor, color}]; o: {min, max, meta, onClick}
 */
function barrasLog(cont, items, o = {}) {
  const min = o.min ?? 1e-4, max = o.max ?? 100, L = v => (Math.log10(Math.max(v, min)) - Math.log10(min)) / (Math.log10(max) - Math.log10(min));
  cont.className = 'blog' + (o.onClick ? ' click' : ''); cont.replaceChildren();
  const filas = items.map((it, k) => {
    const cumple = it.valor < (o.meta ?? 0.1), col = it.color || (cumple ? 'linear-gradient(90deg,#3dffa8,#29e3ff)' : 'linear-gradient(90deg,#ff4d6d,#ff3df2)');
    const f = h(`<div class="fila-b" data-id="${it.id ?? k}"><span>${it.nombre}</span><div class="pista"><i style="background:${col};box-shadow:0 0 14px ${cumple ? '#3dffa888' : '#ff4d6d88'}"></i></div><span class="val" style="color:${cumple ? '#3dffa8' : '#ff4d6d'}">${it.valor < 1e-9 ? '0.0000' : it.valor.toLocaleString('es-MX', { maximumFractionDigits: it.valor < 1 ? 4 : 2, minimumFractionDigits: it.valor < 1 ? 4 : 2 })}</span></div>`);
    if (o.onClick) f.onclick = () => { $$('.fila-b', cont).forEach(e => e.classList.remove('on')); f.classList.add('on'); o.onClick(it, f); };
    cont.appendChild(f); setTimeout(() => { $('.pista i', f).style.width = (L(it.valor < 1e-9 ? min : it.valor) * 100) + '%'; }, 250 + k * 140); return f;
  });
  if (o.meta != null) { const pista = $('.pista', filas[0]); setTimeout(() => { const cr = cont.getBoundingClientRect(), pr = pista.getBoundingClientRect(); const m = h(`<div class="meta"><span>meta ${o.meta}</span></div>`); m.style.left = (pr.left - cr.left + pr.width * L(o.meta)) + 'px'; m.style.top = '-6px'; m.style.bottom = '0'; cont.appendChild(m); }, 120); }
  return filas;
}

/** Consola de ejecución en vivo con barra de progreso y gráfica opcional. */
function ejecucionEnVivo(raiz, { ruta, texto = '▶ Ejecutar en vivo', grafOpc = {}, series = [], onMsg, aviso, conGrafica = true }) {
  const caja = h(`<div><div class="barraherr"><button class="btn">${texto}</button><button class="btn sec mini det" style="display:none">■ Detener</button><span class="mu" style="font-size:13px">${aviso || ''}</span></div>
    <div class="prog"><i></i></div><div class="${conGrafica ? 'fila c2' : ''}" style="margin:12px 0 0">${conGrafica ? '<canvas class="graf" style="height:220px"></canvas>' : ''}<div class="consola"></div></div></div>`);
  raiz.appendChild(caja);
  const btn = $('.btn', caja), det = $('.det', caja), cons = $('.consola', caja), cv = $('canvas', caja), bar = $('.prog i', caja);
  const ctx = { series: series.map(s => ({ ...s, datos: [] })), cv, log(t, cls) { cons.insertAdjacentHTML('beforeend', cls ? `<span class="${cls}">${esc(t)}</span>\n` : esc(t) + '\n'); cons.scrollTop = cons.scrollHeight; },
    progreso(p) { bar.style.width = (p * 100) + '%'; }, redibujar() { if (cv) grafica(cv, ctx.series, grafOpc); } };
  let cancelar = null; setTimeout(() => ctx.redibujar(), 50);
  btn.onclick = () => { btn.disabled = true; det.style.display = ''; cons.textContent = ''; ctx.series.forEach(s => s.datos = []); ctx.progreso(0); ctx.redibujar(); ctx.log('Conectando… (la primera vez carga el dataset)', 'cmd');
    cancelar = API.stream(ruta, m => { if (m.t === 'error') ctx.log('✖ ' + m.mensaje, 'mal'); else onMsg(m, ctx); }, () => { btn.disabled = false; det.style.display = 'none'; }); };
  det.onclick = () => { cancelar && cancelar(); ctx.log('■ Detenido.', 'cmd'); };
  alSalir(() => cancelar && cancelar());
  return ctx;
}

async function cargarMuestra(raiz, n, alElegir, conEtiqueta = true) {
  const lista = await API.json(`/api/muestra?n=${n}&semilla=${Date.now() % 100000}`);
  raiz.replaceChildren(...lista.map((m, k) => { const el = h(`<div class="it ${k === 0 ? 'on' : ''}"><img src="${urlImg(m.i)}" alt="">${conEtiqueta ? nombreClase(m.real) : ''}</div>`);
    el.onclick = () => { $$('.it', raiz).forEach(e => e.classList.remove('on')); el.classList.add('on'); alElegir(m); }; return el; }));
  if (lista.length) alElegir(lista[0]); return lista;
}
function tooltip(texto, x, y) { const t = $('#tip'); if (!texto) { t.style.display = 'none'; return; } t.innerHTML = texto; t.style.display = 'block'; t.style.left = (x + 14) + 'px'; t.style.top = (y + 14) + 'px'; }
function verImagenes(urls) { const v = $('#visor'); $$('img', v).forEach(i => i.remove()); urls.forEach(u => v.appendChild(h(`<img src="${u}">`))); v.classList.add('on'); }
function pills(raiz, opciones, alCambiar, inicial = 0) {
  const p = h(`<div class="pills">${opciones.map((o, i) => `<button class="${i === inicial ? 'on' : ''}">${o}</button>`).join('')}</div>`);
  $$('button', p).forEach((b, i) => b.onclick = () => { $$('button', p).forEach(x => x.classList.remove('on')); b.classList.add('on'); alCambiar(i); });
  raiz.appendChild(p); return p;
}
