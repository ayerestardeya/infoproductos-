#!/usr/bin/env node
// Fábrica de videos Somos Prisma · "Verano con calma"
// Uso:
//   node fabricar.mjs datos/fichas/ficha_01_tormenta_de_papel.json     → 9:16 y 1:1
//   node fabricar.mjs datos/fichas                                       → todos los JSON de la carpeta
//   node fabricar.mjs todos                                              → todos los JSON de datos/
// Opciones:
//   --formato 9x16 | 1x1 | ambos   (por defecto ambos)
//   --cuadros 1,5,12               solo PNG de revisión de esos segundos (no renderiza MP4)
//   --sin-musica                   sin pista de música
//   --rapido                       render en calidad borrador (para probar)
// Salida: salida/<nombre>_BORRADOR.mp4 + .srt, y salida/revision/<nombre>_hoja.png + _informe.json
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, copyFileSync, cpSync, rmSync } from 'node:fs';
import { join, dirname, resolve, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';
import { revisarTextos, revisarEnNavegador, revisarArchivo, hojaContacto } from './src/verificar.mjs';

const RAIZ = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, def = null) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : def; };
const flag = (k) => args.includes(k);
const CON_VALOR = ['--formato', '--cuadros'];
const objetivo = args.find((a, i) => !a.startsWith('--') && !CON_VALOR.includes(args[i - 1])) || 'todos';
const formatos = (opt('--formato', 'ambos') === 'ambos') ? ['9x16', '1x1'] : [opt('--formato')];
const fecha = process.env.FECHA || new Date().toISOString().slice(0, 10);
const M = JSON.parse(readFileSync(join(RAIZ, 'config/marca.json'), 'utf8'));

function listar(ruta) {
  const r = resolve(RAIZ, ruta === 'todos' ? 'datos' : ruta);
  if (statSync(r).isFile()) return [r];
  return readdirSync(r, { recursive: true }).filter((f) => f.endsWith('.json') && !basename(f).startsWith('_') && (ruta !== 'todos' || !f.includes('por_revisar'))).sort().map((f) => join(r, f));
}

const ascii = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ñ/g, 'n').toLowerCase().replace(/[^a-z0-9_-]+/g, '_');
const nombreSalida = (v, fmt) => ascii(`verano_con_calma_video_${v.slug}_${fmt}_v${v.version || 1}_${fecha}`) + '_BORRADOR';

// Empaqueta el código de escenas una sola vez
const BUILD = join(RAIZ, 'build');
mkdirSync(BUILD, { recursive: true });
const esbuild = join(RAIZ, 'node_modules/.bin/esbuild');
execFileSync(esbuild, [join(RAIZ, 'src/entrada.mjs'), '--bundle', '--format=iife', `--outfile=${join(BUILD, 'app.js')}`, '--log-level=warning']);

function construir(v, fmt) {
  const F = M.formatos[fmt];
  const dir = join(BUILD, `${v.slug}_${fmt}`);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  cpSync(join(RAIZ, 'assets'), join(dir, 'assets'), { recursive: true });
  copyFileSync(join(RAIZ, 'plantillas/estilos.css'), join(dir, 'estilos.css'));
  copyFileSync(join(RAIZ, 'node_modules/gsap/dist/gsap.min.js'), join(dir, 'gsap.min.js'));
  copyFileSync(join(BUILD, 'app.js'), join(dir, 'app.js'));
  const html = readFileSync(join(RAIZ, 'plantillas/base.html'), 'utf8')
    .replaceAll('{{TITULO}}', `${M.producto} · ${v.slug} · ${fmt}`)
    .replaceAll('{{FORMATO}}', fmt).replaceAll('{{TIPO}}', v.tipo)
    .replaceAll('{{ANCHO}}', F.ancho).replaceAll('{{ALTO}}', F.alto)
    .replaceAll('{{DURACION}}', '60') // se corrige abajo con la duración real
    .replace('{{DATOS}}', JSON.stringify(v).replace(/</g, '\\u003c'))
    .replace('{{MARCA}}', JSON.stringify(M).replace(/</g, '\\u003c'));
  writeFileSync(join(dir, 'index.html'), html);
  return dir;
}

function srt(lin) {
  const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, se = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(se).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
  return lin.map((e, i) => `${i + 1}\n${ts(e.ini)} --> ${ts(e.fin - 0.05)}\n${e.sub}\n`).join('\n');
}

