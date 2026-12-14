# Verificación independiente de cada video (sí / no)

Un subagente que NO hizo el video revisa cada MP4 con su hoja de contacto (`salida/revision/<video>_hoja.png`),
su informe (`salida/revision/<video>_informe.json`, trae todos los textos que aparecen en pantalla) y, si quiere,
cuadros extra sacados con ffmpeg. Responde **SÍ o NO por punto** y un veredicto final. Si un punto es NO, el video no está listo.

1. **Precios exactos**: solo aparecen 7.990 CLP (lanzamiento, con Calendario de verano de regalo), 8.990 CLP (después)
   y 3.490 CLP (extra "Días difíciles", solo en la compra). Ningún otro número de precio, ni con $ ni tachado.
   Un video sin precios cumple este punto.
2. **Cero caras de niños**: ninguna cara, ojos, boca ni silueta de niño o niña (ni dibujada ni en foto). Solo manos,
   pies/huellas, materiales y el juego armado.
3. **Cero palabra "probado"** (ni probada/probados/probadas, ni "lo probamos"); tampoco "pataleta" ni lenguaje clínico.
   Cada juego que aparece muestra "Sin probar en casa todavía".
4. **Texto legible en celular**: letra grande (mínimo 40 px de 1080 px), buen contraste (bosque sobre claro), nada cortado
   ni tapado, y en 9:16 nada importante bajo y = 1500 (botones de Reels).

Además se confirma en el informe: duración 15–45 s, peso < 7 MB, nombre con `_BORRADOR`.

Registro de verificaciones: `salida/revision/verificacion_<fecha>_BORRADOR.md`.
