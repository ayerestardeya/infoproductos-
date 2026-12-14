# Memoria del proyecto

## 2026-07-14 — Instalación de skills
Se instalaron 8 skills (copia manual local a `.claude/skills/`, sin 
plugin marketplace ni instaladores globales, para respetar el 
aislamiento del proyecto): caveman, factory-floor, doc-coauthoring, 
blog (claude-blog, 30 sub-skills), seo-orchestrator (claude-seo-ai, ~28 
sub-skills), emails, cold-email, theme-factory.

Corrección de nombre: la skill de secuencias de email del bundle de 
Corey Haines se llama `emails` en la fuente real, no "email-sequence" 
como se había escrito originalmente. Se instaló y documentó con su 
nombre correcto.

`emails` y `cold-email` instaladas en paralelo para comparar cuál se 
usa más en la práctica — revisar en 2-3 semanas cuál desinstalar si una 
no se usa.

Se creó `.venv/` local (Python) con textstat y beautifulsoup4 para las 
partes de claude-blog que las necesitan. claude-seo-ai no requirió 
entorno Python (sus scripts son Node.js sin dependencias).

Se instaló el dashboard `claude-usage` (phuryn) en `tools/claude-usage/` 
para medir tokens/costo. Aprendizaje: por defecto esa herramienta 
escribe su base de datos en `~/.claude/usage.db` (global, fuera del 
proyecto) — se creó sin querer una vez al probarla. Se borró con 
confirmación explícita y se creó `tools/claude-usage/run.sh`, que fuerza 
`CLAUDE_USAGE_DB` a una ruta dentro del proyecto. Usar siempre ese 
wrapper, nunca `python cli.py` directo, para no romper el aislamiento.

## 2026-12-14 — Borradores de preventa Somos Prisma
- Carpeta `somos-prisma/` creada (no existía): CLAUDE.md con reglas, `docs/` (referencias) y `entregas/` (todo _BORRADOR).
- El kit v3 NO está en la rama amazing-babbage (solo el informe de competencia); vive en Drive "Somos Prisma". La lista real de 15 actividades no se encontró: fichas 4-15 son propuesta.
- Las páginas oficiales de Mercado Pago, Flow, Hotmart y Payku no se pueden abrir desde la red de la sesión: las comisiones quedaron por confirmar.

## 2026-12-14 — Fábrica de videos Somos Prisma (HyperFrames)
- `somos-prisma/fabrica_videos/`: HyperFrames 0.10.43 (npm, local, sin cuenta) + ffmpeg. Un JSON por video →
  `node fabricar.mjs <json>` → MP4 9:16 y 1:1 `_BORRADOR` en `salida/`. Guía: `fabrica_videos/LEEME.md`.
- HyperFrames pide Node ≥ 22.19. GSAP se usa local (el CDN jsdelivr no está permitido en el contenedor).
- Patrón que funciona: una línea de tiempo GSAP pausada en `window.__timelines.root` con un tween "proxy"
  cuyo onUpdate redibuja todo desde t (cuadros deterministas, sirve con workers en paralelo).
- Precios solo como tokens desde `config/marca.json`; la fábrica rechaza cualquier otro precio y las palabras prohibidas.
- Drive "Somos Prisma": logo oficial en 1_Marca (`logo_oficial_somos_prisma_APROBADO.png`); motor v4 (zip) en 4_Motor
  trae dibujos/animaciones de los videos de ficha v2. Ojo: el motor dice "se escribe pataletas", pero manda la regla
  nueva (somos-prisma/CLAUDE.md y Nicolás): sin "pataleta".
- Voz en off: no se agregó TTS (sin voz chilena gratis/local). Música: original generada por código (numpy), nadie la ha escuchado.
