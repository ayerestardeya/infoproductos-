// Copia del motor Somos Prisma v4 (Drive 4_Motor, src/dibujos.mjs). Cambios en la fábrica: export de svg().
// Dibujos a mano alzada en SVG, generados con trazos irregulares (no son imágenes de IA
// ni íconos geométricos: cada línea tiene temblor de lápiz y doble pasada).
export const C = {
  vainilla: '#FFF8E9', amarillo: '#F5B92E', bosque: '#263D36', naranjo: '#F07A43', menta: '#8BB5A1',
  // Excepción SOLO para el Día 3 (ver docs/marca.md)
  rojo: '#D93A2B', amarilloSem: '#F5B92E', verde: '#3C9A4E',
};

function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const f = (n) => n.toFixed(1);

// Curva cerrada suave (Catmull-Rom → Bézier) por puntos
function cerrada(pts) {
  const n = pts.length; let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d + 'Z';
}
function abierta(pts) {
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)},${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)},${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])},${f(p2[1])}`;
  }
  return d;
}

export function elipse(cx, cy, rx, ry, seed = 1, temblor = 0.06, n = 14) {
  const r = rng(seed); const pts = []; const a0 = r() * 6.28;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2; const k = 1 + (r() - 0.5) * temblor * 2;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return cerrada(pts);
}
export function linea(x1, y1, x2, y2, seed = 1, temblor = 1.5) {
  const r = rng(seed); const pts = []; const n = 4;
  for (let i = 0; i <= n; i++) {
    const t = i / n; const j = (i === 0 || i === n) ? 0.3 : 1;
    pts.push([x1 + (x2 - x1) * t + (r() - 0.5) * temblor * j, y1 + (y2 - y1) * t + (r() - 0.5) * temblor * 2 * j]);
  }
  return abierta(pts);
}
export function rectangulo(x, y, w, h, rad, seed = 1, temblor = 1.4) {
  const r = rng(seed); const pts = []; const j = () => (r() - 0.5) * temblor * 2;
  const esq = [[x + rad, y], [x + w - rad, y], [x + w, y + rad], [x + w, y + h - rad], [x + w - rad, y + h], [x + rad, y + h], [x, y + h - rad], [x, y + rad]];
  for (let i = 0; i < esq.length; i++) {
    const a = esq[i], b = esq[(i + 1) % esq.length];
    pts.push([a[0] + j(), a[1] + j()]);
    if (i % 2 === 0) pts.push([(a[0] + b[0]) / 2 + j(), (a[1] + b[1]) / 2 + j()]);
  }
  return cerrada(pts);
}
// Trazo de lápiz: doble pasada, la segunda más fina y desplazada
export function lapiz(d, color = C.bosque, w = 2.2, extra = '') {
  return `<g filter="url(#lapiz)" ${extra}><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w * 0.45}" stroke-linecap="round" opacity=".55" transform="translate(.8,-.6)"/></g>`;
}
export function relleno(d, color, extra = '') { return `<path d="${d}" fill="${color}" filter="url(#tempera)" ${extra}/>`; }

