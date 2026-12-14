// Revisiones automáticas de la fábrica (no reemplazan al verificador independiente).
import { execFileSync } from 'node:child_process';
import { statSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const tokens = (s, M) => String(s ?? '').replace(/\{(\w+)\}/g, (m, k) => (M[k] ?? m));
const IGNORAR = new Set(['tipo', 'slug', 'version', 'anim', 'clave', 'dibujo', 'musica', 'voz', 'color', 'dur']);

function textos(o, M, out = []) {
  if (typeof o === 'string') out.push(tokens(o, M));
  else if (Array.isArray(o)) o.forEach((x) => textos(x, M, out));
  else if (o && typeof o === 'object') for (const [k, x] of Object.entries(o)) if (!k.startsWith('_') && !IGNORAR.has(k)) textos(x, M, out);
  return out;
}

export function reglasTexto(lista, M) {
  const err = [];
  for (const t of lista) {
    for (const p of M.palabras_prohibidas) {
      const re = p === p.toUpperCase() && p.length <= 4 ? new RegExp(`\\b${p}\\b`) : new RegExp(p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      if (re.test(t)) err.push(`palabra prohibida "${p}" en: "${t}"`);
    }
    if (/…\s*$/.test(t) && t.length > 25) err.push(`texto cortado por el importador (corrígelo a mano): "${t}"`);
    if (/\{\w+\}/.test(t)) err.push(`token sin reemplazar en: "${t}"`);
    for (const m of t.match(/\d{1,3}(?:[.,]\d{3})+/g) || []) if (!M.precios_validos.includes(m.replace(',', '.')) || m.includes(',')) err.push(`precio no válido "${m}" en: "${t}" (solo ${M.precios_validos.join(', ')})`);
    if (/\$\s*\d/.test(t)) err.push(`precio con $ (usar "N.NNN CLP") en: "${t}"`);
  }
  return [...new Set(err)];
}
export const revisarTextos = (v, M) => reglasTexto(textos(v, M), M);

export async function revisarEnNavegador(dir, M, fmt, cuadros = null) {
  const req = createRequire(import.meta.url);
  const { chromium } = req('playwright');
  const F = M.formatos[fmt]; const Z = F.zona;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: F.ancho, height: F.alto }, deviceScaleFactor: 1 });
  const errores = [];
  page.on('pageerror', (e) => errores.push('error JS: ' + e.message));
  await page.goto('file://' + join(dir, 'index.html'));
  await page.waitForFunction(() => window.__fabrica, null, { timeout: 15000 }).catch(() => {});
  await page.evaluate(() => document.fonts.ready);
  const fuentes = await page.evaluate(() => ['600 40px Fredoka', '400 40px "DM Sans"', '600 40px "DM Sans"', '700 40px "DM Sans"'].every((f) => document.fonts.check(f)));
  if (!fuentes) errores.push('fuentes de marca no cargadas');
  const { total, lin } = await page.evaluate(() => ({ total: window.__fabrica.total, lin: window.__fabrica.lin }));
  const problemas = new Set(errores); const vistos = new Set(); let letraMin = 999;
  const pasos = []; for (let t = 0.05; t < total; t += 0.25) pasos.push(t);
  for (const t of pasos) {
    const r = await page.evaluate(({ t, Z, min }) => {
      window.__fabrica.dibujar(t);
      const out = { malos: [], textos: [], min: 999 };
      for (const el of document.querySelectorAll('.txt')) {
        let op = 1; for (let n = el; n && n !== document.body; n = n.parentElement) op *= +getComputedStyle(n).opacity;
        if (op < 0.98) continue;
        const b = el.getBoundingClientRect(); const fs = parseFloat(getComputedStyle(el).fontSize);
        const txt = el.innerText.trim().replace(/\s+/g, ' '); if (!txt) continue;
        out.textos.push(txt); out.min = Math.min(out.min, fs);
        const fuera = b.top < Z.arriba - 2 || b.bottom > Z.abajo + 2 || b.left < Z.izq - 2 || b.right > Z.der + 2;
        const cortado = el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible';
        if (fuera) out.malos.push(`"${txt.slice(0, 40)}" fuera de zona [y ${Math.round(b.top)}–${Math.round(b.bottom)}, x ${Math.round(b.left)}–${Math.round(b.right)}]`);
        if (cortado) out.malos.push(`"${txt.slice(0, 40)}" cortado`);
        if (fs < min) out.malos.push(`"${txt.slice(0, 40)}" letra ${fs}px (mín ${min})`);
      }
      // Textos que se tapan entre sí (visibles, más de 6 px de cruce en ambos ejes)
      const vis = [...document.querySelectorAll('.txt')].filter((el) => { let op = 1; for (let n = el; n && n !== document.body; n = n.parentElement) op *= +getComputedStyle(n).opacity; return op >= 0.98 && el.innerText.trim(); });
      for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
        const a = vis[i], b = vis[j]; if (a.contains(b) || b.contains(a)) continue;
        const r = a.getBoundingClientRect(), q = b.getBoundingClientRect();
        const dx = Math.min(r.right, q.right) - Math.max(r.left, q.left), dy = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
        if (dx > 6 && dy > 6) out.malos.push(`"${a.innerText.trim().slice(0, 25)}" tapa a "${b.innerText.trim().slice(0, 25)}"`);
      }
      return out;
    }, { t, Z, min: M.limites.letra_min_px });
    r.malos.forEach((m) => problemas.add(`t=${t.toFixed(2)} ${m}`.replace(/^t=[\d.]+ /, (x) => x)));
    r.textos.forEach((x) => vistos.add(x)); letraMin = Math.min(letraMin, r.min);
  }
  // Agrupa problemas repetidos (mismo texto en varios cuadros)
  const agrupados = {}; for (const p of problemas) { const k = p.replace(/^t=[\d.]+ /, ''); (agrupados[k] ||= []).push(p.match(/^t=([\d.]+)/)?.[1]); }
  const lista = Object.entries(agrupados).map(([k, ts]) => ts[0] ? `${k} (t=${ts[0]}…${ts[ts.length - 1]})` : k);
  const textosVistos = [...vistos];
  lista.push(...reglasTexto(textosVistos, M));
  let carpetaCuadros = null;
  if (cuadros) {
    carpetaCuadros = join(dir, 'cuadros'); mkdirSync(carpetaCuadros, { recursive: true });
    for (const s of cuadros.split(',').map(Number)) {
      await page.evaluate((t) => window.__fabrica.dibujar(t), s);
      await page.screenshot({ path: join(carpetaCuadros, `t${String(s).padStart(5, '0')}.png`) });
    }
  }
  await browser.close();
  return { total, lin, problemas: lista, textos: textosVistos, letraMin, carpetaCuadros };
}

