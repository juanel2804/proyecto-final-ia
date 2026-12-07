/* PARTE 2 (CIFAR-10 y CNN): versión corta y visual. */
'use strict';

/* ---------------- 1. El reto ---------------- */
reg({
  id: 'p2-reto', grupo: 2, titulo: 'Reconocer imágenes: del azar al 85 %', corto: 'El reto',
  sub: 'Para la red, una foto es una tabla de números. Un código base fallaba casi como adivinar; corregirlo y rediseñarlo lo llevó de 30 % a 85 %.',
  render(r) {
    const e = DATOS ? DATOS.experimentos.map(x => x.test_accuracy * 100) : [30.24, 63.39, 85.41, 84.01];
    const et = [['E0', 'Código original', 'rj', e[0]], ['E1', 'Corregido · 15 épocas', 'am', e[1]], ['E3', 'Con aumento de datos', 'cy', e[3]], ['E2', 'Red final', 'vd', e[2]]];
    r.appendChild(h(`<div class="fila c4">${et.map(([id, n, c, v]) => `<div class="card ${c} r" style="text-align:center"><small class="mu" style="letter-spacing:.2em">${id}</small>
      <div class="big ${c === 'rj' ? 'mal' : c === 'am' ? 'am' : c === 'cy' ? 'cy' : 'ok'}" style="font-size:clamp(34px,4.6vw,62px);margin:8px 0" data-cuenta="${v}" data-dec="1" data-suf="%">0%</div>
      <div class="prog"><i class="barra-e" data-v="${v}"></i></div><div class="mu" style="font-size:13px">${n}</div></div>`).join('')}</div>
      <div class="fila c21 r" style="margin-bottom:20px"><div class="card"><h3>El dataset: CIFAR-10</h3><div class="mosaico" id="mrt" style="grid-template-columns:repeat(8,1fr)"></div></div>
        <div class="fila c3" style="margin:0"><div class="kpi card"><b class="cy" data-cuenta="60000" data-dec="0">0</b><span>imágenes</span></div><div class="kpi card"><b class="am" data-cuenta="10">0</b><span>clases</span></div><div class="kpi card"><b class="ok">32×32</b><span>píxeles</span></div></div></div>
      <div class="card r"><h3>Cinco misiones</h3><span class="chip ok">1 · Diagnosticar y corregir</span><span class="chip ok">2 · Red más grande + regularización</span><span class="chip ok">3 · Matriz de confusión</span><span class="chip ok">4 · Fotos reales</span><span class="chip mal">5 · Transfer Learning (opcional, no hecha)</span>
      <p class="mu" style="margin:10px 0 0;font-size:13px">Precisión en las 10 000 imágenes de prueba. Azar con 10 clases = 10 %.</p></div>`));
    cargarMuestra($('#mrt', r), 8, () => { }, false);
    setTimeout(() => $$('.barra-e', r).forEach(b => { b.style.width = b.dataset.v + '%'; b.style.transition = 'width 1.4s cubic-bezier(.2,.9,.3,1)'; }), 500);
  }
});

