// Plantilla 1 · Video de ficha de juego (portada, para qué, materiales, cuidados, 4 pasos, frase, cierre).
// Basada en la línea de tiempo del motor v2 (Drive 4_Motor, docs/video.md), ajustada a 44 s máx.
import { D, C, esc, entra, respira, etiqueta, sello, logo, dibujoMaterial, dibujoJuego, tokens, suave, tramo, clamp } from '../comun.mjs';
import { pasos as ANIM } from '../animaciones.mjs';

// Animación genérica para juegos sin animación propia (juegos 4 a 15 hasta que se dibujen):
// los materiales del juego "respiran" y una mano grande (adulto) y una chica (peque) se acercan.
function animGenerica(v, i, p, t) {
  const mats = v.materiales.slice(0, 3);
  const n = mats.length;
  const a = suave(tramo(p, 0, 0.35));
  const items = mats.map((m, k) => {
    const x = 460 + (k - (n - 1) / 2) * 260;
    const y = 250 + Math.sin(t * 2 + k) * 10;
    return `<g transform="translate(${x - 105},${y - 85}) scale(1.4)"><svg width="150" height="120" viewBox="0 0 150 120">${dibujoMaterial(m.clave, k + i * 3).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg></g>`;
  }).join('');
  const piso = D.lapiz(D.linea(30, 448, 890, 448, 901, 2), C.menta, 3);
  const manoG = D.mano(110 + a * 90, 380, { tam: 2.1, rot: 60, seed: 5 });
  const manoC = D.mano(810 - a * 90, 390, { tam: 1.5, rot: -60, seed: 9, espejo: true });
  return piso + items + manoG + manoC;
}

export function escenas(v, M, fmt) {
  const cab = `<div class="cabecera txt">Juego ${esc(v.numero)} · ${esc(v.nombre)}</div>${sello(M.sello, 'en-cab')}`;
  const E = [];
  E.push({ id: 'portada', dur: 2.8, sub: `Juego ${v.numero}: ${v.nombre}. ${v.edad} · ${v.duracion}. ${M.sello}.`, html: (t) => `
    <div class="mancha-fondo">${D.mancha(1000, 700, C.amarillo, 77 + +v.numero)}</div>
    <div style="${entra(t, 0)}">${etiqueta(`Juego ${esc(v.numero)}`, C.menta, 30 + +v.numero)}</div>
    <h1 class="txt" style="${entra(t, .15)}">${esc(v.nombre)}</h1>
    <div class="chips" style="${entra(t, .3)}"><span class="chip txt">${esc(v.edad)}</span><span class="chip txt">${esc(v.duracion)}</span></div>
    <div class="portada-dib" style="${respira(t)}">${dibujoJuego(v.dibujo)}</div>
    <div class="portada-sello" style="${entra(t, .5)}">${sello(M.sello)}</div>` });
  E.push({ id: 'paraque', dur: 3.2, sub: `Para qué: ${v.paraque}`, html: (t) => `${cab}
    <div style="${entra(t, 0)}">${etiqueta('Para qué', C.amarillo, 51)}</div>
    <p class="grande txt" style="${entra(t, .2)}">${esc(v.paraque)}</p>
    <div class="paraque-dib" style="${entra(t, .5)}"><div style="${respira(t)}">${dibujoJuego(v.dibujo)}</div></div>` });
  const nm = v.materiales.length;
  E.push({ id: 'materiales', dur: Math.max(4.5, 1.4 + nm * 0.9), sub: `Materiales: ${v.materiales.map((m) => m.texto).join('; ')}.`, html: (t) => `${cab}
    <div style="${entra(t, 0)}">${etiqueta('Materiales', C.amarillo, 52)}</div>
    <ul class="mat-lista n${nm}">${v.materiales.map((m, i) => {
      const ti = 0.3 + i * 0.6; const pop = suave(tramo(t, ti, ti + .35));
      return `<li style="${entra(t, ti, .35, 24)}"><div class="mat-dib" style="transform:scale(${(0.6 + 0.4 * pop).toFixed(3)}) rotate(${((1 - pop) * -12).toFixed(1)}deg)">${dibujoMaterial(m.clave, i)}</div><span class="txt">${esc(m.texto)}</span></li>`;
    }).join('')}</ul>` });
  v.cuidados.forEach((grupo, k) => E.push({ id: 'cuidados', dur: 1.6 + grupo.length * 1.35, sub: `Cuidados: ${grupo.join(' ')}`, html: (t) => `${cab}
    <div style="${entra(t, 0)}">${etiqueta(`Cuidados${v.cuidados.length > 1 ? ` <small>${k + 1} de ${v.cuidados.length}</small>` : ''}`, C.amarillo, 53 + k)}</div>
    <div class="cuid-caja" style="${entra(t, .1)}"><ul>${grupo.map((c, i) => `<li class="txt" style="${entra(t, 0.35 + i * 0.45, .3, 20)}">${esc(c)}</li>`).join('')}</ul></div>` }));
  v.pasos.forEach((pa, i) => {
    const dur = pa.dur || 4.25;
    E.push({ id: 'paso', dur, sub: `Paso ${i + 1}. ${pa.titulo}${/[.!?]$/.test(pa.titulo) ? '' : '.'} ${pa.texto}`, html: (t) => {
      const p = clamp(t / dur);
      const anim = ANIM[pa.anim] ? ANIM[pa.anim](p, t) : animGenerica(v, i, p, t);
      const puntos = v.pasos.map((_, j) => `<i class="${j === i ? 'activo' : j < i ? 'hecho' : ''}"></i>`).join('');
      return `${cab}
      <div class="paso-cab" style="${entra(t, 0, .3, 20)}"><div class="paso-num">${D.circuloNumero(i + 1, i % 2 ? C.menta : C.amarillo, i + 30 * +v.numero)}</div><h2 class="txt">${esc(pa.titulo)}</h2></div>
      <p class="paso-texto txt" style="${entra(t, .15, .3, 20)}">${esc(pa.texto)}</p>
      <div class="puntos">${puntos}</div>
      <div class="escenario"><svg viewBox="0 0 920 480">${anim}</svg></div>`;
    } });
  });
  E.push({ id: 'frase', dur: 3, sub: `Dile a tu peque: "${v.frase}"`, html: (t) => `${cab}
    <div style="${entra(t, 0)}">${etiqueta('Dile a tu peque', C.menta, 61)}</div>
    <div class="frase-caja" style="${entra(t, .15)}"><div class="mancha-fondo">${D.mancha(960, 640, C.amarillo, 90 + +v.numero)}</div><p class="txt">“${esc(v.frase)}”</p></div>` });
  const cierre = (v.cierre || ['{producto} · 15 juegos', 'Preventa: {preventa}']).map((s) => tokens(s, M));
  E.push({ id: 'cierre', dur: 3.2, sub: cierre.join('. '), html: (t) => `
    ${logo(t, 0)}
    ${cierre.map((s, i) => `<p class="cierre-txt txt ${i ? 'chico' : ''}" style="${entra(t, .35 + i * .25, .4, 20)}">${esc(s)}</p>`).join('')}` });
  return E;
}
