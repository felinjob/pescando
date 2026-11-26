/**
 * Pure domain calculations for sportfishing tackle engineering,
 * spool physics, BFS rotational inertia, hydrodynamic line drag, AFFTA fly lines,
 * IGFA freshwater/saltwater rig compliance, crimp selection, and slow-pitch / surfcasting setups.
 */
export const LB_TO_KG = 0.45359237;
export const CM_PER_INCH = 2.54;
export const GRAINS_TO_GRAMS = 0.06479891;

export interface StrikeDragResult {
  minLb: number;
  targetLb: number;
  maxLb: number;
  minKg: number;
  targetKg: number;
  maxKg: number;
}

export interface EmptySpoolTensionResult {
  effectiveTensionLb: number;
  effectiveTensionKg: number;
  ratioOfClassPct: number;
  isDangerZone: boolean;
}

export interface SpoolRadiusDragPoint {
  radiusPct: number;
  lineVolumeRemainingPct: number;
  effectiveDragLb: number;
  effectiveDragKg: number;
  lineClassPct: number;
  alertZone: 'nominal' | 'warning' | 'critical';
}

export interface BfsInertiaResult {
  inertiaGmm2: number;
  standardInertiaGmm2: number;
  reductionPct: number;
  minCastableLureG: number;
  backlashRisk: 'baixo' | 'moderado' | 'alto';
}

export interface HydrodynamicDragResult {
  monoForceN: number;
  peForceN: number;
  reductionPct: number;
  recommendedJigG: number;
}

export interface AfftaFlyLineSpec {
  weightNumber: number;
  nominalGrains: number;
  minGrains: number;
  maxGrains: number;
  nominalGrams: number;
  minGrams: number;
  maxGrams: number;
  idealSpecies: string;
  flyTypes: string;
}

export interface FullIgfaAuditResult {
  environment: 'freshwater' | 'saltwater';
  isHeavyClass: boolean;
  maxDoubleLineM: number;
  maxLeaderM: number;
  maxCombinedM: number;
  combinedM: number;
  doubleLineOk: boolean;
  leaderOk: boolean;
  combinedOk: boolean;
  allCompliant: boolean;
  excessDoubleM: number;
  excessLeaderM: number;
  excessCombinedM: number;
}

export interface CrimpEvaluationResult {
  recommendedSleeveMm: number;
  sleeveMaterial: string;
  galvanicSafe: boolean;
  warningMessage: string;
  recommendedLoops: string;
}

export interface IgfaRigAuditResult {
  isHeavyClass: boolean;
  maxSingleSegmentM: number;
  maxCombinedM: number;
  combinedM: number;
  doubleLineOk: boolean;
  leaderOk: boolean;
  combinedOk: boolean;
  allCompliant: boolean;
  excessDoubleM: number;
  excessLeaderM: number;
  excessCombinedM: number;
}

export interface PeEstimationResult {
  diameterMm: number;
  strength4xLb: number;
  strength8xLb: number;
  strength8xKg: number;
}

export interface RetrievalSpeedResult {
  cptCm: number;
  iptInches: number;
  metersPerMinuteAt60Rpm: number;
}

export type RodActionId = 'extra-fast' | 'fast' | 'moderate' | 'slow';

export interface RodStressAssessment {
  riskLevel: 'nominal' | 'caution' | 'high-sticking';
  tipStressPct: number;
  advice: string;
}

/**
 * Strike drag calibration at full spool (25%–33% of IGFA line class, target 30%).
 */
export function calculateStrikeDrag(lineClassLb: number): StrikeDragResult {
  const safeClass = Math.max(2, lineClassLb);
  const minLb = Number((safeClass * 0.25).toFixed(1));
  const targetLb = Number((safeClass * 0.30).toFixed(1));
  const maxLb = Number((safeClass * 0.33).toFixed(1));
  return {
    minLb,
    targetLb,
    maxLb,
    minKg: Number((minLb * LB_TO_KG).toFixed(1)),
    targetKg: Number((targetLb * LB_TO_KG).toFixed(1)),
    maxKg: Number((maxLb * LB_TO_KG).toFixed(1)),
  };
}

/**
 * Empty-spool physics: as spool radius drops, required tension grows inversely
 * (T_eff = T_strike * (100 / spoolFillPct)).
 * Danger zone triggers at >= 75% of class breaking strength.
 */
