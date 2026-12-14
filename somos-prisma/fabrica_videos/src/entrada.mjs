// Punto de entrada que corre dentro de la composición HyperFrames (se empaqueta con esbuild).
// Lee window.__DATOS, window.__MARCA y window.__FORMATO, arma la línea de tiempo de escenas y
// registra una línea de tiempo GSAP pausada: HyperFrames la mueve cuadro a cuadro y cada cuadro
// se dibuja de nuevo desde t (determinista, sirve con varios workers en paralelo).
import { D, linea, pintarLinea } from './comun.mjs';
import * as ficha from './plantillas/ficha.mjs';
import * as gancho from './plantillas/gancho.mjs';
import * as oferta from './plantillas/oferta.mjs';

const PL = { ficha, gancho, oferta };
const v = window.__DATOS, M = window.__MARCA, fmt = window.__FORMATO;
const lin = linea(PL[v.tipo].escenas(v, M, fmt), v.duracion_max || M.limites.duracion_max - 0.5);
const total = lin[lin.length - 1].fin;
document.getElementById('filtros').innerHTML = D.filtros;
const lienzo = document.getElementById('lienzo');
const dibujar = (t) => { lienzo.innerHTML = pintarLinea(lin, t); lienzo.dataset.t = t.toFixed(3); };
dibujar(0);
window.__fabrica = { lin: lin.map(({ id, ini, fin, sub }) => ({ id, ini, fin, sub })), total, dibujar };
const st = { t: 0 };
const tl = gsap.timeline({ paused: true });
tl.to(st, { t: total, duration: total, ease: 'none', onUpdate: () => dibujar(st.t) }, 0);
window.__timelines = window.__timelines || {};
window.__timelines.root = tl;