/* ---------------- 4. Errores del código base ---------------- */
reg({
  id: 'p2-errores', vivo: true, grupo: 2, titulo: 'Cinco errores en el código base', corto: 'Errores del baseline',
  sub: 'Diagnóstico de la Misión 1. Abajo se ejecuta el código original para ver cómo se queda cerca del azar.',
  render(r) {
    const E = [['Sigmoid en capas ocultas', 'Los gradientes se desvanecen: las primeras capas casi no aprenden. Solución: ReLU.'], ['Softmax + from_logits=True', 'La pérdida aplica Softmax por segunda vez y se calcula mal. Solución: from_logits=False.'],
      ['Solo 2 épocas', 'La red apenas empieza a aprender. Solución: 15 épocas o más.'], ['Validar con el conjunto de prueba', 'La prueba deja de ser «datos nunca vistos». Solución: apartar 5 000 imágenes.'], ['Sin regularización', 'Nada contra el sobreajuste. Solución: BatchNorm, Dropout, aumento de datos y callbacks.']];
    r.appendChild(h(`<div class="fila c5" style="align-items:start;margin-bottom:16px">${E.map(([t, x], i) => `<div class="card rj r" style="padding:14px 16px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><div class="num" style="flex:0 0 32px;height:32px;border-radius:50%;background:linear-gradient(120deg,var(--rojo),var(--mag));display:flex;align-items:center;justify-content:center;font-weight:800;box-shadow:0 0 14px #ff4d6d77">${i + 1}</div><b style="line-height:1.2">${t}</b></div><span class="mu" style="font-size:13px;line-height:1.45;display:block">${x}</span></div>`).join('')}</div>`));
    r.appendChild(h('<div class="card cy r"><h3>Ejecutar el código original (E0, 2 épocas)</h3><div id="e0box"></div></div>'));
    ejecucionEnVivo($('#e0box', r), {
      ruta: '/api/stream/e0', texto: '▶ Ejecutar E0', aviso: 'Tarda unos 40 s.', series: [{ nombre: 'precisión', color: '#29e3ff' }, { nombre: 'validación', color: '#ffc857', puntos: true }],
      grafOpc: { ymin: 0, ymax: 1, pctY: true, xlabel: 'épocas', xmin: 0, xmax: 2 },
      onMsg(m, c) {
        if (m.t === 'lote') { c.series[0].datos.push([m.epoca - 1 + m.lote / m.de, m.acc]); c.progreso(((m.epoca - 1) + m.lote / m.de) / 2); c.redibujar(); c.log(`época ${m.epoca} · lote ${m.lote}/${m.de} · acc ${(m.acc * 100).toFixed(1)} %`); }
        if (m.t === 'epoca') { c.series[1].datos.push([m.epoca, m.val_accuracy]); c.redibujar(); c.log(`── época ${m.epoca}: validación ${(m.val_accuracy * 100).toFixed(2)} %`, 'bien'); }
        if (m.t === 'fin') { c.progreso(1); c.log(`\nE0 en prueba: ${(m.test * 100).toFixed(2)} %  (en el PDF: 30.24 %; varía ≈ 1 punto entre corridas por la inicialización aleatoria)`, 'bien'); }
      }
    });
  }
});

/* ---------------- 5. Arquitectura ---------------- */
reg({
  id: 'p2-arq', grupo: 2, titulo: 'La red final', corto: 'Arquitectura',
  sub: 'Tres bloques: la imagen se hace más pequeña y la red cada vez ve más características. Toca un bloque.',
  render(r) {
    const B = [['Entrada', '32×32×3', 30, 'Una imagen a color.'], ['Bloque 1', '32 filtros · 32×32', 56, 'Dos convoluciones 3×3 con BatchNorm y ReLU, pooling y Dropout 25 %. Detecta bordes y colores.'],
      ['Bloque 2', '64 filtros · 16×16', 44, 'Lo mismo con 64 filtros y Dropout 30 %. Combina bordes en texturas.'], ['Bloque 3', '128 filtros · 8×8', 32, 'Lo mismo con 128 filtros y Dropout 40 %. Partes de objetos.'],
      ['Densa', '256 neuronas', 30, 'Aplana todo (2 048 números) y combina. Es la capa con más parámetros.'], ['Salida', '10 clases', 24, 'Softmax: 10 probabilidades que suman 100 %.']];
    const tot = DATOS ? DATOS.params_total : 816234;
    r.appendChild(h(`<div class="card r"><div class="pila" id="pila">${B.map((b, i) => `${i ? '<span class="flecha">➜</span>' : ''}<div class="bloque" data-i="${i}" style="min-width:118px;text-align:center"><div style="height:62px;display:flex;align-items:center;justify-content:center"><div style="width:${b[2] * 1.5}px;height:${b[2] * 1.5}px;border:2px solid var(--cian);border-radius:6px;background:#29e3ff22;box-shadow:0 0 18px #29e3ff55"></div></div><b style="font-size:15px">${b[0]}</b><div class="mu" style="font-size:12px">${b[1]}</div></div>`).join('')}</div>
      <p id="ex" class="mu" style="min-height:50px;text-align:center;margin:18px 0 0">Toca un bloque para ver qué hace.</p></div>
      <div class="fila c3 r"><div class="kpi card"><b class="cy" data-cuenta="${tot}" data-dec="0">0</b><span>parámetros</span></div><div class="kpi card"><b class="am">32 → 64 → 128</b><span>filtros por bloque</span></div><div class="kpi card"><b class="ok">6</b><span>convoluciones + 1 capa densa</span></div></div>`));
    $$('.bloque', r).forEach(b => b.onclick = () => { $$('.bloque', r).forEach(x => x.classList.remove('on')); b.classList.add('on'); $('#ex', r).innerHTML = `<b class="cy">${B[b.dataset.i][0]}.</b> ${B[b.dataset.i][3]}`; $('#ex', r).classList.remove('mu'); });
    setTimeout(() => $$('.bloque', r)[1].click(), 1200);
  }
});

/* ---------------- 6. Regularización ---------------- */
reg({
  id: 'p2-regul', grupo: 2, titulo: 'Contra el sobreajuste', corto: 'Regularización',
  sub: 'Sobreajuste = memorizar el entrenamiento y fallar con datos nuevos. Cuatro herramientas para evitarlo.',
  render(r) {
    r.appendChild(h('<div class="r" id="tab" style="margin-bottom:16px"></div><div id="cont"></div>'));
    const gauss = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const vistas = [
      c => { c.appendChild(h(`<div class="fila c2"><div class="card cy"><h3>BatchNormalization</h3><p>Reescala los valores de cada capa a media 0. Mueve la media y la desviación y mira cómo se compensa.</p>
          <label class="ctl">Media <b id="bm" class="am">3.0</b><input type="range" id="bmr" min="-5" max="8" step="0.5" value="3"></label><label class="ctl" style="margin-top:8px">Desviación <b id="bs" class="am">2.0</b><input type="range" id="bsr" min="0.3" max="5" step="0.1" value="2"></label></div>
          <div class="card"><canvas class="graf" id="bn" style="height:230px"></canvas></div></div>`));
        const base = Array.from({ length: 600 }, gauss); const hist = (v, lo, hi, n = 30) => { const k = new Array(n).fill(0); v.forEach(x => { const j = Math.floor((x - lo) / (hi - lo) * n); if (j >= 0 && j < n) k[j]++; }); return k.map((q, i) => [lo + (i + .5) * (hi - lo) / n, q]); };
        const f = () => { const m = +$('#bmr', c).value, s = +$('#bsr', c).value; $('#bm', c).textContent = m.toFixed(1); $('#bs', c).textContent = s.toFixed(1); const a = base.map(z => m + s * z), mu = a.reduce((x, y) => x + y) / a.length, sd = Math.sqrt(a.reduce((x, y) => x + (y - mu) ** 2, 0) / a.length);
          grafica($('#bn', c), [{ nombre: 'antes', datos: hist(a, -15, 20), color: '#ff4d6d' }, { nombre: 'después de BN', datos: hist(a.map(v => (v - mu) / sd), -15, 20), color: '#3dffa8' }], { ymin: 0, xlabel: 'valor' }); };
        $('#bmr', c).oninput = $('#bsr', c).oninput = f; setTimeout(f, 30); },
      c => { c.appendChild(h(`<div class="fila c2"><div class="card mg"><h3>Dropout</h3><p>En cada paso se apagan neuronas al azar: la red no puede depender de una sola.</p>
          <div class="barraherr"><label class="ctl">Tasa <b id="dp" class="am">0.40</b><input type="range" id="dpr" min="0.1" max="0.7" step="0.05" value="0.4" style="width:150px"></label><select id="dm"><option value="e">Entrenando</option><option value="i">Prediciendo</option></select><button class="btn sec mini" id="dn">↻</button></div><p class="mu" id="dt" style="font-size:13px"></p></div>
          <div class="card"><div id="dr" style="display:grid;grid-template-columns:repeat(8,1fr);gap:9px"></div></div></div>`));
        let mk = []; const f = () => { const p = +$('#dpr', c).value, ent = $('#dm', c).value === 'e'; $('#dp', c).textContent = p.toFixed(2); if (mk.length !== 64) mk = Array.from({ length: 64 }, Math.random); const cont = $('#dr', c); cont.replaceChildren(); let act = 0;
          mk.forEach(u => { const v = !ent || u >= p; if (v) act++; cont.appendChild(h(`<div style="aspect-ratio:1;border-radius:50%;background:${v ? 'radial-gradient(circle at 30% 30%,#9ff4ff,#29e3ff)' : '#0e1a3c'};box-shadow:${v ? '0 0 14px #29e3ff99' : 'none'};opacity:${v ? 1 : .45};transition:all .4s"></div>`)); });
          $('#dt', c).innerHTML = ent ? `<b>${act}/64</b> neuronas activas. Las que quedan se multiplican por ${(1 / (1 - p)).toFixed(2)}.` : 'Al predecir, <b>todas</b> las neuronas trabajan.'; };
        $('#dpr', c).oninput = $('#dm', c).onchange = f; $('#dn', c).onclick = () => { mk = []; f(); }; f(); },
      c => { c.appendChild(h(`<div class="fila c2"><div class="card vd"><h3>Aumento de datos</h3><p>Cada época la red ve versiones distintas de la misma foto: volteo, rotación (±36°) y zoom (±10 %).</p><div class="mosaico" id="ams" style="grid-template-columns:repeat(6,1fr)"></div><div class="barraherr"><button class="btn sec mini" id="ag">↻ Otras variantes</button></div></div>
          <div class="card"><div id="av" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px"></div></div></div>`));
        let fu = null; const refl = img => { const S = 32, cv = document.createElement('canvas'); cv.width = cv.height = 3 * S; const g = cv.getContext('2d');
          for (let tx = -1; tx <= 1; tx++) for (let ty = -1; ty <= 1; ty++) { g.save(); g.translate(S + tx * S + (tx ? S : 0), S + ty * S + (ty ? S : 0)); g.scale(tx ? -1 : 1, ty ? -1 : 1); g.drawImage(img, 0, 0); g.restore(); } return cv; };
        const vr = () => { if (!fu) return; const cont = $('#av', c); cont.replaceChildren(); const rf = refl(fu); for (let k = 0; k < 8; k++) { const cv = document.createElement('canvas'); cv.width = cv.height = 32; cv.className = 'pix'; cv.style.width = '100%'; const g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
          const fl = Math.random() < .5 ? -1 : 1, an = (Math.random() * 2 - 1) * .2 * Math.PI, z = 1 + (Math.random() * 2 - 1) * .1; g.translate(16, 16); g.rotate(an); g.scale(fl * z, z); g.translate(-48, -48); g.drawImage(rf, 0, 0); cont.appendChild(cv); } };
        cargarMuestra($('#ams', c), 6, async m => { fu = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = urlImg(m.i); }); vr(); }, false); $('#ag', c).onclick = vr; },
      c => { const e3 = DATOS?.experimentos?.[3]; if (!e3) { c.appendChild(h('<div class="card">Cargando…</div>')); return; } const lr = e3.historia.learning_rate, va = e3.historia.val_accuracy;
        c.appendChild(h(`<div class="fila c2"><div class="card am"><h3>ReduceLROnPlateau</h3><p>Si la validación se estanca, <b>baja la tasa de aprendizaje a la mitad</b>: pasos grandes al inicio, finos al final.</p><canvas class="graf" id="glr" style="height:200px"></canvas></div>
          <div class="card cy"><h3>EarlyStopping</h3><p>Si la validación no mejora en <b>12</b> épocas, <b>detiene</b> el entrenamiento y se queda con la mejor.</p><canvas class="graf" id="gva" style="height:200px"></canvas></div></div>`));
        setTimeout(() => { grafica($('#glr', c), [{ nombre: 'tasa de aprendizaje', datos: lr.map((v, i) => [i + 1, v]), color: '#ffc857' }], { log: true, ymin: 1e-5, ymax: 1e-2, xlabel: 'época' }); const mej = Math.max(...va), ep = va.indexOf(mej) + 1;
          grafica($('#gva', c), [{ nombre: 'validación', datos: va, color: '#29e3ff' }], { ymin: .4, ymax: 1, pctY: true, xlabel: 'época', zonas: [{ x0: ep - .3, x1: ep + .3, color: '#3dffa8', label: 'mejor' }] }); }, 40); }
    ];
    const dib = i => { const c = $('#cont', r); c.replaceChildren(); vistas[i](c); escalonar(c); $$('.card', c).forEach(x => { x.classList.add('r'); }); escalonar(c); };
    pills($('#tab', r), ['BatchNorm', 'Dropout', 'Aumento de datos', 'Callbacks'], dib); dib(0);
  }
});

