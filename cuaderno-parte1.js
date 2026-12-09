/* Inicio + PARTE 1 (WEKA): predecir Y = A + B + C. */
'use strict';
function irAId(id) { const i = SLIDES.findIndex(s => s.id === id); if (i >= 0) irA(i); }

/* ============================ INICIO ============================ */
reg({
  id: 'portada', grupo: 0, titulo: '', corto: 'Portada',
  render(r) {
    r.appendChild(h(`<div class="portada">
      <div>
        <h1 class="p-tit r">Sumar con <mark>WEKA</mark>.<br>Ver con <mark>redes neuronales</mark>.</h1>
        <p class="nota r">Proyecto Final de Inteligencia Artificial, en dos partes: una suma que una máquina aprende, y un reconocedor de imágenes que a veces se equivoca.</p>
        <button class="btn r" id="ir">Comenzar</button>
      </div>
      <div class="r">
        <table class="cajetin">
          <tr><th>Proyecto</th><td>Proyecto Final · Inteligencia Artificial</td></tr>
          <tr><th>Parte 1</th><td>WEKA: regresión con red neuronal, 5 experimentos</td></tr>
          <tr><th>Parte 2</th><td>TensorFlow: CNN sobre CIFAR-10, 4 experimentos</td></tr>
          <tr><th>Escuela</th><td>TecNM Campus Pachuca · 9.º semestre</td></tr>
          <tr><th>Equipo</th><td>Juan Elpidio López García<br>Juan Moisés Gómez Aispuro<br>Quetzali Vite Cruz</td></tr>
        </table>
        <p class="aparte">Todo lo que sigue sale de corridas reales.</p>
      </div></div>`));
    $('#ir', r).onclick = () => irA(1);
  }
});

/* ============================ PARTE 1 ============================ */
reg({
  id: 'p1-problema', grupo: 1, titulo: 'Predecir Y = A + B + C', corto: 'El problema',
  sub: 'Una máquina debe aprender a sumar viendo solo ejemplos. Mueve A y mira cómo se construyen las demás.',
  render(r) {
    r.appendChild(h(`<div>
      <div class="fila c4" style="align-items:stretch">
        <div class="tok r"><small>A</small><div class="n cy" id="vA">4.0</div></div>
        <div class="tok r"><small>B = 2 · A</small><div class="n" style="color:var(--viol)" id="vB">8.0</div></div>
        <div class="tok r"><small>C = 3 · A</small><div class="n" style="color:var(--mag)" id="vC">12.0</div></div>
        <div class="tok r glow" style="border-color:#1F7A4A88;color:var(--verde)"><small>Y = A + B + C</small><div class="n ok" id="vY">24.0</div></div></div>
      <div class="card r" style="margin-bottom:18px"><label class="ctl">Valor de A<input type="range" id="sa" min="1" max="10" step="0.1" value="4"></label></div>
      <div class="card cy r"><p style="margin:0;font-size:1.08em">La máquina <b>no conoce la fórmula</b>. Solo ve ejemplos <span class="mu">(A, B, C → Y)</span> y ajusta su modelo hasta acertar. Como B y C dependen de A, en realidad <b class="am">Y = 6 · A</b>.</p></div></div>`));
    const f = v => v.toFixed(1); let a = 4;
    $('#sa', r).oninput = e => { const n = +e.target.value; tween(a, n, 350, v => { $('#vA', r).textContent = f(v); $('#vB', r).textContent = f(2 * v); $('#vC', r).textContent = f(3 * v); $('#vY', r).textContent = f(6 * v); }); a = n; };
  }
});

