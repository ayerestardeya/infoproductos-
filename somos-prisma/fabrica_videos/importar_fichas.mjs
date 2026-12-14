#!/usr/bin/env node
// Convierte fichas en Markdown (formato de somos-prisma/entregas/fichas/, rama claude/optimistic-einstein-iy2h7b)
// en archivos de datos para la fábrica: datos/por_revisar/ficha_NN_<juego>.json
//
// Uso:  node importar_fichas.mjs                     → todas las fichas de ../entregas/fichas/
//       node importar_fichas.mjs ruta/ficha_07_...md → una sola
//
// Los textos de una ficha son largos para un video: el importador los ACORTA de forma mecánica
// (primera frase, sin paréntesis) y marca "_revisar". Antes de renderizar, una persona revisa el JSON,
// corrige los textos y lo mueve a datos/fichas/. La revisión automática avisa si algo no cabe.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = dirname(fileURLToPath(import.meta.url));
const ORIGEN = resolve(RAIZ, '../entregas/fichas');
const DESTINO = join(RAIZ, 'datos/por_revisar');
mkdirSync(DESTINO, { recursive: true });

// Palabra del material → dibujo disponible en src/dibujos.mjs (si no hay, dibujo genérico)
const CLAVES = [
  [/esponja/i, 'esponja'], [/bandeja|toalla|paño/i, 'bandeja'], [/pocillo|fuente|pote|recipiente|vaso|jarro|botella/i, 'recipientes'],
  [/agua/i, 'agua'], [/caja|canasto/i, 'caja'], [/cart[oó]n/i, 'carton'], [/t[eé]mpera|colorante/i, 'tempera'],
  [/pincel|brocha|cepillo/i, 'pincel'], [/plato/i, 'plato'], [/tijera/i, 'tijeras'], [/diario|revista|hoja|papel/i, 'diarios'], [/alfombra/i, 'alfombra'],
];
const clave = (t) => (CLAVES.find(([re]) => re.test(t)) || [null, 'generico'])[1];
const limpiar = (s) => s.replace(/\*\*/g, '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
const primera = (s) => { const m = limpiar(s).match(/^(.+?[.!?])(\s|$)/); return m ? m[1] : limpiar(s); };
const corto = (s, max) => {
  let t = limpiar(s);
  if (t.length > max) t = t.split(/[:;,]/)[0].trim();
  if (t.length > max) t = t.slice(0, max).replace(/\s+\S*$/, '') + '…';
  return t.replace(/^./, (c) => c.toUpperCase());
};
const ascii = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');

function seccion(md, titulo) {
  const re = new RegExp(`\\*\\*${titulo}[^*]*\\*\\*([\\s\\S]*?)(?=\\n\\*\\*[A-ZÁÉÍÓÚ¿]|$)`);
  const m = md.match(re); return m ? m[1] : '';
}
const items = (txt) => txt.split('\n').map((l) => l.match(/^\s*(?:-|\d+\.)\s+(.*)$/)).filter(Boolean).map((m) => m[1].trim());

function importar(ruta) {
  const md = readFileSync(ruta, 'utf8');
  const cab = md.match(/^#\s*(?:Juego|Día)\s*(\d+)\s*·\s*(.+)$/m);
  if (!cab) throw new Error(`No encuentro "# Juego N · Nombre" en ${basename(ruta)}`);
  const numero = +cab[1]; const nombre = cab[2].replace(/—.*$/, '').trim();
  const paraque = primera((md.match(/\*\*Para qué sirve:\*\*\s*(.+)/) || [, ''])[1]);
  const juego = (md.match(/JUEGO\s+(?:unos\s+)?([^·\n]+)/) || [, '10 min'])[1].trim();
  const edad = (md.match(/EDAD\s+([^·\n]+)/) || [, '3 a 6 años'])[1].trim();
  const materiales = items(seccion(md, 'Materiales')).slice(0, 4).map((t) => ({ clave: clave(t), texto: corto(t, 40), _original: t }));
  const pasos = items(seccion(md, 'Paso a paso')).slice(0, 4).map((t) => {
    const m = t.match(/^\*\*(.+?)\*\*\s*(.*)$/);
    return { anim: '', titulo: limpiar(m ? m[1] : t).replace(/\.$/, ''), texto: corto(primera(m ? m[2] : ''), 48), _original: t };
  });
  const cuid = items(seccion(md, 'Cuidados')).slice(0, 6).map((t) => corto(primera(t), 46));
  const cuidados = cuid.length > 3 ? [cuid.slice(0, 3), cuid.slice(3)] : [cuid];
  const frase = limpiar((md.match(/\*\*Frase de cierre:\*\*\s*(.+)/) || [, ''])[1]);
  const conDibujo = materiales.find((m) => m.clave !== 'generico');
  const slug = `ficha_${String(numero).padStart(2, '0')}_${ascii(nombre)}`;
  return {
    tipo: 'ficha', slug, version: 1,
    _fuente: `somos-prisma/entregas/fichas/${basename(ruta)}`,
    _revisar: 'Importado y acortado de forma automática. Revisa cada texto contra la ficha, corrige y mueve este archivo a datos/fichas/. Los pasos sin "anim" usan la animación genérica (materiales + manos).',
    numero, nombre, edad, duracion: juego.replace(/^unos\s+/, ''), dibujo: conDibujo ? `mat:${conDibujo.clave}` : 'papel',
    paraque, materiales, cuidados, pasos, frase,
    cierre: ['{producto}', '15 juegos · Preventa {preventa}'],
    musica: 'audio/musica_calma_original_v1.m4a',
  };
}

const rutas = process.argv[2] ? [resolve(process.argv[2])]
  : readdirSync(ORIGEN).filter((f) => /^ficha_\d+_.+\.md$/.test(f) && !/cambio/.test(f)).sort().map((f) => join(ORIGEN, f));
if (!rutas.length) { console.log(`No hay fichas en ${ORIGEN}. Trae la rama claude/optimistic-einstein-iy2h7b (ver LEEME.md).`); process.exit(0); }
for (const r of rutas) {
  const v = importar(r);
  const yaLista = existsSync(join(RAIZ, 'datos/fichas', `${v.slug}.json`));
  const out = join(DESTINO, `${v.slug}.json`);
  writeFileSync(out, JSON.stringify(v, null, 2) + '\n');
  console.log(`${yaLista ? '· (ya existe en datos/fichas, no se pisa)' : '✓'} ${out.replace(RAIZ + '/', '')}  ·  ${v.materiales.length} materiales, ${v.pasos.length} pasos, ${v.cuidados.flat().length} cuidados`);
}