/* ---------------- 7. Resultados ---------------- */
reg({
  id: 'p2-bitacora', grupo: 2, titulo: 'Resultados de los 4 experimentos', corto: 'Experimentos E0–E3',
  sub: 'Elige un experimento para ver su curva de aprendizaje. La brecha entre las dos líneas es el sobreajuste.',
  render(r) {
    if (!DATOS) { r.appendChild(h('<div class="card">Cargando…</div>')); return; }
    const X = DATOS.experimentos, et = ['E0 · original', 'E1 · corregido', 'E2 · red final', 'E3 · + aumento'];
    r.appendChild(h(`<div class="fila c12"><div class="card r"><h3>Precisión en prueba</h3><div id="bb"></div><div class="r" id="tab" style="margin-top:12px"></div></div>
      <div class="card cy r"><canvas class="graf" id="gc" style="height:260px"></canvas><div class="fila c3" style="margin:12px 0 0"><div class="kpi"><b id="kt">—</b><span>entrenamiento</span></div><div class="kpi"><b id="kv">—</b><span>validación</span></div><div class="kpi"><b id="kb">—</b><span>brecha</span></div></div></div></div>
      <div class="card r"><p id="obs" style="margin:0"></p></div>`));
    barras($('#bb', r), X.map((e, i) => ({ etq: et[i], v: e.test_accuracy * 100, clase: i === 2 ? 'top' : (i === 0 ? 'bad' : '') })));
    const OBS = ['Se queda cerca del azar: ni siquiera aprende bien.', 'Mejora mucho, pero con solo 16 filtros su techo es bajo (subajuste).', 'La mejor: 85.41 % en prueba. Se cortó en la época 30 de 45 por un apagón de la laptop; se usó el mejor punto guardado. Brecha de ~6 puntos: sobreajuste moderado.', 'El aumento de datos cierra la brecha, pero con 60 épocas no superó a E2.'];
    const sel = i => { const H = X[i].historia, ta = H.accuracy.at(-1), va = H.val_accuracy.at(-1);
      grafica($('#gc', r), [{ nombre: 'entrenamiento', datos: H.accuracy, color: '#29e3ff' }, { nombre: 'validación', datos: H.val_accuracy, color: '#ff3df2' }], { ymin: 0, ymax: 1, pctY: true, xlabel: 'época', xmin: 1, xmax: Math.max(2, H.accuracy.length) });
      $('#kt', r).textContent = (ta * 100).toFixed(1) + ' %'; $('#kv', r).textContent = (va * 100).toFixed(1) + ' %'; const b = (ta - va) * 100; $('#kb', r).textContent = (b >= 0 ? '+' : '') + b.toFixed(1) + ' pts'; $('#obs', r).innerHTML = `<b class="cy">${et[i]}.</b> ${OBS[i]}`; };
    pills($('#tab', r), et, sel, 2); setTimeout(() => sel(2), 60);
  }
});

