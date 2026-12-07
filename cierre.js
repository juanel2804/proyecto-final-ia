/* Cierre: conclusiones, límites y preguntas probables. */
'use strict';

reg({
  id: 'cierre', grupo: 3, titulo: 'Lo que nos llevamos', corto: 'Conclusiones',
  sub: 'Lo logrado, lo que no comprobamos y un hallazgo que cambió una conclusión.',
  render(r) {
    r.appendChild(h(`<div class="fila c2">
      <div class="card vd r"><h3>✔ Logrado</h3><p><b>Parte 1 (WEKA):</b> error 0.0104 con una red neuronal entrenada con 100 datos; la regresión lineal es exacta con 10.</p>
        <p style="margin:0"><b>Parte 2 (CNN):</b> de 30 % a <b class="ok">85.41 %</b> en prueba, con matriz de confusión y fotos reales analizadas.</p></div>
      <div class="card am r"><h3>★ Hallazgo</h3><p style="margin:0">Los fallos con fotos reales venían de <b>cómo se reduce la foto a 32×32</b>, no de un sesgo del modelo: al promediar acierta todas.</p></div>
      <div class="card r"><h3>⚠ Límites</h3><ul style="margin:0;padding-left:20px;line-height:1.7"><li>Todo modelo vale solo dentro del rango que vio.</li><li>E2 se interrumpió (apagón) y se usó su mejor punto guardado.</li><li>8 fotos no bastan para medir una tasa de error.</li></ul></div>
      <div class="card rj r"><h3>✖ No realizado</h3><p style="margin:0">Misión 5 (Transfer Learning): opcional, de puntos extra. Sería congelar una red preentrenada en ImageNet y entrenar solo un clasificador de 10 clases.</p></div></div>
      <div class="card cy r" style="text-align:center"><p style="margin:0;font-size:1.15em">De una suma con WEKA a reconocer imágenes: <b>los datos y el método importan tanto como el modelo.</b></p></div>`));
  }
});

reg({
  id: 'gracias', grupo: 3, titulo: '', corto: 'Gracias',
  render(r) {
    r.appendChild(h(`<div style="text-align:center;margin-top:6vh"><div class="kick r" style="justify-content:center">Proyecto Final · Inteligencia Artificial</div>
      <h1 class="t r" style="font-size:clamp(46px,8vw,110px);margin:20px 0">Gracias</h1>
      <p class="sub r" style="margin:0 auto 26px">¿Preguntas? Todo lo que viste se puede volver a ejecutar aquí mismo.</p>
      <div class="r"><span class="chip cy">Juan Elpidio López García</span><span class="chip cy">Juan Moisés Gómez Aispuro</span><span class="chip cy">Quetzali Vite Cruz</span></div>
      <div class="barraherr r" style="justify-content:center"><button class="btn sec" onclick="irA(0)">Volver al inicio</button></div></div>`));
  }
});
