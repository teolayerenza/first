// Estimación de costos de pavimento, a partir de los km relevados por estado. Es una cuenta de presentación sobre
// los KPIs (no una regla de estado), por eso vive acá y no en src/lib/domain ni en SQL. Fuentes y supuestos:
// docs/COSTOS.md y /metodologia#costos.
import type { Kpis } from "./domain/kpis";

/** Rango [bajo, medio, alto] en pesos. */
export type Range = [number, number, number];

export const COSTS = {
  asOf: "diciembre de 2026",
  /** Ancho medio de calzada del casco (calles de ~9 m, avenidas por mano de ~11 m), en metros. */
  widthM: 9.7,
  /** Largo medio de una cuadra del casco (data/cuadras.json), en metros. */
  cuadraM: 127,
  /** Fresado y carpeta asfáltica nueva sobre la base existente, $/m². Para cuadras gastadas. */
  rehab: [20_000, 28_000, 38_000] as Range,
  /** Pavimento de cero: base, carpeta asfáltica y cordón cuneta, $/m². Para cuadras muy deterioradas y para "todo de cero". */
  rebuild: [55_000, 75_000, 100_000] as Range,
};

const times = (r: Range, k: number): Range => [r[0] * k, r[1] * k, r[2] * k];
const plus = (a: Range, b: Range): Range => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export interface CostEstimate {
  /** Una cuadra media hecha de cero. */
  cuadra: Range;
  /** Arreglar lo ya relevado: gastadas con carpeta nueva, muy deterioradas de cero. Null si no hay nada relevado. */
  surveyed: Range | null;
  /** Si el resto del casco estuviera como lo relevado. Null si no hay nada relevado. */
  projected: Range | null;
  /** Todo el asfalto del casco (o de la zona) hecho de cero. */
  fromZero: Range;
  surveyedKm: number;
  totalKm: number;
  m2: number;
}

export function estimateCosts(kpis: Kpis): CostEstimate {
  const m2 = (km: number) => km * 1000 * COSTS.widthM;
  const totalKm = Object.values(kpis.km).reduce((a, b) => a + b, 0);
  const surveyedKm = totalKm - kpis.km.sin_relevar;
  const fix = plus(times(COSTS.rehab, m2(kpis.km.gastada)), times(COSTS.rebuild, m2(kpis.km.muy_deteriorada)));
  return {
    cuadra: times(COSTS.rebuild, COSTS.cuadraM * COSTS.widthM),
    surveyed: surveyedKm > 0 ? fix : null,
    projected: surveyedKm > 0 ? times(fix, totalKm / surveyedKm) : null,
    fromZero: times(COSTS.rebuild, m2(totalKm)),
    surveyedKm,
    totalKm,
    m2: m2(totalKm),
  };
}

const int = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
/** "$92 millones"; desde los 10.000 millones, "$335 mil millones". */
export const fmtMoney = (n: number) =>
  n >= 1e10 ? `$${int.format(Math.round(n / 1e9))} mil millones` : `$${int.format(Math.round(n / 1e6))} millones`;