/* ---------------- 8. Matriz de confusión ---------------- */
reg({
  id: 'p2-matriz', vivo: true, grupo: 2, titulo: 'Matriz de confusión en vivo', corto: 'Matriz de confusión',
  sub: 'El modelo clasifica ahora mismo las 10 000 imágenes de prueba. Filas: clase real · Columnas: clase predicha. Toca una celda.',
  render(r) {
    r.appendChild(h(`<div class="fila c21"><div class="card r"><div class="barraherr" style="margin-top:0"><button class="btn" id="mx">▶ Evaluar 10 000 imágenes</button><span class="mu" id="mst" style="font-size:13px"></span></div><div class="prog"><i></i></div>
        <canvas id="cm" width="620" height="620" style="width:100%;max-width:600px;background:#050a1ccc;border-radius:14px;border:1px solid var(--linea)"></canvas></div>
      <div><div class="card am r"><h3>Pares más confundidos</h3><div id="pares" class="mu">Ejecuta la matriz para calcularlos.</div></div>
        <div class="card r" style="margin-top:16px"><h3>Ejemplos de la celda</h3><div id="ej" class="mosaico"></div><p class="mu" id="ejt" style="margin:8px 0 0;font-size:13px">Toca una celda.</p></div></div></div>`));
    const cv = $('#cm', r), g = cv.getContext('2d'); let CM = null; const M = 70, T = (620 - M) / 10;
    const dibujar = (cm, sel) => { g.clearRect(0, 0, 620, 620); g.font = '12px Segoe UI'; const mo = Math.max(1, ...cm.flatMap((f, i) => f.filter((_, j) => j !== i)));
      for (let i = 0; i < 10; i++) { g.fillStyle = '#8fa3d9'; g.textAlign = 'right'; g.fillText(nombreClase(i), M - 6, M + i * T + T / 2 + 4); g.save(); g.translate(M + i * T + T / 2, M - 8); g.rotate(-Math.PI / 4); g.textAlign = 'left'; g.fillText(nombreClase(i), 0, 0); g.restore();
        for (let j = 0; j < 10; j++) { const v = cm[i][j]; g.fillStyle = i === j ? `rgba(61,255,168,${.12 + .78 * v / 1000})` : `rgba(255,61,242,${v ? .1 + .9 * Math.sqrt(v / mo) : 0})`; g.fillRect(M + j * T + 1, M + i * T + 1, T - 2, T - 2);
          if (sel && sel[0] === i && sel[1] === j) { g.strokeStyle = '#29e3ff'; g.lineWidth = 3; g.strokeRect(M + j * T + 1.5, M + i * T + 1.5, T - 3, T - 3); } g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = (i === j ? 'bold ' : '') + '12px Consolas'; g.fillText(v, M + j * T + T / 2, M + i * T + T / 2 + 4); g.font = '12px Segoe UI'; } } };
    dibujar(Array.from({ length: 10 }, () => new Array(10).fill(0)));
    const celda = e => { const b = cv.getBoundingClientRect(), k = 620 / b.width, x = (e.clientX - b.left) * k, y = (e.clientY - b.top) * k, j = Math.floor((x - M) / T), i = Math.floor((y - M) / T); return (i >= 0 && i < 10 && j >= 0 && j < 10) ? [i, j] : null; };
    cv.onmousemove = e => { const c = celda(e); if (!c || !CM) return tooltip(null); tooltip(`<b>real:</b> ${nombreClase(c[0])} → <b>predicho:</b> ${nombreClase(c[1])}<br><b>${CM[c[0]][c[1]]}</b> imágenes`, e.clientX, e.clientY); }; cv.onmouseleave = () => tooltip(null);
    cv.onclick = async e => { const c = celda(e); if (!c || !CM) return; dibujar(CM, c); const d = await API.json(`/api/celda?real=${c[0]}&pred=${c[1]}`); const cont = $('#ej', r); cont.replaceChildren(); if (!d.indices?.length) { $('#ejt', r).textContent = 'Sin imágenes.'; return; }
      d.indices.forEach(i => cont.appendChild(h(`<div class="it"><img src="${urlImg(i)}"></div>`))); $('#ejt', r).innerHTML = `Real: <b>${nombreClase(c[0])}</b> · predicho: <b>${nombreClase(c[1])}</b> · ${CM[c[0]][c[1]]} imágenes`; };
    $('#mx', r).onclick = () => { const b = $('#mx', r); b.disabled = true; const cancel = API.stream('/api/stream/matriz', m => {
      if (m.t === 'progreso') { $('.prog i', r).style.width = (m.hecho / m.de * 100) + '%'; $('#mst', r).textContent = `${m.hecho.toLocaleString()} / ${m.de.toLocaleString()}`; }
      if (m.t === 'fin') { CM = m.cm; dibujar(CM); $('#mst', r).innerHTML = `<b class="ok">Precisión: ${(m.acc * 100).toFixed(2)} %</b>${ESTATICO.v ? '' : ` · ${m.tiempo.toFixed(1)} s`}`;
        $('#pares', r).innerHTML = m.pares.slice(0, 3).map((p, k) => `<div class="paso" style="display:flex;gap:12px;margin:10px 0;align-items:center"><span class="insignia ok">${k + 1}</span><div><b>${nombreClase(p.a)} ↔ ${nombreClase(p.b)}</b><br><span class="mu" style="font-size:13px">${p.n} errores</span></div></div>`).join('') + '<p class="mu" style="font-size:13px;margin:6px 0 0">Formas y fondos parecidos; a 32×32 se pierden los detalles que los distinguen.</p>'; }
    }, () => { b.disabled = false; }); alSalir(cancel); };
  }
});

