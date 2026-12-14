# Informe final de competencia — lanzamiento "Verano con calma"

Somos Prisma · 13-dic-2026 · Datos públicos de Instagram, TikTok, la Biblioteca de Anuncios de Meta y las páginas de venta, obtenidos con Apify.
Los datos crudos están en `competencia/datos/`. El informe anterior es `competencia/informe.md`.

> **Supuesto:** uso 1 USD ≈ 950 CLP. No lo verifiqué. Ajústalo con el dólar del día.

---

## 1. Resumen en 5 líneas

1. **En Chile casi nadie vende kits digitales de juego para 1 a 6 años.** Busqué en 5 hashtags chilenos (120 cuentas) y solo aparecen ideas gratis, productos físicos o talleres presenciales. El hueco existe.
2. **Los kits en PDF de LatAm cuestan entre 6 y 10 USD (5.700–9.400 CLP).** Ninguno cobra en CLP ni acepta medios de pago chilenos.
3. **Lo más visto siempre es lo mismo:** 2 o 3 materiales de casa, un resultado visual en los primeros segundos y una edad clara.
4. **Las mamás piden el PDF o el link, preguntan qué material usar y desconfían de los links.** Esa desconfianza es la objeción a resolver.
5. **Casi nadie anuncia de forma sostenida.** Entre las marcas analizadas, solo Chikitin Kids tiene anuncios activos hace más de 30 días.

---

## 2. Tabla de marcas

ER es la interacción media por post dividida por los seguidores.

| Marca | País | Producto | Precio CLP | Precio USD | Edades | Formato | Seguidores IG | ER |
|---|---|---|---|---|---|---|---|---|
| Aprende y Crece Conmigo | LatAm, país no dicho | Kit Aprende Jugando, +300 actividades | ≈9.400 | 9,90 (precio "antes" 47) | 1–4 | PDF por Hotmart y Etsy | 19.939 | 4,67% |
| @aprendemosjuntos_daisy | **España** | Recursos en Gumroad | no se pudo leer | no se pudo leer | infantil | PDF | 632.493 | 0,48% |
| @estimulacion_kids_ | Perú (Yape/Plin) | 500 actividades | ≈5.700 | 6 | 2–6 | PDF | 539.928 | 0,03% |
| @aprendeconmicaela | LatAm, país no dicho | Diario +70 actividades; Armario Navideño | ≈6.650 / ≈3.700 | 7 / 3,9 | 3–5 (también por edad: 2 y 3 años) | PDF por Hotmart (~20 productos) | 45.416 | **9,73%** |
| @chikihacks | Probable Colombia | Ideas gratis y recursos en Drive | — | gratis | 1–3 | contenido | 33.553 | 3,53% |
| **@mama_de_superlucas** | **Chile** | Datos de supermercado y tienda @luquibebe.cl | — | — | bebés | contenido | 68.145 | 1,99% |
| **@magneticas.cl** | **Chile** | Fotos magnéticas, planner "¿Qué día es hoy?", rutinas | 6.590–10.990 | 7–11,6 | niños | físico | 24.692 | 0,09% |
| **@estimukids** | **Chile** (Santiago) | Talleres presenciales (patuques, sensorial, cumpleaños) | no publica precios | — | bebés y niños | presencial | 8.881 | 0,76% |
| **@uncuentounabrazo** | **Chile** | Cuento personalizado ("calma nocturna") | 42.990 (pack 49.990) | 45 | niños | libro físico, pago con Flow | 831 | 1,68% |
| **@mamaconmia** | **Chile** (menciona CESFAM) | Ideas de una terapeuta ocupacional. Sin producto | — | gratis | bebés 6m–2 | contenido | 11.974 | 3,17% |
| Mi mundo de Libritos | México ($ MXN) | "Mi primer cuadernillo", 84 actividades más 9 libros de regalo | ≈2.900 | ≈3 (55–69 MXN) | 1–3 | PDF | no medido | — |
| Chikitin Kids | Probable Perú | Kits físicos con delivery y pago contra entrega | no visible | — | niños | físico | no medido | — |
| Red "Estimulación Temprana \| Actividades" | Varios | "Guías de Estimulación Temprana 0–5 años", "Súper kit lenguaje 2–7" | no visible | — | 0–7 | PDF por Hotmart | 118k a 1,2M por cuenta | — |