export function calculateEmptySpoolTension(
  lineClassLb: number,
  spoolFillPct: number,
  strikeRatio = 0.3
): EmptySpoolTensionResult {
  const safeClass = Math.max(2, lineClassLb);
  const clampedFill = Math.max(10, Math.min(100, spoolFillPct));
  const strikeBaseLb = safeClass * strikeRatio;
  const effectiveTensionLb = Number((strikeBaseLb * (100 / clampedFill)).toFixed(1));
  const effectiveTensionKg = Number((effectiveTensionLb * LB_TO_KG).toFixed(1));
  const ratioOfClassPct = Math.round((effectiveTensionLb / safeClass) * 100);
  return {
    effectiveTensionLb,
    effectiveTensionKg,
    ratioOfClassPct,
    isDangerZone: ratioOfClassPct >= 75,
  };
}

/**
 * Exact 50W textbook model:
 * Constant internal brake torque τ = F_initial * r_full.
 * Remaining line volume scales with annular cross-sectional area:
 * V_rem% = (r^2 - r_arbor^2) / (r_full^2 - r_arbor^2).
 */
export function calculateSpoolDragByRadius(
  lineClassLb: number,
  initialStrikeLb: number,
  radiusPct: number,
  fullRadiusMm = 45,
  arborRadiusMm = 15
): SpoolRadiusDragPoint {
  const safeClass = Math.max(4, lineClassLb);
  const safeStrike = Math.max(1, initialStrikeLb);
  const minPct = Math.round((arborRadiusMm / fullRadiusMm) * 100) + 1;
  const clampedRadiusPct = Math.max(minPct, Math.min(100, radiusPct));
  const currentRadiusMm = (fullRadiusMm * clampedRadiusPct) / 100;

  const fullArea = fullRadiusMm * fullRadiusMm - arborRadiusMm * arborRadiusMm;
  const currentArea = Math.max(0, currentRadiusMm * currentRadiusMm - arborRadiusMm * arborRadiusMm);
  const lineVolumeRemainingPct = Number(((currentArea / fullArea) * 100).toFixed(1));

  const effectiveDragLb = Number(((safeStrike * fullRadiusMm) / currentRadiusMm).toFixed(1));
  const effectiveDragKg = Number((effectiveDragLb * LB_TO_KG).toFixed(1));
  const lineClassPct = Number(((effectiveDragLb / safeClass) * 100).toFixed(1));

  const alertZone =
    lineClassPct >= 75 ? 'critical' : lineClassPct >= 50 ? 'warning' : 'nominal';

  return {
    radiusPct: clampedRadiusPct,
    lineVolumeRemainingPct,
    effectiveDragLb,
    effectiveDragKg,
    lineClassPct,
    alertZone,
  };
}

/**
 * Rotational inertia of baitcasting spool (I = 1/2 * m * r^2) comparing BFS shallow spool
 * with a standard deep spool (16 g spool + 6 g line at r = 17 mm).
 */
export function calculateBfsRotationalInertia(
  spoolMassG: number,
  lineMassG: number,
  spoolRadiusMm: number,
  lureWeightG: number
): BfsInertiaResult {
  const totalMassG = Math.max(3, spoolMassG + lineMassG);
  const safeRadius = Math.max(12, spoolRadiusMm);
  const inertiaGmm2 = Math.round(0.5 * totalMassG * safeRadius * safeRadius);
  const standardInertiaGmm2 = Math.round(0.5 * 22 * 17 * 17); // 3179 g·mm²
  const reductionPct = Math.round(
    Math.max(0, ((standardInertiaGmm2 - inertiaGmm2) / standardInertiaGmm2) * 100)
  );
  const minCastableLureG = Number(Math.max(1.2, inertiaGmm2 / 520).toFixed(1));

  let backlashRisk: BfsInertiaResult['backlashRisk'] = 'baixo';
  if (lureWeightG < minCastableLureG * 0.85) {
    backlashRisk = 'alto';
  } else if (lureWeightG < minCastableLureG * 1.15) {
    backlashRisk = 'moderado';
  }

  return {
    inertiaGmm2,
    standardInertiaGmm2,
    reductionPct,
    minCastableLureG,
    backlashRisk,
  };
}

