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
    blurb: 'Emblema máximo das águas azuis e do recorde mundial brasileiro de Vitória.',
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
    blurb: 'Símbolo das bacias sul-americanas, dos saltos acrobáticos e da conservação fluvial.',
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
    blurb: 'Referência de leitura fina de maré, arremesso técnico e respeito aos berçários costeiros.',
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
    biomeLabel: 'Horizonte Brasil',
    insigniaTitle: 'Bússola de Campo',
    accentHex: '#1A5FA8',
    tintHex: '#E8F2FC',
    motto: 'Primeiro kit e mapa das 5 modalidades',
  },
  {
    chapterId: 'cap-02',
    stampCode: 'INS-02',
    biomeLabel: 'Oficina de Tralha',
    insigniaTitle: 'Nó & Engrenagem',
    accentHex: '#1F8A8C',
    tintHex: '#E6F5F8',
    motto: 'Blank, freio e 4 nós essenciais',
  },
  {
    chapterId: 'cap-clima',
    stampCode: 'INS-03',
    biomeLabel: 'Rios & Praias',
    insigniaTitle: 'Rosa das Marés',
    accentHex: '#2D7D54',
    tintHex: '#E6F4EA',
    motto: 'Leitura de água, lua e frentes frias',
  },
  {
    chapterId: 'cap-03',
    stampCode: 'INS-04',
    biomeLabel: 'Águas Azuis',
    insigniaTitle: 'Esteira Oceânica',
    accentHex: '#1A5FA8',
    tintHex: '#E5F0FA',
    motto: 'Iscas, corrico e eletrônica de bordo',
  },
  {
    chapterId: 'cap-04',
    stampCode: 'INS-05',
    biomeLabel: 'Santuário Vivo',
    insigniaTitle: 'Círculo da Soltura',
    accentHex: '#2D7D54',
    tintHex: '#E4F4ED',
    motto: 'Circle hook 0° e manejo sem barotrauma',
  },
  {
    chapterId: 'cap-05',
    stampCode: 'INS-06',
    biomeLabel: 'Ética & Lei',
    insigniaTitle: 'Pavilhão IGFA',
    accentHex: '#B37424',
    tintHex: '#FDF4E3',
    motto: 'Bandeiras, piracema e normas 2026',
  },
  {
    chapterId: 'cap-06',
    stampCode: 'INS-07',
    biomeLabel: 'Cais & Segurança',
    insigniaTitle: 'Âncora do Cais',
    accentHex: '#243442',
    tintHex: '#EBF1F6',
    motto: 'Manutenção pós-mar e cultura de convés',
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
    tip: 'Ponta da vara baixa e toques curtos de pulso em ritmo constante: a isca desenha um "Z" limpo na flor da água.',
  },
  {
    id: 'popper',
    name: 'Popper (Superfície)',
    targetIntervalMs: 1250,
    toleranceMs: 320,
    idealLabel: '1 estouro a cada ~1,2 s',
    motionCue: 'Estouro de água + pausa curta',
    tip: 'Dê uma puxada seca para levantar bolha e som grave, depois espere um segundo inteiro: o ataque quase sempre acontece na pausa.',
  },
  {
    id: 'twitch',
    name: 'Meia-Água (Twitch)',
    targetIntervalMs: 900,
    toleranceMs: 260,
    idealLabel: 'Toque firme a cada ~0,9 s',
    motionCue: 'Errática + suspensão (peixe ferido)',
    tip: 'Alterne toques secos com breves paradas para a isca suspender imóvel diante do predador em águas frias.',
  },
  {
    id: 'slow-jig',
    name: 'Slow Pitch Jig',
    targetIntervalMs: 1550,
    toleranceMs: 380,
    idealLabel: '1 volta lenta a cada ~1,5 s',
    motionCue: 'Subida suave + queda em folha morta',
    tip: 'Trabalhe a vara levantando suave e deixando o metal jig planar de lado na descida, quando 80% das batidas ocorrem.',
  },
];

export function evaluateCadenceTap(
  profile: LureCadenceProfile,
  intervalMs: number
): { status: 'ideal' | 'fast' | 'slow'; label: string } {
  if (intervalMs <= 0) {
    return { status: 'ideal', label: 'Primeiro toque registrado. Continue no ritmo!' };
  }
  const diff = intervalMs - profile.targetIntervalMs;
  if (Math.abs(diff) <= profile.toleranceMs) {
    return {
      status: 'ideal',
      label: `Ritmo certeiro (${(intervalMs / 1000).toFixed(2)} s) · ${profile.motionCue}`,
    };
  }
  if (diff < 0) {
    return {
      status: 'fast',
      label: `Um pouco rápido (${(intervalMs / 1000).toFixed(2)} s) · Respire mais entre os toques`,
    };
  }
  return {
    status: 'slow',
    label: `Um pouco lento (${(intervalMs / 1000).toFixed(2)} s) · Encurte ligeiramente a pausa`,
  };
}
