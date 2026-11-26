export type NobleFishStampId = 'marlin-azul' | 'dourado-rio' | 'robalo-flecha';

export interface NobleFishStampSpec {
  id: NobleFishStampId;
  name: string;
  scientificName: string;
  title: string;
  arena: string;
  speciesKey: 'marlin-azul-sp' | 'dourado-rio' | 'robalo-flecha';
  accentHex: string;
  washStartRgba: string;
  washEndRgba: string;
  blurb: string;
}

export const NOBLE_FISH_STAMPS: NobleFishStampSpec[] = [
  {
    id: 'marlin-azul',
    name: 'Marlin-Azul',
    scientificName: 'Makaira nigricans',
    title: 'Selo do Alto-Mar',
    arena: 'Oceano Aberto',
    speciesKey: 'marlin-azul-sp',
    accentHex: '#1A5FA8',
    washStartRgba: 'rgba(26, 95, 168, 0.2)',
    washEndRgba: 'rgba(31, 138, 140, 0.14)',
    blurb: 'Emblema máximo das águas azuis e do recorde mundial brasileiro de Vitória (636 kg).',
  },
  {
    id: 'dourado-rio',
    name: 'Dourado',
    scientificName: 'Salminus brasiliensis',
    title: 'Selo do Rei dos Rios',
    arena: 'Água Doce e Corredeiras',
    speciesKey: 'dourado-rio',
    accentHex: '#B37424',
    washStartRgba: 'rgba(200, 138, 59, 0.22)',
    washEndRgba: 'rgba(179, 116, 36, 0.14)',
    blurb: 'Símbolo das bacias sul-americanas, da linha tensa nos saltos e da conservação fluvial.',
  },
  {
    id: 'robalo-flecha',
    name: 'Robalo-Flecha',
    scientificName: 'Centropomus undecimalis',
    title: 'Selo dos Mangues e Costões',
    arena: 'Estuários e Costa',
    speciesKey: 'robalo-flecha',
    accentHex: '#2D7D54',
    washStartRgba: 'rgba(45, 125, 84, 0.2)',
    washEndRgba: 'rgba(31, 138, 140, 0.14)',
    blurb: 'Referência de leitura fina de maré, arremesso técnico e proteção às grandes matrizes.',
  },
];

export const DEFAULT_NOBLE_STAMP_ID: NobleFishStampId = 'marlin-azul';

export function resolveNobleFishStamp(id: string | null | undefined): NobleFishStampSpec {
  return (
    NOBLE_FISH_STAMPS.find((stamp) => stamp.id === id) ??
    NOBLE_FISH_STAMPS[0]
  );
}

export interface BiomeInsigniaMeta {
  chapterId: string;
  stampCode: string;
  biomeLabel: string;
  insigniaTitle: string;
  accentHex: string;
  tintHex: string;
  motto: string;
}

export const BIOME_INSIGNIAS: BiomeInsigniaMeta[] = [
  {
    chapterId: 'cap-01',
    stampCode: 'INS-01',
    biomeLabel: 'Ictiologia',
    insigniaTitle: 'Máquina Biológica',
    accentHex: '#1F8A8C',
    tintHex: '#E6F5F8',
    motto: 'Linha lateral, espectro e metabolismo Q10',
  },
  {
    chapterId: 'cap-02',
    stampCode: 'INS-02',
    biomeLabel: 'Hidrologia & Mar',
    insigniaTitle: 'Rosa das Marés',
    accentHex: '#1A5FA8',
    tintHex: '#E8F2FC',
    motto: 'Costuras, marés, ressurgência e CHIRP',
  },
  {
    chapterId: 'cap-03',
    stampCode: 'INS-03',
    biomeLabel: 'Alavanca & Torque',
    insigniaTitle: 'Blank & Freio',
    accentHex: '#243442',
    tintHex: '#EBF1F6',
    motto: 'Módulo de carbono, ação e física F = τ/r',
  },
  {
    chapterId: 'cap-04',
    stampCode: 'INS-04',
    biomeLabel: 'Polímeros & Nós',
    insigniaTitle: 'Elo Invisível',
    accentHex: '#1F8A8C',
    tintHex: '#E6F5F8',
    motto: 'Refração 1,42, Nó FG e pilha galvânica',
  },
  {
    chapterId: 'cap-05',
    stampCode: 'INS-05',
    biomeLabel: 'Engano & Cadência',
    insigniaTitle: 'Gatilho Predatório',
    accentHex: '#B37424',
    tintHex: '#FDF4E3',
    motto: 'Zara, suspending, soft rigs e isca natural',
  },
  {
    chapterId: 'cap-06',
    stampCode: 'INS-06',
    biomeLabel: '4 Palcos Brasileiros',
    insigniaTitle: 'Praia, Costão & Rio',
    accentHex: '#2D7D54',
    tintHex: '#E6F4EA',
    motto: 'Shock leader, pesqueiros e espera amazônica',
  },
  {
    chapterId: 'cap-07',
    stampCode: 'INS-07',
    biomeLabel: 'Elite Técnica',
    insigniaTitle: 'Esteira, Jig & Fly',
    accentHex: '#1A5FA8',
    tintHex: '#E5F0FA',
    motto: 'Spread 7 nós, Slow Pitch 3,3 g/m, Fly e BFS',
  },
  {
    chapterId: 'cap-08',
    stampCode: 'INS-08',
    biomeLabel: 'Ciência & Lei 2026',
    insigniaTitle: 'Círculo do Retorno',
    accentHex: '#2D7D54',
    tintHex: '#E4F4ED',
    motto: 'Circle 0°, regra dos 10s e Portarias MMA',
  },
  {
    chapterId: 'cap-09',
    stampCode: 'INS-09',
    biomeLabel: 'Cais & IGFA',
    insigniaTitle: 'Pavilhão do Cais',
    accentHex: '#B37424',
    tintHex: '#FDF4E3',
    motto: 'Bandeiras 1→7, OWC, pós-mar e convés',
  },
];