/**
 * Hydrodynamic drag force on submerged vertical fishing line:
 * F_D = 1/2 * rho * v^2 * C_D * (d * L)
 * Textbook benchmark: at 300 m, current 1.1 m/s (≈2.1 knots), C_D ≈ 1.2, rho = 1025 kg/m³,
 * Mono 0.80 mm yields ~178 N while PE 3.0 (~0.285–0.38 mm effective) cuts drag by >50%.
 */
export function calculateLineHydrodynamicDrag(
  depthMeters: number,
  currentKnots: number,
  monoDiameterMm: number,
  peGou: number
): HydrodynamicDragResult {
  const safeDepth = Math.max(10, depthMeters);
  const velocityMs = Math.max(0.1, currentKnots * 0.514444);
  const rho = 1025;
  const cd = 1.2;
  const peDiamMm = 0.165 * Math.sqrt(Math.max(0.4, peGou));

  const monoAreaM2 = (Math.max(0.2, monoDiameterMm) / 1000) * safeDepth;
  const peAreaM2 = (peDiamMm / 1000) * safeDepth;

  const dynamicPressure = 0.5 * rho * velocityMs * velocityMs * cd;
  const monoForceN = Number((dynamicPressure * monoAreaM2).toFixed(1));
  const peForceN = Number((dynamicPressure * peAreaM2).toFixed(1));
  const reductionPct =
    monoForceN > 0 ? Math.round(((monoForceN - peForceN) / monoForceN) * 100) : 0;

  const currentFactor = Math.min(1.8, Math.max(0.85, 0.85 + currentKnots * 0.28));
  const recommendedJigG = Math.max(40, Math.round((safeDepth * 3.28084 * currentFactor) / 10) * 10);

  return {
    monoForceN,
    peForceN,
    reductionPct,
    recommendedJigG,
  };
}

const AFFTA_TABLE: Record<number, Omit<AfftaFlyLineSpec, 'nominalGrams' | 'minGrams' | 'maxGrams'>> = {
  3: {
    weightNumber: 3,
    nominalGrains: 100,
    minGrains: 94,
    maxGrains: 106,
    idealSpecies: 'Truta em rios serranos, Tilápia e Lambari técnico',
    flyTypes: 'Moscas secas #14–#20 e pequenas ninfas',
  },
  4: {
    weightNumber: 4,
    nominalGrains: 120,
    minGrains: 114,
    maxGrains: 126,
    idealSpecies: 'Truta, Saicanga, Jacundá e Matrinxã pequeno',
    flyTypes: 'Secas, terrestrials leves e ninfas lastreadas',
  },
  5: {
    weightNumber: 5,
    nominalGrains: 140,
    minGrains: 134,
    maxGrains: 146,
    idealSpecies: 'Matrinxã, Piraputanga e Tucunaré Amarelo em lagoas',
    flyTypes: 'Terrestrials de EVA, pequenos poppers e streamers #6',
  },
  6: {
    weightNumber: 6,
    nominalGrains: 160,
    minGrains: 152,
    maxGrains: 168,
    idealSpecies: 'Tucunaré Azul, Robalo-Peva e Traíra em estrutura limpa',
    flyTypes: 'Clouser Minnow leve, poppers de EVA e imitadores de camarão',
  },
  7: {
    weightNumber: 7,
    nominalGrains: 185,
    minGrains: 177,
    maxGrains: 193,
    idealSpecies: 'Robalo-Flecha no mangue, Bonefish e Pacu em fruteiras',
    flyTypes: 'Camarões de EP Fiber, caranguejos e imitações de frutos',
  },
  8: {
    weightNumber: 8,
    nominalGrains: 210,
    minGrains: 202,
    maxGrains: 218,
    idealSpecies: 'Coringa nacional: Tucunaré-Açu médio, Dourado, Robalo-Flecha e Bonefish',
    flyTypes: 'Streamers volumosos de 10–15 cm, Deceivers e Poppers',
  },
  9: {
    weightNumber: 9,
    nominalGrains: 240,
    minGrains: 230,
    maxGrains: 250,
    idealSpecies: 'Dourado de corredeira, Tucunaré-Açu grande, Permit e Anchova',
    flyTypes: 'Andino Deceivers com empate metálico e caranguejos pesados',
  },
  10: {
    weightNumber: 10,
    nominalGrains: 280,
    minGrains: 270,
    maxGrains: 290,
    idealSpecies: 'Tucunaré-Açu troféu, Dourado pesado, Xaréu e Baby Tarpon',
    flyTypes: 'Streamers grandes de fibra sintética (15–20 cm) contra o vento',
  },
  11: {
    weightNumber: 11,
    nominalGrains: 330,
    minGrains: 318,
    maxGrains: 342,
    idealSpecies: 'Tarpon (Camurupim) migratório, Pirarucu e Dourado-do-Mar',
    flyTypes: 'Toads, Cockroach flies e grandes iscas de superfície',
  },
  12: {
    weightNumber: 12,
    nominalGrains: 380,
    minGrains: 368,
    maxGrains: 392,
    idealSpecies: 'Tarpon gigante (>60 kg), Sailfish no bait-and-switch e Xaréu-Preto (GT)',
    flyTypes: 'Poppers Billfish tandem e streamers offshore 20+ cm',
  },
};

