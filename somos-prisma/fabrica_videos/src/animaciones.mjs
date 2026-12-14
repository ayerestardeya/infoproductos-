// Copia del motor Somos Prisma v4 (Drive 4_Motor, src/video/animaciones.mjs). Única edición: ruta de import.
// Animaciones de los pasos de cada juego. Escenario: viewBox 0 0 920 480 (piso en y≈440).
// Cada animación recibe p (0..1 del paso) y t (segundos desde que empieza el paso)
// y devuelve el SVG interior. Sin caras: solo manos, pies, materiales.
import * as D from './dibujos.mjs';
const { C } = D;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const tramo = (p, a, b) => clamp((p - a) / (b - a));
const PISO = 440;
// Las manos se dibujan más grandes en el escenario del video (se leen mejor en un celular)
const MANO = 1.6;
const mano = (x, y, o = {}) => D.mano(x, y, { ...o, tam: (o.tam || 1) * MANO });
const rnd = (i, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const piso = (color = C.menta) => D.lapiz(D.linea(30, PISO + 8, 890, PISO + 8, 901, 2), color, 3);

// ---------- Tormenta de papel ----------
function tormenta_preparar(p, t) {
  const s = [piso()];
  const a = suave(tramo(p, 0.05, 0.45));
  const gap = a * 90;
  if (p < 0.55) {
    // Romper una hoja en dos tiras
    const cx = 460, cy = 220;
    s.push(D.grupo(D.hoja(0, 0, 110, 240, 0, 11), cx - 55 - gap / 2, cy, 1, -a * 10));
    s.push(D.grupo(D.hoja(0, 0, 110, 240, 0, 12), cx + 55 + gap / 2, cy, 1, a * 10));
    if (a > 0.05 && a < 0.95) for (let i = 0; i < 3; i++) s.push(D.lapiz(D.linea(cx - 10 + i * 10, 90 - i * 14, cx - 4 + i * 14, 70 - i * 18, 300 + i, 1), C.naranjo, 3));
    s.push(mano(cx - 140 - gap / 2, cy + 10, { tam: 1.3, rot: 90, seed: 5 }));
    s.push(mano(cx + 140 + gap / 2, cy + 10, { tam: 0.95, rot: -90, seed: 9 }));
  } else {
    // Arrugar pelotas: las manos aprietan y aparece la pila
    const b = tramo(p, 0.55, 1);
    const apretar = 0.5 - 0.5 * Math.cos(b * Math.PI * 6);
    const r = 90 - b * 25;
    s.push(D.pelotaPapel(460, 230, r * (1 - apretar * 0.12), 40 + Math.floor(b * 6), apretar * 20));
    s.push(mano(460 - r - 70, 240, { tam: 1.25, rot: 90, seed: 5, cerrada: apretar }));
    s.push(mano(460 + r + 60, 240, { tam: 0.95, rot: -90, seed: 9, cerrada: apretar }));
    const pila = Math.floor(b * 5);
    for (let i = 0; i < pila; i++) s.push(D.pelotaPapel(120 + i * 34, PISO - 22 - (i % 2) * 18, 24, 60 + i));
    for (let i = 0; i < 4; i++) s.push(D.tira(700 + i * 40, PISO - 30, 70, 18, 70 + i * 25, [C.menta, '#FFFFFF', C.amarillo][i % 3], 80 + i));
  }
  return s.join('');
}

function particula(i, x, y, rot) {
  return i % 3 === 0 ? D.tira(x, y, 66, 19, rot, [C.menta, C.amarillo, '#FFFFFF'][i % 3 === 0 ? (i / 3) % 3 | 0 : 0], 200 + i)
    : D.pelotaPapel(x, y, 27, 220 + i, rot);
}
function tormenta_llover(p, t) {
  const s = [piso()];
  s.push(D.caja(460, PISO - 40, { w: 200, h: 80 }));
  const N = 24;
  for (let i = 0; i < N; i++) {
    const d = (i % 12) * 0.16 + (i >= 12 ? 1.6 : 0);
    const tau = t - d; if (tau < 0) continue;
    const vx = (rnd(i) - 0.5) * 420, sube = 1.0;
    let x = 460 + (rnd(i, 1) - .5) * 80 + vx * Math.min(tau, sube) * 0.9;
    let y;
    if (tau < sube) y = PISO - 80 - 700 * tau + 350 * tau * tau;      // sube
    else { const c = tau - sube; y = PISO - 80 - 350 + 170 * c; x += Math.sin(c * 4 + i) * 26; } // cae como lluvia
    if (y > PISO - 14) y = PISO - 14;
    x = Math.min(890, Math.max(30, x));
    s.push(particula(i, x, y, tau * 160 * (rnd(i, 2) > .5 ? 1 : -1)));
  }
  const lanza = Math.abs(Math.sin(t * 3.2));
  s.push(mano(330, PISO - 110 - lanza * 40, { tam: 1.2, rot: 20, seed: 5 }));
  s.push(mano(600, PISO - 100 - lanza * 30, { tam: 0.9, rot: -20, seed: 9 }));
  // flechas hacia arriba
  const fa = 0.6 + 0.4 * Math.sin(t * 5);
  s.push(`<g opacity="${fa.toFixed(2)}">${D.lapiz(D.linea(170, 260, 170, 110, 401, 2), C.naranjo, 5)}${D.lapiz(D.abierta([[148, 136], [170, 108], [192, 136]]), C.naranjo, 5)}${D.lapiz(D.linea(750, 260, 750, 110, 402, 2), C.naranjo, 5)}${D.lapiz(D.abierta([[728, 136], [750, 108], [772, 136]]), C.naranjo, 5)}</g>`);
  return s.join('');
}

function tormenta_calma(p, t) {
  const s = [piso()];
  for (let i = 0; i < 9; i++) s.push(particula(i + 3, 90 + i * 90 + (i % 2) * 20, PISO - 14, i * 40));
  const N = 7;
  for (let i = 0; i < N; i++) {
    const ciclo = 3.4; const c = ((t + i * ciclo / N) % ciclo) / ciclo;
    const y = 20 + c * (PISO - 60); const x = 200 + i * 95 + Math.sin(c * 6.28 * 1.5 + i) * 40;
    s.push(`<g opacity="${(c < .1 ? c * 10 : c > .9 ? (1 - c) * 10 : 1).toFixed(2)}">${particula(i, x, y, Math.sin(c * 6 + i) * 40)}</g>`);
  }
  s.push(D.viento(40, 170, t * 0.35, 131));
  s.push(D.viento(40, 300, t * 0.35 + .5, 137));
  // mano que lanza despacito
  s.push(mano(150, PISO - 90 - Math.sin(t * 1.5) * 14, { tam: 1, rot: 35, seed: 9 }));
  return s.join('');
}

function tormenta_guardar(p, t) {
  const s = [piso()];
  const BX = 680, BY = PISO - 50;
  const N = 6; let dentro = 0;
  const caja = D.caja(BX, BY, { w: 220, h: 100 });
  const bolas = [];
  for (let i = 0; i < N; i++) {
    const x0 = 80 + i * 62, y0 = PISO - 24 - (i % 2) * 14;
    const a = 0.04 + i * 0.14, b = a + 0.12;
    const k = tramo(p, a, b);
    if (k >= 1) { dentro++; continue; }
    const e = suave(k);
    const x = x0 + (BX - 30 + (i % 3) * 30 - x0) * e, y = y0 + (BY - 40 - y0) * e - Math.sin(e * Math.PI) * 170;
    bolas.push(D.pelotaPapel(x, y, 30, 60 + i, e * 200));
    if (k > 0) bolas.push(mano(x - 4, y + 88, { tam: .85, rot: 0, seed: 9 }));
  }
  s.push(caja, ...bolas);
  if (dentro > 0) s.push(`<text x="${BX}" y="${BY - 110}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="140" fill="${C.bosque}">${dentro}</text>`);
  return s.join('');
}

// ---------- Esponja sedienta ----------
const BANDEJA = () => D.bandeja(460, 392, 760, 60);
function esponja_estacion(p, t) {
  const s = [BANDEJA()];
  const a = suave(tramo(p, 0.05, 0.3)), b = suave(tramo(p, 0.3, 0.55));
  const nivel = 0.32 * suave(tramo(p, 0.6, 0.95));
  const yA = 300 - (1 - a) * 260, yB = 300 - (1 - b) * 260;
  if (a > 0) s.push(D.pocillo(270, yA - 25, { w: 250, h: 110, nivel, seed: 3, olas: t * 4 }));
  if (b > 0) s.push(D.pocillo(650, yB - 25, { w: 250, h: 110, seed: 5, color: C.menta }));
  if (a > 0 && a < 1) s.push(mano(270 + 175, yA - 10, { tam: 1, rot: -90, seed: 5, espejo: true }));
  if (b > 0 && b < 1) s.push(mano(650 + 175, yB - 10, { tam: 1, rot: -90, seed: 5, espejo: true }));
  if (p > 0.6 && p < 0.95) for (let i = 0; i < 4; i++) { const c = ((t * 2.2 + i / 4) % 1); s.push(D.gota(250 + (i % 2) * 30, 40 + c * 230, 1.3)); }
  if (p > 0.6) s.push(`<g opacity="${suave(tramo(p, .6, .8)).toFixed(2)}">${D.lapiz(D.linea(90, 310, 90, 370, 501, 1), C.naranjo, 4)}${D.lapiz(D.linea(78, 310, 102, 310, 502, 1), C.naranjo, 4)}${D.lapiz(D.linea(78, 370, 102, 370, 503, 1), C.naranjo, 4)}</g>`);
  return s.join('');
}

function esponja_sed(p, t) {
  const s = [BANDEJA()];
  const fase = p < 0.5 ? tramo(p, 0, 0.5) : tramo(p, 0.5, 1);
  const peque = p >= 0.5;
  const baja = Math.sin(clamp(fase / 0.8) * Math.PI);
  const y = 130 + baja * 170;
  const nivel = 0.32 - 0.05 * (peque ? 1 + suave(fase) : suave(fase));
  const mojada = clamp(fase * 1.6) * 0.9;
  s.push(D.pocillo(650, 275, { w: 250, h: 110, seed: 5, color: C.menta }));
  s.push(D.esponjaG(270, y, { w: 140, h: 80, mojada }));
  s.push(D.pocillo(270, 275, { w: 250, h: 110, nivel, seed: 3, olas: t * 3 }));
  s.push(mano(270, y - 70, { tam: peque ? 0.85 : 1.25, rot: 180, seed: peque ? 9 : 5 }));
  if (fase > 0.55) for (let i = 0; i < 3; i++) { const c = ((t * 2 + i / 3) % 1); s.push(D.gota(240 + i * 30, y + 45 + c * 80, .9)); }
  // flecha hacia abajo
  s.push(`<g opacity="${(1 - baja).toFixed(2)}">${D.lapiz(D.linea(440, 120, 440, 250, 511, 2), C.naranjo, 5)}${D.lapiz(D.abierta([[418, 224], [440, 252], [462, 224]]), C.naranjo, 5)}</g>`);
  return s.join('');
}

function esponja_apretar(p, t) {
  const s = [BANDEJA()];
  const ciclos = 2; const c = p * ciclos;
  const apretar = 0.5 - 0.5 * Math.cos(c * Math.PI * 2);
  const pasado = clamp(p * 1.05);
  s.push(D.pocillo(270, 275, { w: 250, h: 110, nivel: 0.27 - 0.2 * pasado, seed: 3, olas: t * 3 }));
  s.push(D.pocillo(650, 275, { w: 250, h: 110, nivel: 0.04 + 0.22 * pasado, seed: 5, color: C.menta, olas: t * 3 }));
  const x = 650, y = 150;
  s.push(D.esponjaG(x, y, { w: 150, h: 84, apretar, mojada: 0.9 - pasado * 0.5 }));
  const sep = 112 - apretar * 30;
  s.push(mano(x - sep, y + 6, { tam: .85, rot: 90, seed: 9, cerrada: apretar }));
  s.push(mano(x + sep, y + 6, { tam: .85, rot: -90, seed: 12, cerrada: apretar, espejo: true }));
  if (apretar > 0.25) for (let i = 0; i < 5; i++) { const k = ((t * 2.6 + i / 5) % 1); s.push(D.gota(x - 50 + i * 25, y + 40 + k * 100, 1)); }
  // flecha de un pocillo al otro
  s.push(D.lapiz(D.abierta([[330, 150], [400, 90], [480, 80], [540, 110]]), C.naranjo, 4.5));
  s.push(D.lapiz(D.abierta([[512, 92], [542, 112], [514, 128]]), C.naranjo, 4.5));
  return s.join('');
}

function esponja_secar(p, t) {
  const s = [BANDEJA()];
  const a = suave(tramo(p, 0, 0.4));
  const nivel = 0.25 * (1 - a);
  const vaciar = (x, seed, color) => {
    const rot = Math.sin(clamp(tramo(p, 0, 0.4)) * Math.PI) * 40 * (x < 460 ? -1 : 1);
    return `<g transform="rotate(${rot.toFixed(1)} ${x} 330)">${D.pocillo(x, 275, { w: 250, h: 110, nivel, seed, color })}</g>`;
  };
  if (p < 0.45) {
    s.push(vaciar(270, 3, C.amarillo), vaciar(650, 5, C.menta));
    if (p > .05 && p < .4) for (let i = 0; i < 4; i++) { const k = ((t * 2.4 + i / 4) % 1); s.push(D.gota(120 - k * 30, 290 + k * 120, 1), D.gota(800 + k * 30, 290 + k * 120, 1)); }
  } else {
    const b = tramo(p, 0.45, 1);
    // manchas mojadas que se borran al pasar el paño
    const xA = 200 + Math.sin(b * Math.PI * 3) * 120, xB = 720 - Math.sin(b * Math.PI * 3) * 120;
    for (let i = 0; i < 6; i++) {
      const mx = 140 + i * 130; const limpio = b > (i + 1) / 7;
      if (!limpio) s.push(`<path d="${D.elipse(mx, 378, 38, 12, 600 + i, .2)}" fill="${C.menta}" opacity=".8"/>`);
    }
    s.push(D.grupo(D.pano(0, 0, -4, 71), xA, 372, 1.7), D.grupo(D.pano(0, 0, 5, 73), xB, 374, 1.4));
    s.push(mano(xA, 300, { tam: 1.1, rot: 180, seed: 5 }), mano(xB, 318, { tam: .8, rot: 180, seed: 9 }));
  }
  return s.join('');
}

// ---------- El semáforo de mi cuerpo (rojo y verde solo aquí) ----------
const LUZ = { verde: C.verde, amarillo: C.amarilloSem, rojo: C.rojo };
const RITMO = { verde: 5, amarillo: 1.3, rojo: 0 };
// Pasos acumulados hasta t según un horario [[desde, luz], ...]
function pasosHasta(t, horario) {
  let n = 0; const dt = 0.02;
  for (let x = 0; x < t; x += dt) { let luz = horario[0][1]; for (const [d, l] of horario) if (x >= d) luz = l; n += RITMO[luz] * dt; }
  return n;
}
function luzEn(t, horario) { let luz = horario[0][1]; for (const [d, l] of horario) if (t >= d) luz = l; return luz; }
function huellas(n, { cx = 660, cy = 250, r = 150, tam = 0.95, quieto = false, t = 0 } = {}) {
  const s = []; const k = Math.floor(n);
  for (let j = Math.max(0, k - 7); j <= k; j++) {
    const ang = j * 0.5; const lado = j % 2 ? 1 : -1;
    const x = cx + Math.cos(ang) * (r + lado * 16), y = cy + Math.sin(ang) * (r + lado * 16) * 0.95;
    const rot = ang * 180 / Math.PI + 180;
    const op = 0.25 + 0.75 * (1 - (k - j) / 8);
    let tam2 = tam;
    if (quieto && j >= k - 1) tam2 = tam * (1 + 0.05 * Math.sin(t * 8));
    s.push(D.pie(x, y, { tam: tam2, rot, lado, seed: 700 + (j % 5), opacidad: op.toFixed(2) }));
  }
  return s.join('');
}
const etiqueta = (x, y, txt, size = 62) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="${size}" fill="${C.bosque}">${txt}</text>`;

function semaforo_hacer(p, t) {
  const s = [];
  if (p < 0.42) {
    const a = tramo(p, 0.02, 0.4);
    const carton = D.rectangulo(150, 60, 620, 360, 4, 171, 2);
    s.push(D.relleno(carton, '#E9D2A6'), D.lapiz(carton, C.bosque, 2.2));
    [[300, 240], [460, 240], [620, 240]].forEach(([x, y], i) => {
      const k = clamp(a * 3 - i);
      const L = 2 * Math.PI * 64;
      s.push(`<circle cx="${x}" cy="${y}" r="64" fill="none" stroke="${C.bosque}" stroke-width="4" stroke-dasharray="10 9" opacity=".8"/>`);
      if (k > 0) s.push(`<circle cx="${x}" cy="${y}" r="64" fill="none" stroke="${C.bosque}" stroke-width="6" stroke-dasharray="${(k * L).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90 ${x} ${y})"/>`);
      if (k > 0 && k < 1) {
        const ang = -Math.PI / 2 + k * 2 * Math.PI; const sx = x + Math.cos(ang) * 64, sy = y + Math.sin(ang) * 64;
        s.push(D.tijeras(sx, sy, ang * 180 / Math.PI + 90 + 180, 0.5 + 0.5 * Math.sin(t * 18)));
        s.push(mano(sx + Math.cos(ang) * 120, sy + Math.sin(ang) * 120, { tam: 1.2, rot: ang * 180 / Math.PI - 90, seed: 5 }));
      }
    });
  } else {
    const b = tramo(p, 0.42, 1);
    const cols = [C.rojo, C.amarilloSem, C.verde];
    [[230, 240], [460, 240], [690, 240]].forEach(([x, y], i) => {
      const k = clamp(b * 3.3 - i);
      s.push(D.circuloCarton(x, y, 95, { color: cols[i], pintado: k, seed: 101 + i }));
      if (k > 0 && k < 1) {
        const ang = -Math.PI / 2 + k * 2 * Math.PI; const px = x + Math.cos(ang) * 60, py = y + Math.sin(ang) * 60;
        s.push(D.pincel(px, py, -30, cols[i]));
        const hr = -30 * Math.PI / 180;
        s.push(mano(px + Math.sin(-hr) * -90 + 20, py - Math.cos(hr) * 90, { tam: 0.8, rot: 150, seed: 9 }));
      }
    });
    s.push(piso());
  }
  return s.join('');
}

function semaforo_luces(p, t) {
  const s = [];
  const i = Math.min(2, Math.floor(p * 3)); const luz = ['verde', 'amarillo', 'rojo'][i];
  const txt = ['me muevo', 'lento', 'estatua'][i];
  const local = (p * 3 - i) * 4.25 / 3;
  const pop = suave(clamp(local / 0.25));
  s.push(D.grupo(D.circuloCarton(0, 0, 105, { color: LUZ[luz], seed: 110 + i }), 190, 200, 0.8 + 0.2 * pop));
  s.push(etiqueta(190, 400, txt, 64));
  const horario = [[0, 'verde'], [4.25 / 3, 'amarillo'], [8.5 / 3, 'rojo']];
  s.push(huellas(pasosHasta(t, horario), { quieto: luz === 'rojo', t }));
  return s.join('');
}

function semaforo_jugar(p, t) {
  const s = [];
  const horario = [[0, 'verde'], [1.3, 'amarillo'], [2.2, 'rojo'], [3.4, 'verde']];
  const luz = luzEn(t, horario);
  const cambio = horario.map(([d]) => d).filter((d) => d <= t).pop();
  const pop = suave(clamp((t - cambio) / 0.2));
  s.push(D.grupo(D.circuloCarton(0, 0, 92, { color: LUZ[luz], seed: 120 }), 190, 175, 0.85 + 0.15 * pop));
  s.push(mano(190, 330, { tam: 1.35, rot: 0, seed: 5 }));
  s.push(huellas(pasosHasta(t, horario), { tam: 0.75, quieto: luz === 'rojo', t }));
  return s.join('');
}

function semaforo_roles(p, t) {
  const s = [];
  const a = suave(tramo(p, 0, 0.25));
  const horario = [[0, 'rojo'], [1.4, 'verde'], [2.8, 'rojo']];
  const luz = luzEn(t, horario);
  // Intercambio: la mano grande se va, entra la mano chica
  const xG = 190 + a * 600, xC = 790 - a * 600;
  s.push(`<g opacity="${(1 - a).toFixed(2)}">${mano(xG, 330, { tam: 1.35, seed: 5 })}</g>`);
  if (a < 1) s.push(D.lapiz(D.abierta([[330, 90], [460, 50], [590, 90]]), C.naranjo, 4.5), D.lapiz(D.abierta([[566, 70], [592, 92], [562, 104]]), C.naranjo, 4.5));
  s.push(D.grupo(D.circuloCarton(0, 0, 80, { color: LUZ[luz], seed: 130 }), xC, 190));
  s.push(mano(xC, 320, { tam: 0.9, seed: 9 }));
  if (a >= 1) s.push(huellas(pasosHasta(Math.max(0, t - 1.06), horario.map(([d, l]) => [Math.max(0, d - 1.06), l])), { tam: 1.15, quieto: luz === 'rojo', t }));
  return s.join('');
}

export const pasos = {
  tormenta_preparar, tormenta_llover, tormenta_calma, tormenta_guardar,
  esponja_estacion, esponja_sed, esponja_apretar, esponja_secar,
  semaforo_hacer, semaforo_luces, semaforo_jugar, semaforo_roles,
};
