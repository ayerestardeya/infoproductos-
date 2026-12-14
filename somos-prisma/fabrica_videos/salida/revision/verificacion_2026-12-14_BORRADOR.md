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
