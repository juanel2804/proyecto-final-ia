/* Guion de la exposición / video (≈5 min): qué decir, qué mostrar, quién habla y cronómetro. Tecla G. */
'use strict';
const PERSONAS = { JL: 'Juan Elpidio', JG: 'Juan Moisés', QV: 'Quetzali' };
const NOTAS = {
  'portada': { t: 10, q: 'JL', dec: 'Somos el equipo. Proyecto final de IA en dos partes: sumar con WEKA y reconocer imágenes con una red neuronal. Todo lo que verán se ejecuta en vivo.', mostrar: '' },
  'p1-problema': { t: 15, q: 'JL', dec: 'Dados A, B = 2A y C = 3A, la máquina debe predecir Y, la suma. No conoce la fórmula: solo ve ejemplos.', mostrar: 'Mover el deslizador de A.' },
  'p1-datos': { t: 15, q: 'JL', dec: 'Entrenamos con los 10 datos del enunciado. Con 10, la red neuronal no alcanzó la meta, así que agregamos 100 datos del mismo rango, justificados. Probamos con 50 datos nuevos.', mostrar: 'Activar los tres botones.' },
  'p1-modelos': { t: 15, q: 'JL', dec: 'Dos modelos: regresión lineal, que busca una fórmula, y una red neuronal. La pérdida es el RMSE y la meta es menor a 0.1.', mostrar: '' },
  'p1-experimentos': { t: 35, q: 'JL', dec: 'Con 10 datos la red se queda en 0.83: no cumple. Con 100 datos y 5 000 ciclos baja a 0.0104: sí cumple.', mostrar: 'Clic en «Red neuronal · 10 datos · 500 ciclos» → ▶ Ejecutar en WEKA. Luego clic en la fila ★ → ▶ Ejecutar. Opcional: «Captura de WEKA».' },
  'p1-pruebas': { t: 15, q: 'JL', dec: 'En 50 valores que nunca vio, el error máximo es de 0.018 sobre sumas de hasta 59. Los puntos caen sobre la diagonal.', mostrar: 'Alternar «Regresión lineal» para comparar.' },
  'p1-limites': { t: 10, q: 'JL', dec: 'La red neuronal necesita más datos; y fuera del rango visto solo la regresión lineal sigue exacta.', mostrar: 'Pestaña «Fuera de rango».' },
  'p2-reto': { t: 15, q: 'JG', dec: 'Parte 2: reconocer 10 tipos de imágenes de 32×32. El código base daba 30 %; tras corregirlo y rediseñarlo llegamos a 85.41 %.', mostrar: 'Dejar que cuenten los números.' },
  'p2-errores': { t: 20, q: 'JG', dec: 'Encontramos cinco errores: sigmoid, Softmax con from_logits mal, solo 2 épocas, validar con la prueba y sin regularización.', mostrar: 'No ejecutar E0 en el video (tarda ~40 s); solo si el profesor lo pide.' },
  'p2-arq': { t: 20, q: 'JG', dec: 'La red final tiene tres bloques con 32, 64 y 128 filtros: la imagen se hace más pequeña y la red ve características más complejas. 816 mil parámetros.', mostrar: 'Tocar los bloques 1, 2 y 3.' },
  'p2-regul': { t: 15, q: 'JG', dec: 'Para no memorizar usamos BatchNorm, Dropout, aumento de datos y callbacks.', mostrar: 'Pestaña Dropout y pestaña Callbacks.' },
  'p2-bitacora': { t: 15, q: 'JG', dec: 'La mejor fue E2: 85.41 % en prueba. El aumento de datos cerró la brecha pero no la superó.', mostrar: 'Elegir E2 y luego E3.' },
  'p2-matriz': { t: 25, q: 'QV', dec: 'Evaluamos las 10 000 imágenes de prueba ahora mismo. Los pares más confundidos son gato-perro, pájaro-venado y auto-camión: a 32×32 se pierden los detalles.', mostrar: '▶ Evaluar 10 000 imágenes (≈10 s). Clic en una celda (gato → perro).' },
  'p2-fotos': { t: 30, q: 'QV', dec: 'Con fotos reales, la forma de reducir la foto a 32×32 cambia el resultado. Con el método del código base la red falla en varias; si promediamos al reducir, acierta todas: el problema era el reescalado, no el modelo.', mostrar: 'Foto «gato»: método «Promedio» (acierta) y luego «Vecino más cercano» (cambia). Luego ▶ Probar las fotos con los 3 métodos.' },
  'p2-mapas': { t: 10, q: 'QV', dec: 'Así ve cada capa la imagen: de bordes simples a patrones abstractos.', mostrar: 'Elegir una imagen.' },
  'cierre': { t: 15, q: 'QV', dec: 'Logramos las dos partes. Lo importante: los datos y el método importan tanto como el modelo. Quedó pendiente la Misión 5 (opcional).', mostrar: '' },
  'gracias': { t: 5, q: 'QV', dec: 'Gracias.', mostrar: '' },
};
const TOTAL_GUION = Object.values(NOTAS).reduce((a, n) => a + n.t, 0);
const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
let _cron = { activo: false, inicio: 0, acum: 0, timer: null };