function comprimir(crudo, destino, dur, musica) {
  // H.264 + AAC, inicio rápido para redes. Si pasa del límite, segunda vuelta con bitrate calculado.
  const limite = M.limites.peso_max_mb * 1024 * 1024 * 0.95;
  const audio = musica ? ['-i', musica] : [];
  const mapa = musica
    ? ['-filter_complex', `[1:a]atrim=0:${dur},afade=t=in:d=0.6,afade=t=out:st=${Math.max(0, dur - 1.8)}:d=1.8,loudnorm=I=-18:TP=-2:LRA=7[a]`, '-map', '0:v', '-map', '[a]', '-c:a', 'aac', '-b:a', '96k', '-ar', '48000']
    : ['-an'];
  const base = ['-y', '-v', 'error', '-i', crudo, ...audio, ...mapa, '-c:v', 'libx264', '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', '-t', String(dur)];
  execFileSync('ffmpeg', [...base, '-crf', '22', destino]);
  if (statSync(destino).size > limite) {
    const kbps = Math.floor((limite * 8 / 1024) / dur) - 110;
    console.log(`   · pesa más de ${M.limites.peso_max_mb} MB: segunda vuelta a ${kbps} kbps`);
    execFileSync('ffmpeg', [...base, '-b:v', `${kbps}k`, '-maxrate', `${kbps}k`, '-bufsize', `${kbps * 2}k`, destino]);
  }
}

const SALIDA = join(RAIZ, 'salida'), REV = join(SALIDA, 'revision');
mkdirSync(REV, { recursive: true });
const resumen = [];
for (const ruta of listar(objetivo)) {
  const v = JSON.parse(readFileSync(ruta, 'utf8'));
  const errTxt = revisarTextos(v, M);
  if (errTxt.length) { console.error(`✗ ${basename(ruta)}: el texto no cumple las reglas:\n  - ${errTxt.join('\n  - ')}`); process.exitCode = 1; continue; }
  for (const fmt of formatos) {
    const nombre = nombreSalida(v, fmt);
    console.log(`\n▶ ${nombre}`);
    const dir = construir(v, fmt);
    // 1) Revisión en navegador (duración real, zona segura, letra mínima, textos finales)
    const rev = await revisarEnNavegador(dir, M, fmt, opt('--cuadros'));
    const html = readFileSync(join(dir, 'index.html'), 'utf8').replace('data-duration="60"', `data-duration="${rev.total.toFixed(3)}"`);
    writeFileSync(join(dir, 'index.html'), html);
    if (opt('--cuadros')) { console.log(`   PNG de revisión en ${rev.carpetaCuadros}`); if (rev.problemas.length) console.log('   problemas:\n   - ' + rev.problemas.join('\n   - ')); continue; }
    // 2) Render con HyperFrames
    const crudo = join(dir, 'crudo.mp4');
    const r = spawnSync(join(RAIZ, 'node_modules/.bin/hyperframes'), ['render', dir, '-o', crudo, '-q', flag('--rapido') ? 'draft' : 'delivery', '--quiet'], { stdio: 'inherit' });
    if (r.status !== 0 || !existsSync(crudo)) { console.error('✗ falló el render de HyperFrames'); process.exitCode = 1; continue; }
    // 3) Comprimir + música
    const musica = !flag('--sin-musica') && v.musica && existsSync(join(RAIZ, v.musica)) ? join(RAIZ, v.musica) : null;
    if (v.musica && !musica && !flag('--sin-musica')) console.warn(`   ⚠ no existe ${v.musica}: sale sin música (corre: python3 audio/generar_musica.py)`);
    const mp4 = join(SALIDA, `${nombre}.mp4`);
    comprimir(crudo, mp4, rev.total, musica);
    writeFileSync(join(SALIDA, `${nombre}.srt`), srt(rev.lin));
    // 4) Revisión del archivo + hoja de contacto para el verificador
    const arch = revisarArchivo(mp4, M, fmt);
    const hoja = join(REV, `${nombre}_hoja.png`);
    hojaContacto(mp4, hoja, rev.total, fmt);
    const informe = { video: basename(mp4), datos: ruta.replace(RAIZ + '/', ''), formato: fmt, musica: musica ? v.musica : null, ...arch, revision_navegador: rev.problemas, textos_en_pantalla: rev.textos, letra_min_px: rev.letraMin, automatico_ok: arch.ok && rev.problemas.length === 0 };
    writeFileSync(join(REV, `${nombre}_informe.json`), JSON.stringify(informe, null, 2));
    resumen.push(informe);
    console.log(`   ${informe.automatico_ok ? '✓' : '✗'} ${arch.mb} MB · ${arch.duracion} s · ${arch.ancho}x${arch.alto} · letra mín ${rev.letraMin}px${rev.problemas.length ? '\n   problemas: ' + rev.problemas.slice(0, 6).join(' | ') : ''}`);
  }
}
if (resumen.length) {
  console.log('\nResumen:');
  for (const r of resumen) console.log(`${r.automatico_ok ? '✓' : '✗'} ${r.video}  (${r.mb} MB, ${r.duracion} s)`);
  console.log('\nFalta la revisión del verificador independiente (ver LEEME.md, paso 3).');
}