// Filtros compartidos (se insertan una sola vez por documento)
export const filtros = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="lapiz" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
<filter id="tempera" x="-15%" y="-15%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="9" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".03 .18" numOctaves="3" seed="11" result="vetas"/><feColorMatrix in="vetas" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -1.4 .78" result="claro"/>
<feComposite in="claro" in2="d" operator="in" result="claroIn"/><feMerge><feMergeNode in="d"/><feMergeNode in="claroIn"/></feMerge></filter>
</defs></svg>`;

// ---------- Dibujos ----------
export function papel(w = 150, h = 120) {
  const s = [];
  // pelota arrugada
  s.push(relleno(elipse(62, 70, 38, 34, 5, .12), C.vainilla));
  s.push(lapiz(elipse(62, 70, 38, 34, 5, .12)));
  s.push(lapiz(abierta([[34, 62], [50, 58], [58, 72], [76, 64], [90, 74]]), C.bosque, 1.4));
  s.push(lapiz(abierta([[44, 88], [58, 80], [66, 92], [82, 86]]), C.bosque, 1.4));
  s.push(lapiz(abierta([[54, 42], [60, 56], [72, 50]]), C.bosque, 1.4));
  // tiras volando
  s.push(relleno(rectangulo(108, 20, 12, 34, 2, 8, 1), C.menta, 'transform="rotate(18 114 37)"'));
  s.push(lapiz(rectangulo(108, 20, 12, 34, 2, 8, 1), C.bosque, 1.6, 'transform="rotate(18 114 37)"'));
  s.push(relleno(rectangulo(118, 70, 10, 28, 2, 9, 1), C.amarillo, 'transform="rotate(-24 123 84)"'));
  s.push(lapiz(rectangulo(118, 70, 10, 28, 2, 9, 1), C.bosque, 1.6, 'transform="rotate(-24 123 84)"'));
  // líneas de movimiento
  s.push(lapiz(linea(18, 22, 34, 32, 2), C.naranjo, 1.8));
  s.push(lapiz(linea(10, 40, 26, 44, 3), C.naranjo, 1.8));
  return `<svg viewBox="0 0 ${w} ${h}" class="dibujo">${s.join('')}</svg>`;
}
export function esponja(w = 150, h = 120) {
  const s = [];
  s.push(relleno(rectangulo(30, 34, 80, 48, 12, 21, 1.6), C.amarillo));
  s.push(lapiz(rectangulo(30, 34, 80, 48, 12, 21, 1.6)));
  for (const [x, y, k] of [[48, 50, 1], [70, 46, 2], [92, 56, 3], [58, 68, 4], [84, 72, 5], [44, 74, 6]])
    s.push(lapiz(elipse(x, y, 3.6, 2.8, k, .2, 8), C.bosque, 1.3));
  // gotas
  const gota = (x, y, sc, seed) => {
    const d = `M${x},${y} C${x + 7 * sc},${y + 10 * sc} ${x + 8 * sc},${y + 18 * sc} ${x},${y + 19 * sc} C${x - 8 * sc},${y + 18 * sc} ${x - 7 * sc},${y + 10 * sc} ${x},${y}Z`;
    return relleno(d, C.menta) + lapiz(d, C.bosque, 1.5);
  };
  s.push(gota(52, 90, .8, 1), gota(72, 96, 1, 2), gota(94, 88, .7, 3));
  s.push(lapiz(linea(118, 30, 132, 24, 4), C.naranjo, 1.8));
  s.push(lapiz(linea(120, 44, 136, 44, 5), C.naranjo, 1.8));
  return `<svg viewBox="0 0 ${w} ${h}" class="dibujo">${s.join('')}</svg>`;
}
// colores=true solo en el Día 3; en otros lugares va en contorno
export function semaforo(colores = true, w = 150, h = 120) {
  const s = [];
  s.push(relleno(rectangulo(52, 8, 46, 104, 14, 31, 1.4), C.vainilla));
  s.push(lapiz(rectangulo(52, 8, 46, 104, 14, 31, 1.4)));
  const luces = [[C.rojo, 30], [C.amarilloSem, 60], [C.verde, 90]];
  luces.forEach(([col, y], i) => {
    const d = elipse(75, y, 12, 12, 40 + i, .08);
    if (colores) s.push(relleno(d, col));
    s.push(lapiz(d, C.bosque, 1.8));
  });
  s.push(lapiz(linea(110, 22, 124, 16, 6), C.naranjo, 1.8));
  s.push(lapiz(linea(112, 36, 128, 36, 7), C.naranjo, 1.8));
  return `<svg viewBox="0 0 ${w} ${h}" class="dibujo">${s.join('')}</svg>`;
}
export function sol(w = 70, h = 70) {
  const s = [lapiz(elipse(35, 35, 11, 11, 51, .1), C.naranjo, 2.2)];
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + .2;
    s.push(lapiz(linea(35 + Math.cos(a) * 17, 35 + Math.sin(a) * 17, 35 + Math.cos(a) * 26, 35 + Math.sin(a) * 26, 60 + i, 1), C.naranjo, 2));
  }
  return `<svg viewBox="0 0 ${w} ${h}" class="dibujo">${s.join('')}</svg>`;
}
// Mancha de témpera grande (portada)
export function mancha(w = 600, h = 360, color = C.amarillo, seed = 77) {
  const r = rng(seed); const pts = []; const n = 22;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2; const k = 1 + (r() - 0.5) * .16;
    pts.push([w / 2 + Math.cos(a) * (w / 2 - 26) * k, h / 2 + Math.sin(a) * (h / 2 - 26) * k]);
  }
  return `<svg viewBox="0 0 ${w} ${h}" class="mancha" preserveAspectRatio="none">${relleno(cerrada(pts), color)}</svg>`;
}
// Subrayado de lápiz
export function subrayado(w = 200, color = C.menta, seed = 9) {
  return `<svg viewBox="0 0 ${w} 14" class="subrayado" preserveAspectRatio="none">${lapiz(abierta([[4, 9], [w * .3, 5], [w * .6, 8], [w - 4, 4]]), color, 3)}</svg>`;
}
// Número de paso dibujado
export function circuloNumero(n, color = C.amarillo, seed = 1) {
  return `<svg viewBox="0 0 48 48" class="num">${relleno(elipse(24, 24, 19, 18, seed, .1), color)}${lapiz(elipse(24, 24, 19, 18, seed + 3, .1), C.bosque, 1.6)}<text x="24" y="31" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="22" fill="${C.bosque}">${n}</text></svg>`;
}
// Borde rasgado de papel (clip-path en %)
export function rasgado(seed = 1, amp = 3, pasos = 18) {
  const r = rng(seed); const p = [];
  for (let i = 0; i <= pasos; i++) p.push(`${(i / pasos * 100).toFixed(1)}% ${(r() * amp).toFixed(1)}%`);
  for (let i = 0; i <= 4; i++) p.push(`${(100 - r() * amp / 2).toFixed(1)}% ${(i / 4 * 100).toFixed(1)}%`);
  for (let i = pasos; i >= 0; i--) p.push(`${(i / pasos * 100).toFixed(1)}% ${(100 - r() * amp).toFixed(1)}%`);
  for (let i = 4; i >= 0; i--) p.push(`${(r() * amp / 2).toFixed(1)}% ${(i / 4 * 100).toFixed(1)}%`);
  return `clip-path:polygon(${p.join(',')})`;
}
// Caritas 1 a 5 no: escala con círculos dibujados
export function escala() {
  return [1, 2, 3, 4, 5].map((n) => `<svg viewBox="0 0 40 40" class="esc">${lapiz(elipse(20, 20, 15, 15, 90 + n, .1), C.bosque, 1.5)}<text x="20" y="26" text-anchor="middle" font-family="DM Sans" font-weight="600" font-size="16" fill="${C.bosque}">${n}</text></svg>`).join('');
}
export function casilla(seed = 1) {
  return `<svg viewBox="0 0 24 24" class="casilla">${lapiz(rectangulo(3, 3, 18, 18, 3, seed, 1), C.bosque, 1.5)}</svg>`;
}

// =====================================================================
// v2 del motor · dibujos para video (también sirven en PDF).
// Cada función devuelve SVG "suelto" (<g>…</g>) para componer escenas animadas,
// o un <svg> completo cuando termina en "Svg". Todo a mano alzada, sin caras.
// =====================================================================
export { abierta, cerrada, rng };
const g = (inner, x = 0, y = 0, s = 1, rot = 0, extra = '') =>
  `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s})" ${extra}>${inner}</g>`;
