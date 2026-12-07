# Guía técnica de la presentación · Proyecto Final de IA

Explicación completa, con todos los datos · TecNM Campus Pachuca · Juan Elpidio López García, Juan Moisés Gómez Aispuro y Quetzali Vite Cruz

## Antes de empezar

Esta guía explica, diapositiva por diapositiva, todo lo que aparece en la presentación: qué se ve, cómo funciona por dentro, qué significa cada número, qué hacer en la demostración y qué decir.

**Cómo se maneja la presentación:** flechas ← → para avanzar; **F** pantalla completa; **I** índice; **G** guion con cronómetro. Los botones ▶ ejecutan una demostración.

**Versión local vs. versión web.** En la laptop del equipo (`http://localhost:8040`) las demostraciones se ejecutan **en vivo**: WEKA 3.8.7 y TensorFlow/Keras corren de verdad. En la página de GitHub Pages no hay servidor, así que las mismas demostraciones **reproducen resultados reales que se guardaron antes** (la etiqueta amarilla «versión web» lo avisa). Los números son los mismos.

**Tiempo del video:** el guion suma 4:45 (≈ 5 min). Cada diapositiva indica cuánto dura y quién la expone (el reparto se puede cambiar en el panel de guion).

## 1. Portada

*Juan Elpidio · 10 s* · [Abrir esta diapositiva](index.html#portada)

### Qué se ve

Un título que se escribe solo: **«Sumar con WEKA. Ver con redes neuronales.»**. Resume las dos partes del proyecto: la Parte 1 (suma con WEKA) y la Parte 2 (reconocer imágenes con una red neuronal convolucional).

Tres etiquetas con los integrantes: Juan Elpidio López García, Juan Moisés Gómez Aispuro y Quetzali Vite Cruz, y el botón «Comenzar».

Arriba: el nombre «Neural Lab», el estado de conexión («en línea» en la laptop, «versión web · resultados reales guardados» en GitHub Pages) y los botones Guion, Índice y Pantalla completa. Abajo: flechas, una fila de puntos (uno por diapositiva; cian = Parte 1, magenta = Parte 2) y el contador.

El fondo animado es una red de nodos que se mueve y reacciona al ratón. Es solo decoración: representa una red neuronal.


### Cómo funciona por dentro

Es una sola página web hecha con HTML, CSS y JavaScript, sin librerías externas. Las transiciones entre diapositivas y las animaciones son CSS.

En la laptop hay además un servidor en Python que carga el modelo de TensorFlow y ejecuta WEKA cuando se pulsa un botón ▶.


### Qué hacer en la demostración

No hay demostración. Pulsa «Comenzar» o la flecha derecha.


> **Qué decir:** «Somos el equipo. Este es nuestro proyecto final de Inteligencia Artificial, en dos partes: sumar con WEKA y reconocer imágenes con una red neuronal. Todo lo que van a ver se puede ejecutar en vivo.»

## 2. Parte 1 · El problema: Y = A + B + C

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-problema)

### Qué se ve

Cuatro tarjetas: **A**, **B = 2·A**, **C = 3·A** y **Y = A + B + C**. Muestran el valor actual de cada variable.

Un deslizador «Valor de A» (de 1 a 10). Al moverlo, B, C y Y cambian con una animación.

Una tarjeta de texto: la máquina no conoce la fórmula, solo ve ejemplos, y como B y C dependen de A, en realidad **Y = 6·A**.


### Cómo funciona por dentro

Es el enunciado de la Parte 1: tres variables reales A, B y C, donde B es el doble de A y C el triple de A. Hay que predecir Y, la suma de las tres, con un modelo que **aprenda de ejemplos** (A, B, C → Y) y no con la fórmula escrita.

Como B = 2A y C = 3A, entonces Y = A + 2A + 3A = **6A**. Hay una sola variable realmente libre (A). Esto importa más adelante: la relación es **lineal**, y por eso la regresión lineal la resuelve exacta.

El deslizador es solo ilustrativo: calcula 2A, 3A y 6A en el navegador. No usa ningún modelo.


### Números clave

A = 4 inicial → B = 8, C = 12, Y = 24. Con A = 10 → B = 20, C = 30, Y = 60 (el mayor valor de entrenamiento).


### Qué hacer en la demostración

Mueve el deslizador de A y señala que Y siempre es 6 veces A.


> **Qué decir:** «Dados A, B igual a dos A y C igual a tres A, la máquina tiene que predecir Y, la suma. No conoce la fórmula: solo ve ejemplos.»

## 3. Parte 1 · Los datos

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-datos)

### Qué se ve

Una recta numérica de 0 a 10 (los valores de A) y tres botones: **Entrenamiento · 10 datos**, **Entrenamiento ampliado · 100 datos** y **Prueba · 50 datos**.

Cada botón hace aparecer un conjunto de puntos: cian grandes (10), violeta pequeños (100) y ámbar pequeños (50). Debajo, un texto explica el conjunto que activaste.


### Cómo funciona por dentro