/**
 * Official AFFTA standard for the first 30 ft (9.14 m) of a fly line (excluding tip).
 */
export function matchAfftaFlyLine(weightNumber: number): AfftaFlyLineSpec {
  const clamped = Math.max(3, Math.min(12, Math.round(weightNumber)));
  const spec = AFFTA_TABLE[clamped] ?? AFFTA_TABLE[8];
  return {
    ...spec,
    nominalGrams: Number((spec.nominalGrains * GRAINS_TO_GRAMS).toFixed(2)),
    minGrams: Number((spec.minGrains * GRAINS_TO_GRAMS).toFixed(2)),
    maxGrams: Number((spec.maxGrains * GRAINS_TO_GRAMS).toFixed(2)),
  };
}

/**
 * Complete IGFA Rigging Auditor covering BOTH Freshwater and Saltwater limits (Chapter 9).
 * - Freshwater <= 20 lb: double max 1.82 m (6 ft), leader max 1.82 m (6 ft), combined max 3.04 m (10 ft)
 * - Freshwater > 20 lb:  double max 3.04 m (10 ft), leader max 3.04 m (10 ft), combined max 6.10 m (20 ft)
 * - Saltwater <= 20 lb:  double max 4.57 m (15 ft), leader max 4.57 m (15 ft), combined max 6.10 m (20 ft)
 * - Saltwater > 20 lb:   double max 9.14 m (30 ft), leader max 9.14 m (30 ft), combined max 12.19 m (40 ft)
 */
export function auditFullIgfaRig(
  environment: 'freshwater' | 'saltwater',
  lineClassLb: number,
  doubleLineM: number,
  leaderM: number
): FullIgfaAuditResult {
  const isHeavyClass = lineClassLb > 20;
  let maxDoubleLineM = 4.57;
  let maxLeaderM = 4.57;
  let maxCombinedM = 6.10;

  if (environment === 'freshwater') {
    maxDoubleLineM = isHeavyClass ? 3.04 : 1.82;
    maxLeaderM = isHeavyClass ? 3.04 : 1.82;
    maxCombinedM = isHeavyClass ? 6.10 : 3.04;
  } else {
    maxDoubleLineM = isHeavyClass ? 9.14 : 4.57;
    maxLeaderM = isHeavyClass ? 9.14 : 4.57;
    maxCombinedM = isHeavyClass ? 12.19 : 6.10;
  }

  const safeDouble = Math.max(0, Number(doubleLineM.toFixed(2)));
  const safeLeader = Math.max(0, Number(leaderM.toFixed(2)));
  const combinedM = Number((safeDouble + safeLeader).toFixed(2));
  const doubleLineOk = safeDouble <= maxDoubleLineM;
  const leaderOk = safeLeader <= maxLeaderM;
  const combinedOk = combinedM <= maxCombinedM;

  return {
    environment,
    isHeavyClass,
    maxDoubleLineM,
    maxLeaderM,
    maxCombinedM,
    combinedM,
    doubleLineOk,
    leaderOk,
    combinedOk,
    allCompliant: doubleLineOk && leaderOk && combinedOk,
    excessDoubleM: Number(Math.max(0, safeDouble - maxDoubleLineM).toFixed(2)),
    excessLeaderM: Number(Math.max(0, safeLeader - maxLeaderM).toFixed(2)),
    excessCombinedM: Number(Math.max(0, combinedM - maxCombinedM).toFixed(2)),
  };
}