/* ---------------- 9. Fotos reales ---------------- */
reg({
  id: 'p2-fotos', vivo: true, grupo: 2, titulo: 'Prueba de fuego: fotos reales', corto: 'Fotos reales',
  sub: 'Cambia cómo se reduce la foto a 32×32 y mira qué pasa. El resultado depende de esto.',
  render(r) {
    if (!DATOS) { r.appendChild(h('<div class="card">Cargando…</div>')); return; }
    const ev = DATOS.evidencia.filter(e => e.foto !== 'automovil'), es = c => DATOS.clases_es[DATOS.clases.indexOf(c)];
    r.appendChild(h(`<div class="fila c21"><div class="card r"><div class="galeria">${ev.map(e => `<div class="it" data-f="${e.foto}"><img src="${urlFoto(e.foto)}"><b>${e.foto.replace('_', ' ')}</b></div>`).join('')}</div>
        ${ESTATICO.v ? '' : '<div class="sube" id="sube">📷 Arrastra o elige tu propia foto<input type="file" id="arch" accept="image/*" hidden></div>'}</div>
      <div class="card cy r"><div class="barraherr" style="margin-top:0"><div id="mt"></div></div><div style="display:flex;gap:14px;flex-wrap:wrap"><div><div class="mu" style="font-size:11px">ORIGINAL</div><img id="orig" style="width:130px;height:130px;object-fit:cover;border-radius:10px;background:#000"></div>
        <div><div class="mu" style="font-size:11px">LO QUE VE LA RED</div><img id="mini" style="width:130px;height:130px;image-rendering:pixelated;border-radius:10px;background:#000;box-shadow:0 0 22px #29e3ff55"></div></div><div id="pr" style="margin-top:12px"></div></div></div>
      <div class="card r"><div class="barraherr" style="margin-top:0"><button class="btn" id="todo">▶ Probar las fotos con los 3 métodos</button><span class="mu" id="tst" style="font-size:13px"></span></div><div id="tabla"></div></div>`));
    let cual = null, urlO = null, arch = null; const mets = ['nearest', 'box', 'lanczos'], mn = ['Vecino más cercano (código base)', 'Promedio (BOX)', 'LANCZOS']; let mi = 1;
    pills($('#mt', r), mn, i => { mi = i; predecir(); }, 1);
    const predecir = async () => { const met = mets[mi]; let d; if (arch) d = await API.json(`/api/predecir?metodo=${met}`, { method: 'POST', body: arch }); else if (cual) d = await API.json(`/api/predecir?foto=${cual}.jpg&metodo=${met}`); else return;
      if (!d.ok) { $('#pr', r).innerHTML = `<span class="mal">${esc(d.error)}</span>`; return; } $('#mini', r).src = d.mini; $('#orig', r).src = urlO;
      const c = h('<div></div>'); barras(c, d.top.map((t, k) => ({ etq: t.es, v: t.pct, clase: k === 0 ? 'top' : '' }))); const e = !arch && ev.find(x => x.foto === cual), ok = e ? d.top[0].clase === e.esperada : null;
      $('#pr', r).replaceChildren(c, h(`<p style="margin-top:6px">${e ? `Esperada: <b>${es(e.esperada)}</b> · ${ok ? '<span class="insignia ok">ACIERTA</span>' : '<span class="insignia mal">FALLA</span>'}` : ''}</p>`)); };
    const elegir = f => { arch = null; cual = f; urlO = urlFoto(f); $$('.galeria .it', r).forEach(e => e.classList.toggle('on', e.dataset.f === f)); predecir(); };
    $$('.galeria .it', r).forEach(e => e.onclick = () => elegir(e.dataset.f)); elegir(ev[0].foto);
    const sube = $('#sube', r) || document.createElement('div'), fi = $('#arch', r) || document.createElement('input'), usar = f => { if (!f) return; arch = f; cual = null; urlO = URL.createObjectURL(f); $$('.galeria .it', r).forEach(e => e.classList.remove('on')); predecir(); };
    sube.onclick = () => fi.click(); fi.onchange = () => usar(fi.files[0]); sube.ondragover = e => { e.preventDefault(); sube.classList.add('arrastra'); }; sube.ondragleave = () => sube.classList.remove('arrastra'); sube.ondrop = e => { e.preventDefault(); sube.classList.remove('arrastra'); usar(e.dataTransfer.files[0]); };
    $('#todo', r).onclick = async () => { const b = $('#todo', r); b.disabled = true; const res = {}; for (const m of mets) { res[m] = []; for (const e of ev) { $('#tst', r).textContent = `Probando ${e.foto} (${m})…`; const d = await API.json(`/api/predecir?foto=${e.foto}.jpg&metodo=${m}`); res[m].push(d.top[0]); } }
      const tot = mets.map(m => res[m].filter((t, i) => t.clase === ev[i].esperada).length);
      $('#tabla', r).innerHTML = `<div class="fila c3" style="margin:14px 0 0">${mets.map((m, k) => `<div class="card ${k === 0 ? 'rj' : 'vd'}"><div class="kpi"><b class="${k === 0 ? 'am' : 'ok'}">${tot[k]} / ${ev.length}</b><span>${mn[k]}</span></div><div style="margin-top:8px">${res[m].map((t, i) => `<span class="chip ${t.clase === ev[i].esperada ? 'ok' : 'mal'}">${ev[i].foto.replace('perro_esqueleto', 'esqueleto')}</span>`).join('')}</div></div>`).join('')}</div>
        <p class="mu" style="margin:12px 0 0">«Vecino más cercano» toma <b>un solo píxel</b> de cada bloque de ~40×40: la imagen queda ruidosa. Promediar conserva la forma. <b>Interpretación:</b> los fallos con ese método parecen ser un efecto de la reducción, no un sesgo del modelo (son pocas fotos).</p>`; $('#tst', r).textContent = 'Listo.'; b.disabled = false; };
  }
});