reg({
  id: 'p1-datos', grupo: 1, titulo: 'Los datos', corto: 'Los datos',
  sub: 'Cada punto es un valor de A. Activa cada conjunto y mira cómo se reparte entre 0 y 10.',
  render(r) {
    const R = 10.6, pos = a => (a / R * 100);
    const W = WK; const sets = [['t10', 'Entrenamiento · 10 datos', 'cy', W ? W.train10 : []], ['t100', 'Entrenamiento ampliado · 100 datos', 'viol', W ? W.train100 : []], ['p50', 'Prueba · 50 datos', 'am', W ? W.test50 : []]];
    const txt = { t10: 'Los 10 datos que pide el enunciado: A = 1, 2, … 10.', t100: 'Más datos, mismo rango. Se agregan porque con 10 la red neuronal no alcanza la meta (lo veremos en los experimentos).', p50: '50 valores nuevos para probar: ninguno se repite con los de entrenamiento.' };
    r.appendChild(h(`<div class="card r"><div class="barraherr" id="tg">${sets.map(s => `<button class="btn sec" data-k="${s[0]}">${s[1]}</button>`).join('')}</div>
      <div class="recta" id="recta"></div><div style="height:22px;position:relative">${[0, 2, 4, 6, 8, 10].map(v => `<span class="eje" style="left:${pos(v)}%">${v}</span>`).join('')}</div>
      <p id="cap" class="mu" style="margin:16px 0 0;min-height:48px"></p></div>`));
    const rec = $('#recta', r), pts = {};
    sets.forEach(([k, , , filas]) => { pts[k] = filas.map(f => { const d = h(`<div class="pt ${k}"></div>`); d.style.left = `calc(${pos(f[0])}% - 5px)`; rec.appendChild(d); return d; }); });
    const on = new Set();
    const mostrar = (k, v) => { pts[k].forEach((d, i) => { d.style.transitionDelay = (i * 22) + 'ms'; d.classList.toggle('on', v); }); };
    $$('#tg button', r).forEach(b => b.onclick = () => { const k = b.dataset.k, v = !on.has(k); v ? on.add(k) : on.delete(k); b.style.borderColor = v ? 'var(--cian)' : ''; b.style.color = v ? 'var(--cian)' : ''; mostrar(k, v); $('#cap', r).textContent = v ? txt[k] : '…'; });
    setTimeout(() => $$('#tg button', r)[0].click(), 900);
  }
});

