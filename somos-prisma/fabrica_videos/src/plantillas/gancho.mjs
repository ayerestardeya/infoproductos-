// Plantilla 2 · Reel de gancho para redes (15 a 20 s).
// Gancho en los primeros 3 s → ideas rápidas con su animación → qué es el kit → cierre con llamada a la acción.
import { D, C, esc, entra, respira, etiqueta, sello, logo, dibujoJuego, tokens, clamp } from '../comun.mjs';
import { pasos as ANIM } from '../animaciones.mjs';

export function escenas(v, M, fmt) {
  const T = (s) => tokens(s, M);
  const E = [];
  const gancho = v.gancho.map(T);
  E.push({ id: 'gancho', dur: v.dur_gancho || 3, sub: gancho.join(' '), html: (t) => `
    <div class="mancha-fondo">${D.mancha(1000, 820, C.amarillo, 120)}</div>
    <div class="gancho-txt">${gancho.map((l, i) => `<p class="txt ${i === gancho.length - 1 ? 'fuerte' : ''}" style="${entra(t, i * 0.45, .45, 40)}">${esc(l)}</p>`).join('')}</div>
    <div class="gancho-dib" style="${entra(t, .9)}"><div style="${respira(t, 10)}">${dibujoJuego(v.dibujo || 'sol')}</div></div>
    <div class="portada-sello" style="${entra(t, 1.1)}">${sello(M.sello)}</div>` });
  const titulo = T(v.titulo_ideas || '');
  v.ideas.forEach((idea, i) => {
    const dur = idea.dur || 2.4;
    E.push({ id: 'idea', dur, sub: `${titulo} ${i + 1}. ${idea.nombre}: ${idea.texto}`, html: (t) => `
      ${sello(M.sello, 'en-cab')}
      <div class="idea-cab" style="${entra(t, 0, .3, 20)}">${etiqueta(`${esc(titulo)} <small>${i + 1} de ${v.ideas.length}</small>`, i % 2 ? C.menta : C.amarillo, 70 + i)}</div>
      <h2 class="idea-nombre txt" style="${entra(t, .1, .3, 20)}">${esc(idea.nombre)}</h2>
      <p class="idea-texto txt" style="${entra(t, .25, .3, 20)}">${esc(idea.texto)}</p>
      <div class="escenario"><svg viewBox="0 0 920 480">${ANIM[idea.anim] ? ANIM[idea.anim](clamp(t / dur) * 0.9 + 0.05, t + 0.5) : ''}</svg></div>` });
  });
  const kit = v.kit.map(T);
  E.push({ id: 'kit', dur: v.dur_kit || 3.6, sub: kit.join(' '), html: (t) => `
    <div style="${entra(t, 0)}">${etiqueta(esc(M.producto), C.amarillo, 81)}</div>
    <ul class="kit-lista">${kit.map((k, i) => `<li class="txt" style="${entra(t, .3 + i * .45, .35, 24)}">${esc(k)}</li>`).join('')}</ul>` });
  const cierre = v.cierre.map(T);
  E.push({ id: 'cierre', dur: v.dur_cierre || 3.6, sub: cierre.join('. '), html: (t) => `
    ${logo(t, 0)}
    ${cierre.map((s, i) => `<p class="cierre-txt txt ${i ? 'cta' : ''}" style="${entra(t, .35 + i * .3, .4, 20)}">${esc(s)}</p>`).join('')}` });
  return E;
}