**Sobre la red "Estimulación Temprana | Actividades" (punto 4):**

- **No es una sola marca.** Revisé @aprendiendojuntos2211_, @desarrollobabyspro, @estimulando_peques y otras.
- Cada cuenta tiene dueño, dominio (beacons distintos, estimulandopeques.com) y código de Hotmart distintos. Varios links llevan `?ap=`, que es el parámetro de afiliado.
- Todas venden **el mismo catálogo**. Parece una red de afiliados o revendedores del mismo producto de Hotmart.
- No encontré anuncios activos con sus nombres exactos.
- Detalle en `datos/paginas_venta/red_estimulacion_temprana.md`.

---

## 3. Los 5 anuncios activos hace más tiempo (nicho, en español)

| # | Anunciante | Qué promete | Formato | Destino | Días activo |
|---|---|---|---|---|---|
| 1 | Educación Online | Guías 0–4 años por "99 pesos"; "Método Crece Seguro" | Video | WhatsApp | **615** |
| 2 | Mi pequeño panda (Guatemala) | Gimnasio interactivo físico, Q.100 | Video | WhatsApp | **290** |
| 3 | Mara Cursos y Packs Online | Actividades en PDF para niños con TEA, $3.500 ARS | Imagen | WhatsApp | **215** |
| 4 | Psicólogo Leiner Felipe | "Tienda neuropsicológica" de juguetes | Video | WhatsApp | **153** |
| 5 | Chikitin Kids | Kits físicos con delivery y pago contra entrega | Carrusel (varias imágenes) | WhatsApp / mensaje | **61** |

**Lo que se repite:**

- Precio muy bajo y explícito.
- Una edad concreta.
- Cierre por WhatsApp en vez de una página de pago.

**Marcas analizadas sin anuncios activos en español:** Aprende y Crece Conmigo, Daisy y Magnéticas (0 cada una).

**Mi mundo de Libritos** tiene 2 anuncios en carrusel, con menos de 30 días.

Detalle en `datos/meta_anuncios.csv`.

---

## 4. Los 10 contenidos más vistos (Instagram y TikTok)

| # | Vistas | Red | Cuenta | Qué es |
|---|---|---|---|---|
| 1 | 1.624.842 | IG | chikihacks | Árbol navideño con rollos de cartón, para 1–3 años |
| 2 | 791.668 | IG | aprendeconmicaela | Masa nube con 2 ingredientes |
| 3 | 654.900 | TikTok | aprende_con_mica | La misma masa nube |
| 4 | 626.100 | TikTok | aprendemosjuntos_daisy | Video del 8M. No es una actividad; lo dejo por honestidad |
| 5 | 599.656 | IG | aprendemosjuntos_daisy | Receta navideña para hacer en familia |
| 6 | 554.600 | TikTok | aprende_con_mica | "Ideas coloridas con materiales sencillos" |
| 7 | 495.400 | TikTok | aprendemosjuntos_daisy | Pegatinas caseras ("Guarda esta actividad"), 11,9 mil guardados |
| 8 | 489.921 | IG | mama_de_superlucas | Dato de productos a $500 en Acuenta (Chile) |
| 9 | 441.571 | IG | aprendemosjuntos_daisy | Caritas de Halloween |
| 10 | 392.400 | TikTok | mamaconmia (Chile) | Actividades simples en la silla de comer, 13,4 mil guardados |

**Patrón común:**

- **Materiales de casa, 2 o 3 como máximo**, nombrados en la primera línea ("Solo necesitas…", "con 2 ingredientes").
- **Resultado visual inmediato:** textura, color o algo que "aparece".
- **Edad explícita** ("1 a 3 años").
- **Fecha o temporada:** Navidad, Halloween. Para nosotros, verano.
- **Llamado a guardar** ("Guarda esta actividad"). Los videos con más guardados son actividades, no recetas ni fechas.
- En Chile también funciona **el ahorro:** "$500", "sin comprar nada".