reg({
  id: 'p1-modelos', grupo: 1, titulo: 'Dos modelos', corto: 'Los modelos',
  sub: 'Una fórmula que se ajusta y una red neuronal que aprende por ensayo y error. La meta: error (RMSE) menor a 0.1.',
  render(r) {
    const nodos = (n, x, h_) => Array.from({ length: n }, (_, k) => [x, 20 + (k + .5) * (h_ - 40) / n]);
    const ent = nodos(3, 40, 220), oc = nodos(5, 170, 220), sa = nodos(1, 300, 220);
    let lineas = ''; [[ent, oc], [oc, sa]].forEach(([A, B]) => A.forEach(a => B.forEach((b, j) => { lineas += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="ln" style="animation-delay:${(j * 0.18).toFixed(2)}s"/>`; })));
    const pts = [[ent, '#2330A0'], [oc, '#4A5FC1'], [sa, '#1F7A4A']].map(([N, c]) => N.map(n => `<circle cx="${n[0]}" cy="${n[1]}" r="9" fill="${c}" style=""/>`).join('')).join('');
    r.appendChild(h(`<div class="fila c2"><div class="card cy r"><h3>Regresión lineal</h3><p class="mu">Busca una fórmula.</p>
        <div class="big" style="font-size:clamp(22px,2.6vw,34px);margin:14px 0;color:var(--cian);line-height:1.3">Y = 2·A + 1·B + 0.67·C</div>
        <p class="mu" style="margin:0">Es lo que encontró WEKA. Equivale a 6·A, así que acierta exacto.</p></div>
      <div class="card mg r"><h3>Red neuronal (MLP)</h3><p class="mu">Aprende ajustando pesos, ciclo tras ciclo.</p>
        <svg viewBox="0 0 340 220" style="width:100%;max-height:200px"><style>.ln{stroke:#7D8F83;stroke-width:1;opacity:.5;stroke-dasharray:4 5;animation:fl 1.4s linear infinite}@keyframes fl{to{stroke-dashoffset:-18;opacity:.95}}</style>${lineas}${pts}
        <text x="40" y="12" fill="#56665D" font-size="11" text-anchor="middle">A, B, C</text><text x="170" y="12" fill="#56665D" font-size="11" text-anchor="middle">neuronas</text><text x="300" y="12" fill="#56665D" font-size="11" text-anchor="middle">Y</text></svg>
        <div><span class="chip cy">ciclos</span><span class="chip cy">neuronas</span><span class="chip cy">tasa de aprendizaje</span></div></div></div>
      <div class="card r"><p style="margin:0"><b>Pérdida = RMSE</b> <span class="mu">(error típico de la predicción, en las mismas unidades de Y).</span> Meta del enunciado: <b class="ok">menor a 0.1</b>.</p></div>`));
  }
});

reg({
  id: 'p1-experimentos', vivo: true, grupo: 1, titulo: 'Los experimentos', corto: 'Experimentos (en vivo)',
  sub: 'Cinco configuraciones, todas medidas con los mismos 50 datos de prueba. Haz clic en una y ejecútala en WEKA.',
  render(r) {
    if (!WK) { r.appendChild(h('<div class="card">Cargando…</div>')); return; }
    const NOM = { E1: 'Regresión lineal · 10 datos', E2: 'Red neuronal · 10 datos · 500 ciclos', E3: 'Red neuronal · 10 datos · 10 000 ciclos', E5: 'Red neuronal · 100 datos · 500 ciclos', E4: 'Red neuronal · 100 datos · 5 000 ciclos' };
    const CAP = { E1: 'E1_regresion_lineal_10', E2: 'E2_mlp_defecto_10', E3: 'E3_mlp_ajustada_10', E5: 'E5_mlp_defecto_100', E4: 'E4_mlp_final_100' };
    const por = Object.fromEntries(WK.principales.map(e => [e.id, e]));
    const hist = id => { const v = por[id].metricas.prueba.rmse.toFixed(4); return { E1: `Con los 10 datos, la fórmula lineal sale exacta (RMSE ${v}).`, E2: `Con 10 datos y pocos ciclos, la red se queda lejos: RMSE ${v}.`, E3: `Más ciclos y más neuronas ayudan, pero con solo 10 datos no alcanza: RMSE ${v}.`, E5: `Con 100 datos pero pocos ciclos tampoco llega: RMSE ${v}.`, E4: `100 datos y 5 000 ciclos: la red sí cumple la meta con RMSE ${v}.` }[id]; };
    r.appendChild(h(`<div class="fila c12"><div class="card r"><div id="bl" style="padding-top:20px"></div><p class="mu" style="margin:14px 0 0;font-size:13px">Barras en escala logarítmica: más corta = menor error. La línea roja es la meta (0.1).</p></div>
      <div class="card cy r"><h3 id="pt">Elige un experimento</h3>
        <div class="fila c2" style="margin:0 0 6px"><div class="kpi"><b id="kr" style="color:var(--cian)">—</b><span>RMSE en prueba</span></div><div style="align-self:center" id="bd"></div></div>
        <p class="mu" id="hist" style="min-height:44px;margin-bottom:8px"></p>
        <div class="barraherr" style="margin-top:0"><button class="btn" id="go" disabled>Ejecutar en WEKA</button><button class="btn sec mini" id="cap" disabled>Captura de WEKA</button></div>
        <div class="consola" id="term">Selecciona una fila de la izquierda.</div></div></div>`));
    let sel = null, cancel = null, linea = null;
    const items = ['E1', 'E2', 'E3', 'E5', 'E4'].map(id => ({ id, nombre: NOM[id], valor: por[id].metricas.prueba.rmse }));
    barrasLog($('#bl', r), items, {
      meta: 0.1, onClick: it => { sel = it.id; cancel && cancel(); clearInterval(linea);
        $('#pt', r).textContent = it.nombre.replace('', ''); const v = it.valor;
        $('#kr', r).textContent = v.toFixed(4); $('#kr', r).style.color = v < 0.1 ? 'var(--verde)' : 'var(--rojo)';
        $('#bd', r).innerHTML = `<span class="insignia ${v < 0.1 ? 'ok' : 'mal'}">${v < 0.1 ? 'CUMPLE LA META' : 'NO CUMPLE'}</span>`;
        $('#hist', r).textContent = hist(it.id); $('#go', r).disabled = false; $('#cap', r).disabled = false;
        $('#term', r).innerHTML = '<span class="cmd">Pulsa «Ejecutar en WEKA» para correr este experimento de verdad.</span>'; }
    });
    $('#cap', r).onclick = () => verImagenes([urlCaptura(CAP[sel] + '_p1'), urlCaptura(CAP[sel] + '_p2')]);
    $('#go', r).onclick = () => {
      const term = $('#term', r); term.textContent = ''; $('#go', r).disabled = true; clearInterval(linea);
      cancel = API.stream('/api/stream/weka?exp=' + sel, m => {
        if (m.t === 'inicio') term.innerHTML = `<span class="cmd">$ ${esc(m.comando)}</span>\n`;
        if (m.t === 'resumen') { const ls = m.texto.split('\n'); let k = 0; linea = setInterval(() => { if (k >= ls.length) { clearInterval(linea); return; } term.insertAdjacentText('beforeend', ls[k++] + '\n'); term.scrollTop = term.scrollHeight; }, 28);
          const v = m.metricas.prueba.rmse; $('#kr', r).textContent = v.toFixed(4); $('#kr', r).style.color = v < 0.1 ? 'var(--verde)' : 'var(--rojo)'; }
        if (m.t === 'fin') term.insertAdjacentHTML('beforeend', `\n<span class="bien">WEKA terminó en ${m.tiempo.toFixed(1)} s</span>`);
        if (m.t === 'error') term.innerHTML = `<span class="mal">${esc(m.mensaje)}</span>`;
      }, () => { $('#go', r).disabled = false; });
    };
    alSalir(() => { cancel && cancel(); clearInterval(linea); });
    setTimeout(() => $$('.fila-b', r).at(-1)?.click(), 1500);
  }
});

reg({
  id: 'p1-pruebas', grupo: 1, titulo: 'Las 50 pruebas', corto: 'Las 50 pruebas',
  sub: 'Valores que la máquina nunca vio. Cada punto compara lo que predijo contra la suma real.',
  render(r) {
    if (!WK) { r.appendChild(h('<div class="card">Cargando…</div>')); return; }
    r.appendChild(h(`<div class="fila c21"><div><div class="r" style="margin-bottom:12px" id="tab"></div>
        <div class="fila c3 r" style="margin-bottom:14px"><div class="kpi card"><b class="ok" id="k1">0</b><span>error máximo</span></div><div class="kpi card"><b class="cy" id="k2">0</b><span>error promedio</span></div><div class="kpi card"><b class="am" id="k3">0</b><span>datos de prueba</span></div></div>
        <div class="card r"><h3>Error de cada predicción</h3><div id="eb" style="display:flex;align-items:center;gap:3px;height:120px;position:relative"></div><p class="mu" style="margin:8px 0 0;font-size:12.5px">Cada barra es un dato de prueba (pasa el ratón). Arriba = la máquina se pasó; abajo = se quedó corta.</p></div></div>
      <div class="card r"><h3>Predicho vs. real</h3><canvas class="graf" id="sc" style="height:370px"></canvas><p class="mu" style="margin:8px 0 0;font-size:12.5px">Los puntos sobre la diagonal son aciertos exactos.</p></div></div>`));
    const E = { E4: WK.principales.find(e => e.id === 'E4'), E1: WK.principales.find(e => e.id === 'E1') };
    let det = null;
    const mostrar = k => {
      det && det(); const pred = E[k].predicciones, errs = pred.map(p => p[3]), mx = Math.max(...errs.map(Math.abs)), prom = errs.reduce((a, b) => a + Math.abs(b), 0) / errs.length;
      $('#k1', r).dataset.cuenta = mx; $('#k1', r).dataset.dec = 4; $('#k2', r).dataset.cuenta = prom; $('#k2', r).dataset.dec = 4; $('#k3', r).dataset.cuenta = pred.length; $('#k3', r).dataset.dec = 0; contar($('.fila.c3', r));
      const eb = $('#eb', r); eb.replaceChildren(); const esc_ = Math.max(mx, 1e-9);
      eb.appendChild(h('<div style="position:absolute;left:0;right:0;top:50%;border-top:1px solid var(--linea)"></div>'));
      pred.forEach((p, i) => { const al = Math.abs(p[3]) / esc_ * 50, b = h(`<div style="flex:1;position:relative;height:100%"><i style="position:absolute;left:0;right:0;${p[3] >= 0 ? 'bottom:50%' : 'top:50%'};height:0;background:${p[3] >= 0 ? 'var(--cian)' : 'var(--mag)'};border-radius:2px;transition:height .7s cubic-bezier(.2,.9,.3,1) ${i * 18}ms;"></i></div>`);
        b.onmousemove = e => tooltip(`dato ${p[0]}<br>real <b>${p[1]}</b> · predicho <b>${p[2]}</b><br>error ${p[3]}`, e.clientX, e.clientY); b.onmouseleave = () => tooltip(null); eb.appendChild(b); setTimeout(() => { $('i', b).style.height = al + '%'; }, 60); });
      const cv = $('#sc', r), lo = Math.min(...pred.map(p => p[1])), hi = Math.max(...pred.map(p => p[1])); let n = 0, vivo = true; det = () => { vivo = false; };
      const paso = () => { if (!vivo) return; n = Math.min(pred.length, n + 1);
        grafica(cv, [{ nombre: 'Y real = Y predicho', datos: [[lo, lo], [hi, hi]], color: '#56665D', dash: [6, 5], grosor: 1.2 }, { nombre: k === 'E4' ? 'red neuronal' : 'regresión lineal', datos: pred.slice(0, n).map(p => [p[1], p[2]]), color: k === 'E4' ? '#7A3F96' : '#2330A0', puntos: true, radio: 4, grosor: 0.01 }], { xlabel: 'Y real', ylabel: 'Y predicho', xmin: lo - 2, xmax: hi + 2, ymin: lo - 2, ymax: hi + 2 });
        if (n < pred.length) setTimeout(paso, 35); }; paso();
    };
    pills($('#tab', r), ['Red neuronal (modelo final)', 'Regresión lineal'], i => mostrar(i === 0 ? 'E4' : 'E1')); mostrar('E4'); alSalir(() => det && det());
  }
});

reg({
  id: 'p1-limites', grupo: 1, titulo: 'Eficiencia y límites', corto: 'Eficiencia y límites',
  sub: '¿Qué método conviene? Depende de cuántos datos hay y de si se prueba fuera del rango visto.',
  render(r) {
    if (!WK) { r.appendChild(h('<div class="card">Cargando…</div>')); return; }
    const E = id => WK.principales.find(e => e.id === id).metricas.prueba.rmse;
    const lim = n => n.replace(' (referencia)', '').replace(' (árbol de modelos)', '').replace(' (árbol)', '').replace(' (SVM)', '').replace(' (vecinos, k=1)', '');
    const get = tr => WK.comparacion.filter(c => c.entrenamiento === tr).map(c => ({ nombre: lim(c.nombre), valor: c.metricas.prueba.rmse }));
    const a10 = get('entrenamiento_10'), a100 = get('entrenamiento_100'); a10.splice(a10.length - 1, 0, { nombre: 'Red neuronal', valor: E('E2') }); a100.splice(a100.length - 1, 0, { nombre: 'Red neuronal', valor: E('E4') });
    const fr = WK.fuera_rango.map(f => ({ nombre: lim(f.nombre.replace('MLP (E4)', 'Red neuronal')), valor: f.metricas.prueba.rmse }));
    r.appendChild(h('<div class="r" id="tab" style="margin-bottom:14px"></div><div id="cont"></div>'));
    const dib = i => { const c = $('#cont', r); c.replaceChildren();
      if (i === 0) { c.appendChild(h(`<div class="fila c2"><div class="card"><h3>Con 10 datos</h3><div id="b10" style="padding-top:18px"></div></div><div class="card cy"><h3>Con 100 datos</h3><div id="b100" style="padding-top:18px"></div></div></div>
        <div class="card am"><p style="margin:0">Los métodos lineales aciertan con pocos datos. La red neuronal y los árboles <b>necesitan más datos</b>: con 100 cumplen, con 10 no.</p></div>`));
        barrasLog($('#b10', c), a10, { meta: 0.1, max: 100 }); barrasLog($('#b100', c), a100, { meta: 0.1, max: 100 }); }
      else { c.appendChild(h(`<div class="card"><h3>Prueba extra: A entre 11 y 30 (fuera de lo visto al entrenar)</h3><div id="bf" style="padding-top:18px"></div></div>
        <div class="card rj" style="margin-top:18px"><p style="margin:0">Fuera del rango, la red neuronal y los árboles <b>fallan</b>; la regresión lineal sigue exacta porque <i>es</i> la fórmula. Solo se puede confiar dentro del rango con que se entrenó.</p></div>`));
        barrasLog($('#bf', c), fr, { meta: 0.1, max: 100 }); } escalonar(c); };
    pills($('#tab', r), ['10 vs 100 datos', 'Fuera de rango'], dib); dib(0);
  }
});
