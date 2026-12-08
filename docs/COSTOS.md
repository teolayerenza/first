# Cuánto costaría arreglar las calles (estimación)

Capítulo "¿Cuánto costaría arreglarlas?" del tablero y sección "Cuánto costaría arreglarlas" de `/metodologia`.
Código: `src/lib/costs.ts` (parámetros en `COSTS`). Es una cuenta sobre los KPIs (km por estado), no una regla de
estado: por eso no está en `src/lib/domain` ni en SQL.

## Modelo

- **Superficie:** km del estado × 1.000 × ancho medio de calzada (**9,7 m**: calles de ~9 m y avenidas por mano de
  ~11 m; sale de 312,8 km de calles a 9 m + 175,2 km de avenidas a 11 m + 7,2 km de plazas a 9 m ≈ 4,8 millones de m²
  en 495 km).
- **Gastada → fresado + carpeta asfáltica nueva de 6 cm:** $80.000 / $85.500 / $91.000 por m² (octubre de 2026) (bajo / medio / alto).
  Sale del cómputo municipal de La Plata (abajo) actualizado por el ICC del INDEC.
- **Muy deteriorada → pavimento de cero** (excavación, subrasante, base, carpeta y cordón cuneta): $112.000 / $133.000 /
  $163.000 por m² (octubre de 2026). Es la carpeta anterior más base (la base de hormigón H21 del contrato de CABA, $43.556/m², como techo),
  movimiento de suelos y cordón cuneta (~$55.000 el metro, dos lados en ~9,7 m de calzada ≈ $11.000/m²).
- **Nueva y buena:** sin costo.
- **Cuadra media del casco:** 127 m (promedio de `data/cuadras.json`) × 9,7 m = 1.232 m² → con fresado y carpeta ≈
  **$105 millones**; de cero ≈ **$164 millones** (entre $138 y $201 millones).
- **Todo el casco de cero:** 4,8 millones de m² × $133.000 ≈ **$638 mil millones** (entre $538 y $782 mil millones).
  Solo fresado y carpeta en todo: ≈ $410 mil millones.

### Actualización del cómputo municipal (La Plata, Zona 2, mes base febrero de 2023)

| Ítem | Costo-costo feb. 2023 | Precio final feb. 2023 (× 1,648)* | Oct. 2026 (× 8,24 ICC) |
|---|---|---|---|
| Carpeta de concreto asfáltico 6 cm | $5.601,66/m² | $9.233/m² | |
| Riego de imprimación | $288,27/m² | $475/m² | |
| Fresado 5 cm | $407,72/m² | $672/m² | |
| **Fresado + carpeta + riego** | | **$10.380/m²** | **≈ $85.500/m²** (entre $80.300 y $91.000) |

\* 1,648 = total general / costo neto del mismo cómputo: gastos generales 15%, financieros 2%, beneficio 10%, IVA +
IIBB + imp. al cheque 25,95% y honorarios 1,6%.
Factor ICC (INDEC, Gran Buenos Aires): feb.–dic. 2023 ≈ ×2,77 (estimado: no se encontró el cierre anual 2023),
2024 +91,4%, 2025 +22,9%, enero–octubre 2026 +26,5% (informe del 17/11/2026) → ≈ ×8,24. Los precios de otras
fechas de esta tabla son nominales de su fecha: para compararlos, llevarlos a octubre de 2026 con el ICC
(p. ej. CABA jun. 2026 × 1,080 → carpeta ≈ $71.100/m²). El ICC mide vivienda; el asfalto sigue también al
combustible, así que es una aproximación.
- **Proyección:** costo de lo relevado × (km totales / km relevados). Con poco relevado es gruesa y el tablero lo dice.
- No incluye desagües, veredas, iluminación ni señalización.

## Fuentes (precios de 2023 a 2026)

