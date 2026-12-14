# Verificación independiente de videos — 14-dic-2026 — BORRADOR

Verificador: subagente independiente (no hizo los videos). Criterio: ante la duda, NO.
Material revisado: 10 MP4 en `salida/`, sus `.srt`, hojas de contacto e informes en `salida/revision/`,
mosaicos propios (1 cuadro cada 2 s) y cuadros sueltos a resolución completa sacados con ffmpeg.
No se modificó ningún video ni archivo de código.

## Tabla

| Video | 1 precios | 2 caras | 3 probado | 4 legible | Veredicto |
|---|---|---|---|---|---|
| ficha_01_tormenta_de_papel_1x1 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_01_tormenta_de_papel_9x16 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_02_esponja_sedienta_1x1 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_02_esponja_sedienta_9x16 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_03_semaforo_de_mi_cuerpo_1x1 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_03_semaforo_de_mi_cuerpo_9x16 | SÍ | SÍ | SÍ | NO | **NO** |
| gancho_01_tardes_largas_1x1 | SÍ | SÍ | SÍ | NO | **NO** |
| gancho_01_tardes_largas_9x16 | SÍ | SÍ | SÍ | NO | **NO** |
| oferta_01_preventa_1x1 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| oferta_01_preventa_9x16 | SÍ | SÍ | SÍ | SÍ | **SÍ** |

Requisitos técnicos (todos cumplen): duración fichas 44,5 s, gancho 17,4 s, oferta 27,6 s (rango 15–45 s);
peso 1,04–3,17 MB (< 7 MB); todos los nombres terminan en `_BORRADOR`; 1080x1080 y 1080x1920.

## Detalle de cada NO

### Punto 4 en las 6 fichas y los 2 ganchos: el sello "SIN PROBAR EN CASA TODAVÍA" está bajo el mínimo de 40 px

- El sello naranja obligatorio aparece en el encabezado (arriba a la derecha) durante todo el video, desde el segundo ~2,8
  hasta ~41 en las fichas, y en cada "Idea" del gancho (s 3–10). Medido sobre el cuadro de 1080 px de ancho:
  altura de mayúsculas del sello ≈ 17–18 px (ficha_01 9x16, s 12: "SIN" de y=261 a 278), frente a ≈ 27 px del
  encabezado "Juego 1 · Tormenta de papel", que es el texto de ~40 px. Eso da un cuerpo de letra de ≈ 25–27 px, muy por
  debajo de los 40 px exigidos. Mismo tamaño en 1x1 (s 12) y en el gancho 9x16 (s 4,5, "Idea 1 de 3").
  En la portada de cada ficha (s 0–2,7) el sello está igual de chico (9x16 s 1: texto entre y=1294 y 1358, dos líneas).
- El informe automático dice `letra_min_px: 40` (fichas) y `54` (gancho) porque el sello no figura en
  `textos_en_pantalla`: es una imagen y no fue medido. Como es justamente el texto obligatorio de la regla 6,
  no se puede dar por legible.
- Además (mismo problema, menor): los contadores "1 de 2" / "2 de 2" junto a "Cuidados" (fichas, s 10–21) y
  "1 de 3", "2 de 3", "3 de 3" junto a "Idea" (gancho, s 3–10) miden ≈ 22 px de alto de cifra → ≈ 30 px de letra.

Todo lo demás del punto 4 está bien en estos videos: contraste bosque sobre crema/blanco bueno, nada cortado ni
tapado, y en 9:16 nada importante bajo y=1500 (único píxel bajo 1500: un borde claro de transición en
ficha_02 9x16 s 38,5, y 1504–1514, no es texto).

### Puntos que sí cumplen (evidencia breve)

- **1 Precios**: fichas y gancho no muestran precios. Oferta (ambos formatos): "Precio de lanzamiento / 7.990 CLP /
  + Calendario de verano de regalo" (s 8–12,7), "Después del lanzamiento / 8.990 CLP" (s 12,8–16,1),
  "Extra opcional / "Días difíciles" / 3.490 CLP / Solo al comprar el kit" (s 16,2–20,5). Sin otros números de precio,
  sin $ ni tachados.
