#!/usr/bin/env bash
# Análisis de competencia Somos Prisma (Apify).
#   competencia/run.sh descubrir
#   competencia/run.sh analizar                      # todas las marcas de marcas.csv
#   competencia/run.sh analizar --marcas "a,b"       # solo algunas
# Requiere APIFY_TOKEN en el entorno. El token nunca se escribe ni se muestra.
set -euo pipefail
if [ -z "${APIFY_TOKEN:-}" ]; then
  echo "Falta APIFY_TOKEN. Ejemplo: export APIFY_TOKEN=...  (no lo guardes en el proyecto)" >&2
  exit 1
fi
cd "$(dirname "$0")/.."
exec python3 -I competencia/apify_competencia.py "$@"