| Fuente | Dato | Uso |
|---|---|---|
| Municipalidad de La Plata, cómputo y presupuesto oficial Zona 2 (mes base feb. 2023, planilla "CYP 3 de abril LICITACION") | Carpeta 6 cm $5.601,66/m², riego $288,27/m², fresado 5 cm $407,72/m² (costo-costo); total general $686,6 M | **Precio base del modelo** (actualizado por ICC) |
| Municipalidad de La Plata, Anexo II planilla de oferta (zonas 1 y 2, sin precios) | Cantidades: carpetas de 5, 6 y 7 cm (la mayor parte de 5 y 6 cm), fresado 10 cm, base estabilizada con RAP 18 cm, subrasante con cal 20 cm | Espesores habituales en La Plata |
| GCABA, "Parque Carrasco – Etapa 2", Balance de economías y demasías IF-2026-28506320-GCABA-DGO (18/06/2026) | Carpeta CAC D19 7 cm $65.828,81/m² (2.164 m², ítem adicional), fresado 4 cm $23.351,46/m², base H21 $43.556,11/m² | Contraste (contrato chico, CABA) y techo de base |
| Municipalidad de La Plata, pliego "Puesta en valor de Plaza Rocha" (mayo 2024) | Presupuesto oficial $921,8 M: solados, contrapiso, luminarias, paisajismo; **sin asfalto de calles** | Descarta que el "estándar plazas" tenga un costo vial publicado en ese pliego |
| La Plata, Licitación 40/2026 "Pavimentación urbana del partido de La Plata" ([laplata1](https://www.laplata1.com/2026-10-27/alak-destinara-mas-de-38-mil-millones-para-obras-de-pavimentacion-y-mejoras-en-las-calles-de-la-plata-126870/), [InfoPlatense](https://www.infoplatense.com.ar/obras-la-plata-licitaciones-viales-hidraulicas-paseo-del-bosque/)) | Presupuesto oficial $38.096 millones (Zona Norte $19.049,6 M, Zona Sur $19.046,9 M): pavimentación y rehabilitación, fresado y carpeta, bacheo, mejorado de tierra, pluviales | Contexto del gasto municipal; sin metros publicados en las notas |
| La Plata, Licitación 44/2026 avenidas ([Punto Capital](https://www.puntocapitalnoticias.com/la-plata-licita-obras-por-mas-de-19-000-millones-para-pavimentar-25-avenidas/), [0221](https://www.0221.com.ar/la-plata/avanza-el-millonario-plan-obras-la-plata-asfaltar-25-venidas-y-mejorar-el-mantenimiento-urbano-n138441)) | $19.049,6 millones: repavimentación de 25 avenidas y carpeta asfáltica en 500 cuadras | Techo de ~$38 M por cuadra de carpeta (incluye avenidas) → rango de fresado + carpeta |
| Plan 1.000 Cuadras, La Plata, 2024 ([Infocielo](https://www.infocielo.com/politica-y-economia/julio-alak-impulsa-un-polemico-plan-lo-milei-donde-los-vecinos-deberan-pagarse-el-asfalto-n790900), [El Día](https://www.eldia.com/nota/2024-7-9-3-49-22-con-consorcios-vecinales-alak-impulsa-un-plan-1-000-cuadras--politica-y-economia)) | ~$70 millones por cuadra; Bahía Blanca $64 millones por cuadra (base, carpeta, cordón cuneta, badenes) | Pavimento de cero, valor 2024 |
| San Jerónimo Norte, Santa Fe, 2026 ([El Litoral](https://www.ellitoral.com/regionales/pavimentacion-transparencia-financiamiento-vecinos_0_7SEBXqyDw4.html)) | $41,8 millones una cuadra de 100 m ($209.155 por metro de frente), sin mano de obra municipal | Piso del rango de cero |
| Concepción del Uruguay, Entre Ríos, nov. 2026 ([03442](https://03442.com.ar/2026/11/se-van-a-pavimentar-otras-13-cuadras-en-el-barrio-30-de-octubre/)) | $438 millones la mano de obra de 13 cuadras de hormigón (~$33,7 M por cuadra) | Mano de obra sola: el total supera ese valor |
| Chajarí, Entre Ríos, 2026 ([municipio](https://chajari.gob.ar/blog/noticias-2/se-presentaron-dos-oferentes-para-la-compra-de-hormigon-para-pavimentar-calle-moreno-166)) | $82,5 millones el hormigón de 3 cuadras (~$27,5 M por cuadra) | Material solo |
| Vialidad Nacional ([iProfesional](https://www.iprofesional.com/actualidad/460957-el-gobierno-adjudico-2500-kilometros-de-rutas-y-confirmo-las-empresas-concesionarias)) | Rutas por concesión (tarifa de peaje), sin costo por km publicado | No sirve para calles urbanas |

## Para mejorar la estimación

- Pedir a la Municipalidad de La Plata (Secretaría de Obras Públicas) el **pliego y el cómputo** de las licitaciones
  40/2026 y 44/2026: con m² y precios unitarios se reemplazan los rangos por valores locales.
- Pliegos de OPISU (provincia) con presupuesto y metros: `adquisiciones.opisu.gba.gob.ar` (no se pudieron leer desde el
  entorno de desarrollo).
- Actualizar `COSTS` en `src/lib/costs.ts` y esta tabla cuando haya datos nuevos, con la fecha de los precios.