export const grupo = g;
const svg = (inner, w = 150, h = 120) => `<svg viewBox="0 0 ${w} ${h}" class="dibujo">${inner}</svg>`;

// Gota de agua (punta arriba)
export function gota(x, y, sc = 1, color = C.menta) {
  const d = `M${x},${y} C${x + 7 * sc},${y + 10 * sc} ${x + 8 * sc},${y + 18 * sc} ${x},${y + 19 * sc} C${x - 8 * sc},${y + 18 * sc} ${x - 7 * sc},${y + 10 * sc} ${x},${y}Z`;
  return relleno(d, color) + lapiz(d, C.bosque, 1.5);
}

// Mano vista desde arriba (sin cara, sin rasgos). Origen = centro de la palma; dedos hacia -y.
// tam: 1 adulto, ~0.7 peque. cerrada 0..1 encoge los dedos (apretar).
export function mano(x, y, { tam = 1, rot = 0, seed = 1, cerrada = 0, espejo = false, manga = C.menta } = {}) {
  const s = [];
  const largo = 17 * (1 - cerrada * 0.55);
  [[-15, -30, -8], [-5, -34, -2], [5, -34, 2], [15, -30, 8]].forEach(([dx, dy, r], i) => {
    const cy = dy + (17 - largo) * 0.9;
    const d = elipse(dx, cy - largo * 0.35, 6.2, largo, seed + i, .06, 10);
    s.push(`<g transform="rotate(${r} ${dx} ${cy})">${relleno(d, '#FFFFFF')}${lapiz(d, C.bosque, 1.7)}</g>`);
  });
  const pulgar = elipse(-27, -2, 6.5, 15 * (1 - cerrada * 0.4), seed + 7, .06, 10);
  s.push(`<g transform="rotate(-38 -27 -2)">${relleno(pulgar, '#FFFFFF')}${lapiz(pulgar, C.bosque, 1.7)}</g>`);
  const palma = rectangulo(-21, -24, 42, 46, 14, seed + 9, 1.2);
  s.push(relleno(palma, '#FFFFFF'), lapiz(palma, C.bosque, 1.9));
  const puno = rectangulo(-17, 20, 34, 22, 5, seed + 11, 1.2);
  s.push(relleno(puno, manga), lapiz(puno, C.bosque, 1.7));
  return g(s.join(''), x, y, tam, rot, espejo ? '' : '').replace('scale(' + tam + ')', `scale(${espejo ? -tam : tam},${tam})`);
}

