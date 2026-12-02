import {
  barToPa, feetToMeters, gpmToM3s, headMetersToPa, inchesToMeters,
  lpmToM3s, m3sToGpm, m3sToLpm, metersToFeet, mmToMeters,
  paToBar, paToHeadMeters, paToPsi, psiToPa,
} from './units';

export const FIRE_PUMP_CALCULATOR_VERSION = '1.0.0';

export interface PipeSegmentInput {
  label: string;
  length: number;
  internalDiameter: number;
  hazenWilliamsC: number;
}

export interface FirePumpCalculationInput {
  unitSystem: 'metric' | 'imperial';
  designFlow: number;
  staticElevationHead: number;
  availableSuctionPressure: number;
  requiredResidualPressure: number;
  fittingAllowancePercent: number;
  pipeSegments: PipeSegmentInput[];
}

export function calculateFirePumpHead(input: FirePumpCalculationInput) {
  const isMetric = input.unitSystem === 'metric';
  const flowM3s = isMetric ? lpmToM3s(input.designFlow) : gpmToM3s(input.designFlow);
  const staticHeadM = isMetric ? input.staticElevationHead : feetToMeters(input.staticElevationHead);
  const suctionHeadM = paToHeadMeters(isMetric ? barToPa(input.availableSuctionPressure) : psiToPa(input.availableSuctionPressure));
  const residualHeadM = paToHeadMeters(isMetric ? barToPa(input.requiredResidualPressure) : psiToPa(input.requiredResidualPressure));

  let straightPipeFrictionM = 0;
  for (const seg of input.pipeSegments) {
    const lengthM = isMetric ? seg.length : feetToMeters(seg.length);
    const diameterM = isMetric ? mmToMeters(seg.internalDiameter) : inchesToMeters(seg.internalDiameter);
    straightPipeFrictionM += (10.67 * lengthM * Math.pow(flowM3s, 1.852)) / (Math.pow(seg.hazenWilliamsC, 1.852) * Math.pow(diameterM, 4.87));
  }

  const fittingLossM = straightPipeFrictionM * (input.fittingAllowancePercent / 100);
  const totalDynamicHeadM = Math.max(0, staticHeadM + residualHeadM + straightPipeFrictionM + fittingLossM - suctionHeadM);
  const netPressurePa = headMetersToPa(totalDynamicHeadM);

  return {
    calculatorVersion: FIRE_PUMP_CALCULATOR_VERSION,
    validationStatus: 'preliminary' as const,
    totalDynamicHeadDisplay: Number((isMetric ? totalDynamicHeadM : metersToFeet(totalDynamicHeadM)).toFixed(2)),
    requiredNetPressureDisplay: Number((isMetric ? paToBar(netPressurePa) : paToPsi(netPressurePa)).toFixed(2)),
    designFlowDisplay: Number((isMetric ? m3sToLpm(flowM3s) : m3sToGpm(flowM3s)).toFixed(1)),
  };
}
