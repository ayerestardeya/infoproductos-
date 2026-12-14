# Comparación de formas de cobrar en CLP (Hotmart, Mercado Pago, Flow)

Estado: BORRADOR · no publicar
Fecha: 14-dic-2026
Uso: interno para Nicolás.

## Aviso importante sobre la calidad de los datos

Desde esta sesión NO se pudo abrir ninguna página oficial. WebFetch falló con "getaddrinfo ENOTFOUND" en mercadopago.cl, flow.cl y help.hotmart.com (dominios fuera de la red permitida de la sesión).

Las cifras de abajo salen de resúmenes de WebSearch (consultado el 14-dic-2026) que apuntan a páginas oficiales. NO las leí en la página. Tómalas como pista, no como dato confirmado.

Dos fuentes se contradicen entre sí (ver Mercado Pago y Hotmart). Todo lo marcado [DATO PENDIENTE] hay que verlo con tus ojos en la URL.

Para releer con acceso: pedir que se permitan los hosts www.mercadopago.cl, web.flow.cl y help.hotmart.com / hotmart.com en la red de la sesión.

## 1. Mercado Pago Chile (link de pago / checkout)

URLs oficiales (según WebSearch, consultado el 14-dic-2026):
- https://www.mercadopago.cl/ayuda/27563 (costo del Link de pago)
- https://www.mercadopago.cl/herramientas-para-vender/link-de-pago
- https://www.mercadopago.cl/herramientas-para-vender/check-out

