# Guía de la presentación · Proyecto Final de IA

Explicada fácil, con palabras sencillas · TecNM Campus Pachuca · Juan Elpidio López García, Juan Moisés Gómez Aispuro y Quetzali Vite Cruz

## Antes de empezar

Esta guía explica cada diapositiva con palabras sencillas, como si se la contaras a alguien que no sabe de matemáticas ni de computadoras: **qué ves**, **qué significa** y **qué hacer**.

La idea de todo el proyecto cabe en una frase: **la computadora aprende de ejemplos**, igual que tú aprendiste a reconocer un perro viendo muchos perros. Primero estudia con ejemplos, luego se le hace un examen con ejemplos nuevos y se mide cuánto se equivoca.

Para pasar de diapositiva usa las flechas ← →. Los botones de cada diapositiva hacen la prueba de verdad en la laptop; en la página web muestran una grabación de esa prueba real.

¿Necesitas la explicación completa y con todos los datos? Está en la [guía técnica](GUIA-TECNICA.md).

## 1. Portada

*Juan Elpidio · 10 s* · [Abrir esta diapositiva](index.html#portada)

### Lo que ves

El título «Sumar con WEKA. Ver con redes neuronales.», los nombres del equipo y el botón «Comenzar».


### Qué significa

El proyecto tiene **dos partes**:

- **Parte 1:** enseñarle a una computadora a **sumar** mirando ejemplos. Usamos un programa llamado **WEKA**.
- **Parte 2:** enseñarle a una computadora a **decir qué hay en una foto** (un gato, un avión, un barco…).
En las dos, la computadora aprende de ejemplos.


### Qué hacer

Pulsa «Comenzar».


> **Qué decir:** «Somos el equipo. Hicimos un proyecto de inteligencia artificial en dos partes: sumar con WEKA y reconocer imágenes. Todo lo que van a ver se puede ejecutar en vivo.»

## 2. Parte 1 · El problema

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-problema)

### Lo que ves

Cuatro tarjetas con números (A, B, C y Y) y una barra para mover el valor de A.


### Qué significa

- **A** es un número que tú eliges.
- **B** siempre es el **doble** de A.
- **C** siempre es el **triple** de A.
- **Y** es la **suma** de los tres.
Ejemplo: si A = 4, entonces B = 8, C = 12 y Y = 4 + 8 + 12 = **24**. Siempre sale **6 veces A**.

Pero a la computadora **no le damos esa regla**. Solo le enseñamos ejemplos y ella tiene que descubrirla, como cuando adivinas el patrón 2, 4, 6, 8…


### Qué hacer

Mueve la barra de A y fíjate en que Y siempre es 6 veces A.


> **Qué decir:** «La máquina no conoce la fórmula: solo ve ejemplos y tiene que descubrir cómo se suma.»

## 3. Parte 1 · Los datos

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-datos)

### Lo que ves

Una línea numerada del 0 al 10 y tres botones. Cada botón hace aparecer puntos en una fila distinta: abajo los grandes, en medio los chiquitos y arriba otros chiquitos de otro color.


### Qué significa

Cada punto es **un ejemplo** (un valor de A).

- **Fila de abajo, 10 puntos grandes:** los ejemplos para **estudiar** que pedía el profesor (A = 1, 2, 3 … 10).
- **Fila del medio, 100 puntos:** más ejemplos para estudiar. Los agregamos porque con solo 10 la computadora no aprendía bien (lo verás en la diapositiva 5). El enunciado permite agregar más si lo explicas.
- **Fila de arriba, 50 puntos:** los del **examen**. Son números nuevos que la computadora nunca vio al estudiar.
Es como estudiar con los ejercicios del libro y luego presentar un examen con ejercicios distintos.


### Qué hacer

Pulsa los tres botones, uno por uno.


> **Qué decir:** «Estudia con 10 ejemplos, luego con 100 que agregamos y justificamos, y la examinamos con 50 números nuevos.»

## 4. Parte 1 · Dos modelos

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-modelos)

### Lo que ves

A la izquierda, una fórmula. A la derecha, un dibujo de bolitas conectadas con líneas que se mueven. Abajo, una frase sobre el «RMSE».


### Qué significa

Probamos **dos «alumnos»** distintos:

- **Regresión lineal:** busca una **fórmula**. Encontró «Y = 2·A + B + 0.67·C». Como B y C salen de A, eso es lo mismo que 6 veces A. ¡Descubrió la regla!
- **Red neuronal:** muchas bolitas (**neuronas**) conectadas. Cada conexión tiene un «volumen». La red empieza adivinando y va subiendo y bajando esos volúmenes poquito a poquito hasta acertar. (El dibujo es solo ilustrativo.)
**RMSE** significa «**cuánto se equivoca en promedio**». Nuestra meta: equivocarse **menos de 0.1** (menos de una décima).


### Qué hacer

Sin demostración. Señala la fórmula y el dibujo.


> **Qué decir:** «Probamos dos modelos: uno que busca una fórmula y una red neuronal que aprende ajustando sus conexiones. La meta es equivocarse menos de una décima.»

## 5. Parte 1 · Los experimentos

*Juan Elpidio · 35 s* · [Abrir esta diapositiva](index.html#p1-experimentos)

### Lo que ves

Cinco barras (una por prueba) con un número a la derecha, una línea roja de puntos, y un panel con botones y una pantalla de texto.


### Qué significa

Hicimos **5 pruebas**. Cada barra es **cuánto se equivocó** en el examen de 50 números: **barra corta = se equivocó poquito**. La línea roja es la meta (0.1). Barra verde: pasó. Barra roja: no pasó.

- **1.** Regresión lineal, con 10 ejemplos: error **0**.
- **2.** Red neuronal con 10 ejemplos y poco entrenamiento: error **0.83**. No pasa.
- **3.** La misma red con muchísimo más entrenamiento (10 000 vueltas) y más neuronas: mejora a **0.21**, pero todavía no pasa.
- **4.** Red con 100 ejemplos pero poco entrenamiento (500 vueltas): **0.26**. Tampoco pasa.
- **5.** Red con 100 ejemplos **y** 5 000 vueltas: **0.0104**. ¡Pasa!
**Lo que aprendimos:** la red necesita **muchos ejemplos y mucho entrenamiento**, las dos cosas.

El botón **«Ejecutar en WEKA»** hace que WEKA haga la prueba de verdad. La pantalla de texto es lo que WEKA escribe: el error con los ejemplos de **estudio** y el error con los del **examen**. Si los dos son casi iguales, la red aprendió de verdad y no solo se memorizó las respuestas. El botón de **captura** muestra fotos reales de la pantalla de WEKA.


### Qué hacer

Elige la prueba 2 (10 ejemplos) y pulsa «Ejecutar en WEKA»: sale 0.8269.

Elige la última (100 ejemplos, 5 000 vueltas) y pulsa: sale 0.0104.


> **Qué decir:** «Con 10 ejemplos la red se equivoca mucho. Con 100 ejemplos y 5 000 vueltas se equivoca solo 0.0104, y esto lo está calculando WEKA ahora mismo.»

## 6. Parte 1 · Las 50 pruebas

*Juan Elpidio · 15 s* · [Abrir esta diapositiva](index.html#p1-pruebas)

### Lo que ves

Tres números, unas barritas verticales y una gráfica de puntos en forma de línea diagonal.


### Qué significa

Para cada uno de los 50 números del examen miramos **qué respondió la computadora** y **cuál era la respuesta correcta**.

- **Gráfica de puntos:** si un punto cae sobre la línea de puntos, la computadora **acertó exacto**. Casi todos caen sobre la línea.
- **Barritas:** muestran cuánto se equivocó cada vez. Hacia arriba, se pasó; hacia abajo, se quedó corta.
- **El error más grande fue 0.018**, en sumas de hasta 59. Es casi nada: se equivoca menos de 1 por cada 1 000.
La regresión lineal (el otro alumno) **no se equivoca nunca**.


### Qué hacer

Pasa el ratón por una barrita. Luego cambia a «Regresión lineal».


> **Qué decir:** «En 50 números que nunca había visto, el error más grande fue de 0.018. La computadora aprendió a sumar.»

## 7. Parte 1 · Eficiencia y límites

*Juan Elpidio · 10 s* · [Abrir esta diapositiva](index.html#p1-limites)

### Lo que ves

Dos pestañas con barras: «10 vs 100 datos» y «Fuera de rango».


### Qué significa

Además de la red, probamos **otros «alumnos»** de WEKA para comparar.

- **Pestaña «10 vs 100 datos»:** los que usan fórmulas (regresión lineal) aprenden con poquitos ejemplos. La red y los «árboles» necesitan más: con 100 ejemplos pasan la meta, con 10 no.
- **Pestaña «Fuera de rango»:** les preguntamos sumas de números **más grandes** que los que vieron al estudiar (de 11 a 30). La regresión lineal sigue acertando porque aprendió **la regla**. Los demás fallan: solo saben lo que vieron, como alguien que estudió hasta el 10 y le preguntan con el 30.
**Moraleja:** un modelo solo es confiable en lo que estudió.


### Qué hacer

Muestra las dos pestañas.


> **Qué decir:** «La red necesita más ejemplos, y fuera de lo que estudió solo la regresión lineal sigue acertando.»

## 8. Parte 2 · El reto

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-reto)

### Lo que ves

Cuatro números grandes (30 %, 63 %, 84 %, 85 %), fotos chiquitas, tres datos y cinco «misiones».


### Qué significa

Ahora la computadora debe decir **qué hay en una foto**: avión, auto, pájaro, gato, venado, perro, rana, caballo, barco o camión.

- Usamos **60 000 fotitos muy pequeñas** (32 × 32 puntitos). Para la computadora, una foto es una **tabla de números**: cada puntito es un color.
- El programa que nos dieron acertaba **30 de cada 100** (adivinando al azar acertaría 10). Lo arreglamos y mejoramos hasta **85 de cada 100**.
- Los cuatro números son las pruebas: **30 %** (programa original), **63 %** (corregido), **84 %** (con una técnica extra) y **85 %** (la red final).
Las **5 misiones** eran: corregir el programa, mejorar la red, ver en qué se equivoca, probar con fotos reales y (opcional) usar una red ya entrenada. Hicimos las 4 primeras; la 5 era opcional y no la hicimos.


### Qué hacer

Deja que los números suban solos.


> **Qué decir:** «El programa original acertaba 30 %. Lo corregimos y mejoramos hasta 85 %.»

## 9. Parte 2 · Cinco errores

*Juan Moisés · 20 s* · [Abrir esta diapositiva](index.html#p2-errores)

### Lo que ves

Cinco tarjetas con un error cada una, y abajo un botón con una gráfica y una pantalla de texto.


### Qué significa

El programa original tenía **5 errores**:

- **1. Una función que aplasta las señales** (sigmoid): cuando la señal pasa por varias capas casi desaparece, como un grito que atraviesa muchas paredes. Usamos otra (ReLU) que sí la deja pasar.
- **2. Convertía números en porcentajes dos veces:** era como sacar el porcentaje de un porcentaje, y el cálculo del error salía mal.
- **3. Estudiaba solo 2 vueltas:** muy poco.
- **4. Usaba el examen para estudiar y para calificar:** una trampa sin querer. Ahora apartamos 5 000 fotos solo para practicar.
- **5. No tenía nada contra memorizar:** lo arreglamos con las herramientas de la diapositiva 11.
El botón «Ejecutar E0» corre el programa original de verdad: acierta cerca de **29 %**, casi como adivinar.


### Qué hacer

Lee las cinco tarjetas. **No ejecutes E0 en el video**: tarda casi 40 segundos.


> **Qué decir:** «Encontramos cinco errores en el programa original y los corregimos.»

## 10. Parte 2 · La red final

*Juan Moisés · 20 s* · [Abrir esta diapositiva](index.html#p2-arq)

### Lo que ves

Seis cajas conectadas con flechas, de la «Entrada» a la «Salida», y tres datos abajo.


### Qué significa

La red final es como una **línea de producción**:

- **Entrada:** la foto (32 × 32 puntitos de color).
- **Tres bloques:** en cada uno, la red mira la foto con **«lupas»** que buscan cosas. El bloque 1 busca **líneas y colores**; el 2, **texturas**; el 3, **partes de cosas** (una oreja, una rueda). Cada bloque hace la foto más chiquita (de 32 a 16 a 8 a 4 puntitos) pero usa **más lupas** (32, 64, 128).
- **Capa de 256 neuronas:** junta todo lo que vieron las lupas.
- **Salida:** 10 porcentajes, uno por tipo de cosa. **Gana el más alto.**
**Parámetros** son las «perillas» que la red ajusta al aprender. Esta red tiene **816 mil** perillas.


### Qué hacer

Toca los bloques 1, 2 y 3 para ver qué hace cada uno.


> **Qué decir:** «La foto pasa por tres bloques que la miran con lupas cada vez más finas, y al final la red dice qué cree que es.»

## 11. Parte 2 · Contra memorizar

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-regul)

### Lo que ves

Cuatro pestañas: BatchNorm, Dropout, Aumento de datos y Callbacks.


### Qué significa

**El problema:** memorizar. Un estudiante que se aprende las respuestas del libro saca 10 en la práctica y reprueba el examen. Cuatro trucos para evitarlo:

- **BatchNorm:** pone todos los números en una misma escala, como pasar todo a la misma unidad. Así la red aprende más tranquila.
- **Dropout:** **apaga neuronas al azar** mientras estudia, para que no dependa de una sola. En el examen se usan todas.
- **Aumento de datos:** le mostramos la misma foto **volteada, girada o acercada**, para que aprenda a reconocer y no a memorizar.
- **Callbacks:** dos vigilantes. Uno **baja la velocidad** de aprendizaje cuando se estanca (pasos más chiquitos para afinar). El otro **detiene el entrenamiento** cuando ya no mejora y se queda con la mejor versión.

### Qué hacer

Abre la pestaña Dropout y cambia entre «Entrenando» y «Prediciendo».


> **Qué decir:** «Para que la red no memorice usamos cuatro trucos: normalizar, apagar neuronas, mostrar la foto de distintas formas y vigilar el entrenamiento.»

## 12. Parte 2 · Resultados

*Juan Moisés · 15 s* · [Abrir esta diapositiva](index.html#p2-bitacora)

### Lo que ves

Barras con el porcentaje de acierto de cada experimento y una gráfica con dos líneas.


### Qué significa

La gráfica tiene **dos líneas**: la de **entrenamiento** (cómo le va en su práctica) y la de **validación** (cómo le va con ejercicios que no practicó). Si la de práctica queda **mucho más arriba**, se está memorizando.

- **E0:** casi no aprende.
- **E1:** aprende, pero poco (63 %).
- **E2, la mejor:** **85.41 %** en el examen final. En su práctica llegó a ~91 % y en validación ~85 %: memorizó un poquito. A mitad del entrenamiento **se apagó la laptop**, así que usamos la mejor versión que ya estaba guardada y la evaluamos completa: el 85.41 % es real.
- **E3:** con la técnica de mostrar fotos de distintas formas memoriza menos, pero no mejora: 84.01 %.

### Qué hacer

Haz clic en E2 y luego en E3 para comparar las líneas.


> **Qué decir:** «La mejor fue E2, con 85.41 % de acierto en el examen final.»

## 13. Parte 2 · Matriz de confusión

*Quetzali · 25 s* · [Abrir esta diapositiva](index.html#p2-matriz)

### Lo que ves

Una cuadrícula de 10 × 10 con colores y números, un botón para evaluar y una lista de «pares más confundidos».


### Qué significa

Es la **tabla de calificaciones** del examen de 10 000 fotos.

- **Cada fila** es lo que la foto **realmente era**. **Cada columna** es lo que **dijo la computadora**.
- **La diagonal (verde)** son los **aciertos**. Los cuadritos **rojos** fuera de la diagonal son **confusiones**: entre más rojo, más veces.
- **Resultado:** acertó **85.41 %**.
- **Lo que más confunde:** **gato con perro** (197 veces), **pájaro con venado** (96) y **auto con camión** (89). Se parecen, y con fotos tan chiquitas no se ven detalles como las orejas o la cabina.
El botón evalúa de verdad las 10 000 fotos (unos 10 segundos). Si tocas un cuadrito, aparecen fotos de ese caso.


### Qué hacer

Pulsa «Evaluar 10 000 imágenes» y toca el cuadro de la fila «gato», columna «perro».


> **Qué decir:** «Acertó 85.41 % de las 10 000 fotos. Se confunde sobre todo gato con perro, porque a ese tamaño se parecen.»

## 14. Parte 2 · Fotos reales

*Quetzali · 30 s* · [Abrir esta diapositiva](index.html#p2-fotos)

### Lo que ves

Siete fotos reales, tres botones de «método», la foto original junto a «lo que ve la red» y unas barras con porcentajes.


### Qué significa

Probamos con fotos normales de internet. Pero la red solo ve fotos de **32 × 32 puntitos**, así que hay que **encogerlas muchísimo** (unas 35 veces). Hay varias formas de encoger:

- **Vecino más cercano:** por cada cuadro grande elige **un solo puntito** y tira el resto. La foto queda con ruido, como una imagen pixeleada mal hecha.
- **Promedio y LANCZOS:** **mezclan** todos los puntitos del cuadro, y así se conserva la forma.
**Resultado:** con «vecino» acierta **5 de 7** (confunde el gato y el perro con una rana). Con «promedio» acierta **7 de 7**. Con LANCZOS, 6 de 7.

**La idea:** el problema no era que la red fuera mala, sino **cómo se encogía la foto**. (Son pocas fotos, así que hay que tomarlo con cuidado.)


### Qué hacer

Elige el gato. Con «Promedio» acierta; cambia a «Vecino más cercano» y cambia la respuesta. Luego pulsa «Probar las fotos con los 3 métodos».


> **Qué decir:** «La forma de encoger la foto cambia el resultado: con el método del programa original falla, y promediando acierta todas.»

## 15. Parte 2 · Lo que ve cada capa

*Quetzali · 10 s* · [Abrir esta diapositiva](index.html#p2-mapas)

### Lo que ves

Fotos para elegir y cuatro paneles de cuadritos grises.


### Qué significa

Es como **ver con los ojos de la red**. Cada cuadrito gris es lo que una «lupa» encontró en la foto; **más claro = encontró lo que buscaba en esa zona**.

Las primeras capas ven **líneas y colores**, las siguientes **texturas y formas**, y las últimas cosas tan abstractas que ya no se parecen a la foto.

(Esa es la explicación habitual; no revisamos lupa por lupa qué busca cada una.)


### Qué hacer

Elige una foto y mira cómo los cuadritos se hacen más chicos y más raros.


> **Qué decir:** «Así ve cada capa la foto: de líneas simples a formas cada vez más complicadas.»

## 16. Conclusiones

*Quetzali · 15 s* · [Abrir esta diapositiva](index.html#cierre)

### Lo que ves

Cuatro tarjetas (Logrado, Hallazgo, Límites y No realizado) y una frase final.


### Qué significa

- **Logrado:** en la Parte 1 la red se equivoca solo 0.0104 (con 100 ejemplos) y la regresión lineal acierta exacto. En la Parte 2 pasamos de 30 % a 85.41 % de acierto.
- **Hallazgo:** los fallos con fotos reales venían de **cómo se encogía la foto**, no de que la red fuera mala.
- **Límites:** cada modelo solo sirve dentro de lo que estudió; la laptop se apagó en un entrenamiento (usamos la mejor versión guardada); son pocas fotos.
- **No realizado:** la misión 5, que era opcional (usar una red que ya sabe mirar fotos y enseñarle solo lo nuevo).
**La frase final:** los datos y el método importan tanto como el modelo.


### Qué hacer

Sin demostración.


> **Qué decir:** «Logramos las dos partes. Lo más importante: los datos y la forma de trabajarlos importan tanto como la red.»

## 17. Gracias

*Quetzali · 5 s* · [Abrir esta diapositiva](index.html#gracias)

### Lo que ves

«Gracias», los nombres y un botón para volver al inicio.


### Qué significa

Fin de la presentación.


### Qué hacer

Sin demostración.


> **Qué decir:** «Gracias.»

## Palabras que aparecen

- **Ejemplo:** Un dato con su respuesta, como «A = 4, la suma es 24».
- **Entrenar o estudiar:** Dejar que la computadora aprenda mirando ejemplos.
- **Examen o prueba:** Ejemplos nuevos que la computadora nunca vio, para medir qué tanto aprendió.
- **Error (RMSE):** Cuánto se equivoca en promedio. Entre más chico, mejor.
- **Red neuronal:** Muchas bolitas conectadas que ajustan sus «volúmenes» hasta acertar.
- **Neurona:** Una de las bolitas de la red: recibe números, los mezcla y pasa el resultado.
- **Vuelta (época):** Una pasada completa por todos los ejemplos de estudio.
- **Memorizar (sobreajuste):** Aprenderse las respuestas de la práctica sin entender; luego falla en el examen.
- **Lupa (filtro):** Una pieza pequeña de la red que busca algo en la foto, como una línea o una textura.
- **Porcentaje de la salida (softmax):** La red reparte 100 % entre las 10 opciones; la más alta es su respuesta.
- **Perillas (parámetros):** Los números que la red ajusta al aprender.