- **2 Caras**: revisados todos los cuadros cada 2 s y cuadros sueltos a resolución completa (ficha_01 s 1, 12, 27;
  ficha_02 s 28, 32, 37,5; ficha_03 s 22, 27, 29, 32, 37). Solo aparecen manos dibujadas con puño verde, huellas de
  pies, papel, esponja, pocillos, toalla, cartón, témpera, tijeras y círculos de color. Ninguna cara, ojo, boca ni
  silueta de cabeza. La esponja tiene puntitos (poros) pero no forma cara.
- **3 Palabras**: textos en pantalla y `.srt` sin "probado/a/os/as", "lo probamos", "pataleta" ni lenguaje clínico.
  Cada ficha muestra el sello "Sin probar en casa todavía" en portada y en todo el cuerpo; el gancho lo muestra en
  las 3 ideas; la oferta lo muestra en grande (s 20,6–24) con "Los juegos aún no pasan por nuestra casa. Te lo
  decimos de frente." Los `.srt` de fichas también lo dicen.

## Observaciones menores (no bloquean)

1. **Arreglo sugerido para el NO**: subir el sello del encabezado al tamaño del sello de la oferta (≈ 40–45 px,
   que sí cumple) y los contadores "1 de 2"/"1 de 3" a ≥ 40 px; y que el medidor automático incluya el sello.
2. Gancho s 0–2,9 y oferta s 0–3,3: la portada muestra mini íconos de los 3 juegos (papel, esponja, semáforo) sin
   sello "Sin probar" en ese cuadro. En el gancho el sello llega en s 3 y en la oferta en s 20,6. No es un juego
   "mostrado" como tal, pero sería más limpio poner el sello también en la portada.
3. Fichas a 44,5 s: quedan a 0,5 s del límite de 45 s; cualquier ajuste futuro las puede sacar de rango.
4. 9:16: el contenido usa solo la mitad superior (de y≈250 a ≈1500); queda mucho espacio vacío abajo en las
   tarjetas de texto. Se podría agrandar la letra aprovechando ese espacio.
5. El eslogan bajo el logo ("Pequeñas ideas para grandes días.") es muy chico en el cierre de todos los videos
   (parte del logo, no se midió como texto, pero no se lee en celular).
6. Gancho s ~1,6: "jugar?" queda casi tocando el borde superior de la caja "Unos 10 minutos con cosas de la casa".
7. Ficha_02, paso 1 (s 21,8–25,9): caen gotas sobre el primer pocillo sin que se vea de dónde vienen; y en el paso 2
   la esponja ya gotea antes de hundirse. Detalle de lógica del dibujo.
8. Ficha_03, paso 2 "Verde me muevo, amarillo lento, rojo estatua": en el dibujo solo se ven rótulos "me muevo" y
   "estatua"; el amarillo/"lento" no se ve en los cuadros revisados.
9. Ficha_01 y _02/_03: en los `.srt` queda "¡Que llueva!." y "¡A jugar!." (signo + punto). Corregir puntuación.

## Segunda vuelta (v2)

Verificador: subagente independiente (no hizo los videos). Criterio: ante la duda, NO.
Material: los 8 MP4 `_v2_`, sus `.srt`, hojas e informes en `salida/revision/`, mosaicos propios (1 cuadro cada 2 s),
cuadros sueltos a 1080 px (s 1, 1,8, 4,2, 4,5, 12, 27, 28, 29, 32, 37, 43,5), tiras de la transición s 2–4 a 5 cuadros/s,
medición de píxeles (altura de mayúsculas) y barrido de todos los cuadros 9:16 (4 por segundo) bajo y=1500.

| video | 1 | 2 | 3 | 4 | veredicto |
|---|---|---|---|---|---|
| ficha_01_tormenta_de_papel_1x1_v2 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| ficha_01_tormenta_de_papel_9x16_v2 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_02_esponja_sedienta_1x1_v2 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| ficha_02_esponja_sedienta_9x16_v2 | SÍ | SÍ | SÍ | NO | **NO** |
| ficha_03_semaforo_de_mi_cuerpo_1x1_v2 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| ficha_03_semaforo_de_mi_cuerpo_9x16_v2 | SÍ | SÍ | SÍ | NO | **NO** |
| gancho_01_tardes_largas_1x1_v2 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| gancho_01_tardes_largas_9x16_v2 | SÍ | SÍ | SÍ | SÍ | **SÍ** |

Requisitos técnicos (todos cumplen): fichas 44,5 s, gancho 17,4 s (rango 15–45 s); peso 1,17–3,07 MB (< 7 MB);
1080x1080 y 1080x1920; h264 + aac; todos los nombres terminan en `_BORRADOR`.

