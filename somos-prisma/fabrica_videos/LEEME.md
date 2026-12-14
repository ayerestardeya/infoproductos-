# Fábrica de videos · Somos Prisma "Verano con calma"

Estado: BORRADOR · nada de aquí se publica. Creada el 14-dic-2026.

Convierte un archivo de datos (JSON) en videos MP4 listos para revisar, en **9:16** (Reels, Stories, TikTok)
y **1:1** (feed), de 15 a 45 s y de menos de 7 MB. Usa **HyperFrames** (código abierto de HeyGen:
HTML → video) para renderizar y **ffmpeg** para comprimir y poner la música.

## Crear un video nuevo en 3 pasos

1. **Copia una plantilla de datos y llénala**
   - Ficha de juego: `datos/_plantilla_ficha.json` → `datos/fichas/ficha_04_rescate_en_el_hielo.json`
   - Reel de gancho: `datos/_plantilla_gancho.json` → `datos/ganchos/gancho_02_<tema>.json`
   - Oferta de preventa: `datos/_plantilla_oferta.json` → `datos/ofertas/oferta_02_<tema>.json`
   (Juegos 4 a 15: ya vienen pre-llenados en `datos/por_revisar/`; corrige los textos marcados con "…" y muévelos a `datos/fichas/`.)
2. **Corre la fábrica**
   ```bash
   cd somos-prisma/fabrica_videos
   npm install                                  # solo la primera vez
   node fabricar.mjs datos/fichas/ficha_04_rescate_en_el_hielo.json
   ```
   Sale en `salida/`: `verano_con_calma_video_<slug>_<9x16|1x1>_vN_AAAA-MM-DD_BORRADOR.mp4` + `.srt` (subtítulos).
3. **Pide la revisión independiente** (sí / no) antes de darlo por listo: en Claude Code, pide
   "verifica los videos nuevos de la fábrica" → un subagente revisa `salida/revision/*_hoja.png` y `*_informe.json`
   con la lista de `VERIFICACION.md`. Solo con "sí" en todo el video queda listo **para que Nicolás o Camila lo aprueben**.

Para mirar antes de renderizar (rápido, sin MP4): `node fabricar.mjs <json> --cuadros 1,5,12` → PNG en `build/<slug>_<formato>/cuadros/`.

## Cargar los juegos 4 a 15 y las publicaciones (rama `claude/optimistic-einstein-iy2h7b`)
```bash
./traer_de_rama.sh          # trae ../entregas/fichas de esa rama y genera datos/por_revisar/ficha_04…15.json
```
- El importador acorta textos de forma mecánica y marca con "…" lo que no cupo: la fábrica **no renderiza** un JSON con "…"
  hasta que alguien corrija ese texto a mano. Luego se mueve a `datos/fichas/` y se corre `node fabricar.mjs datos/fichas`.
- Hoy (14-dic) ya están importados los 12 juegos de esa rama en `datos/por_revisar/`.
- Publicaciones / Reels nuevos: un JSON por Reel en `datos/ganchos/` (copiando `_plantilla_gancho.json`), y ofertas en `datos/ofertas/`.

## Opciones
| Opción | Qué hace |
|---|---|
| `--formato 9x16` / `1x1` / `ambos` | Formatos a sacar (por defecto ambos) |
| `--cuadros 1,5,12` | Solo PNG de revisión de esos segundos |
| `--sin-musica` | Sin pista de música |
| `--rapido` | Render en calidad borrador |
| `todos` | Todos los JSON de `datos/` (menos `por_revisar/` y los que empiezan con `_`) |

## Qué revisa sola la fábrica (antes y después del render)
- **Textos**: rechaza palabras prohibidas (probado/probada, "lo probamos", pataleta, terapia, diagnóstico, trastorno, TEA, TDAH,
  regulación emocional, neuro-, síntoma, tratamiento, estimulación temprana, garantizado, 100%), tokens sin reemplazar,
  textos cortados por el importador y **cualquier número de precio distinto de 7.990, 8.990 y 3.490**.
- **Precios y fechas** salen solo de `config/marca.json` (tokens `{precio_lanzamiento}`, `{precio_despues}`, `{precio_extra}`, `{preventa}`).
- **Legible en celular**: letra mínima 40 px a 1080 px de ancho (≈ 14 pt en un teléfono); todo texto dentro de la zona segura
  (9:16: y 250–1500, deja libre lo que tapan los botones de Reels; 1:1: margen de 50 px); nada cortado. Revisa un cuadro cada 0,25 s.