/* ---------------- 10. Mapas de características ---------------- */
reg({
  id: 'p2-mapas', vivo: true, grupo: 2, titulo: 'Lo que «ve» cada capa', corto: 'Mapas de características',
  sub: 'Salida real de cuatro capas del modelo para la imagen elegida: de bordes simples a patrones abstractos.',
  render(r) {
    r.appendChild(h(`<div class="fila c21"><div class="card r"><div class="mosaico" id="ms" style="grid-template-columns:repeat(4,1fr)"></div><p id="pm" class="mu" style="margin:12px 0 0"></p></div><div class="card cy r" id="out"><p class="mu">Elige una imagen.</p></div></div>`));
    const T = ['Capa 1 · bordes y color', 'Capa 2 · esquinas y texturas', 'Capa 4 · fragmentos de forma', 'Capa 6 · patrones abstractos'];
    const mostrar = async q => { $('#out', r).innerHTML = '<p class="mu">Calculando con el modelo real…</p>'; const d = await API.json('/api/mapas?' + q), p = await API.json('/api/predecir?' + q);
      $('#pm', r).innerHTML = `Predicción: <b class="ok">${p.top[0].es} ${p.top[0].pct.toFixed(1)} %</b>`;
      $('#out', r).innerHTML = `<div class="fila c4" style="margin:0">${d.mapas.map((m, i) => `<div class="zoom" style="--i:${i}"><img src="${m.imagen}" style="width:100%;image-rendering:pixelated;border-radius:10px;border:1px solid var(--linea)"><p class="mu" style="font-size:12px;margin-top:5px">${T[i]}</p></div>`).join('')}</div>`; };
    cargarMuestra($('#ms', r), 12, m => mostrar('i=' + m.i), true);
  }
});