// Huella de pie descalzo (pisada). lado: 1 derecho, -1 izquierdo.
export function pie(x, y, { tam = 1, rot = 0, lado = 1, seed = 1, color = C.menta, opacidad = 1 } = {}) {
  const s = [];
  const planta = elipse(0, 8, 11, 22, seed, .08, 12);
  s.push(relleno(planta, color), lapiz(planta, C.bosque, 1.5));
  [[-8, -19, 4.6], [-1, -23, 3.8], [5, -22, 3.3], [9.5, -19, 2.9], [12.5, -14.5, 2.5]].forEach(([dx, dy, r], i) => {
    const d = elipse(dx * lado, dy, r, r * 1.15, seed + i + 2, .1, 8);
    s.push(relleno(d, color), lapiz(d, C.bosque, 1.2));
  });
  return g(s.join(''), x, y, tam, rot, `opacity="${opacidad}"`);
}

// Pelota de papel arrugado
export function pelotaPapel(x, y, r = 16, seed = 1, rot = 0) {
  const d = elipse(0, 0, r, r * .92, seed, .2, 11);
  const rr = rng(seed + 50); const lin = [];
  for (let i = 0; i < 3; i++) {
    const a = rr() * 6.28; const x1 = Math.cos(a) * r * .6, y1 = Math.sin(a) * r * .6;
    lin.push(lapiz(abierta([[x1, y1], [x1 * .2 + (rr() - .5) * r * .5, y1 * .2 + (rr() - .5) * r * .5], [-x1 * .5, -y1 * .4]]), C.bosque, 1.1));
  }
  return g(relleno(d, '#FFFFFF') + lapiz(d, C.bosque, 1.6) + lin.join(''), x, y, 1, rot);
}
// Tira de papel
export function tira(x, y, largo = 40, ancho = 10, rot = 0, color = C.menta, seed = 1) {
  const d = rectangulo(-ancho / 2, -largo / 2, ancho, largo, 2, seed, .8);
  return g(relleno(d, color) + lapiz(d, C.bosque, 1.4), x, y, 1, rot);
}
// Hoja de diario (rectángulo con líneas de texto falsas)
export function hoja(x, y, w = 90, h = 110, rot = 0, seed = 1) {
  const s = [];
  const d = rectangulo(-w / 2, -h / 2, w, h, 3, seed, 1);
  s.push(relleno(d, '#FFFFFF'), lapiz(d, C.bosque, 1.7));
  s.push(lapiz(linea(-w / 2 + 10, -h / 2 + 14, w / 2 - 10, -h / 2 + 14, seed + 1, 1), C.bosque, 3));
  for (let i = 0; i < 5; i++) {
    const yy = -h / 2 + 30 + i * (h - 40) / 5;
    s.push(lapiz(linea(-w / 2 + 10, yy, w / 2 - 10 - (i % 2) * 14, yy, seed + 3 + i, 1), C.bosque, 1));
  }
  return g(s.join(''), x, y, 1, rot);
}
// Pocillo/recipiente de plástico de perfil, con agua (nivel 0..1). Origen: centro del borde.
export function pocillo(x, y, { w = 120, h = 60, nivel = 0, color = C.amarillo, seed = 1, olas = 0 } = {}) {
  const s = []; const rx = w / 2;
  const ptsCuerpo = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI * i / 16; ptsCuerpo.push([Math.cos(a) * rx, Math.sin(a) * h]); }
  const cuerpo = abierta([[rx, 0], ...ptsCuerpo.slice(1, -1), [-rx, 0]]) + 'Z';
  s.push(relleno(cuerpo, '#FFFFFF'));
  if (nivel > 0.01) {
    const ys = h * (1 - nivel); const xs = rx * Math.sqrt(Math.max(0, 1 - (ys / h) ** 2));
    const agua = [];
    for (let i = 0; i <= 14; i++) { const yy = ys + (h - ys) * i / 14; const xx = rx * Math.sqrt(Math.max(0, 1 - (yy / h) ** 2)); agua.push([xx, yy]); }
    const vuelta = agua.slice().reverse().map(([xx, yy]) => [-xx, yy]);
    const sup = []; for (let i = 0; i <= 6; i++) { const xx = -xs + 2 * xs * i / 6; sup.push([xx, ys + Math.sin(i * 1.7 + olas) * 1.6]); }
    s.push(`<path d="${abierta([...agua, ...vuelta, ...sup])}Z" fill="${C.menta}" opacity=".9"/>`);
    s.push(lapiz(abierta(sup), C.bosque, 1.2));
  }
  s.push(lapiz(cuerpo, C.bosque, 2));
  const borde = elipse(0, 0, rx, 7, seed, .03, 16);
  s.push(lapiz(borde, C.bosque, 1.8));
  s.push(`<path d="${linea(-rx + 8, 9, -rx + 30, h * .7, seed + 4, 1)}" stroke="${color}" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/>`);
  return g(s.join(''), x, y);
}
// Esponja lisa (sin lado verde). apretar 0..1 la achata. mojada 0..1 la oscurece con menta.
export function esponjaG(x, y, { w = 90, h = 54, apretar = 0, mojada = 0, seed = 21, rot = 0 } = {}) {
  const sx = 1 - apretar * 0.38, sy = 1 + apretar * 0.08;
  const s = [];
  const d = rectangulo(-w / 2, -h / 2, w, h, 13, seed, 1.4);
  s.push(relleno(d, C.amarillo));
  if (mojada > 0) s.push(`<path d="${d}" fill="${C.menta}" opacity="${(mojada * .45).toFixed(2)}"/>`);
  s.push(lapiz(d, C.bosque, 2));
  for (const [px, py, k] of [[-28, -10, 1], [-6, -14, 2], [18, -6, 3], [-16, 10, 4], [10, 12, 5], [30, 12, 6]])
    s.push(lapiz(elipse(px * w / 90, py * h / 54, 3.6, 2.8, seed + k, .2, 8), C.bosque, 1.3));
  return g(s.join(''), x, y, 1, rot).replace('scale(1)', `scale(${f(sx)},${f(sy)})`);
}
// Bandeja sobre toalla (vista de frente, plana)
export function bandeja(x, y, w = 600, h = 70, seed = 61) {
  const s = [];
  const toalla = rectangulo(-w / 2 - 30, -h / 2 + 8, w + 60, h + 22, 6, seed, 2);
  s.push(relleno(toalla, C.menta), lapiz(toalla, C.bosque, 1.8));
  for (let i = 0; i < 5; i++) s.push(lapiz(linea(-w / 2 - 24 + i * 6, -h / 2 + 14, -w / 2 - 24 + i * 6, h / 2 + 24, seed + i, 1), C.vainilla, 1.4));
  const b = rectangulo(-w / 2, -h / 2, w, h, 14, seed + 9, 1.6);
  s.push(relleno(b, '#FFFFFF'), lapiz(b, C.bosque, 2.2));
  return g(s.join(''), x, y);
}
// Paño/toalla doblada (para secar)
export function pano(x, y, rot = 0, seed = 71) {
  const d = rectangulo(-46, -26, 92, 52, 8, seed, 1.6);
  const s = [relleno(d, C.menta), lapiz(d, C.bosque, 1.9)];
  for (let i = 0; i < 3; i++) s.push(lapiz(linea(-38 + i * 7, -20, -38 + i * 7, 20, seed + i, 1), C.vainilla, 1.4));
  return g(s.join(''), x, y, 1, rot);
}
// Caja o canasto
export function caja(x, y, { w = 150, h = 100, seed = 81, color = C.amarillo } = {}) {
  const s = [];
  const cuerpo = rectangulo(-w / 2, -h / 2, w, h, 6, seed, 1.6);
  s.push(relleno(cuerpo, color), lapiz(cuerpo, C.bosque, 2));
  for (let i = 1; i < 4; i++) s.push(lapiz(linea(-w / 2 + 8, -h / 2 + i * h / 4, w / 2 - 8, -h / 2 + i * h / 4, seed + i, 1.4), C.bosque, 1.1, 'opacity=".55"'));
  s.push(lapiz(linea(-w / 2 - 6, -h / 2, w / 2 + 6, -h / 2, seed + 7, 1), C.bosque, 2.6));
  return g(s.join(''), x, y);
}
// Círculo de cartón pintado (luz del semáforo). pintado 0..1 muestra cuánto está pintado.
export function circuloCarton(x, y, r = 50, { color = null, pintado = 1, seed = 101, borde = true } = {}) {
  const s = [];
  const d = elipse(0, 0, r, r, seed, .05, 14);
  s.push(relleno(d, '#E9D2A6'));
  if (color && pintado > 0) {
    const ang = pintado * 360; const pr = r * 1.02;
    if (pintado >= .999) s.push(relleno(d, color));
    else {
      const a = (ang - 90) * Math.PI / 180; const large = ang > 180 ? 1 : 0;
      s.push(`<path d="M0,0 L0,${-pr} A${pr},${pr} 0 ${large} 1 ${f(Math.cos(a) * pr)},${f(Math.sin(a) * pr)} Z" fill="${color}" filter="url(#tempera)"/>`);
    }
  }
  if (borde) s.push(lapiz(d, C.bosque, 2));
  return g(s.join(''), x, y);
}
// Pincel (origen en la punta)
export function pincel(x, y, rot = -35, color = null, seed = 111) {
  const s = [];
  const mango = rectangulo(-5, -120, 10, 82, 4, seed, .8);
  s.push(relleno(mango, C.amarillo), lapiz(mango, C.bosque, 1.6));
  const vir = rectangulo(-6, -40, 12, 16, 2, seed + 1, .6);
  s.push(relleno(vir, '#FFFFFF'), lapiz(vir, C.bosque, 1.5));
  const pelo = `M-6,-24 C-8,-12 -3,-3 0,0 C3,-3 8,-12 6,-24 Z`;
  s.push(relleno(pelo, color || C.bosque), lapiz(pelo, C.bosque, 1.4));
  return g(s.join(''), x, y, 1, rot);
}
// Tijeras (abre 0..1). Origen en el eje.
export function tijeras(x, y, rot = 0, abre = 0.5, seed = 121) {
  const s = []; const a = 6 + abre * 18;
  const hoja1 = `M0,0 L62,-5 C66,-3 66,1 60,2 Z`;
  const anillo = (yy) => elipse(-30, yy, 15, 11, seed + yy, .08, 12);
  s.push(`<g transform="rotate(${-a})">${relleno(hoja1, '#FFFFFF')}${lapiz(hoja1, C.bosque, 1.8)}${relleno(anillo(-4), C.naranjo)}${lapiz(anillo(-4), C.bosque, 1.8)}</g>`);
  s.push(`<g transform="rotate(${a}) scale(1,-1)">${relleno(hoja1, '#FFFFFF')}${lapiz(hoja1, C.bosque, 1.8)}${relleno(anillo(-4), C.naranjo)}${lapiz(anillo(-4), C.bosque, 1.8)}</g>`);
  s.push(lapiz(elipse(0, 0, 3, 3, seed + 9, .1, 8), C.bosque, 1.6));
  return g(s.join(''), x, y, 1, rot);
}
// Trazos de viento suave (soplar)
export function viento(x, y, fase = 0, seed = 131, color = C.menta) {
  const s = [];
  for (let i = 0; i < 3; i++) {
    const yy = i * 26; const dx = (fase * 60 + i * 20) % 60;
    s.push(lapiz(abierta([[dx, yy], [dx + 40, yy - 8], [dx + 80, yy + 2], [dx + 100, yy - 12], [dx + 92, yy - 22], [dx + 80, yy - 12]]), color, 3));
  }
  return g(s.join(''), x, y);
}

