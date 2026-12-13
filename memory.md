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

## Competencia Somos Prisma (dic 2026)
Somos Prisma: marca chilena de kits de juegos/estimulación 1-6 años; 
primer producto kit digital "Verano con calma". Criterio: fácil, 
concreto, rápido. Análisis de competencia vía Apify en `competencia/` 
(`run.sh descubrir|analizar`). Reglas de Nicolás: token SOLO en la 
variable de entorno APIFY_TOKEN (nunca en archivos ni en pantalla); 
anuncios Meta de todos los países pero solo en español; tope de 5 USD 
por análisis; primero hacer una corrida chica (5 marcas) para validar; 
antes de analizar marcas descubiertas por hashtag, mostrarle la lista para 
que elija.
Corrida chica hecha 13-dic-2026 (1,42 USD de 2). Aprendizajes: el Actor de
comentarios de apidojo limita a 10 items en plan gratis, así que se usa el
oficial apify/instagram-comment-scraper; el usageTotalUsd de Apify se
actualiza tarde (el costo se calcula con eventos cobrados x precio); buscar
anuncios por palabra clave trae ruido, hay que usar la URL de la página de FB.
Nicolás pide separar Chile/LatAm de España en los informes.

## Lecciones corrida final competencia (13-dic-2026)
- En Chile casi no hay vendedores de kits digitales 1–6 años: oportunidad, no error de búsqueda.
- La red "Estimulación Temprana | Actividades" son afiliados de Hotmart (links con ?ap=), no una marca.
- Para confirmar Chile sirven pistas locales (CESFAM, Lider/Acuenta, Flow).
- Anuncios: filtrar SIEMPRE por page ID; enlaces facebook.com/share/... no resuelven.
- Gasto corrida final: ~2,13 USD (uso cuenta 3,56 de 5).