- **Archivo**: tamaño 1080x1920 o 1080x1080, duración 15–45 s, menos de 7 MB (si pasa, re-comprime con bitrate calculado).
- **Hoja de contacto** (12 cuadros) para el verificador en `salida/revision/`.

## Estructura
```
fabrica_videos/
  fabricar.mjs            comando principal (construye → HyperFrames → ffmpeg → revisión)
  importar_fichas.mjs     fichas .md (../entregas/fichas) → datos/por_revisar/*.json
  config/marca.json       precios, fechas, sello, colores, palabras prohibidas, formatos, límites
  datos/                  un JSON por video (fichas/, ganchos/, ofertas/, por_revisar/)
  plantillas/base.html    composición HyperFrames (data-composition-id, data-width/height/duration)
  plantillas/estilos.css  marca "Manos al juego" para 9:16 y 1:1
  src/plantillas/         ficha.mjs · gancho.mjs · oferta.mjs (escenas y tiempos)
  src/dibujos.mjs         dibujos a mano alzada del motor v4 (manos, materiales; nunca caras)
  src/animaciones.mjs     animaciones de los pasos de los juegos 1 a 3 (motor v4)
  src/verificar.mjs       revisiones automáticas
  assets/                 logo oficial (copia exacta de Drive 1_Marca) y fuentes Fredoka + DM Sans (OFL)
  audio/                  música original generada por código + su generador
  salida/                 MP4 y .srt _BORRADOR; salida/revision/ hojas e informes
```

## Cómo funciona (para quien mantenga el código)
Cada plantilla define escenas `{ id, dur, sub, html(t) }`. `src/entrada.mjs` registra en `window.__timelines.root` una línea
de tiempo GSAP pausada (lo que HyperFrames controla); en cada cuadro se vuelve a dibujar todo desde `t`, así los cuadros son
deterministas aunque HyperFrames renderice en paralelo. Si la suma de escenas pasa 44,5 s, todo se acelera en proporción.

## Qué se agregó además de HyperFrames, y por qué
| Herramienta | Para qué | Costo / cuenta |
|---|---|---|
| **ffmpeg** (ya venía en el sistema) | Comprimir a H.264 bajo 7 MB, inicio rápido para redes, mezclar y normalizar la música (-18 LUFS), hoja de contacto | Gratis, sin cuenta |
| **GSAP** (npm, licencia libre de GreenSock) | Línea de tiempo que HyperFrames mueve cuadro a cuadro; se usa local (sin CDN) | Gratis, sin cuenta |
| **esbuild** (npm) | Empaquetar las escenas en un solo archivo para la composición | Gratis |
| **Playwright/Chromium** (ya venía) | Revisión automática de zona segura y tamaño de letra | Gratis |
| **Música original** `audio/musica_calma_original_v1.m4a` | Fondo suave (cuerdas pulsadas, Do mayor, 80 ppm), generada por código con numpy: obra propia, sin licencia de terceros | Gratis |
| **Subtítulos `.srt`** | Se generan de los mismos textos y tiempos de cada escena (exactos, sin transcripción) para subirlos a Meta/YouTube | Gratis |

**Voz en off: no se agregó una voz sintética.** Las opciones gratis y locales (Kokoro de HyperFrames) no tienen voz chilena y
bajan modelos de internet; las buenas (HeyGen, ElevenLabs) piden cuenta y pago. Recomendación: que Camila grabe la voz con el
celular. Ver "Pendiente" abajo.

## Pendiente / decisiones reversibles
- La música la generó código y **nadie la ha escuchado todavía**: escúchenla. Si no gusta, `"musica": null` en el JSON
  o `--sin-musica`, o reemplácenla por una pista con licencia libre (mismo nombre o cambien la ruta).
- Zona segura 9:16 = y 250–1500 (el motor v2 usaba 270–1250; se amplió para aprovechar más pantalla). Reversible en `config/marca.json`.
- Juegos 4 a 15: animación genérica (materiales + manos) hasta que alguien dibuje sus animaciones en `src/animaciones.mjs`.
- Voz de Camila: si existe un audio, se puede agregar al mezclar en `fabricar.mjs` (función `comprimir`); hoy no está conectado.
- Clips o fotos reales de manos (nunca caras): el motor v2 lo permitía; en la fábrica aún no está conectado.