/**
 * Evaluates crimp sleeve sizing, flare margin, and galvanic corrosion compatibility (Chapter 4).
 */
export function evaluateCrimpAndGalvanic(
  leaderMaterial: 'mono-fluoro' | 'stainless-cable',
  lineDiameterMm: number,
  sleeveChoice: 'aluminum-double' | 'copper-black-brass'
): CrimpEvaluationResult {
  const safeDiam = Math.max(0.8, Number(lineDiameterMm.toFixed(2)));
  const recommendedSleeveMm = Number((safeDiam + 0.15).toFixed(2));

  if (leaderMaterial === 'mono-fluoro' && sleeveChoice === 'copper-black-brass') {
    return {
      recommendedSleeveMm,
      sleeveMaterial: 'Alumínio Double-Barrel (Obrigatório para Nylon/Fluoro)',
      galvanicSafe: false,
      warningMessage:
        'Alerta mecânico: paredes rígidas de cobre/latão esmagam e cortam líderes grossos de monofilamento ou fluorocarbono. Use luva dupla de alumínio deixando 1 mm de borda intacta (flare).',
      recommendedLoops: 'Protetor de alça (thimble) de nylon ou inox + folga de 1 mm nas extremidades da luva.',
    };
  }

  if (leaderMaterial === 'stainless-cable' && sleeveChoice === 'aluminum-double') {
    return {
      recommendedSleeveMm,
      sleeveMaterial: 'Cobre ou Latão Niquelado Preto (Obrigatório para Cabo Inox)',
      galvanicSafe: false,
      warningMessage:
        'Alerta de Corrosão Galvânica: na água salgada (eletrólito), o alumínio atua como ânodo de sacrifício frente ao cabo de aço inox, dissolvendo a luva silenciosamente! Use luva de cobre/latão oxidado preto.',
      recommendedLoops: 'Acabamento fosco preto evita que Wahoos e Cavalas ataquem o brilho da luva.',
    };
  }

  return {
    recommendedSleeveMm,
    sleeveMaterial:
      leaderMaterial === 'mono-fluoro'
        ? 'Alumínio Double-Barrel calibrado em mm'
        : 'Cobre / Latão Niquelado Preto ( Compatível com Inox )',
    galvanicSafe: true,
    warningMessage:
      'Combinação metalúrgica aprovada: aperte somente nos canais calibrados do alicate deixando 1 mm de borda flare sem esmagar a saída da linha.',
    recommendedLoops:
      leaderMaterial === 'mono-fluoro'
        ? 'Dupla passagem justa (~0,1 a 0,2 mm de folga interna) + protetor de alça.'
        : 'Cabo inox 7×7 ou 7×19 com luva preta fosca para evitar ataques no terminal.',
  };
}

/**
 * IGFA saltwater double-line + leader audit (kept backward-compatible).
 */
export function auditIgfaRig(
  lineClassLb: number,
  doubleLineM: number,
  leaderM: number
): IgfaRigAuditResult {
  const res = auditFullIgfaRig('saltwater', lineClassLb, doubleLineM, leaderM);
  return {
    isHeavyClass: res.isHeavyClass,
    maxSingleSegmentM: res.maxDoubleLineM,
    maxCombinedM: res.maxCombinedM,
    combinedM: res.combinedM,
    doubleLineOk: res.doubleLineOk,
    leaderOk: res.leaderOk,
    combinedOk: res.combinedOk,
    allCompliant: res.allCompliant,
    excessDoubleM: res.excessDoubleM,
    excessLeaderM: res.excessLeaderM,
    excessCombinedM: res.excessCombinedM,
  };
}

/**
 * Japanese Gou / PE formula:
 * d (mm) ≈ 0.165 * sqrt(PE)
 */
