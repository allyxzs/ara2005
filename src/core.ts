// ARA 2005 — Autonomous Tractor Planner. Local-first, zero dependencies.
export interface Input {
  area_ha: number;
  implement_m: number;
  speed_kmh: number;
  headland_m: number;
  overlap_pct: number;
  fuel_l_h: number;
  obstacles: number;
}
export interface Metric { key: string; value: number; unit: string }
export interface Result { metrics: Metric[]; warnings: string[]; verdict: string }

export const DEMO: Input = {"area_ha": 42, "implement_m": 6, "speed_kmh": 9, "headland_m": 12, "overlap_pct": 4, "fuel_l_h": 18, "obstacles": 5};

export function clamp(v: number, lo: number, hi: number): number { return Math.max(lo, Math.min(hi, v)); }
export function m(key: string, value: number, unit: string): Metric {
  return { key, value: Math.round(value * 100) / 100, unit };
}

export function compute(input: Input): Result {
  if (input.area_ha <= 0 || input.implement_m <= 0 || input.speed_kmh <= 0) throw new Error("area_ha, implement_m and speed_kmh must be positive");
  const side = Math.sqrt(input.area_ha * 10000);
  const effWidth = input.implement_m * (1 - input.overlap_pct / 100);
  const passes = Math.ceil(side / effWidth);
  const rateHaH = (effWidth * input.speed_kmh) / 10;
  const turnLoss = 1 + passes * 0.004 + input.obstacles * 0.01;
  const hours = (input.area_ha / rateHaH) * turnLoss;
  const fuel = hours * input.fuel_l_h;
  const efficiency = clamp(100 - input.overlap_pct - input.obstacles * 0.7 - (input.headland_m / side) * 60, 0, 100);
  const headlandHa = (2 * input.headland_m * side) / 10000;
  const co2 = fuel * 2.68;
  const warnings: string[] = [];
  if (input.overlap_pct >= 12) warnings.push("overlap");
  if (input.obstacles > 0) warnings.push("obstacles");
  if (hours > 10) warnings.push("long_day");
  const verdict = efficiency >= 82 ? "efficient" : efficiency >= 65 ? "ok" : "review";
  return { metrics: [m("passes", passes, ""), m("hours", hours, "h"), m("fuel_l", fuel, "L"), m("efficiency_pct", efficiency, "%"), m("headland_ha", headlandHa, "ha"), m("co2_kg", co2, "kg")], warnings, verdict };
}