---

## 5. Las 10 dudas y quejas más repetidas de las mamás

La muestra es de **494 comentarios** de 10 marcas. Los conteos son orientativos.

1. **"¿Me pasas el PDF, el link o la info?"** (23 menciones). Además, cientos de comentarios con palabra clave: KIT 31, SENSORIAL 10, DINO 3.741 en un solo reel. En Chile: "me envían info" ×6.
2. **"¿Qué material es? ¿De qué marca? ¿Dónde lo compro?"** (10): cola fría o plasticola, foamy, brillo, pegamento.
3. **Desconfianza** (9): "¿es estafa?", "¿gané?", miedo a pinchar links.
4. **Precio** (8): "¿cuánto cuesta?". En Chile además preguntan por dirección y envío.
5. **"No me resultó"** (7): "quedó como crema", "se agrieta", "quedaron duros y secos", "no queda transparente".
6. **"¿Cuánto dura? ¿Cómo lo guardo?"** (6).
7. **Cantidades exactas de la receta** (6).
8. **Edad** (5): "¿tienes kit para 2 años?", "uno para 5", "los de 1 a 3 son los que más cuesta entretener", "¿a qué edad?".
9. **Seguridad** (2): "se meten los dedos a la boca".
10. **Culpa por el tono** (1): mensajes que hacen sentir mala madre.

Las quejas 2, 5, 6 y 7 vienen de **instrucciones incompletas**. El kit gana si las resuelve.

---

## 6. Recomendación de lanzamiento

**Precio:**

- **4.990 CLP de lanzamiento** (≈5,3 USD); luego **6.990 CLP**.
- Queda bajo los kits de LatAm (5.700–9.400 CLP) y muy bajo los productos físicos chilenos (6.590–49.990 CLP).
- Hay que cobrar **en pesos chilenos**, con Mercado Pago, Flow o transferencia. Ningún competidor lo hace.

**Edades y versiones** (2 versiones más 1 pack):

- **"Verano con calma · Peques (1–3 años)"**: es el tramo que más piden y el menos atendido.
- **"Verano con calma · Exploradores (3–6 años)"**.
- **"Verano con calma · Hermanos"**: las dos versiones juntas a 8.990 CLP.

**Qué incluir:**

1. **30 juegos de 10 minutos**, uno por día de enero, con **materiales de casa** (lista al inicio de cada juego, máximo 3 por juego).
2. Para cada juego: **cantidades exactas**, una foto del resultado, **"si no resulta, haz esto"** y **cómo guardarlo / cuánto dura**. Esto responde las quejas 2, 5, 6 y 7.
3. Un ícono de **seguridad** en cada juego: "ojo, va a la boca" o "con supervisión".
4. Una **lista de compras de una página** con equivalencias chilenas: cola fría, goma eva, etc.
5. **Plan semanal imprimible** para pegar en el refri.
6. Bono: **"juegos sin ensuciar"**, para departamento o para cuando hace calor.

**Promesa principal:**

> **"10 minutos de juego tranquilo al día, con cosas que ya tienes en casa. Para el verano entero."**

**10 ideas de reels:**

1. "3 cosas de tu cocina = 10 minutos de calma": masa de maicena y agua.
2. Hielo con juguetes congelados, para rescatar con agua tibia (verano, 1–3 años).
3. "Lo que haces cuando hace 32 °C y no puedes salir": juego de agua en la tina o en una fuente.
4. Pintar con agua en la vereda o el balcón ("no mancha").
5. Trasvasije con cucharas y arroz en la silla de comer (formato de mamaconmia).
6. "Mi hijo de 2 años estuvo 10 minutos con esto": botella sensorial.
7. "Versión 1–3 vs versión 3–6 del mismo juego" (muestra las dos ediciones).
8. "Si te quedó como crema, hiciste esto mal" (responde la queja n.º 5).
9. "Lista de compras: todo esto cuesta menos de $3.000" (ángulo ahorro de Chile).
10. "Un día de enero con Verano con calma": rutina de 10 minutos en tiempo real.