- Comisión: 3,19% + IVA si recibes al instante; 2,89% + IVA si recibes en 10 días. Sin costo fijo ni de creación del link. (resumen de búsqueda, consultado el 14-dic-2026)
- Contradicción: la página de checkout mostraría 2,99% + IVA, y otra página una promoción para usuarios nuevos (2,23% al instante, tope 3.000.000 CLP, 90 días). [DATO PENDIENTE: verificar en https://www.mercadopago.cl/ayuda/27563 y en https://www.mercadopago.cl/herramientas-para-vender/check-out]
- IVA: sí, 19% sobre la comisión, no sobre la venta.
- Plazo de abono: sí, la comisión cambia según el plazo (al instante vs 10 días).
- Cuotas sin interés: recargo extra de 1,99% (3 cuotas) hasta 6,99% (12 cuotas), según el resumen. Solo aplica si tú ofreces cuotas.
- Cobra en CLP: [DATO PENDIENTE: verificar en https://www.mercadopago.cl/ayuda/27563] (es lo esperable, pero no lo vi escrito).
- Medios de pago: [DATO PENDIENTE: verificar débito, crédito y transferencia en https://www.mercadopago.cl/herramientas-para-vender/link-de-pago]
- Requisitos de cuenta (persona natural o empresa, inicio de actividades SII): [DATO PENDIENTE: verificar en https://www.mercadopago.cl/ayuda]
- Entrega del PDF: el link de pago cobra, pero no hay evidencia en lo que leí de que entregue el archivo solo. [DATO PENDIENTE: verificar en https://www.mercadopago.cl/herramientas-para-vender/link-de-pago]. Si no entrega, hay que mandar el PDF a mano o con una automatización aparte.

## 2. Flow.cl

URL oficial (según WebSearch, consultado el 14-dic-2026): https://web.flow.cl/es-cl/tarifas/

- Tarjetas (débito, crédito, prepago): 2,89% + IVA con abono al 3.er día hábil; 3,19% + IVA con abono al día hábil siguiente. Sin costo fijo ($0). (resumen de búsqueda, consultado el 14-dic-2026)
- Mención de una "tasa base" de 1,99% + IVA, sin aclarar a qué se aplica. [DATO PENDIENTE: verificar en https://web.flow.cl/es-cl/tarifas/]
- Transferencia bancaria: 0,99% + IVA más $100 + IVA por transacción, con abono al 3.er día hábil; alternativa sin costo fijo: 2,89% + IVA. (resumen, consultado el 14-dic-2026)
- IVA: sí, la comisión es afecta a IVA.
- Plazo de abono: sí, la comisión cambia según el plazo (3.er día hábil vs día siguiente).
- Reembolso: $202 + IVA por cada uno. (resumen)
- Cuotas sin interés: recargo de 1,99% a 6,99% + IVA según cuotas.
- Contradicción menor: la versión en inglés muestra $59 + IVA fijo para la billetera Flow Pay; la en español no. [DATO PENDIENTE: verificar en https://web.flow.cl/en-cl/tarifas/]
- Cobra en CLP: [DATO PENDIENTE: verificar en https://web.flow.cl/es-cl/tarifas/]
- Requisitos de cuenta (persona natural o empresa, SII): [DATO PENDIENTE: verificar en https://web.flow.cl/es-cl/ayuda/]
- Entrega del PDF: [DATO PENDIENTE: verificar en https://web.flow.cl/es-cl/boton-de-pago/]. No vi nada que diga que entregue el archivo automáticamente.

## 3. Hotmart

URLs oficiales (según WebSearch, consultado el 14-dic-2026):
- https://help.hotmart.com/es/article/208298448/-cuales-son-las-tarifas-cobradas-por-hotmart-
- https://hotmart.com/es/precios

- Comisión: 9,9% + 0,50 USD por venta sobre 5 USD (según el resumen). Se cobra solo al productor, solo en ventas aprobadas. (consultado el 14-dic-2026)
- Contradicción 1: la versión en inglés de la ayuda menciona 20% en microtransacciones. [DATO PENDIENTE: verificar en la URL de ayuda]
- Contradicción 2: desde el 21-sep-2026 la tarifa fija subiría de 0,50 a 1,00 USD/EUR. Ya estamos después de esa fecha, así que calculo ambos casos. [DATO PENDIENTE: verificar en la URL de ayuda]
- IVA sobre la comisión: [DATO PENDIENTE: verificar en la URL de ayuda]. Abajo NO lo sumo a Hotmart, así que el cálculo de Hotmart podría estar algo bajo.
- IVA al comprador: Hotmart cobra 19% de IVA a personas en Chile en compras internacionales (desde el 1-abr-2025). (resumen) Si el precio final al cliente debe ser 7.990, ese IVA hay que absorberlo o incluirlo. [DATO PENDIENTE: verificar en https://help.hotmart.com/es/article/360051146712/quais-impostos-podem-ser-aplicados-a-uma-compra]
- Moneda: la tarifa fija viene en USD/EUR. Si el producto se cobra en CLP, Hotmart convierte. [DATO PENDIENTE: verificar si cobra en CLP y a qué tipo de cambio]
- Plazo de abono y medios de pago en Chile: [DATO PENDIENTE: verificar en https://help.hotmart.com/es/article/-que-tipos-y-formas-de-pago-puedo-elegir-para-mi-producto-/216440337]
- Requisitos de cuenta: [DATO PENDIENTE: verificar en https://help.hotmart.com]
- Entrega del PDF: Hotmart es plataforma de productos digitales (área de miembros, descarga). [DATO PENDIENTE: confirmar en https://help.hotmart.com que entrega el PDF sola]. Es su principal ventaja frente a las otras dos.

## 4. Tercera alternativa

No investigué Payku, Transbank/Webpay ni Shopify Payments: sin acceso a páginas oficiales no pude obtener ni siquiera un resumen confiable. [DATO PENDIENTE: decidir si vale la pena una tercera alternativa y verificar en su página oficial]

## 5. Cuánto queda por venta

Supuestos de cálculo:
- Fórmula pasarelas: neto = precio − (precio × % × 1,19) − (fijo × 1,19).
- Fórmula Hotmart: neto = precio − (precio × 9,9%) − (fijo USD × tipo de cambio). Sin IVA sobre la comisión (pendiente).
- Tipo de cambio: SUPUESTO 900 y 1.000 CLP por USD. No es dato verificado.
- Cálculos hechos con python3, redondeados al peso.

### Mercado Pago

| Precio | 3,19% + IVA (instante) | 2,89% + IVA (10 días) | 2,99% + IVA (checkout, por confirmar) |
|---|---|---|---|
| 7.990 | comisión 303 → queda 7.687 | comisión 275 → queda 7.715 | comisión 284 → queda 7.706 |
| 3.490 | comisión 132 → queda 3.358 | comisión 120 → queda 3.370 | comisión 124 → queda 3.366 |
| 11.480 | comisión 436 → queda 11.044 | comisión 395 → queda 11.085 | comisión 408 → queda 11.072 |

Ejemplo: 7.990 × 3,19% × 1,19 = 303.

### Flow

| Precio | Tarjeta 2,89% + IVA (3.er día) | Tarjeta 3,19% + IVA (día siguiente) | Transferencia 0,99% + $100, + IVA |
|---|---|---|---|
| 7.990 | comisión 275 → queda 7.715 | comisión 303 → queda 7.687 | comisión 213 → queda 7.777 |
| 3.490 | comisión 120 → queda 3.370 | comisión 132 → queda 3.358 | comisión 160 → queda 3.330 |
| 11.480 | comisión 395 → queda 11.085 | comisión 436 → queda 11.044 | comisión 254 → queda 11.226 |

Ejemplo transferencia: 7.990 × 0,99% × 1,19 + 100 × 1,19 = 213.

### Hotmart (9,9% + fijo en USD, sin IVA sobre comisión)

| Precio | Fijo 0,50 USD a 900 | Fijo 0,50 USD a 1.000 | Fijo 1,00 USD a 900 | Fijo 1,00 USD a 1.000 |
|---|---|---|---|---|
| 7.990 | queda 6.749 | queda 6.699 | queda 6.299 | queda 6.199 |
| 3.490 | queda 2.694 | queda 2.644 | queda 2.244 | queda 2.144 |
| 11.480 | queda 9.893 | queda 9.843 | queda 9.443 | queda 9.343 |

Ejemplo: 7.990 − 7.990 × 0,099 − 0,50 × 900 = 6.749.

## 6. Tabla resumen (todas las cifras sin leer en página oficial: por confirmar)

| | Mercado Pago | Flow | Hotmart |
|---|---|---|---|
| Comisión | 2,89%–3,19% + IVA (por confirmar) | 2,89%–3,19% + IVA tarjeta; 0,99% + $100 + IVA transferencia (por confirmar) | 9,9% + 0,50 o 1,00 USD (por confirmar) |
| Queda a 7.990 | 7.687 a 7.715 | 7.687 a 7.777 | 6.199 a 6.749 |
| Cambia por plazo | Sí | Sí | [DATO PENDIENTE] |
| Entrega el PDF sola | [DATO PENDIENTE] | [DATO PENDIENTE] | Probable, por confirmar |
| Cuenta / SII | [DATO PENDIENTE] | [DATO PENDIENTE] | [DATO PENDIENTE] |

## 7. Recomendación (provisional)

1. Mercado Pago o Flow cuestan unos 275 a 300 CLP por venta de 7.990; Hotmart cuesta entre 1.240 y 1.790 CLP.
2. Si el PDF se manda a mano, MP o Flow bastan para una preventa chica; si hay automatización, vale más.
3. Hotmart solo si necesitas que entregue el archivo solo y aceptas perder entre 15% y 22% por venta.

Ojo: todas las cifras salen de resúmenes de búsqueda, no de las páginas oficiales, y hay contradicciones (Mercado Pago 2,99% vs 3,19%; Hotmart fijo 0,50 vs 1,00 USD). No decidas con estos números sin verificarlos.

## 8. Verificar a mano antes de abrir cuenta

- Comisión exacta vigente de Mercado Pago (link de pago y checkout) y si la promoción de usuarios nuevos aplica.
- Si Hotmart cobra IVA sobre su comisión y si cobra en CLP o convierte (y a qué tipo de cambio).
- Si la tarifa fija de Hotmart es 0,50 o 1,00 USD hoy.
- Plazos de abono reales de cada uno.
- Si exigen inicio de actividades en el SII o aceptan persona natural.
- Medios de pago aceptados en Chile (débito, crédito, transferencia).
- Si alguno entrega el PDF automáticamente, o si hay que mandarlo a mano.
- Cómo se emite la boleta o factura por cada venta (SII).
- Políticas de reembolso y contracargos de cada proveedor.
- Si vale la pena una tercera alternativa (Payku, Webpay, Shopify Payments).