**Entrenamiento de 10 datos (el que pide el enunciado):** A = 1, 2, 3, … 10, con B = 2A, C = 3A y la etiqueta Y = A + B + C (6, 12, … 60). Son los ejemplos con los que el modelo aprende.

**Entrenamiento ampliado de 100 datos:** 100 valores de A entre 0.5 y 10 en pasos regulares (≈ 0.096). El enunciado permite definir más datos «si se justifica». La justificación está en los experimentos: con 10 datos la red neuronal no alcanza la meta; con 100, sí.

**Prueba de 50 datos:** 50 valores de A entre 1.1 y 9.9 (pasos de ≈ 0.18). Ninguno coincide con los de entrenamiento. Sirven para medir qué tan bien predice con datos que **nunca vio**.

Los tres conjuntos se guardaron como archivos CSV y ARFF (el formato de WEKA); WEKA los lee con los atributos A, B, C (entradas) e Y (lo que se predice).


### Números clave

10 + 100 de entrenamiento, 50 de prueba. Rango de A: 0.5 – 10. Y llega hasta 60.


### Qué hacer en la demostración

Pulsa los tres botones uno por uno (se activa el primero solo). Observa que los de prueba (ámbar) caen entre los de entrenamiento, no fuera.


> **Qué decir:** «Entrenamos con los 10 datos del enunciado. Con 10 la red neuronal no alcanzó la meta, así que agregamos 100 datos del mismo rango, justificado. Probamos con 50 valores nuevos.»

## 4. Parte 1 · Dos modelos

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-modelos)

### Qué se ve

Tarjeta izquierda, **Regresión lineal**: la fórmula que encontró WEKA, **Y = 2·A + 1·B + 0.67·C**.

Tarjeta derecha, **Red neuronal (MLP)**: un dibujo animado con la capa de entrada (A, B, C), una capa de neuronas ocultas y la salida (Y). Las rayitas en movimiento representan los pesos que se multiplican en cada conexión. Tres etiquetas: ciclos, neuronas y tasa de aprendizaje.

Una tarjeta inferior: la pérdida es el **RMSE** y la meta es menor a **0.1**.


### Cómo funciona por dentro

**Regresión lineal** (`LinearRegression` de WEKA): busca los coeficientes de una fórmula lineal que se ajuste mejor a los ejemplos. Encontró Y = 2·A + 1·B + 0.6667·C; como B = 2A y C = 3A, eso es 2A + 2A + 2A = 6A, exacto.

**Red neuronal** (`MultilayerPerceptron` de WEKA): neuronas conectadas por pesos que se ajustan **ciclo tras ciclo** (épocas) para reducir el error. Las neuronas ocultas usan la función sigmoide; la neurona de salida es lineal porque la salida es un número. WEKA normaliza automáticamente las entradas y la salida. Parámetros que controlamos: **ciclos** (`-N`), **neuronas ocultas** (`-H`), **tasa de aprendizaje** (`-L` = 0.3) y **momento** (`-M` = 0.2).

En el dibujo hay 5 neuronas ocultas **solo para ilustrar**. En los experimentos usamos 2 neuronas (`-H a`, que WEKA calcula como (3 entradas + 1 salida) / 2) y, en un experimento, 16.

**RMSE** (raíz del error cuadrático medio): el error típico de las predicciones, en las mismas unidades de Y. Si el RMSE es 0.1, la predicción se equivoca en promedio unas 0.1 unidades de Y. Pedimos RMSE < 0.1, que es más estricto que pedir un MSE < 0.1, porque RMSE < 0.1 implica MSE < 0.01.


### Números clave

Coeficientes: 2, 1 y 0.67 (0.6667). Meta: RMSE < 0.1.


### Qué hacer en la demostración

Sin demostración. Señala la fórmula y el dibujo de la red.


> **Qué decir:** «Probamos dos modelos: la regresión lineal, que busca una fórmula, y una red neuronal, que aprende ajustando pesos. La pérdida es el RMSE y la meta del enunciado es menor a 0.1.»

## 5. Parte 1 · Los experimentos (en vivo)