// ---------- Dibujos de materiales (svg completo 150x120) ----------
export const materiales = {
  diarios: () => svg(hoja(62, 64, 74, 92, -8, 3) + hoja(88, 58, 74, 92, 7, 5)),
  caja: () => svg(caja(75, 72, { w: 112, h: 70 }) + pelotaPapel(58, 30, 13, 4) + tira(92, 30, 30, 9, 24, C.menta, 6)),
  alfombra: () => {
    const d = rectangulo(18, 40, 114, 52, 6, 141, 1.4); const s = [relleno(d, C.menta), lapiz(d, C.bosque, 2)];
    s.push(lapiz(rectangulo(30, 50, 90, 32, 4, 142, 1.2), C.vainilla, 2.4));
    for (let i = 0; i < 6; i++) { s.push(lapiz(linea(12, 46 + i * 8, 18, 46 + i * 8, 150 + i, .6), C.bosque, 1.4)); s.push(lapiz(linea(132, 46 + i * 8, 138, 46 + i * 8, 160 + i, .6), C.bosque, 1.4)); }
    return svg(s.join(''));
  },
  recipientes: () => svg(pocillo(42, 50, { w: 64, h: 36, seed: 3 }) + pocillo(108, 58, { w: 64, h: 36, seed: 5, color: C.menta })),
  esponja: () => svg(esponjaG(75, 60, { w: 100, h: 60 })),
  agua: () => svg(pocillo(70, 46, { w: 100, h: 52, nivel: .3, seed: 7 }) + gota(126, 30, .9)),
  bandeja: () => svg(g(bandeja(0, 0, 100, 34, 64), 72, 70)),
  carton: () => {
    const d = rectangulo(20, 24, 110, 74, 3, 171, 1.4); const s = [relleno(d, '#E9D2A6'), lapiz(d, C.bosque, 2)];
    for (let i = 0; i < 4; i++) s.push(lapiz(linea(30, 38 + i * 15, 120, 38 + i * 15, 172 + i, 1.2), C.bosque, 1, 'opacity=".5"'));
    return svg(s.join(''));
  },
  tempera: () => {
    const frasco = (x, col, k) => { const b = rectangulo(x - 18, 46, 36, 50, 8, 180 + k, 1.2); const t = rectangulo(x - 15, 32, 30, 16, 4, 185 + k, 1); return relleno(b, '#FFFFFF') + `<path d="${rectangulo(x - 18, 64, 36, 32, 8, 180 + k, 1.2)}" fill="${col}" filter="url(#tempera)"/>` + lapiz(b, C.bosque, 1.8) + relleno(t, col) + lapiz(t, C.bosque, 1.6); };
    return svg(frasco(33, C.rojo, 1) + frasco(75, C.amarilloSem, 2) + frasco(117, C.verde, 3));
  },
  pincel: () => svg(pincel(58, 96, 40)),
  plato: () => svg(lapiz(elipse(75, 62, 56, 40, 191, .04, 16), C.bosque, 2.2) + `<path d="${elipse(75, 62, 56, 40, 191, .04, 16)}" fill="#FFFFFF" opacity=".9"/>` + lapiz(elipse(75, 62, 56, 40, 191, .04, 16), C.bosque, 2.2) + lapiz(elipse(75, 62, 36, 25, 192, .05, 14), C.menta, 2)),
  tijeras: () => svg(tijeras(82, 62, -20, .6)),
};
export { svg };
