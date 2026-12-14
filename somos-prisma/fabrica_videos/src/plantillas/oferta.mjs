// Plantilla 3 · Video corto de oferta de preventa (20 a 30 s).
// Los precios NO se escriben en los datos: se usan tokens ({precio_lanzamiento}, {precio_despues},
// {precio_extra}) que salen de config/marca.json, para que nunca haya un precio distinto.
import { D, C, esc, entra, respira, etiqueta, sello, logo, dibujoJuego, tokens } from '../comun.mjs';

export function escenas(v, M, fmt) {
  const T = (s) => tokens(s, M);
  const E = [];
  for (const [i, e] of v.escenas.entries()) {
    const dur = e.dur || 3.5;
    const lineas = (e.lineas || []).map(T);
    if (e.tipo === 'titulo') E.push({ id: 'o-titulo', dur, sub: lineas.join(' '), html: (t) => `
      <div class="mancha-fondo">${D.mancha(1000, 760, C.amarillo, 140 + i)}</div>
      ${e.etiqueta ? `<div style="${entra(t, 0)}">${etiqueta(esc(T(e.etiqueta)), C.menta, 90 + i)}</div>` : ''}
      <div class="o-titulo-txt">${lineas.map((l, k) => `<p class="txt ${k === 0 ? 'grande' : ''}" style="${entra(t, .15 + k * .35)}">${esc(l)}</p>`).join('')}</div>
      ${e.dibujo ? `<div class="o-dib" style="${entra(t, .6)}"><div style="${respira(t)}">${dibujoJuego(e.dibujo)}</div></div>
      <div class="portada-sello" style="${entra(t, .8)}">${sello(M.sello)}</div>` : ''}` });
    else if (e.tipo === 'lista') E.push({ id: 'o-lista', dur, sub: `${T(e.etiqueta || '')}: ${lineas.join('; ')}`, html: (t) => `
      ${e.etiqueta ? `<div style="${entra(t, 0)}">${etiqueta(esc(T(e.etiqueta)), C.amarillo, 95 + i)}</div>` : ''}
      <ul class="kit-lista">${lineas.map((k, j) => `<li class="txt" style="${entra(t, .3 + j * .4, .35, 24)}">${esc(k)}</li>`).join('')}</ul>` });
    else if (e.tipo === 'precio') E.push({ id: 'o-precio', dur, sub: [T(e.etiqueta || ''), T(e.precio), ...lineas].join('. '), html: (t) => `
      ${e.etiqueta ? `<div style="${entra(t, 0)}">${etiqueta(esc(T(e.etiqueta)), e.color === 'menta' ? C.menta : C.amarillo, 100 + i)}</div>` : ''}
      <div class="precio-caja ${e.chico ? 'chico' : ''}" style="${entra(t, .2)}">
        ${e.antes ? `<p class="precio-antes txt">${esc(T(e.antes))}</p>` : ''}
        <p class="precio txt">${esc(T(e.precio))}</p>
        ${lineas.map((l, k) => `<p class="precio-nota txt" style="${entra(t, .6 + k * .35, .35, 16)}">${esc(l)}</p>`).join('')}
      </div>` });
    else if (e.tipo === 'honesto') E.push({ id: 'o-honesto', dur, sub: lineas.join(' '), html: (t) => `
      <div class="honesto-sello" style="${entra(t, 0)}">${sello(M.sello, 'grande')}</div>
      <div class="o-titulo-txt">${lineas.map((l, k) => `<p class="txt" style="${entra(t, .3 + k * .35)}">${esc(l)}</p>`).join('')}</div>` });
    else if (e.tipo === 'cierre') E.push({ id: 'cierre', dur, sub: lineas.join('. '), html: (t) => `
      ${logo(t, 0)}
      ${lineas.map((s, k) => `<p class="cierre-txt txt ${k ? 'cta' : ''}" style="${entra(t, .35 + k * .3, .4, 20)}">${esc(s)}</p>`).join('')}` });
    else throw new Error(`Escena de oferta desconocida: ${e.tipo} (usa titulo, lista, precio, honesto o cierre)`);
  }
  return E;
}