export type LureCadenceId = 'zara' | 'popper' | 'twitch' | 'slow-jig';

export interface LureCadenceProfile {
  id: LureCadenceId;
  name: string;
  targetIntervalMs: number;
  toleranceMs: number;
  idealLabel: string;
  motionCue: string;
  tip: string;
}

export const LURE_CADENCES: LureCadenceProfile[] = [
  {
    id: 'zara',
    name: 'Zara (Walk the Dog)',
    targetIntervalMs: 520,
    toleranceMs: 170,
    idealLabel: '~2 toques por segundo',
    motionCue: 'Zigue-zague contínuo na superfície',
    tip: 'Ponta da vara baixa e toques curtos de pulso devolvendo 5 cm de folga: a isca desenha um "Z" limpo na flor da água.',
  },
  {
    id: 'popper',
    name: 'Popper (Superfície)',
    targetIntervalMs: 1250,
    toleranceMs: 320,
    idealLabel: '1 estouro a cada ~1,2 s',
    motionCue: 'Estouro de água + pausa curta',
    tip: 'Dê uma puxada seca para levantar bolha e som grave, depois espere um segundo inteiro: o ataque explode quase sempre na pausa.',
  },
  {
    id: 'twitch',
    name: 'Meia-Água (Twitch / Suspending)',
    targetIntervalMs: 900,
    toleranceMs: 260,
    idealLabel: 'Toque firme a cada ~0,9 s',
    motionCue: 'Errática + suspensão (presa atordoada)',
    tip: 'Alterne toques secos com paradas de inércia para a isca suspender neutra diante do predador em águas frias.',
  },
  {
    id: 'slow-jig',
    name: 'Slow Pitch Jig',
    targetIntervalMs: 1550,
    toleranceMs: 380,
    idealLabel: '1 volta lenta a cada ~1,5 s',
    motionCue: 'Subida suave + queda em folha morta',
    tip: 'Carregue o blank parabólico e devolva a folga para o metal jig girar 90° na horizontal: 80% dos ataques ocorrem na queda.',
  },
];

export function evaluateCadenceTap(
  profile: LureCadenceProfile,
  intervalMs: number
): { status: 'ideal' | 'fast' | 'slow'; label: string } {
  if (intervalMs <= 0) {
    return { status: 'ideal', label: 'Primeiro toque registrado. Mantenha a cadência!' };
  }
  const diff = intervalMs - profile.targetIntervalMs;
  if (Math.abs(diff) <= profile.toleranceMs) {
    return {
      status: 'ideal',
      label: `Cadência precisa (${(intervalMs / 1000).toFixed(2)} s) · ${profile.motionCue}`,
    };
  }
  if (diff < 0) {
    return {
      status: 'fast',
      label: `Acima do compasso (${(intervalMs / 1000).toFixed(2)} s) · Devolva a folga entre os toques`,
    };
  }
  return {
    status: 'slow',
    label: `Pausa longa demais (${(intervalMs / 1000).toFixed(2)} s) · Encurte ligeiramente o intervalo`,
  };
}