*Juan Elpidio · 35 s* · [Abrir esta diapositiva](index.html#p1-experimentos)

### Qué se ve

A la izquierda, **cinco barras** (una por experimento) en escala logarítmica con el error RMSE de prueba a la derecha de cada una. Una **línea roja punteada** marca la meta de 0.1. Verde = cumple la meta; rojo = no la cumple. Barra más corta = menos error.

A la derecha, un panel con el experimento elegido: el nombre, el **RMSE en prueba** en grande, una insignia «CUMPLE LA META» o «NO CUMPLE», una frase que cuenta qué pasó, los botones **▶ Ejecutar en WEKA** y **📷 Captura de WEKA**, y una consola tipo terminal.


### Cómo funciona por dentro

Los cinco experimentos usan los mismos 50 datos de prueba:

- **E1** · Regresión lineal, 10 datos de entrenamiento → RMSE de prueba **0.0000**.
- **E2** · Red neuronal, 10 datos, 500 ciclos, 2 neuronas → **0.8269** (no cumple).
- **E3** · Red neuronal, 10 datos, **10 000 ciclos y 16 neuronas** → **0.2147** (mejora, pero no cumple).
- **E5** · Red neuronal, **100 datos**, pero solo 500 ciclos → **0.2611** (no cumple).
- **E4 ★** · Red neuronal, **100 datos y 5 000 ciclos**, 2 neuronas → **0.0104** (cumple, unas 10 veces mejor que la meta).
La historia: con 10 datos no alcanza ni subiendo ciclos y neuronas (E2 → E3). Con 100 datos pero pocos ciclos tampoco (E5). Hacen falta las dos cosas (E4). Eso justifica los 100 datos.

**▶ Ejecutar en WEKA** corre de verdad el experimento: manda a WEKA el comando mostrado (`java weka.classifiers.functions.MultilayerPerceptron -L 0.3 -M 0.2 -N 5000 … -t datos/entrenamiento_100.arff -T datos/prueba_50.arff`; `-t` es el archivo de entrenamiento y `-T` el de prueba) y la consola muestra la salida real. En la versión web se reproduce la salida guardada.

**Cómo leer la salida de WEKA:** aparecen dos bloques, «Error on training data» (error con los datos con que se entrenó) y «Error on test data» (error con los 50 datos nuevos). Cada uno trae: *Correlation coefficient* (qué tan alineadas están predicción y realidad; 1 = perfecto), *Mean absolute error* (error absoluto medio), *Root mean squared error* (el RMSE) y errores relativos en %, más el número de instancias (10 o 100 en entrenamiento, 50 en prueba).

**📷 Captura de WEKA** abre dos imágenes reales de la ventana de WEKA (SimpleCLI) con esos dos bloques para ese experimento.


### Números clave

Entrenamiento/prueba (RMSE): E1 0 / 0 · E2 0.8753 / 0.8269 · E3 0.2265 / 0.2147 · E5 0.2865 / 0.2611 · E4 0.0109 / 0.0104.

El error de entrenamiento y el de prueba de E4 son casi iguales (0.0109 y 0.0104): no hay sobreajuste.


### Qué hacer en la demostración

Haz clic en la fila «Red neuronal · 10 datos · 500 ciclos» y pulsa ▶ Ejecutar en WEKA: sale 0.8269, no cumple.

Haz clic en la fila ★ «100 datos · 5 000 ciclos» y pulsa ▶: sale 0.0104, cumple. Opcional: «Captura de WEKA».


> **Qué decir:** «Con 10 datos la red se queda en 0.83: no cumple. Con 100 datos y 5 000 ciclos baja a 0.0104: sí cumple. Esto lo está corriendo WEKA ahora mismo.»

## 6. Parte 1 · Las 50 pruebas

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-pruebas)

### Qué se ve

Un selector con dos opciones: **Red neuronal (modelo final)** y **Regresión lineal**.

Tres cifras que se cuentan solas: **error máximo**, **error promedio** y **datos de prueba**.

Una gráfica de barras «Error de cada predicción»: una barra por cada dato de prueba. Barra hacia arriba (cian) = la máquina se pasó; hacia abajo (magenta) = se quedó corta. Al pasar el ratón sale el valor real, el predicho y el error.

Una gráfica «Predicho vs. real»: cada punto es un dato de prueba (eje X = suma real, eje Y = lo que predijo). La línea punteada diagonal es la predicción perfecta.


### Cómo funciona por dentro

Son los 50 datos de prueba (A de 1.1 a 9.9; Y de 6.6 a 59.4) que la máquina nunca vio al entrenar. Para cada uno, la tabla de WEKA da el valor real, el predicho y su diferencia.

**Red neuronal (E4):** error máximo **0.0180** y promedio **0.0086**. El peor caso es menos de 0.1 % del valor real. Los puntos caen sobre la diagonal. Las barras forman una onda suave: la red se equivoca de forma ordenada (un poco por debajo al inicio, un poco por arriba en medio…), no al azar.

**Regresión lineal (E1):** error 0.0000 en los 50 datos: es la fórmula exacta.


### Números clave

Máximo 0.0180 · promedio 0.0086 · 50 datos. Regresión lineal: 0 y 0.


### Qué hacer en la demostración

Con «Red neuronal» seleccionada, pasa el ratón sobre una barra. Luego cambia a «Regresión lineal» y observa que desaparecen las barras (error cero).


> **Qué decir:** «En 50 valores que nunca vio, el error máximo es de 0.018 sobre sumas de hasta 59. Los puntos caen sobre la diagonal: la predicción coincide con la realidad.»

## 7. Parte 1 · Eficiencia y límites