### Evidencia de cada NO

**Punto 4 en las 3 fichas 9:16: la franja "Para qué" tapa el encabezado.** Durante toda la sección "Para qué"
(s ≈2,8–5,9) la franja amarilla del título se dibuja a la misma altura que el encabezado "Juego N · …":
franja de y=256 a 335 (medido en x=600, ficha_02 s 4,5), encabezado en y≈263–289. Del encabezado solo asoma "Ju"
a la izquierda; el resto queda bajo la franja, y el sello "Sin probar en casa todavía" se monta sobre el borde inferior
de la franja. Se repite igual en ficha_01, ficha_02 y ficha_03 9:16 (cuadros a s 4,5 y tira s 2–4).
En los 1x1 la franja "Para qué" va bajo el sello y no tapa nada. Arreglo sugerido: en 9:16 bajar la franja "Para qué"
como en las demás secciones (Materiales/Cuidados van en y≈370+, bajo el sello).

### Lo que sí se corrigió y cumple (evidencia breve)

- **Tamaño de letra (punto 4)**: el sello ahora mide 28 px de altura de mayúscula ("S" de "Sin": 9:16 s 12 y=341–368;
  1x1 s 12 y=141–168; portada 9:16 y=1343–1370; portada 1x1 y=810–838; gancho 9:16 s 4,2 y=341–368) → ≈ 40 px de letra.
  Contadores: "1 de 2" ficha 9:16 27 px ("1" y=476–502), 1x1 27 px; "1 de 3" gancho 9:16 27 px → cumplen.
  Encabezado 27–28 px. Cierre "15 juegos · Preventa 4 de enero": mayúsculas 33 px (1x1) y 39 px (9:16).
  Rótulos del dibujo "me muevo"/"estatua" bien grandes. Contraste bosque sobre crema/blanco bueno.
- **Bajo y=1500 (9:16)**: barrido de todos los cuadros (4/s) en los 4 videos 9:16: ningún píxel oscuro bajo y=1500.
- **1 Precios**: ningún precio, $, CLP ni tachado en pantalla ni en `.srt`.
- **2 Caras**: solo manos dibujadas (con puño verde), huellas de pies, papel, esponja, pocillos, toalla, cartón,
  círculos de color y semáforo. Ninguna cara, ojo, boca ni silueta de cabeza.
- **3 Palabras**: sin "probado/a/os/as", "lo probamos", "pataleta" ni lenguaje clínico (grep en `.srt` e informes +
  lectura de cuadros). El sello aparece en portada y cuerpo de cada ficha y en las 3 ideas del gancho; el gancho ahora
  también lo pone en la portada con los 3 íconos (s ≈1–2,9).

### Observaciones menores (no bloquean)

1. Eslogan del logo oficial "Pequeñas ideas para grandes días." en el cierre: sigue muy chico para celular
   (es parte de la imagen del logo; no se cuenta, pero no se lee).
2. Ficha_02 y ficha_03 (vistas desde arriba): la mano con puño redondo encima puede leerse de lejos como un "monito";
   no tiene ojos ni boca, así que cumple, pero conviene que se note más que es mano (dedos/muñeca).
3. Ficha_03 paso 2 "Verde me muevo, amarillo lento, rojo estatua": el dibujo sigue mostrando solo "me muevo" y
   "estatua"; falta el amarillo "lento".
4. Rótulos "me muevo"/"estatua" no aparecen en `textos_en_pantalla` del informe (el medidor no los ve, aunque son grandes).
5. Gancho 9:16 s ≈4: los papeles que vuelan salen por el borde superior del recuadro del dibujo (cortados). Es dibujo, no texto.
6. Fichas a 44,5 s: a 0,5 s del límite de 45 s.
7. 9:16: el contenido sigue ocupando de y≈250 a ≈1500; mucho espacio vacío abajo.
8. `.srt` del gancho no dice "Sin probar en casa todavía" (la imagen sí lo muestra); el de las fichas sí. Puntuación
   "¡Que llueva!." de la vuelta anterior ya está corregida.

## Tercera vuelta (fichas 9:16 v3)