export function estimatePeLine(peNumber: number): PeEstimationResult {
  const safePe = Math.max(0.2, peNumber);
  const diameterMm = Number((0.165 * Math.sqrt(safePe)).toFixed(3));
  const strength4xLb = Number((safePe * 10).toFixed(1));
  const strength8xLb = Number((safePe * 13.5).toFixed(1));
  const strength8xKg = Number((strength8xLb * LB_TO_KG).toFixed(1));
  return {
    diameterMm,
    strength4xLb,
    strength8xLb,
    strength8xKg,
  };
}

/**
 * Real line retrieval per crank turn (CPT in cm and IPT in inches).
 */
export function calculateRetrievalSpeed(
  spoolDiameterMm: number,
  gearRatio: number
): RetrievalSpeedResult {
  const safeDiamMm = Math.max(10, spoolDiameterMm);
  const safeRatio = Math.max(1, gearRatio);
  const cptCm = Number((Math.PI * (safeDiamMm / 10) * safeRatio).toFixed(1));
  const iptInches = Number((cptCm / CM_PER_INCH).toFixed(1));
  const metersPerMinuteAt60Rpm = Number(((cptCm * 60) / 100).toFixed(1));
  return {
    cptCm,
    iptInches,
    metersPerMinuteAt60Rpm,
  };
}

/**
 * Slow Pitch Jigging weight rule of thumb:
 * ~1 g per foot of depth (~3.28 g/m), scaled up by current factor.
 */
export function recommendSlowJigGrams(
  depthMeters: number,
  currentFactor = 1.0
): { minGrams: number; idealGrams: number; maxGrams: number } {
  const depthFeet = Math.max(10, depthMeters) * 3.28084;
  const clampedCurrent = Math.max(0.8, Math.min(1.8, currentFactor));
  const idealGrams = Math.round((depthFeet * clampedCurrent) / 10) * 10;
  return {
    minGrams: Math.max(40, Math.round((idealGrams * 0.85) / 10) * 10),
    idealGrams: Math.max(40, idealGrams),
    maxGrams: Math.max(60, Math.round((idealGrams * 1.2) / 10) * 10),
  };
}

/**
 * Surfcasting shock leader calculation:
 * 10 lb of leader per ounce (~28.35 g) of sinker, min 30 lb, length = 2x rod + 1.5 m.
 */
export function calculateShockLeader(
  sinkerGrams: number,
  rodLengthMeters: number
): { recommendedLb: number; recommendedLengthM: number } {
  const ounces = Math.max(1, sinkerGrams / 28.3495);
  const recommendedLb = Math.max(30, Math.ceil((ounces * 10) / 5) * 5);
  const recommendedLengthM = Number((Math.max(2, rodLengthMeters) * 2 + 1.5).toFixed(1));
  return {
    recommendedLb,
    recommendedLengthM,
  };
}

/**
 * Evaluates blank compression risk (High-Sticking) by rod action, angle, and load.
 */
export function assessRodStress(
  action: RodActionId,
  angleDeg: number,
  loadKg: number
): RodStressAssessment {
  const actionMultiplier: Record<RodActionId, number> = {
    'extra-fast': 1.25,
    fast: 1.1,
    moderate: 0.9,
    slow: 0.78,
  };
  const angleFactor = angleDeg > 60 ? 1 + ((angleDeg - 60) / 30) * 0.85 : angleDeg / 60;
  const rawStress = (loadKg / 12) * angleFactor * actionMultiplier[action] * 100;
  const tipStressPct = Math.min(100, Math.max(8, Math.round(rawStress)));

  if ((angleDeg >= 65 && loadKg >= 5) || tipStressPct >= 82) {
    return {
      riskLevel: 'high-sticking',
      tipStressPct,
      advice:
        'Alerta de High-Sticking: a carga concentrou-se no tubo fino da ponteira. Abaixe a vara para 45° e deixe o freio trabalhar.',
    };
  }
  if (angleDeg >= 55 || tipStressPct >= 62) {
    return {
      riskLevel: 'caution',
      tipStressPct,
      advice:
        'Carga elevada próxima ao terço superior. Mantenha o ângulo controlado entre 40° e 50° para distribuir o esforço até o cabo.',
    };
  }
  return {
    riskLevel: 'nominal',
    tipStressPct,
    advice:
      'Ângulo seguro de combate: o blank distribui a tensão de forma progressiva, preservando a integridade das fibras de carbono.',
  };
}
