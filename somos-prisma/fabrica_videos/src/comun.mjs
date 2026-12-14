// Piezas comunes a las 3 plantillas. Todo es función del tiempo t: cuadros deterministas
// (HyperFrames puede pedir cualquier cuadro en cualquier orden y en paralelo).
import * as D from './dibujos.mjs';
export { D };
export const C = D.C;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const suave = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
export const tramo = (p, a, b) => clamp((p - a) / (b - a));
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Entrada suave: sube un poco y aparece (t = tiempo local de la escena).
export const entra = (t, t0, d = 0.4, dist = 34) => {
  const e = suave(tramo(t, t0, t0 + d));
  return `opacity:${e.toFixed(3)};transform:translateY(${((1 - e) * dist).toFixed(1)}px)`;
};
// "Respira": vaivén lento para dibujos
export const respira = (t, amp = 8, vel = 2.2) => `transform:translateY(${(Math.sin(t * vel) * amp).toFixed(1)}px) rotate(${(Math.sin(t * vel * 0.7) * 1.6).toFixed(2)}deg)`;

export const etiqueta = (txt, color, seed, extra = '') =>
  `<div class="etiqueta txt" style="background:${color};${D.rasgado(seed, 10, 8)}${extra}">${txt}</div>`;

// Sello "Sin probar en casa todavía" (regla 6 de somos-prisma/CLAUDE.md)
// Sello "Sin probar en casa todavía" (regla 6 de somos-prisma/CLAUDE.md). Es TEXTO real (clase .txt), así la
// revisión automática lo mide como cualquier otro texto (mínimo 40 px).
export const sello = (texto, cls = '') => `<div class="sello ${cls}"><span class="txt">${esc(texto)}</span></div>`;

export const logo = (t, t0 = 0) => `<img class="logo-img" src="assets/logo/logo_oficial_somos_prisma_APROBADO.png" alt="Somos Prisma" style="${entra(t, t0, .5, 20)}">`;

// Dibujo de un material: el del motor si existe la clave; si no, una hoja con cinta (genérico)
export function dibujoMaterial(clave, k = 1) {
  if (D.materiales[clave]) return D.materiales[clave]();
  return D.svg(D.hoja(75, 62, 84, 96, -6 + (k % 3) * 5, 40 + k) + D.tira(75, 18, 46, 14, 4, C.menta, 50 + k));
}
export const dibujoJuego = (clave) => {
  if (String(clave).startsWith('mat:')) return dibujoMaterial(clave.slice(4));
  if (clave === 'tres') return `<div class="tres">${[D.papel(), D.esponja(), D.semaforo(true)].map((d) => `<div>${d}</div>`).join('')}</div>`;
  return ({ papel: D.papel(), esponja: D.esponja(), semaforo: D.semaforo(true), sol: D.sol(70, 70) }[clave] || D.papel());
};

// Reemplaza {tokens} con los datos fijos de config/marca.json
export const tokens = (s, M) => String(s ?? '').replace(/\{(\w+)\}/g, (m, k) => (M[k] ?? m));

/*
 Motor de escenas. Cada plantilla define escenas(v, M, fmt) → [{ id, dur, sub, html(t) }]
 - dur: segundos · sub: texto del subtítulo (.srt) · html(t): HTML de la escena en su tiempo local t.
 La escena sale con un fundido corto (0,25 s) salvo la última.
*/
export function linea(escenas, max = Infinity) {
  // Si la suma pasa el máximo, todo se acelera un poco en proporción (el reloj interno de cada escena también).
  const f = Math.min(1, max / duracion(escenas));
  let a = 0;
  return escenas.map((e) => { const d = e.dur * f; const r = { ...e, dur: d, f, ini: a, fin: a + d }; a += d; return r; });
}
export function duracion(escenas) { return escenas.reduce((s, e) => s + e.dur, 0); }

export function pintarLinea(lin, t, envoltura = (e, html) => html) {
  const total = lin[lin.length - 1].fin;
  const tt = Math.min(t, total - 1e-4);
  const e = lin.find((x) => tt >= x.ini && tt < x.fin) || lin[lin.length - 1];
  const local = tt - e.ini;
  const ultima = e === lin[lin.length - 1];
  const sale = ultima ? 1 : 1 - suave(tramo(local, e.dur - 0.25, e.dur));
  return envoltura(e, `<div class="escena esc-${e.id}" style="opacity:${sale.toFixed(3)}">${e.html(local / (e.f || 1))}</div>`);
}
