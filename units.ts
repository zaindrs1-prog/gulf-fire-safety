export const STANDARD_GRAVITY_M_S2 = 9.80665;
export const WATER_DENSITY_20C_KG_M3 = 998.2;
export const PA_PER_METER_HEAD = WATER_DENSITY_20C_KG_M3 * STANDARD_GRAVITY_M_S2;

export const lpmToM3s = (lpm: number): number => lpm / 60_000;
export const m3sToLpm = (m3s: number): number => m3s * 60_000;
export const gpmToM3s = (gpm: number): number => gpm * 6.30901964e-5;
export const m3sToGpm = (m3s: number): number => m3s / 6.30901964e-5;
export const barToPa = (bar: number): number => bar * 100_000;
export const paToBar = (pa: number): number => pa / 100_000;
export const psiToPa = (psi: number): number => psi * 6894.757293168;
export const paToPsi = (pa: number): number => pa / 6894.757293168;
export const feetToMeters = (ft: number): number => ft * 0.3048;
export const metersToFeet = (m: number): number => m / 0.3048;
export const mmToMeters = (mm: number): number => mm / 1000;
export const inchesToMeters = (inches: number): number => inches * 0.0254;
export const paToHeadMeters = (pa: number): number => pa / PA_PER_METER_HEAD;
export const headMetersToPa = (meters: number): number => meters * PA_PER_METER_HEAD;