Verificador: subagente independiente (no hizo los videos). Criterio: ante la duda, NO.
Material: los 3 MP4 `_9x16_v3_`, sus `.srt`, hojas e informes en `salida/revision/`; cuadros propios en
`/tmp/claude-0/s/983453185482/verif3/`: mosaico fps=1/2, mosaico cada 0,5 s de todo el video (89 cuadros por video),
tira de la transición s 2,5–6,5 a 4 cuadros/s, cuadros sueltos a 1080x1920 (s 1,5, 3,0, 3,5, 4,0, 4,5, 5,0, 5,5, 6,0,
8, 13, 19, 23, 27, 32, 36, 40, 43), medición de píxeles y barrido de todos los cuadros (4/s) bajo y=1500.

| video | 1 | 2 | 3 | 4 | veredicto |
|---|---|---|---|---|---|
| ficha_01_tormenta_de_papel_9x16_v3 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| ficha_02_esponja_sedienta_9x16_v3 | SÍ | SÍ | SÍ | SÍ | **SÍ** |
| ficha_03_semaforo_de_mi_cuerpo_9x16_v3 | SÍ | SÍ | SÍ | SÍ | **SÍ** |

Requisitos técnicos (cumplen): 44,5 s los tres (rango 15–45 s); 3,17 / 2,68 / 2,77 MB (< 7 MB); 1080x1920,
h264 + aac; nombres terminan en `_BORRADOR`.

### Evidencia de cada NO

Ninguno.

### Arreglo de "Para qué" (s 2,8–5,9), revisado cuadro a cuadro

- En los tres videos, a s 3,0, 3,5, 4,0, 4,5, 5,0, 5,5 (y en la tira a 4 cuadros/s): encabezado "Juego N · …" en
  y≈262–289, sello "Sin probar en casa todavía" en y≈310–390, franja amarilla "Para qué" ahora debajo (y≈455–540)
  y la frase debajo de la franja. Nada se monta sobre nada. A s 6,0 ya entra "Materiales" a la misma altura, sin choque.
- En ningún cuadro de 0,5 s se vio texto sobre texto; las transiciones son fundidos sin solapamiento de textos de
  distintas secciones (se ve uno desvaneciéndose y después el otro).

### Lo que cumple (evidencia breve)

- **1 Precios**: ni en pantalla ni en `.srt` aparecen $, CLP ni números de precio (grep + cuadros). Sin precios → cumple.
- **2 Caras**: solo manos dibujadas (dedos y puño verde), huellas de pies, papel, esponja, pocillos, bandeja,
  cartón, círculos de color y semáforo. Ninguna cara, ojo, boca ni silueta de cabeza (revisados los 89 cuadros por video
  y cuadros completos s 27 ficha_02 y s 32 ficha_03).
- **3 Palabras**: grep sin coincidencias para probad*, "probamos", "pataleta", terapia, diagnóstico, trastorno, TEA,
  TDAH, regulación, neuro-, síntomas, tratamiento. Sello "Sin probar en casa todavía" en la portada (s ~0,5–2,7) y en
  el encabezado de todo el cuerpo (s ~2,8–41,3) de los 3 videos; los `.srt` lo dicen en el bloque 1.
- **4 Legible**: sello con mayúscula "S" de 29 px (y=341–369, s 4,5 y s 13), encabezado "T" 28 px (y=262–289),
  contador "1 de 2" 28 px (y=475–502) → ≈ 40 px de letra o más; frases y viñetas mucho mayores. Bosque sobre
  crema/blanco, buen contraste. Nada cortado. Barrido 4 cuadros/s: 0 píxeles oscuros bajo y=1500 en los 3 videos.

### Observaciones menores (no bloquean)

1. Eslogan del logo en el cierre ("Pequeñas ideas para grandes días."): mayúscula "P" 22 px → ≈ 30 px de letra.
   Es parte de la imagen del logo oficial (como en vueltas anteriores, no se cuenta), pero no se lee bien en celular.
2. Fichas a 44,5 s: a 0,5 s del límite de 45 s.
3. 9:16: el contenido sigue ocupando y≈250–1500; mucho espacio vacío abajo, se podría agrandar letra.
4. Ficha_03 paso 2: ahora el dibujo sí muestra "me muevo", "lento" y "estatua" (corregido respecto a la v2).
5. Ficha_01 paso 4: el contador de pelotas llega a "5", se queda un momento y pasa a "6" justo al desvanecerse;
   detalle de animación, no de texto obligatorio.
6. Ficha_02/03: la mano vista desde arriba (puño redondo) sigue pudiendo leerse de lejos como "monito"; no tiene ojos ni
   boca, cumple.