function quien(id) { return localStorage.getItem('guion-q-' + id) || NOTAS[id].q; }

function pintarGuion() {
  const p = $('#guion'); if (!p || !p.classList.contains('on')) return;
  const s = SLIDES[ACTUAL], n = NOTAS[s.id]; let acum = 0;
  const filas = SLIDES.map((x, i) => { const t = NOTAS[x.id]?.t ?? 0; const ini = acum; acum += t; return `<tr class="${i === ACTUAL ? 'on' : ''}" data-i="${i}"><td>${i + 1}</td><td>${esc(x.corto || x.titulo || x.id)}</td><td class="mu">${mmss(ini)}</td><td>${t}s</td><td><select data-id="${x.id}">${Object.entries(PERSONAS).map(([k, v]) => `<option value="${k}" ${quien(x.id) === k ? 'selected' : ''}>${v}</option>`).join('')}</select></td></tr>`; }).join('');
  $('#guion-cuerpo').innerHTML = `<div class="card cy" style="margin-bottom:12px"><div class="mu" style="font-size:11px;letter-spacing:.2em">DIAPOSITIVA ${ACTUAL + 1} · ${PERSONAS[quien(s.id)].toUpperCase()} · ${n.t}s</div>
      <p style="margin:8px 0"><b>Decir:</b> ${esc(n.dec)}</p>${n.mostrar ? `<p style="margin:0" class="am"><b>Mostrar:</b> ${esc(n.mostrar)}</p>` : ''}</div>
    <table class="gt"><tr><th>#</th><th>Diapositiva</th><th>Inicio</th><th>Dura</th><th>Quién</th></tr>${filas}</table>
    <p class="mu" style="font-size:12px;margin-top:10px">Total planeado: <b>${mmss(TOTAL_GUION)}</b>. Antes de grabar: laptop a corriente, servidor corriendo, pulsa una vez «Evaluar» en la matriz y un experimento de WEKA para calentar, y activa pantalla completa (F).</p>`;
  $$('#guion-cuerpo tr[data-i]').forEach(tr => tr.onclick = e => { if (e.target.tagName !== 'SELECT') irA(+tr.dataset.i); });
  $$('#guion-cuerpo select').forEach(se => se.onchange = () => { localStorage.setItem('guion-q-' + se.dataset.id, se.value); pintarGuion(); });
}
function pintarCron() {
  const t = _cron.acum + (_cron.activo ? (performance.now() - _cron.inicio) / 1000 : 0), el = $('#cron'); if (!el) return;
  el.textContent = mmss(t); el.style.color = t > 300 ? 'var(--rojo)' : t > TOTAL_GUION ? 'var(--ambar)' : 'var(--verde)';
}
function toggleGuion() { const p = $('#guion'); p.classList.toggle('on'); pintarGuion(); }
function alCambiarSlide() { pintarGuion(); }

document.addEventListener('DOMContentLoaded', () => {
  const p = h(`<aside id="guion"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><b style="letter-spacing:.2em;font-size:12px" class="cy">GUION · VIDEO ≈ 5 MIN</b><span style="flex:1"></span><span id="cron" style="font-family:var(--mono);font-size:22px">0:00</span></div>
    <div class="barraherr" style="margin-top:0"><button class="btn mini" id="cr-ini">▶ Cronómetro</button><button class="btn sec mini" id="cr-rst">↺</button><button class="btn sec mini" id="cr-x">Cerrar (G)</button></div><div id="guion-cuerpo"></div></aside>`);
  document.body.appendChild(p);
  $('#cr-ini').onclick = () => { if (_cron.activo) { _cron.acum += (performance.now() - _cron.inicio) / 1000; _cron.activo = false; $('#cr-ini').textContent = '▶ Cronómetro'; } else { _cron.inicio = performance.now(); _cron.activo = true; $('#cr-ini').textContent = '⏸ Pausa'; } };
  $('#cr-rst').onclick = () => { _cron.acum = 0; _cron.activo = false; $('#cr-ini').textContent = '▶ Cronómetro'; pintarCron(); };
  $('#cr-x').onclick = toggleGuion; setInterval(pintarCron, 250);
  const b = h('<button id="btn-guion" title="Guion (G)">📋 Guion</button>'); b.onclick = toggleGuion; $('#hud').insertBefore(b, $('#btn-indice'));
});
