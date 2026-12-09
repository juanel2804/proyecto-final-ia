/* Cierre: conclusiones, límites y preguntas probables. */
'use strict';

reg({
  id: 'cierre', grupo: 3, titulo: 'Lo que nos llevamos', corto: 'Conclusiones',
  sub: 'Lo logrado, lo que no comprobamos y un hallazgo que cambió una conclusión.',
  render(r) {
    r.appendChild(h(`<div class="fila c2">
      <div class="card vd r"><h3>Logrado</h3><p><b>Parte 1 (WEKA):</b> error 0.0104 con una red neuronal entrenada con 100 datos; la regresión lineal es exacta con 10.</p>
        <p style="margin:0"><b>Parte 2 (CNN):</b> de 30 % a <b class="ok">85.41 %</b> en prueba, con matriz de confusión y fotos reales analizadas.</p></div>
      <div class="card am r"><h3>Hallazgo</h3><p style="margin:0">Los fallos con fotos reales venían de <b>cómo se reduce la foto a 32×32</b>, no de un sesgo del modelo: al promediar acierta todas.</p></div>
      <div class="card r"><h3>Límites</h3><ul style="margin:0;padding-left:20px;line-height:1.7"><li>Todo modelo vale solo dentro del rango que vio.</li><li>E2 se interrumpió (apagón) y se usó su mejor punto guardado.</li><li>8 fotos no bastan para medir una tasa de error.</li></ul></div>
      <div class="card rj r"><h3>No realizado</h3><p style="margin:0">Misión 5 (Transfer Learning): opcional, de puntos extra. Sería congelar una red preentrenada en ImageNet y entrenar solo un clasificador de 10 clases.</p></div></div>
      <div class="card cy r" style="text-align:center"><p style="margin:0;font-size:1.15em">De una suma con WEKA a reconocer imágenes: <b>los datos y el método importan tanto como el modelo.</b></p></div>`));
  }
});

reg({
  id: 'gracias', grupo: 3, titulo: '', corto: 'Gracias',
  render(r) {
    r.appendChild(h(`<div class="portada">
      <div>
        <h1 class="p-tit r">Gracias.</h1>
        <p class="nota r">Los números de esta presentación son los de las corridas del equipo: WEKA para la suma, TensorFlow para las imágenes.</p>
        <div class="barraherr r"><button class="btn sec" onclick="irA(0)">Volver al inicio</button></div>
      </div>
      <div class="r">
        <table class="cajetin">
          <tr><th>Elaboraron</th><td>Juan Elpidio López García<br>Juan Moisés Gómez Aispuro<br>Quetzali Vite Cruz</td></tr>
          <tr><th>Materia</th><td>Inteligencia Artificial · TecNM Campus Pachuca</td></tr>
        </table>
      </div></div>`));
  }
});