*Juan Elpidio · 10 s* · [Abrir esta diapositiva](index.html#p1-limites)

### Qué se ve

Dos pestañas: **10 vs 100 datos** y **Fuera de rango**.

En la primera, dos tarjetas con barras (en escala logarítmica, línea de meta 0.1): una con los métodos entrenados con 10 datos y otra con 100.

En la segunda, las barras de los métodos probados con valores de A **fuera** del rango de entrenamiento (11 a 30).


### Cómo funciona por dentro

Además de la red neuronal se probaron otros métodos de WEKA con los mismos 50 datos de prueba: **Regresión lineal**, **SMOreg** (máquina de soporte vectorial para regresión), **M5P** (árbol de modelos: árbol con rectas lineales en las hojas), **REPTree** (árbol de decisión), **Random Forest** (muchos árboles juntos), **IBk** (vecinos más cercanos, k = 1) y **ZeroR** (siempre predice el promedio: es la línea base).

**Con 10 datos (RMSE):** Regresión lineal 0, M5P 0, SMOreg 0.0535, red neuronal 0.8269, Random Forest 1.2573, IBk 1.7339, REPTree 9.887, ZeroR 15.55. **Con 100 datos:** Regresión lineal 0, M5P 0, SMOreg 0.0646, **red neuronal 0.0104**, Random Forest 0.1015, IBk 0.1626, REPTree 0.8308, ZeroR 15.62. Los métodos lineales aciertan con pocos datos; la red neuronal y los árboles necesitan más. (Ojo: en la gráfica la red neuronal se compara E2 con 10 datos contra E4 con 100 datos, y E4 además usa más ciclos.)

**Fuera de rango (A de 11 a 30, Y hasta 180):** Regresión lineal 0 y M5P 0 siguen exactos. SMOreg 0.254. La red neuronal 33.9, Random Forest 72.3, IBk 71.9 y REPTree 73.1 **fallan**. Explicación (interpretación nuestra, no la comprobamos por separado): los árboles y los vecinos solo repiten valores que vieron (Y ≤ 60) y las neuronas sigmoides se saturan fuera de lo visto. La regresión lineal sigue exacta porque **es la propia fórmula**.

Conclusión: cada modelo solo es confiable dentro del rango con que se entrenó. Esta prueba fuera de rango **no la pide el enunciado**; la agregamos para analizar los límites.


### Números clave

Tabla completa arriba. Meta: 0.1.


### Qué hacer en la demostración

Muestra la pestaña «10 vs 100 datos» y luego «Fuera de rango».


> **Qué decir:** «La red neuronal necesita más datos, y fuera del rango que vio solo la regresión lineal sigue exacta.»

## 8. Parte 2 · El reto: del azar al 85 %

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-reto)

### Qué se ve

Cuatro tarjetas con números que se cuentan: **E0 30.2 %**, **E1 63.4 %**, **E3 84.0 %** y **E2 85.4 %**, cada una con una barra de progreso. Son la precisión en las 10 000 imágenes de prueba de cada experimento.

Una franja de 8 imágenes reales de CIFAR-10 (distintas cada vez) y tres cifras: **60 000 imágenes, 10 clases, 32×32 píxeles**.

Cinco «misiones»: las 4 primeras con ✔ y la **Misión 5 (Transfer Learning)** en rojo: opcional y no realizada.


### Cómo funciona por dentro

**El reto:** se entregó un código base en TensorFlow/Keras que debía clasificar CIFAR-10 pero fallaba casi como adivinar (con 10 clases, adivinar da 10 %). La tarea: diagnosticarlo, corregirlo y rediseñar la red para pasar el 80 % de precisión en validación sin sobreajuste.

**CIFAR-10:** 60 000 imágenes a color de 32×32 píxeles en 10 clases (avión, automóvil, pájaro, gato, venado, perro, rana, caballo, barco, camión). Se dividen en 50 000 de entrenamiento y 10 000 de prueba; de las 50 000, usamos 45 000 para aprender y 5 000 para validar. Cada imagen son 32 × 32 × 3 = 3 072 números entre 0 y 255 (se dividen entre 255); la red no ve «un gato», ve una tabla de números.

**Los experimentos:** E0 = código original (30.24 %). E1 = misma red, con la activación y la pérdida corregidas y 15 épocas (63.39 %). E3 = red grande con aumento de datos (84.01 %). E2 = red grande sin aumento de datos, la mejor (**85.41 %**). La barra E2 es verde porque es la red final.

**Misiones:** 1) diagnosticar y corregir el código base; 2) escalar la arquitectura (32→64→128 filtros) y controlar el sobreajuste; 3) matriz de confusión; 4) probar con fotos reales; 5) Transfer Learning (opcional, puntos extra; no se hizo).


### Números clave

30.24 → 63.39 → 84.01 → 85.41 %. Azar = 10 %. La meta del enunciado es > 80 % en validación (la red final llegó a 86.32 % en validación).


### Qué hacer en la demostración

Solo deja que cuenten los números.


> **Qué decir:** «En la Parte 2 reconocemos 10 tipos de imágenes de 32 por 32 píxeles. El código base daba 30 %; después de corregirlo y rediseñarlo llegamos a 85.41 %.»

## 9. Parte 2 · Cinco errores en el código base

