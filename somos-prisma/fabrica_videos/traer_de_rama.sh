#!/usr/bin/env bash
# Trae las fichas y publicaciones más nuevas de la rama de contenido y las convierte en datos para la fábrica.
# Solo LEE la rama remota y copia archivos de contenido a esta carpeta de trabajo (no hace commit ni push).
# Uso: ./traer_de_rama.sh [rama]   (por defecto claude/optimistic-einstein-iy2h7b)
set -euo pipefail
RAMA="${1:-claude/optimistic-einstein-iy2h7b}"
cd "$(dirname "$0")"
git fetch -q origin "$RAMA"
# Copia (sin cambiar de rama) las fichas y textos de publicaciones de esa rama
git checkout FETCH_HEAD -- ../entregas/fichas 2>/dev/null || echo "· la rama no trae entregas/fichas"
git ls-tree -r --name-only FETCH_HEAD -- ../entregas | grep -iE 'instagram|publicacion|reel|guion' || true
node importar_fichas.mjs
echo
echo "Listo. Revisa datos/por_revisar/*.json, corrige lo marcado con '…' y mueve cada JSON a datos/fichas/."
echo "Publicaciones: por cada Reel nuevo, copia datos/_plantilla_gancho.json a datos/ganchos/ y llena el gancho con el texto aprobado."