export function revisarArchivo(mp4, M, fmt) {
  const F = M.formatos[fmt];
  const j = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration,size:stream=codec_type,width,height,codec_name', '-of', 'json', mp4]));
  const v = j.streams.find((s) => s.codec_type === 'video'); const a = j.streams.find((s) => s.codec_type === 'audio');
  const mb = +(statSync(mp4).size / 1024 / 1024).toFixed(2); const duracion = +(+j.format.duration).toFixed(2);
  const fallas = [];
  if (v.width !== F.ancho || v.height !== F.alto) fallas.push(`tamaño ${v.width}x${v.height} (esperado ${F.ancho}x${F.alto})`);
  if (duracion < M.limites.duracion_min || duracion > M.limites.duracion_max + 0.05) fallas.push(`duración ${duracion} s fuera de ${M.limites.duracion_min}–${M.limites.duracion_max}`);
  if (mb >= M.limites.peso_max_mb) fallas.push(`pesa ${mb} MB (máx ${M.limites.peso_max_mb})`);
  return { ok: fallas.length === 0, fallas, mb, duracion, ancho: v.width, alto: v.height, codec_video: v.codec_name, audio: a ? a.codec_name : 'sin audio' };
}

export function hojaContacto(mp4, png, dur, fmt) {
  const n = fmt === '9x16' ? 12 : 12; const cols = fmt === '9x16' ? 6 : 4; const w = fmt === '9x16' ? 300 : 360;
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', mp4, '-vf', `fps=${n}/${dur},scale=${w}:-1,tile=${cols}x${Math.ceil(n / cols)}:padding=6:margin=6:color=white`, '-frames:v', '1', png]);
}