*Juan Moisés · 20 s* · [Abrir esta diapositiva](index.html#p2-errores)

### Qué se ve

Cinco tarjetas numeradas, cada una con un error y su solución.

Abajo, una tarjeta «Ejecutar el código original (E0, 2 épocas)» con el botón **▶ Ejecutar E0**, una barra de progreso, una gráfica de precisión (línea cian = entrenamiento, línea ámbar = validación) y una consola.


### Cómo funciona por dentro

**1 · Sigmoid en las capas ocultas.** La sigmoide aplasta todo a (0, 1) y su derivada vale como máximo 0.25. Al retropropagar el error por varias capas se multiplica por números pequeños (con 4 capas sigmoides, a lo sumo 0.25⁴ ≈ 0.004) y los gradientes se desvanecen: las primeras capas casi no aprenden. Solución: **ReLU**, cuya derivada es 1 para valores positivos.

**2 · Softmax + `from_logits=True`.** La última capa ya aplica Softmax (convierte 10 números en 10 probabilidades que suman 1), pero la pérdida está configurada para recibir números sin normalizar y aplica Softmax otra vez. Con 10 clases, aunque la red acertara con 100 % de seguridad, la pérdida nunca bajaría de ≈ 1.46 (en vez de 0) y la señal para corregir es más débil. Solución: `from_logits=False`.

**3 · Solo 2 épocas.** Una época es una pasada completa por los datos; con 2 apenas empieza a aprender. Solución: 15 épocas o más.

**4 · Validar con el conjunto de prueba.** El código usa las imágenes de prueba como validación, así que dejan de ser «datos nunca vistos» y no miden con honestidad. Solución: apartar 5 000 imágenes del entrenamiento para validar.

**5 · Sin regularización.** No hay BatchNorm, Dropout, aumento de datos ni callbacks que frenen el sobreajuste. Se corrige en la Misión 2.

**La ejecución en vivo (E0)** corre el código original tal cual: 3 convoluciones de 16 filtros con sigmoide, una capa densa de 20 neuronas y la salida de 10 (en total 10 438 parámetros), 2 épocas con lotes de 64. La gráfica sube de ≈ 17 % a ≈ 27 % (entrenamiento) y llega a ≈ 29–30 % en validación. Cada línea de la consola es un grupo de lotes (el progreso dentro de la época).


### Números clave

Resultado en vivo ≈ 29.33 %; el PDF dice 30.24 %. Varía alrededor de 1 punto entre corridas por la inicialización aleatoria. En la laptop tarda ≈ 37 s; en la versión web se reproduce en ≈ 9 s.


### Qué hacer en la demostración

Lee los cinco errores sin detenerte. **No ejecutes E0 en el video** (tarda ≈ 40 s); ejecútalo solo si el profesor lo pide.


> **Qué decir:** «Encontramos cinco errores: sigmoid, Softmax con from_logits mal puesto, solo 2 épocas, validar con la prueba y ninguna regularización.»

## 10. Parte 2 · La red final

*Juan Moisés · 20 s* · [Abrir esta diapositiva](index.html#p2-arq)

### Qué se ve

Seis bloques conectados por flechas: **Entrada (32×32×3) → Bloque 1 (32 filtros · 32×32) → Bloque 2 (64 filtros · 16×16) → Bloque 3 (128 filtros · 8×8) → Densa (256 neuronas) → Salida (10 clases)**. El cuadrito de cada bloque dibuja el tamaño de la imagen en ese punto: se achica.

Al tocar un bloque se ilumina y aparece debajo su explicación.

Tres cifras: **816 234 parámetros**, **32 → 64 → 128 filtros** y «6 convoluciones + 1 capa densa».


### Cómo funciona por dentro

**Cada bloque convolucional** repite: Conv 3×3 → BatchNorm → ReLU → Conv 3×3 → BatchNorm → ReLU → MaxPooling 2×2 → Dropout. Las convoluciones usan `padding='same'` (no encogen la imagen; solo el pooling la reduce a la mitad) y no llevan sesgo porque la BatchNorm que sigue ya aporta su propio desplazamiento. Dropout: 25 %, 30 % y 40 % en los tres bloques.

**La idea:** cada bloque ve más abstracto que el anterior. Bloque 1: bordes y colores. Bloque 2: texturas. Bloque 3: partes de objetos. Se pasa de 32 a 64 a 128 filtros porque, al achicarse la imagen, se pueden permitir más tipos de características.

**Clasificador:** se aplana el último mapa (4×4×128 = 2 048 números), una capa densa de 256 neuronas con BatchNorm, ReLU y Dropout de 50 %, y la salida de 10 neuronas con **Softmax** (10 probabilidades que suman 100 %).

**Parámetros (816 234):** convoluciones 286 560 · BatchNorm 2 816 · capa densa de 256: 524 288 · salida: 2 570. Entre la capa densa de 256 y la de salida suman 526 858, casi dos tercios (≈ 64.5 %) del total. Entrenamiento: optimizador Adam con tasa 0.001, lotes de 128, pérdida `sparse_categorical_crossentropy` con `from_logits=False` (ya corregida).

Un detalle: la cifra «6 convoluciones + 1 capa densa» cuenta las 6 convoluciones y la capa densa oculta de 256; la capa de salida de 10 neuronas es aparte.


### Números clave

816 234 parámetros en total. Tamaños: 32×32 → 16×16 → 8×8 → 4×4.


### Qué hacer en la demostración

Toca el Bloque 1, el 2 y el 3 y lee cómo cambia la explicación.


> **Qué decir:** «La red tiene tres bloques con 32, 64 y 128 filtros: la imagen se hace más pequeña y la red ve características más complejas. En total, 816 mil parámetros.»

## 11. Parte 2 · Contra el sobreajuste

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-regul)

### Qué se ve

Cuatro pestañas: **BatchNorm**, **Dropout**, **Aumento de datos** y **Callbacks**.


### Cómo funciona por dentro

**Sobreajuste** = la red memoriza el entrenamiento y falla con datos nuevos (se nota cuando la precisión de entrenamiento está muy por encima de la de validación).

**BatchNorm.** Reescala los valores de cada capa a media 0 y desviación 1, lo que estabiliza el entrenamiento. La demo genera 600 valores al azar; con los deslizadores de media y desviación los corres, y la curva roja («antes») se mueve mientras la verde («después de BN») siempre queda centrada. (La BatchNorm real además aprende una escala y un desplazamiento propios.)

**Dropout.** En cada paso de entrenamiento se apagan neuronas al azar con una probabilidad p (25–50 % en la red) para que no dependa de ninguna en particular. La demo muestra 64 neuronas: en «Entrenando» las apagadas se ven oscuras y las que quedan se multiplican por 1/(1−p); en «Prediciendo» **todas** trabajan, porque Dropout solo actúa al entrenar.

**Aumento de datos.** Cada época la red ve versiones distintas de la misma foto: volteo horizontal, rotación de hasta ±36° (0.1 de vuelta) y zoom de ±10 %. La demo toma una imagen y genera 8 variantes al azar (los bordes se rellenan reflejando la imagen).

**Callbacks.** Dos vigilantes durante el entrenamiento, aquí sobre el historial real de E3 (60 épocas): **ReduceLROnPlateau** (si la pérdida de validación no mejora en 4 épocas, baja la tasa de aprendizaje a la mitad; en E3 bajó en las épocas 23, 40, 52 y 57) y **EarlyStopping** (si la precisión de validación no mejora en 12 épocas, detiene el entrenamiento y se queda con los mejores pesos; en E3 la mejor fue la época 52 y el entrenamiento llegó hasta la 60, así que no llegó a detenerse).


### Números clave

Dropout 0.25 / 0.3 / 0.4 en los bloques y 0.5 en la capa densa. ReduceLROnPlateau: factor 0.5, paciencia 4, mínimo 1e-5. EarlyStopping: paciencia 12.


### Qué hacer en la demostración

Abre la pestaña Dropout y alterna «Entrenando / Prediciendo». Luego abre Callbacks.


> **Qué decir:** «Para no memorizar usamos BatchNorm, Dropout, aumento de datos y callbacks.»

## 12. Parte 2 · Resultados de los 4 experimentos

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-bitacora)