**3 ganchos para anuncios:**

1. "¿Tienes 10 minutos y cosas de cocina? Tienes un juego para hoy."
2. "30 juegos para enero, para niños de 1 a 3 años, por menos de lo que cuesta un helado."
3. "Hecho en Chile, en pesos, con materiales que ya tienes."

Para los anuncios: video o carrusel, edad en la primera imagen, precio visible. Mantén los anuncios que pasen 30 días con buen costo por venta.

**Cómo vender:**

- **"Comenta CALMA y te envío el link por DM"** como mecanismo principal. Las palabras clave son lo que más comentarios genera (DINO: 3.741 comentarios; KIT: 31).
- **Link en la bio** como respaldo, a una página con:
  - vista previa de 3 páginas;
  - precio en CLP;
  - quién está detrás (nombre y cara);
  - medios de pago chilenos conocidos.
  Esto responde la desconfianza (queja n.º 3).
- Para dudas, **WhatsApp**: es el cierre que usan los anuncios más largos.

---

## 7. Qué evitar

- **Precio "antes 47 USD, hoy 9,90" y cuentas regresivas de 15 minutos** (como ACC): aumentan la desconfianza.
- **"+500 actividades".** Las mamás piden pocas, claras y para su edad, no volumen.
- **Recetas sin cantidades, sin plan B y sin forma de guardarlas.**
- **Links sospechosos o sorteos:** "¿gané?" y "¿estafa?" aparecen en los comentarios.
- **Mensajes de culpa** ("si no estimulas a tu hijo…").
- **Precios en USD o pago solo por Hotmart.**
- **Copiar el catálogo de la red de afiliados** ("Guías 0–5 años"). Ya está saturado y es genérico.
- **Ser una cuenta solo de ideas gratis sin producto** (Chikihacks, mamaconmia): tienen alcance, pero no venden.

---

## 8. Lo que no se pudo leer

- **Precios de Daisy en Gumroad:** cargan con JavaScript y no se pudieron leer.
- **País de Micaela y de ACC:** ni la bio ni la tienda lo dicen.
- **Anuncios de Micaela:** su link de Facebook es un enlace "share" que no se resolvió (0 resultados). No está confirmado que no anuncie.
- **Anuncios de Estimulación Kids, Chikihacks, superlucas, estimukids, uncuentounabrazo y mamaconmia:** no encontré su página de Facebook, así que no pude buscar por página.
- **Resultados de los anuncios:** gasto, ventas y clics no son públicos. "Más de 30 días activo" es solo una señal de que funciona.
- **Precios de estimukids, Chikitin Kids y la red de Hotmart:** no aparecen en público, o piden escribir por WhatsApp.
- **TikTok:** solo tienen cuenta Daisy, mamaconmia y Micaela. Daisy no publica desde abril de 2026.
- **Posts:** de superlucas solo 40 (tope), y de Chikihacks solo desde el 22-oct.
- **Comentarios:** son una muestra, no todos los comentarios de cada post.
- **Seguidores de Mi mundo de Libritos y Chikitin Kids:** no se midieron.
- **Tipo de cambio:** CLP/USD supuesto en 950, sin verificar.

---

## 9. Cómo repetir el análisis cada mes

Con el token en la variable de entorno `APIFY_TOKEN` (nunca en un archivo):

```bash
competencia/run.sh analizar --pasos perfiles,posts,comentarios,tiktok,anuncios --presupuesto 2
```

Para buscar marcas nuevas en Chile antes de correr el análisis:

```bash
competencia/run.sh descubrir --hashtags estimulaciontempranachile,maternidadchile,mamaschile --salida candidatas_chile.csv
```

- Las marcas se editan en `competencia/marcas.csv`.
- El gasto real queda en `competencia/datos/gastos.csv`.