### Qué se ve

A la izquierda, barras con la **precisión en prueba** de E0, E1, E2 y E3, y botones para elegir un experimento.

A la derecha, la **curva de aprendizaje** del elegido (entrenamiento en cian, validación en magenta) y tres cifras: precisión de entrenamiento, de validación y la **brecha** entre ambas. Debajo, una frase sobre ese experimento.


### Cómo funciona por dentro

**Cómo leer una curva:** si las dos líneas suben juntas, la red aprende bien; si la de entrenamiento se aleja hacia arriba de la de validación, hay sobreajuste. La brecha es la diferencia entre ambas.

**E0:** 27.5 % de entrenamiento, 30.2 % «validación» (en el código original la validación es la propia prueba). No aprende bien.

**E1:** 64.9 % / 62.1 % (brecha +2.8). Mejora mucho, pero con solo 16 filtros su techo es bajo (subajuste).

**E2 (red final):** 91.2 % / 84.8 % (brecha +6.4) al final de la corrida; **85.41 % en prueba**. La mejor validación fue 86.32 %. Brecha de unos 6 puntos: sobreajuste moderado. **Se interrumpió en la época 30 de 45 porque la laptop se apagó**; se usó el mejor punto guardado y se evaluó en las 10 000 imágenes de prueba, así que el 85.41 % es real. Lo reconstruido es solo el historial de las curvas (y su tiempo no quedó registrado).

**E3 (con aumento de datos):** 83.2 % / 84.8 % (brecha −1.7; entrena con imágenes deformadas, por eso su precisión de entrenamiento es menor). Cierra la brecha pero **no supera a E2** (84.01 % contra 85.41 %). Creemos que necesitaría más épocas; no lo comprobamos. Tardó ≈ 7.3 horas.


### Números clave

Prueba: 30.24 / 63.39 / 85.41 / 84.01 %. Validación y prueba de E2 son parecidas (86.32 % y 85.41 %): no memorizó.


### Qué hacer en la demostración

Haz clic en E2 y luego en E3 para comparar las curvas.


> **Qué decir:** «La mejor fue E2: 85.41 % en prueba. El aumento de datos cerró la brecha de sobreajuste, pero no la superó.»

## 13. Parte 2 · Matriz de confusión (en vivo)

*Quetzali · 25 s* · [Abrir esta diapositiva](index.html#p2-matriz)

### Qué se ve

Una cuadrícula de 10×10. **Las filas son la clase real** y **las columnas la clase que predijo** la red. Cada celda dice cuántas imágenes de prueba cayeron ahí. La diagonal (verde) son los aciertos; las celdas fuera de la diagonal (magenta, más intenso = más errores) son confusiones.

Botón **▶ Evaluar 10 000 imágenes** con barra de progreso y la precisión total al terminar. A la derecha, los **pares más confundidos** y un recuadro con **ejemplos** de la celda que toques.


### Cómo funciona por dentro

Al pulsar el botón, el modelo final clasifica una por una las 10 000 imágenes de prueba (en lotes de 1 000) y la cuadrícula se rellena con el conteo real. En la laptop tarda ≈ 10 s; en la versión web se reproduce el resultado guardado.

**Resultado:** precisión **85.41 %**. **Pares más confundidos** (sumando ambos sentidos): **gato ↔ perro 197** (118 gatos tomados por perro y 79 perros por gato), **pájaro ↔ venado 96** (71 y 25) y **automóvil ↔ camión 89** (22 y 67).

**Por qué:** son clases con formas, colores y fondos parecidos (cuatro patas y pelaje; vehículos con ruedas y carrocería), y a 32×32 píxeles desaparecen los detalles que los distinguen (orejas, hocico, plumaje, cabina). Es una interpretación razonable; los datos solo confirman qué pares se confunden más.

**Tocar una celda** muestra hasta 14 imágenes de esa celda (las que la red clasificó con más seguridad), para ver cómo son las confusiones.


### Números clave

85.41 % total. Gato→perro 118 imágenes. Los 3 pares: 197, 96 y 89 errores.


### Qué hacer en la demostración

Pulsa ▶ Evaluar 10 000 imágenes (≈ 10 s), señala la diagonal, lee los pares y toca la celda fila «gato», columna «perro».


> **Qué decir:** «Evaluamos las 10 000 imágenes de prueba ahora mismo. Los pares más confundidos son gato con perro, pájaro con venado y auto con camión: a 32 por 32 se pierden los detalles.»

## 14. Parte 2 · Fotos reales

*Quetzali · 30 s* · [Abrir esta diapositiva](index.html#p2-fotos)

### Qué se ve

Una galería con **7 fotos reales** (avión, barco, camión, gato, pájaro, perro y un esqueleto de perro) de Wikimedia Commons con licencias libres.

Un panel con tres botones de **método de reducción** (Vecino más cercano, Promedio / BOX, LANCZOS), la foto **original**, **«lo que ve la red»** (la misma foto reducida a 32×32) y las 3 clases más probables con su porcentaje, y si acierta o falla.

Una tarjeta inferior con el botón **▶ Probar las fotos con los 3 métodos**, que resume los aciertos por método. (En la laptop también se puede subir una foto propia.)


### Cómo funciona por dentro

La red solo acepta imágenes de 32×32, así que cada foto (de unos 960×1280 píxeles) se **reduce unas 30 a 40 veces por lado** antes de predecir. El método de reducción cambia mucho el resultado.

**Vecino más cercano** (el valor por defecto del código base) toma **un solo píxel** de cada bloque de ≈ 30–40 píxeles por lado: la imagen queda ruidosa (aliasing). **Promedio (BOX)** y **LANCZOS** promedian cada bloque y conservan la forma general.

**Resultados:** con **Vecino más cercano** acierta 5 de 7 (falla gato y perro: los predice como «rana»); con **Promedio** acierta **7 de 7**; con **LANCZOS**, 6 de 7 (falla el esqueleto). Ejemplos: el gato pasa de «rana 86.5 %» (vecino) a «gato 98.2 %» (promedio); el perro, de «rana 60.1 %» a «perro 91.1 %».

**Interpretación (con cautela):** los fallos con el método por defecto parecen deberse a la reducción de la foto y no a un sesgo del modelo. Son pocas fotos, así que no sirve para medir una tasa de error real. El PDF entregado analiza 8 fotos (incluye un automóvil que aquí no se muestra) y atribuía los fallos a un posible sesgo hacia «rana», que no se comprobó; esta prueba apunta a la reducción como causa.

El esqueleto es un caso especial: silueta clara sobre fondo negro, no una foto de perro vivo.

El método que se muestra al abrir es «Promedio».


### Números clave

Aciertos: vecino 5/7 · promedio 7/7 · LANCZOS 6/7.


### Qué hacer en la demostración

Elige «gato». Con «Promedio» acierta; cambia a «Vecino más cercano» y cambia el resultado. Luego pulsa ▶ Probar las fotos con los 3 métodos.


> **Qué decir:** «Con fotos reales, la forma de reducir la foto a 32 por 32 cambia el resultado. Con el método del código base la red falla en varias; si promediamos al reducir, acierta todas. El problema era el reescalado, no el modelo.»

## 15. Parte 2 · Lo que «ve» cada capa

*Quetzali · 10 s* · [Abrir esta diapositiva](index.html#p2-mapas)

### Qué se ve

Una cuadrícula de imágenes de prueba para elegir (la elegida muestra además la predicción de la red).

Cuatro paneles con cuadros de grises: la salida real de **cuatro capas convolucionales** del modelo para esa imagen. Cada panel muestra los **16 filtros más activos**; claro = el filtro se activó en esa zona.


### Cómo funciona por dentro

Los paneles son la salida (tras ReLU) de la capa 1 (32×32×32), la capa 2 (32×32×32), la capa 4 (16×16×64) y la capa 6 (8×8×128) de la red. Cada filtro produce un «mapa» que dice dónde detectó su patrón.

Lo habitual en visión por computadora: las primeras capas detectan **bordes y colores**, las siguientes **texturas y esquinas**, luego **fragmentos de forma** y al final **patrones abstractos** (con una resolución de solo 8×8). Esa descripción es la interpretación común; no verificamos qué detecta cada filtro uno por uno.


### Números clave

Mapas: 32×32, 32×32, 16×16 y 8×8 píxeles.


### Qué hacer en la demostración

Elige una imagen y señala cómo los mapas se vuelven más pequeños y abstractos.


> **Qué decir:** «Así ve cada capa la imagen: de bordes simples a patrones abstractos.»

## 16. Conclusiones

*Quetzali · 15 s* · [Abrir esta diapositiva](index.html#cierre)

### Qué se ve

Cuatro tarjetas: **✔ Logrado**, **★ Hallazgo**, **⚠ Límites** y **✖ No realizado**, y una frase final.


### Cómo funciona por dentro

**Logrado:** Parte 1 (WEKA): RMSE 0.0104 con una red neuronal entrenada con 100 datos, y regresión lineal exacta con los 10 datos. Parte 2 (CNN): de 30 % a 85.41 % en prueba, con matriz de confusión y fotos reales analizadas.

**Hallazgo:** los fallos con fotos reales venían de cómo se reduce la foto a 32×32, no de un sesgo del modelo: promediando al reducir acierta todas.

**Límites:** todo modelo vale solo dentro del rango que vio; E2 se interrumpió por un apagón y se usó su mejor punto guardado; 7–8 fotos no bastan para medir una tasa de error.

**No realizado:** la Misión 5 (Transfer Learning), opcional y de puntos extra: consiste en congelar una red preentrenada en ImageNet (MobileNetV2 o ResNet50) y entrenar solo un clasificador de 10 clases, comparando parámetros entrenables, tiempo por época y precisión.

**Frase final:** los datos y el método importan tanto como el modelo.


### Números clave

0.0104 (Parte 1) y 85.41 % (Parte 2).


### Qué hacer en la demostración

Sin demostración.


> **Qué decir:** «Logramos las dos partes. Lo importante: los datos y el método importan tanto como el modelo. Quedó pendiente la Misión 5, que es opcional.»

## 17. Gracias

*Quetzali · 5 s* · [Abrir esta diapositiva](index.html#gracias)

### Qué se ve

«Gracias» en grande, los nombres del equipo y el botón «Volver al inicio».


### Cómo funciona por dentro

Cierre de la presentación. Todo lo que se vio se puede volver a ejecutar desde el índice (tecla I).


### Qué hacer en la demostración

Sin demostración.


> **Qué decir:** «Gracias.»

## Glosario

- **Época / ciclo:** Una pasada completa del entrenamiento por todos los datos.
- **RMSE:** Raíz del error cuadrático medio: el error típico de la predicción, en las unidades de la variable.
- **MAE:** Error absoluto medio: promedio del tamaño de los errores, sin signo.
- **Coeficiente de correlación:** Qué tan alineadas están predicción y realidad (1 = perfecto).
- **Neurona:** Unidad que multiplica sus entradas por pesos, las suma y aplica una función de activación.
- **Sigmoide / ReLU:** Funciones de activación. La sigmoide aplasta a (0, 1) y hace desvanecer el gradiente; ReLU deja pasar los positivos y apaga los negativos.
- **Softmax:** Convierte 10 números en 10 probabilidades que suman 1.
- **from_logits:** Indica si la pérdida recibe números sin normalizar (True) o probabilidades (False).
- **Sobreajuste:** Memorizar el entrenamiento y fallar con datos nuevos.
- **Convolución:** Un filtro pequeño (3×3) que se desliza por la imagen y resalta un patrón.
- **Pooling:** Reduce el tamaño de la imagen quedándose con el máximo de cada bloque (2×2).
- **BatchNorm:** Reescala los valores de cada capa a media 0 y desviación 1 para estabilizar el entrenamiento.
- **Dropout:** Apaga neuronas al azar al entrenar para que la red no memorice.
- **Aumento de datos:** Mostrar versiones distintas (volteo, giro, zoom) de la misma imagen en cada época.
- **EarlyStopping:** Detiene el entrenamiento si la validación deja de mejorar y se queda con la mejor época.
- **ReduceLROnPlateau:** Baja la tasa de aprendizaje cuando la validación se estanca.
- **Matriz de confusión:** Tabla de clase real contra clase predicha que muestra qué se confunde con qué.
- **Aliasing:** Ruido que aparece al reducir una imagen tomando píxeles sueltos en lugar de promediar.
