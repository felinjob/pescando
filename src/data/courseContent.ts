import type { QuizQuestion } from '../lib/courseProgress';
import type { RodActionId } from '../lib/fishingMath';
// Família A — 7 Capas de Capítulo (Aquarela Editorial + Tinta Nanquim Ardósia)
import coverCap01 from '../assets/images/art_cover_cap01_1795689122972.jpg';
import coverCap02 from '../assets/images/art_cover_cap02_1795689125755.jpg';
import coverCap03 from '../assets/images/art_cover_cap03_1795689130500.jpg';
import coverCap04 from '../assets/images/art_cover_cap04_1795689133816.jpg';
import coverCap05 from '../assets/images/art_cover_cap05_1795689136373.jpg';
import coverCap06 from '../assets/images/art_cover_cap06_1795689135738.jpg';
import coverCap07 from '../assets/images/art_cover_cap07_1795689162296.jpg';

// Família C — Pranchas dos Laboratórios Interativos
import labRodsPlate from '../assets/images/art_lab_rods_1795689326298.jpg';
import labReelPlate from '../assets/images/art_lab_reel_1795689329310.jpg';
import labWaterReadingPlate from '../assets/images/art_lab_water_reading_1795689335213.jpg';
import labOceanTrollingPlate from '../assets/images/art_lab_trolling_spread_1795689336018.jpg';
import labFishHeadHooksPlate from '../assets/images/art_lab_fish_head_hooks_1795689332201.jpg';

// Família B — 14 Ilustrações Editoriais de Meio de Texto (2 por capítulo)
import fig01Sayonara from '../assets/images/art_fig_01_sayonara_1795689422752.jpg';
import fig01ReelsCompare from '../assets/images/art_fig_01_reels_compare_1795689590224.jpg';
import fig02EmptySpool from '../assets/images/art_fig_02_empty_spool_1795689486654.jpg';
import fig02FluoroOptics from '../assets/images/art_fig_02_fluoro_optics_1795689593169.jpg';
import fig03LightDepth from '../assets/images/art_fig_03_light_depth_1795689426964.jpg';
import fig03BirdsBalseiro from '../assets/images/art_fig_03_birds_balseiro_1795689593938.jpg';
import fig04LureLayers from '../assets/images/art_fig_04_lure_layers_1795689429091.jpg';
import fig04SlowPitch from '../assets/images/art_fig_04_slow_pitch_1795689599595.jpg';
import fig05ReviveForward from '../assets/images/art_fig_05_revive_forward_1795689435034.jpg';
import fig05DescenderBoyle from '../assets/images/art_fig_05_descender_boyle_1795689603322.jpg';
import fig06OfficialRelease from '../assets/images/art_fig_06_official_release_1795689438639.jpg';
import fig06CoastalSanctuary from '../assets/images/art_fig_06_coastal_sanctuary_1795689606747.jpg';
import fig07PostSeaRinse from '../assets/images/art_fig_07_post_sea_rinse_1795689449041.jpg';
import fig07DeckEtiquette from '../assets/images/art_fig_07_deck_etiquette_1795689616227.jpg';

export const PLATES = {
  coverCap01,
  coverCap02,
  coverCap03,
  coverCap04,
  coverCap05,
  coverCap06,
  coverCap07,
  rodsAnatomy: labRodsPlate,
  reelCutaway: labReelPlate,
  waterReading: labWaterReadingPlate,
  oceanTrolling: labOceanTrollingPlate,
  fishHeadHooks: labFishHeadHooksPlate,
  fig01Sayonara,
  fig01ReelsCompare,
  fig02EmptySpool,
  fig02FluoroOptics,
  fig03LightDepth,
  fig03BirdsBalseiro,
  fig04LureLayers,
  fig04SlowPitch,
  fig05ReviveForward,
  fig05DescenderBoyle,
  fig06OfficialRelease,
  fig06CoastalSanctuary,
  fig07PostSeaRinse,
  fig07DeckEtiquette,
} as const;

export interface CourseChapter {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  summary: string;
  readingMinutes: number;
  plateImage: string;
  plateCaption: string;
  interactiveToolsLabel: string;
  learningObjectives: string[];
  studyKeyPoints: string[];
  curiosities: Array<{
    title: string;
    text: string;
  }>;
  chapterSummary: string[];
  sections: Array<{
    id: string;
    heading: string;
    lead: string;
    body: string[];
    bullets?: Array<{
      lead: string;
      text: string;
    }>;
    callout?: {
      label: string;
      text: string;
    };
    inlineFigure?: {
      src: string;
      alt: string;
      caption: string;
      tag?: string;
    };
  }>;
  quiz: QuizQuestion[];
}

export interface WorldRecordItem {
  species: string;
  scientific: string;
  weight: string;
  imperial: string;
  angler: string;
  location: string;
  note: string;
}

export const WORLD_RECORDS: WorldRecordItem[] = [
  {
    species: 'Marlin-Azul do Atlântico',
    scientific: 'Makaira nigricans',
    weight: '636,0 kg',
    imperial: '1.402 lb 2 oz',
    angler: 'Paulo Amorim',
    location: 'Vitória (ES) · 29/02/1992',
    note: 'Capturado no talude capixaba, este "Grander" permanece como recorde mundial absoluto All-Tackle da IGFA há mais de três décadas.',
  },
  {
    species: 'Marlin-Branco',
    scientific: 'Kajikia albida',
    weight: '82,5 kg',
    imperial: '181 lb 14 oz',
    angler: 'Evandro Coser',
    location: 'Vitória (ES) · 08/12/1979',
    note: 'Marca histórica registrada em águas brasileiras. Atualmente a espécie opera sob pesque-e-solte obrigatório em todo o país (IN SEAP 12/2005).',
  },
  {
    species: 'Namorado',
    scientific: 'Pseudopercis numida',
    weight: '20,2 kg',
    imperial: '44 lb 8 oz',
    angler: 'Eduardo Baumeier',
    location: 'Cabo Frio (RJ) · 1998',
    note: 'Exemplar de parcéis profundos (60 a 150 m) da costa fluminense. Espécie demersal que exige descompressor em devoluções.',
  },
];

export const FIVE_MODALITIES = [
  {
    name: 'Pesqueiros, Rios e Represas (Água Doce)',
    depth: '1 a 15 m (Lagos, várzeas e corredeiras)',
    targets: 'Tucunaré, Dourado, Trairão, Tambaqui, Pintado, Pirarucu',
    tackle: 'Conjunto versátil 12 a 20 lb (molinete 2500 ou carretilha perfil baixo), linha PE 1.5 a 2.5 e líder fluorocarbono.',
    beginnerNote: 'É a porta de entrada mais amigável: água calma, acesso simples e resposta rápida para treinar arremesso e trabalho de isca.',
  },
  {
    name: 'Estuário, Mangue e Costão',
    depth: '1 a 25 m (Canais de maré e pedrais)',
    targets: 'Robalo-Flecha, Robalo-Peva, Anchova, Xaréu, Tarpon',
    tackle: 'Varas rápidas de 12 a 20 lb, multifilamento fino PE 0.8 a 2.0 e jigheads ou plugs suspending.',
    beginnerNote: 'Ensina a ler maré, vento e estruturas. Exige sensibilidade de ponta e calçado aderente em pedras úmidas.',
  },
  {
    name: 'Pesca de Praia (Surfcasting)',
    depth: '1º ao 3º canal da arrebentação',
    targets: 'Pampo, Betara, Corvina, Papa-Terra, Robalo',
    tackle: 'Varas longas de 3,90 a 4,50 m, molinete long-cast e shock leader cônico (10 lb por onça de chumbo).',
    beginnerNote: 'Ótima escola de observação: antes de jogar a linha, observe onde as ondas quebram para encontrar canaletas e sangradouros.',
  },
  {
    name: 'Vertical Jigging (Speed e Slow Pitch)',
    depth: '35 a 180 m (Parcéis, lajes e naufrágios)',
    targets: 'Olho-de-Boi, Olhete, Garoupa, Badejo, Xaréu',
    tackle: 'Varas parabólicas de carbono, multifilamento PE 1.5 a 4.0 e metal jigs de 80 a 300 g (cerca de 1 g por pé de fundo).',
    beginnerNote: 'Modalidade técnica em águas profundas. Requer descompressor a bordo para devolver peixes de fundo com segurança.',
  },
  {
    name: 'Pesca Oceânica e Fly Fishing',
    depth: 'Talude (80 a 1.500 m) ou águas rasas no Fly',
    targets: 'Marlin-Azul, Marlin-Branco, Sailfish, Atum, Wahoo · Fly (#3 a #12)',
    tackle: 'Offshore: carretilhas 2-speed 30W a 80W e spread a 7 a 9 nós. Fly: linha com peso próprio e ferrada strip-set.',
    beginnerNote: 'Dois extremos muito técnicos do esporte: o trabalho coordenado das lanchas no azul e a precisão artesanal da mosca.',
  },
];

export const BEGINNER_KIT_PROFILES = [
  {
    id: 'primeiro-kit',
    label: 'Quero meu primeiro kit versátil',
    reelType: 'Molinete tamanho 2500 ou 3000 (drag 6 a 9 kg)',
    rodSpec: 'Vara 6\'0" a 6\'6" (1,83 a 1,98 m) · Potência Média (12 a 17 lb ou 10 a 20 lb) · Ação Rápida',
    lineSpec: 'Multifilamento 4X ou 8X de 20 lb (PE 1.5, cerca de 0,20 mm) + 1,5 m de líder fluorocarbono 0,35 a 0,40 mm',
    whyItWorks:
      'O molinete arremessa iscas leves sem embaraçar contra o vento e resolve quase todas as pescarias brasileiras, de pesqueiros e represas até canais de mangue e costão leve.',
    avoidTrap:
      'Evite kits genéricos de supermercado com vara de fibra pesada e 15 rolamentos anunciados na embalagem. Quatro rolamentos blindados de marca reconhecida (Shimano, Daiwa, Marine Sports, Penn) entregam muito mais durabilidade.',
  },
  {
    id: 'carretilha-artificiais',
    label: 'Quero pescar com iscas artificiais (Tucunaré / Robalo)',
    reelType: 'Carretilha perfil baixo · Relação 7.1:1 ou 8.1:1 · Freio magnético ou centrífugo',
    rodSpec: 'Vara 5\'8" a 6\'3" · Potência Média (14 a 17 lb ou 17 a 20 lb) · Ação Rápida',
    lineSpec: 'Multifilamento 8X de 30 lb (PE 2.0 a 2.5) + líder fluorocarbono 0,40 a 0,47 mm (nó FG ou Alberto)',
    whyItWorks:
      'Para realizar centenas de arremessos precisos junto a galhadas e margens, a carretilha perfil baixo permite controlar a queda da isca com o polegar. Comece com freio magnético em 70% e tensão do eixo ajustada para a isca descer devagar.',
    avoidTrap:
      'Evite começar treinando com iscas muito leves de 5 g. Inicie com plugs ou zaras de 12 a 18 g em local aberto até ganhar sensibilidade no polegar.',
  },
  {
    id: 'praia-costeira',
    label: 'Quero pescar na praia ou costão',
    reelType: 'Molinete tamanho 4000 (costão) ou 6000 a 8000 Long-Cast (praia)',
    rodSpec: 'Costão: 7\'0" a 8\'0" (15 a 30 lb) · Praia: 3,90 a 4,20 m (casting 100 a 200 g)',
    lineSpec: 'Multi PE 1.2 a 1.5 (praia) com shock leader cônico 0,23 a 0,57 mm · Costão: PE 2.0 a 3.0 + fluoro 0,50 mm',
    whyItWorks:
      'Na praia, o alcance além da arrebentação vem da alavanca da vara longa combinada com linha principal fina e arranque (shock leader) resistente ao peso da chumbada.',
    avoidTrap:
      'Em costão rochoso, nunca dê as costas para o mar e jamais pise em pedra preta úmida com chinelo liso, pois séries de ondas maiores sobem além da linha habitual.',
  },
  {
    id: 'embarcado-mar',
    label: 'Vou embarcar pela primeira vez no mar',
    reelType: 'Molinete 5000 a 6000 SW (vedado) ou Carretilha perfil redondo / Lever Drag 20 a 50 lb',
    rodSpec: 'Vara 6\'0" a 6\'6" (20 a 50 lb para jig/isca natural) ou stand-up 5\'6" a 6\'0" (offshore)',
    lineSpec: 'Multi PE 3.0 a 5.0 para vertical/costeira · Monofilamento IGFA 30 a 50 lb sobre backing hollow core para corrico',
    whyItWorks:
      'Embarcado, o equipamento enfrenta sal, tração vertical e corridas longas. Boas vedações no freio, passadores cerâmicos e empunhadura firme importam mais que peso mínimo.',
    avoidTrap:
      'Antes de comprar tralha oceânica pesada, pergunte ao comandante o que o barco já oferece a bordo. Em lanchas oceânicas, os conjuntos de corrico costumam ser padronizados pela tripulação.',
  },
];

export interface HotspotSpec {
  id: string;
  label: string;
  xPct: number;
  yPct: number;
  title: string;
  detail: string;
  metric: string;
}

export const ROD_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'extra-fast-arc',
    label: 'Ação Extra-Rápida',
    xPct: 38,
    yPct: 12,
    title: 'Curva Extra-Rápida (Terço Superior)',
    detail:
      'Apenas os últimos 20% a 25% da ponteira dobram. Você percebe toques sutis no camarão soft e aplica ferradas imediatas, mas levantar a vara acima de 65° (high-sticking) concentra o esforço na ponta e pode quebrá-la.',
    metric: 'Flexão: 25% ponta · Alta sensibilidade tátil',
  },
  {
    id: 'parabolic-arc',
    label: 'Ação Lenta / Parabólica',
    xPct: 45,
    yPct: 58,
    title: 'Curva Parabólica (Slow Pitch e Linhas Finas)',
    detail:
      'A flexão percorre quase todo o blank até perto do cabo. Funciona como um amortecedor contínuo contra cabeçadas bruscas, protege linhas finas PE 1.0 a 2.0 e faz o metal jig trabalhar de forma suave no fundo.',
    metric: 'Flexão: 80% do blank · Máximo amortecimento',
  },
  {
    id: 'carbon-blank',
    label: 'Blank Carbono Trançado',
    xPct: 83,
    yPct: 20,
    title: 'O Mito do IM12 frente ao Carbono 24T, 30T e 40T',
    detail:
      'A sigla IM (IM6, IM7, IM8) é uma nomenclatura comercial da fabricante Hexcel, e o termo "IM12" costuma ser apenas recurso de venda. O desempenho real depende do módulo do carbono em toneladas (24T tolera melhor impactos; 30T e 40T são mais leves e reativos) e da trama cruzada contra torção.',
    metric: '24T resistente · 30T e 40T leves e sensíveis',
  },
  {
    id: 'fuji-guide',
    label: 'Passador Fuji Cerâmico',
    xPct: 83,
    yPct: 50,
    title: 'Passadores Fuji (Alconite, SiC e Torzite)',
    detail:
      'Durante arrancadas em alta velocidade, o atrito do multifilamento gera calor nos anéis. Cerâmicas de qualidade (Alconite no custo-benefício; SiC e Torzite no alto desempenho) dissipam esse calor sem formar ranhuras, enquanto armações K-Frame inclinadas ajudam a desfazer laçadas.',
    metric: 'Dissipação térmica · Proteção contra cortes na linha',
  },
  {
    id: 'reel-seat',
    label: 'Reel Seat e Cabo',
    xPct: 83,
    yPct: 80,
    title: 'Reel Seat, Cabos Retos e Bent Butt',
    detail:
      'Nas varas de arremesso, o reel seat exposto transmite a vibração da linha direto para os dedos. No mar aberto, varas stand-up trazem o encaixe em cruz (gimbal) na base para o cinto de combate, enquanto cabos curvos (bent butt) baixam o centro de gravidade na cadeira ou na borda.',
    metric: 'Transmissão tátil · Alavanca estável no combate',
  },
];

export const ROD_ACTIONS_DATA: Array<{
  id: RodActionId;
  name: string;
  flexLabel: string;
  bestFor: string;
  caution: string;
}> = [
  {
    id: 'extra-fast',
    name: 'Extra-Rápida',
    flexLabel: 'Dobra apenas no 1/4 superior',
    bestFor: 'Jighead, camarão soft no mangue e ferrada direta em peixes de boca dura.',
    caution: 'Quebra com facilidade no high-sticking (>65°) e pode abrir garateias finas com freio travado.',
  },
  {
    id: 'fast',
    name: 'Rápida',
    flexLabel: 'Dobra no 1/3 superior',
    bestFor: 'Versátil para zaras, sticks, plugs de meia-água, tucunaré e robalo.',
    caution: 'Mantenha o drag calibrado entre 25% e 30% para não rasgar bocas delicadas.',
  },
  {
    id: 'moderate',
    name: 'Moderada',
    flexLabel: 'Dobra até metade do blank',
    bestFor: 'Crankbaits, hélices, iscas com várias garateias e corrico oceânico.',
    caution: 'Menor rapidez de resposta em fisgadas muito longas com monofilamento elástico.',
  },
  {
    id: 'slow',
    name: 'Lenta (Parabólica)',
    flexLabel: 'Dobra progressivamente até o cabo',
    bestFor: 'Slow Pitch Jigging, ultralight e combates prolongados com linhas finas.',
    caution: 'Não indicada para arrancar peixes grandes de dentro de galhadas fechadas.',
  },
];

export const REEL_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'lever-drag',
    label: 'Alavanca de Freio',
    xPct: 49,
    yPct: 26,
    title: 'Alavanca Lever Drag (Free, Strike e Full)',
    detail:
      'Você calibra o ponto de Strike ainda no cais com uma balança entre 25% e 33% da resistência da linha. Em corridas longas de mais de 200 metros, basta recuar um pouco a alavanca para compensar o esvaziamento da bobina.',
    metric: 'Strike: 30% da classe IGFA',
  },
  {
    id: 'planetary-gears',
    label: 'Engrenagens 2-Speed',
    xPct: 25,
    yPct: 57,
    title: 'Câmbio de 2 Velocidades e a Quantidade de Rolamentos',
    detail:
      'A marcha alta (ex.: 4.5:1) recolhe folga rapidamente quando o peixe nada em direção ao barco; a marcha baixa (1.7:1) entrega torque alto para erguer atuns e peixes de fundo. Desconfie de equipamentos baratos anunciando 15 rolamentos: precisão do chassi e aço inox de boa liga pesam muito mais.',
    metric: 'Alta: velocidade · Baixa: torque de tração',
  },
  {
    id: 'spool-layers',
    label: 'Carretel e Camadas',
    xPct: 48,
    yPct: 62,
    title: 'Empilhamento em 4 Camadas e Freios de Arremesso',
    detail:
      'No alto-mar, o carretel recebe Backing (Hollow Core), Top Shot de nylon, Linha Dupla (Bimini) e Wind-On Leader. Nas carretilhas de arremesso, o controle contra cabeleiras pode ser Centrífugo (buchas mecânicas para longas distâncias), Magnético (prático no vento) ou DC (controle digital eletrônico).',
    metric: 'Bobina a 50% dobra a tensão efetiva',
  },
  {
    id: 'carbon-drag',
    label: 'Discos de Carbono',
    xPct: 65,
    yPct: 58,
    title: 'Discos de Freio em Carbono (HT-100 / Carbontex)',
    detail:
      'Resistem ao aquecimento das corridas longas mantendo saída lisa de linha sem solavancos (stick-slip). Ao encerrar a pescaria, solte sempre a alavanca ou estrela para a posição mínima para evitar deformar as arruelas de pressão.',
    metric: 'Saída progressiva sem trancos',
  },
];

export const SPOOL_LAYERS = [
  {
    id: 'backing',
    order: '01',
    name: 'Backing (Multifilamento Hollow Core)',
    spec: '400 a 600 yd · 30 a 80 lb · Base do carretel',
    color: '#5F6368',
    detail:
      'Reserva estratégica de linha fina que dura várias temporadas. Para evitar o deslizamento no eixo (arbor slip), nunca enrole multifilamento direto no metal liso: faça antes 10 a 15 voltas de nylon ou use fita apropriada.',
  },
  {
    id: 'topshot',
    order: '02',
    name: 'Top Shot (Monofilamento IGFA)',
    spec: '100 a 200 yd · Elasticidade de amortecimento',
    color: '#1A73E8',
    detail:
      'Entra encamisado dentro do hollow core sem criar nó saliente. Oferece cerca de 15% a 20% de elasticidade para absorver o impacto inicial do ataque e permite substituir apenas os metros finais desgastados pelo sol.',
  },
  {
    id: 'double',
    order: '03',
    name: 'Linha Dupla (Bimini Twist)',
    spec: 'Até 3,05 m (com Wind-On de 9,14 m) · 98% a 100% retenção',
    color: '#1F1F1F',
    detail:
      'De 20 a 30 torções que dobram a própria linha principal para resistir ao esforço final próximo ao barco. Nas classes salgadas acima de 20 lb, a soma de Linha Dupla e Líder não pode passar de 12,19 m (40 pés).',
  },
  {
    id: 'windon',
    order: '04',
    name: 'Wind-On Leader (Sistema Peter Wright)',
    spec: '7 a 9 m · Conexão loop-to-loop · Passa nos passadores',
    color: '#188038',
    detail:
      'Popularizado pelo capitão australiano Peter Wright, o líder grosso vai inserido em uma luva de Dacron que entra suavemente na carretilha, evitando a manobra arriscada de enrolar metros de líder na mão junto à popa.',
  },
] as const;

export const LINE_COMPARISON = [
  {
    material: 'Multifilamento (PE / Braid)',
    refraction: 'Opaco',
    density: '0,97 g/cm³ (Flutua)',
    stretch: 'Menor que 3% (Quase zero)',
    waterAbs: '0% (Não encharca)',
    role: 'Linha principal moderna: diâmetro reduzido, maior alcance de arremesso e leitura imediata de toques.',
  },
  {
    material: 'Fluorocarbono (PVDF)',
    refraction: '1,42 (Água = 1,33)',
    density: '1,78 g/cm³ (Afunda)',
    stretch: '12% a 15%',
    waterAbs: '0%',
    role: 'Excelente opção para líderes: baixa visibilidade em água clara e alta resistência à abrasão em pedras e estruturas.',
  },
  {
    material: 'Monofilamento (Nylon)',
    refraction: '1,52 (Mais visível)',
    density: '1,14 g/cm³ (Afunda devagar)',
    stretch: '20% a 30%',
    waterAbs: 'Até 10% (Reduz resistência)',
    role: 'Bom amortecedor para iscas de superfície, top shots oceânicos e pescarias de espera.',
  },
];

export const KNOT_RETENTION_DATA = [
  { name: 'Nó FG (Multi para Líder)', retention: 99, verdict: 'Fino, desliza pelos passadores sem bater e mantém 98% a 100% da resistência.' },
  { name: 'Nó Palomar (Anzol / Snap)', retention: 98, verdict: 'Rápido de executar e muito seguro em multifilamento e monofilamento.' },
  { name: 'Nó Alberto (Multi para Líder)', retention: 95, verdict: 'Ótima alternativa ao FG em barcos balançando por ser mais rápido de atar.' },
  { name: 'Nó Uni / Uni-to-Uni', retention: 90, verdict: 'Versátil (88% a 92%), útil para emendas rápidas e amarração de iscas.' },
  { name: 'Clinch em Multifilamento', retention: 75, verdict: 'Escorrega em linhas trançadas lisas e deve ser evitado com multifilamento.' },
];

export const REEL_50W_DUEL = [
  {
    model: 'Shimano Tiagra 50W LRS',
    strength: 'Referência clássica dos iate clubes pela suavidade do freio, robustez do chassi dourado e liquidez de revenda.',
    tradeoff: 'Peso mais elevado em brigas stand-up prolongadas.',
  },
  {
    model: 'Penn International 50VISW',
    strength: 'Construção em alumínio usinado, ajuste escalonado Versa-Drag e manutenção descomplicada.',
    tradeoff: 'Ergonomia mais rígida voltada a pegada firme.',
  },
  {
    model: 'Okuma Makaira 50WII',
    strength: 'Alta capacidade de freio (Dual Force Drag) e engrenagens helicoidais de recolhimento macio.',
    tradeoff: 'Peças de reposição menos comuns em marinas menores do Brasil.',
  },
];

export const TROLLING_POSITIONS: HotspotSpec[] = [
  {
    id: 'teaser-dredge',
    label: 'Teasers / Dredge',
    xPct: 50,
    yPct: 48,
    title: 'Teasers e Dredges (Cardume Sem Anzol)',
    detail:
      'Trabalham logo atrás das hélices simulando um cardume em fuga. Quando um marlin ou sailfish sobe atrás do chamariz, o marinheiro recolhe o teaser e apresenta a isca armada com circle hook (Bait-and-Switch).',
    metric: '1ª e 2ª onda · Sem anzol · Atração visual',
  },
  {
    id: 'short-corner',
    label: 'Short Corner',
    xPct: 38,
    yPct: 63,
    title: 'Short Corner (Borda Curta, 2ª Onda)',
    detail:
      'Isca pesada de cabeça chanfrada (slant head) que cria rastro denso de bolhas na espuma da segunda onda. Posição frequente para ataques de Marlin-Azul de grande porte.',
    metric: 'Distância: 15 a 20 m · Vara 50 a 80 lb',
  },
  {
    id: 'long-corner',
    label: 'Long Corner',
    xPct: 62,
    yPct: 64,
    title: 'Long Corner (Borda Longa, 3ª Onda)',
    detail:
      'Trabalha uma onda atrás do Short Corner, normalmente com isca plunger ou pusher alternando o ritmo na espuma para cobrir ambos os lados da esteira.',
    metric: 'Distância: 25 a 30 m · Zona de transição',
  },
  {
    id: 'short-rigger',
    label: 'Short Rigger',
    xPct: 16,
    yPct: 67,
    title: 'Short Rigger (Fronteira Espuma/Azul, 4ª Onda)',
    detail:
      'Preso ao clipe interno do outrigger, exatamente na divisa entre a espuma branca da esteira e o azul limpo. Uma das posições mais produtivas para peixes de bico e dourados.',
    metric: 'Distância: 25 a 35 m · Fronteira visual',
  },
  {
    id: 'long-rigger',
    label: 'Long Rigger',
    xPct: 85,
    yPct: 67,
    title: 'Long Rigger (Água Azul Limpa, 5ª/6ª Onda)',
    detail:
      'Ponta externa do outrigger. Ideal para apresentação natural de ballyhoo, sempre descongelado em água salgada fria e testado por 10 segundos ao lado do barco para garantir nado reto.',
    metric: 'Distância: 45 a 60 m · Marlin-Branco e Sailfish',
  },
  {
    id: 'shotgun',
    label: 'Shotgun (Centro)',
    xPct: 50,
    yPct: 87,
    title: 'Shotgun (Vara Central, 7ª Onda)',
    detail:
      'Posicionada bem atrás da esteira em água mais serena. Atrai atuns-amarelos ariscos e wahoos que acompanham o barco à distância.',
    metric: 'Distância: 80 a 100 m · Jet head ou Bullet',
  },
];

export const WATER_ZONES = [
  {
    id: 'surface',
    name: 'Superfície e Flor d’Água (0 a 6 m)',
    color: '#188038',
    lightNote: 'As ligações O-H da água absorvem fótons vermelhos cerca de 100 vezes mais rápido que azuis: já entre 4,5 e 6 m o vermelho perde saturação e escurece.',
    species: 'Tucunaré, Robalo, Dourado-do-Mar, Sailfish, Xaréu',
    tactic: 'Zaras, sticks, poppers, hélices e corrico de superfície. Em água clara, prefira tons naturais; em água turva, chartreuse, osso e chocalho (rattlin).',
  },
  {
    id: 'thermocline',
    name: 'Meia-Água e Termoclina (6 a 30 m)',
    color: '#1A73E8',
    lightNote: 'Laranja e amarelo se apagam entre 9 e 14 m; o verde alcança 20 a 24 m. Na termoclina, a queda de temperatura reduz o oxigênio dissolvido de cerca de 8,8 para 7,3 mg/L.',
    species: 'Atum-Amarelo, Anchova, Olho-de-Boi, Tucunaré em água fria',
    tactic: 'Jerkbaits suspending com pausas de 3 a 10 segundos, shads no jighead e speed jigging acompanhando os arcos no sonar.',
  },
  {
    id: 'shelf',
    name: 'Parcéis, Lajes e Quebra do Talude (30 a 180 m)',
    color: '#174EA6',
    lightNote: 'Abaixo de 30 m resta praticamente luz azulada e penumbra. Contraste de silhueta, brilho UV, acabamento glow e vibração na linha lateral assumem papel principal.',
    species: 'Garoupa, Badejo, Namorado, Olho-de-Boi, Pargo',
    tactic: 'Slow Pitch Jigging (cerca de 1 g por pé de fundo, ou 3,3 g/m). Qualquer soltura exige descompressor para reverter barotrauma.',
  },
  {
    id: 'pelagic-drop',
    name: 'Talude e Ressurgência (43 a 55 MN, acima de 200 m)',
    color: '#202124',
    lightNote: 'Em Cabo Frio (RJ), o vento Nordeste afasta a água superficial quente e traz água profunda fria (próxima de 14 °C) rica em nutrientes, formando cadeias alimentares intensas.',
    species: 'Marlin-Azul, Marlin-Branco, Espadarte, Atuns oceânicos',
    tactic: 'Cruze mapas de temperatura superficial (SST), bordas de corrente e comportamento das aves: Trinta-réis (1 m), Atobás (mergulho de 20 m) e Fragatas (sobrevoam dourados e bicos).',
  },
];

export const BOAT_ELECTRONICS_DATA = [
  {
    id: 'vhf',
    title: 'Rádio VHF Marítimo',
    subtitle: 'Canais 16, 68, 69, 70 e 72 · Modo U',
    points: [
      'Canal 16 (156,8 MHz): reservado para emergência (Mayday), urgência (Pan-Pan), segurança (Sécurité) e chamada inicial. Evite conversas longas nele.',
      'Canal 72: comunicação barco-a-barco durante a pescaria. Canais 68 e 69: marinas e clubes náuticos. Canal 70: exclusivo para alerta digital DSC com código MMSI de 9 dígitos.',
      'No Brasil, opere o rádio no modo Americano (U) e ajuste o Squelch exatamente no ponto em que o ruído de fundo desaparece.',
    ],
  },
  {
    id: 'sonar',
    title: 'Sonar CHIRP e Omni 360°',
    subtitle: 'Separação de alvos e leitura do talude',
    points: [
      'High CHIRP (130 a 250 kHz): alta definição para identificar cardumes de isca e peixes próximos a lajes em águas rasas e médias.',
      'Low CHIRP (28 a 75 kHz): ondas mais longas que atingem grandes profundidades (até cerca de 760 m em transdutores de 1 kW) para mapear o talude.',
      'Omni Sonar 360° (ex.: Furuno CSH8L): acompanha marlins a centenas de metros ao redor do casco. No OWC 2026, torneios passaram a premiar com pontos extras quem pesca sem esse recurso.',
    ],
  },
  {
    id: 'radar',
    title: 'Radar em Modo Aves (Bird Mode)',
    subtitle: 'Localizando bandos a milhas de distância',
    points: [
      'Radares de antena aberta (open-array) com Bird Mode detectam bandos de aves marinhas entre 4 e 8 milhas náuticas, chegando a 16 a 20 MN em unidades de alta potência.',
      'Cada ave indica uma profundidade de presa: Trinta-réis beliscam a 1 m da superfície; Atobás mergulham até 20 m; Fragatas acompanham dourados e marlins sem pousar na água.',
    ],
  },
  {
    id: 'hulls',
    title: 'Tipos de Casco e Viveiros',
    subtitle: 'Sportfisher, Center Console e Walkaround',
    points: [
      'Sportfisher (flybridge): confortável para longas jornadas de corrico oceânico, com ampla praça de popa, cadeira de combate e visibilidade elevada.',
      'Center Console: circulação livre em 360° ao redor do convés, muito eficiente no arremesso de poppers, fly e vertical jigging.',
      'Tuna Tubes (tubos pressurizados com fluxo contínuo de água do mar): mantêm bonitos e cavalinhas oxigenados por horas para isca viva.',
    ],
  },
];

export const CONSERVATION_CHART_DATA = {
  hookGeometry: [
    { label: 'Circle Inline (0°)', mouthPct: 85, gutPct: 2, bleedPct: 4, note: 'A ponta alinhada desliza até girar no canto da boca sem ferir a garganta.' },
    { label: 'Circle Offset (15°)', mouthPct: 52, gutPct: 44, bleedPct: 19, note: 'O desvio lateral expõe a ponta e faz o anzol cravar no esôfago na mesma taxa do Anzol J.' },
    { label: 'Anzol J Comum', mouthPct: 27, gutPct: 44, bleedPct: 26, note: 'Com isca natural, quase metade das capturas resulta em engolimento profundo.' },
  ],
  cookeHandling: [
    { label: 'Anzol sem farpa (amassada)', injuryPct: 6.5, comparison: 'vs. 39,1% com farpa', summary: 'Reduz em 6 vezes o rasgo tecidual e encurta a soltura para poucos segundos.' },
    { label: 'Cortar a linha (engolido)', injuryPct: 0, comparison: 'vs. 40,8% tentando arrancar', summary: 'Se o anzol ficar fundo nas guelras, corte rente à boca em vez de forçar com alicate.' },
    { label: 'Apoio horizontal molhado', injuryPct: 4, comparison: 'vs. 100% no Lip-Gripper vertical', summary: 'Suspender peixes pesados verticalmente pela boca lesiona mandíbula e coluna em 100% dos casos.' },
  ],
};

export const IGFA_CLASS_MATRIX = [
  { cls: '20 lb (10 kg)', maxDouble: '4,57 m (15 ft)', maxLeader: '4,57 m (15 ft)', maxCombined: '6,10 m (20 ft)', strike30: '6 lb (2,7 kg)', typicalUse: 'Sailfish leve, Marlin-Branco técnico, Dourado' },
  { cls: '30 lb (15 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '9 lb (4,1 kg)', typicalUse: 'Marlin-Branco, Sailfish, Atum médio em torneios' },
  { cls: '50 lb (24 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '15 lb (6,8 kg)', typicalUse: 'Classe padrão dos iate clubes brasileiros (Marlin-Azul e Atum)' },
  { cls: '80 lb (37 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '24 lb (10,9 kg)', typicalUse: 'Marlin-Azul acima de 400 kg e Wahoo High-Speed pesado' },
  { cls: '130 lb (60 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '39 lb (17,7 kg)', typicalUse: 'Cadeira de combate para grandes exemplares e Espadarte' },
];

export const TROPHY_FLAGS = [
  {
    id: 'marlin-azul',
    rank: 1,
    name: 'Marlin-Azul (Solto)',
    color: '#174EA6',
    accent: '#FFFFFF',
    rule: 'Topo da adriça (posição 1). Hasteada de cabeça para baixo celebra a soltura viva. Retire as bandeiras até o meio-dia do dia seguinte.',
  },
  {
    id: 'marlin-branco',
    rank: 2,
    name: 'Marlin-Branco (Solto)',
    color: '#1A73E8',
    accent: '#FFFFFF',
    rule: 'Voa logo abaixo do Marlin-Azul. No Brasil, todas as capturas têm soltura obrigatória.',
  },
  {
    id: 'sailfish',
    rank: 3,
    name: 'Sailfish / Agulhão-Vela',
    color: '#188038',
    accent: '#FFFFFF',
    rule: 'Terceira posição na hierarquia de peixes de bico.',
  },
  {
    id: 'atum',
    rank: 4,
    name: 'Atum (Albacora-Laje)',
    color: '#C5221F',
    accent: '#FFFFFF',
    rule: 'Vai abaixo dos peixes de bico e sinaliza grande pelágico.',
  },
  {
    id: 'wahoo',
    rank: 5,
    name: 'Wahoo (Cavala-Impigem)',
    color: '#5F6368',
    accent: '#FFFFFF',
    rule: 'Listras características do velocista capturado em corrico rápido (12 a 16 nós).',
  },
  {
    id: 'dourado',
    rank: 6,
    name: 'Dourado-do-Mar (Mahi-Mahi)',
    color: '#B06000',
    accent: '#FFFFFF',
    rule: 'Tradicional bandeira dourada dos balseiros e águas azuis.',
  },
  {
    id: 'release',
    rank: 7,
    name: 'Flâmula "T" (Tag e Release)',
    color: '#137333',
    accent: '#FFFFFF',
    rule: 'Fica abaixo da bandeira invertida da espécie para indicar marcação científica (tag) antes da devolução.',
  },
];

export const POST_SALTWATER_STEPS = [
  {
    id: 'step-1-drag',
    title: '1. Feche totalmente o freio antes da lavagem',
    detail:
      'Aperte o drag antes de molhar o equipamento. Isso veda o conjunto interno e impede que a água empurre sal para os discos de carbono e rolamentos.',
  },
  {
    id: 'step-2-rinse',
    title: '2. Enxágue com névoa suave de água doce fria (sem jato forte)',
    detail:
      'Use borrifador ou fluxo bem leve sobre passadores, reel seat e carretilha. Nunca mergulhe o equipamento em baldes nem aplique pressão direta sobre vedações MagSealed.',
  },
  {
    id: 'step-3-dry',
    title: '3. Sacuda o excesso e seque à sombra com microfibra',
    detail:
      'Dê atenção especial aos pés dos passadores, onde o sal tende a cristalizar sob o verniz, e deixe secar em local ventilado fora do sol direto.',
  },
  {
    id: 'step-4-no-wd40',
    title: '4. Nunca aplique WD-40 tradicional na carretilha',
    detail:
      'WD-40 age como solvente desengripante: remove a graxa marinha das engrenagens e compromete fluidos magnéticos selados. Utilize apenas óleo sintético específico de pesca.',
  },
  {
    id: 'step-5-release-drag',
    title: '5. Alivie totalmente o freio para guardar',
    detail:
      'Antes de guardar na capa ou suporte, solte a alavanca ou estrela até o mínimo (Free). Armazenar sob pressão deforma os discos de carbono e causa travamentos no próximo uso.',
  },
];

export const BEGINNER_TEN_ERRORS = [
  { error: 'Comprar tralha pesada demais pensando em um peixe gigante', fix: 'Comece com um conjunto equilibrado de 12 a 17 lb ou 14 a 20 lb. Ele arremessa melhor, cansa menos o pulso e atende a maioria das pescarias.' },
  { error: 'Usar nó Clinch simples em linha multifilamento', fix: 'O multifilamento liso escorrega no Clinch (caindo para cerca de 75% da força). Prefira Palomar no anzol e FG ou Alberto no líder.' },
  { error: 'Apertar nó em fluorocarbono a seco', fix: 'O atrito sem umidade aquece o polímero e fragiliza a ponta. Sempre umedeça bem o nó antes de assentar as voltas.' },
  { error: 'Travar o freio no máximo na hora da fisgada', fix: 'Calibre o drag puxando a linha com a mão por volta de 25% a 30% da classe. Quem cansa o peixe é o freio progressivo, não a força do braço.' },
  { error: 'Enrolar multifilamento direto no eixo metálico liso', fix: 'Faça sempre uma cama de 10 a 15 voltas de nylon no eixo para o rolo inteiro não patinar sob tração (arbor slip).' },
  { error: 'Levantar a ponta da vara acima de 65° com o peixe perto', fix: 'O high-sticking concentra toda a força na ponta fina e estoura o blank. Mantenha a vara próxima de 45° e dê um passo para trás.' },
  { error: 'Dar tranco seco usando Circle Hook', fix: 'O anzol circular pede recolhimento contínuo e firme até a ponta girar sozinha no canto da boca, sem fisgada brusca.' },
  { error: 'Recolher a isca artificial rápido demais na água fria', fix: 'Após frentes frias o metabolismo do peixe cai. Trabalhe jerkbaits suspending com pausas longas de 3 a 10 segundos.' },
  { error: 'Pendurar peixe pesado verticalmente pelo alicate de boca', fix: 'Apoie sempre o ventre na horizontal com as mãos molhadas e devolva em menos de 10 segundos fora d’água.' },
  { error: 'Esquecer a Carteira de Pescador Amador e os defesos', fix: 'Emita a licença oficial diretamente pelo Gov.br (desembarcada R$ 20 / embarcada R$ 60) e confira os períodos de piracema.' },
];

export const DECK_ETIQUETTE_RULES = [
  {
    error: 'Levar banana a bordo',
    fix: 'Tradição antiga dos barcos e iate clubes: além do folclore náutico de dar azar na pescaria, a casca deixa o piso liso. Prefira maçã ou uvas.',
  },
  {
    error: 'Subir no barco com sola preta ou chinelo escorregadio',
    fix: 'Use calçado náutico de sola clara (non-marking) que não mancha o gelcoat e garante firmeza no convés molhado.',
  },
  {
    error: 'Aplicar protetor solar em spray no convés',
    fix: 'A névoa oleosa transforma a fibra em pista escorregadia e mancha bancos. Passe protetor em creme antes de embarcar.',
  },
  {
    error: 'Alterar varas ou eletrônicos sem consultar o comandante',
    fix: 'Cada vara montada tem distância e drag calibrados pela tripulação. Pergunte sempre antes de ajustar qualquer controle.',
  },
  {
    error: 'Puxar linha enroscada no fundo dobrando a vara',
    fix: 'Aponte a vara em linha reta para o enrosco, proteja a mão com luva ou pano e puxe diretamente pela linha, preservando o carbono.',
  },
];

export const SMART_PIER_QUESTIONS = [
  'Qual a temperatura da água e onde está passando a linha de água azul hoje?',
  'Vocês estão rodando spread completo de artificiais ou fazendo bait-and-switch com ballyhoo no circle hook?',
  'Em que faixa de profundidade o sonar marcou mais cardumes de isca nesta semana?',
  'Qual padrão de Strike Drag vocês deixam calibrado nas carretilhas 30 lb e 50 lb da embarcação?',
  'Onde devo me posicionar na praça de popa caso aconteça um ataque duplo (double header)?',
  'O barco dispõe de descompressor a bordo e câmera preparada para registrar as solturas?',
];

export interface FishingSeasonBand {
  id: string;
  region: string;
  title: string;
  months: Array<'closed' | 'peak' | 'good' | 'off'>;
  summary: string;
}

export const BRAZIL_FISHING_CALENDAR: FishingSeasonBand[] = [
  {
    id: 'piracema-sudeste',
    region: 'Rios Sudeste / Centro-Oeste / Sul',
    title: 'Piracema (Defeso Nacional de Água Doce)',
    months: ['closed', 'closed', 'good', 'peak', 'good', 'off', 'off', 'good', 'peak', 'peak', 'closed', 'closed'],
    summary:
      'De 1º de novembro a 28 de fevereiro a pesca de espécies nativas em rios fica proibida ou restrita para reprodução. Consulte sempre a portaria vigente da sua bacia.',
  },
  {
    id: 'marlin-es-rj-ba',
    region: 'Alto-Mar (ES · RJ · Sul da Bahia)',
    title: 'Temporada de Peixes de Bico (Marlin e Sailfish)',
    months: ['peak', 'peak', 'good', 'off', 'off', 'off', 'off', 'off', 'good', 'peak', 'peak', 'peak'],
    summary:
      'A corrente quente do Brasil encosta no talude entre outubro e março, trazendo o auge de Marlin-Azul, Marlin-Branco e Sailfish em Vitória, Cabo Frio, Ilhabela e Canavieiras.',
  },
  {
    id: 'amazonia-negro',
    region: 'Bacia Amazônica (Rio Negro)',
    title: 'Temporada de Seca do Tucunaré-Açu',
    months: ['peak', 'peak', 'good', 'off', 'off', 'off', 'off', 'good', 'peak', 'peak', 'peak', 'peak'],
    summary:
      'Com a vazante entre setembro e fevereiro, os peixes saem da floresta alagada para lagoas e praias, concentrando os grandes Tucunarés-Açus na superfície.',
  },
  {
    id: 'robalo-mangue',
    region: 'Litoral Sul / Sudeste (Estuários)',
    title: 'Robalo-Flecha e Robalo-Peva',
    months: ['good', 'good', 'peak', 'peak', 'peak', 'good', 'good', 'good', 'good', 'good', 'closed', 'closed'],
    summary:
      'O outono (março a maio) entrega água mais limpa e boa atividade nos canais de mangue. Fique atento aos defesos estaduais de novembro e dezembro.',
  },
  {
    id: 'anchova-costao',
    region: 'Litoral RJ · SP · SC',
    title: 'Cardumes de Anchova e Olhete (Água Fria)',
    months: ['off', 'off', 'good', 'good', 'peak', 'peak', 'peak', 'peak', 'good', 'off', 'off', 'off'],
    summary:
      'A queda de temperatura entre maio e agosto aproxima grandes cardumes de anchovas e olhetes das ilhas e costões do Sudeste e Sul.',
  },
];

export interface BackpackKit {
  id: string;
  label: string;
  subtitle: string;
  items: string[];
}

export const BACKPACK_CHECKLISTS: BackpackKit[] = [
  {
    id: 'pesqueiro',
    label: 'Pesqueiro / Represa',
    subtitle: 'Dia inteiro com conforto, proteção solar e manejo limpo',
    items: [
      'Carteira de Pescador (para represas públicas) e documento pessoal',
      'Alicate de bico longo para retirar o anzol com rapidez e cortador de linha',
      'Protetor solar FPS 50+, boné, camisa UV e óculos polarizados',
      'Saco próprio para recolher todo lixo e restos de linha cortada',
      'Água mineral (mínimo 2 litros) e pano limpo para secar as mãos',
      'Anzóis com farpa amassada e estojo compacto de iscas ou boias',
    ],
  },
  {
    id: 'mangue-rio',
    label: 'Rio / Mangue / Caiaque',
    subtitle: 'Mobilidade, proteção contra insetos e atenção ao clima',
    items: [
      'Colete salva-vidas homologado (obrigatório em caiaque e barco aberto)',
      'Saco estanque (dry bag) para proteger celular, chaves e documentos',
      'Repelente com icaridina contra borrachudos e pernilongos',
      'Alicate de corte e rolo reserva de fluorocarbono (0,35 a 0,47 mm)',
      'Passaguá (puçá) com malha emborrachada que preserva o muco do peixe',
      'Lanterna de cabeça carregada caso o retorno aconteça ao anoitecer',
    ],
  },
  {
    id: 'praia-costao',
    label: 'Praia e Costão',
    subtitle: 'Areia, maresia constante e leitura segura das ondas',
    items: [
      'Suporte de vara (fincador) para nunca apoiar o molinete na areia',
      'Calçado fechado aderente para costão (evite chinelo liso em pedra úmida)',
      'Chumbadas pirâmide ou garateia, shock leader reserva e tesoura para multi',
      'Tábua pequena, faca e pano para limpar as mãos após iscar camarão ou corrupto',
      'Garrafa de água doce para enxaguar mãos e lentes salgadas',
      'Consulta prévia da tábua de marés e direção do vento antes de sair',
    ],
  },
  {
    id: 'barco-mar',
    label: 'Embarcado (Alto-Mar)',
    subtitle: 'Protocolo de convés, prevenção de enjoo e segurança náutica',
    items: [
      'Tênis náutico de sola clara (non-marking) que não risca nem patina',
      'Protetor solar em creme aplicado antes de embarcar (nunca spray no convés)',
      'Medicação contra enjoo ingerida 1 hora antes da saída, se houver tendência',
      'Corta-vento leve impermeável e óculos polarizados com cordinha flutuante',
      'Lanche leve e isotônico (sem banana a bordo, respeitando a tradição)',
      'Carteira de Pesca Embarcada (Gov.br) salva offline no celular',
    ],
  },
];

export const SAFETY_PROTOCOLS = [
  {
    id: 'hook-skin',
    title: 'Anzol cravado na pele: o que fazer e o que evitar',
    badge: 'Primeiros Socorros',
    summary:
      'Nunca puxe o anzol para trás à força quando a farpa já ultrapassou a pele, pois isso rasga vasos e nervos. Se atingir rosto, olho, articulação ou tendão, imobilize a haste com fita e procure atendimento médico.',
    steps: [
      'Em fisgadas superficiais em área carnosa (dedo, mão ou braço) longe de estruturas sensíveis e sem atendimento imediato, utiliza-se a técnica do fio (string-yank).',
      'Passe uma laçada firme de linha resistente (40 a 50 lb) na curvatura do anzol, pressione o olho do anzol para baixo contra a pele para soltar a farpa e faça um único puxão rápido paralelo à pele no sentido inverso.',
      'Medida preventiva eficaz: amasse a farpa dos anzóis com alicate. Em caso de acidente, o anzol sai sem esforço e sem cirurgia.',
    ],
  },
  {
    id: 'costao-ondas',
    title: 'Segurança em Costão e Tempestades Elétricas',
    badge: 'Campo e Clima',
    summary:
      'Varas de carbono conduzem eletricidade com facilidade, e pedras costeiras concentram boa parte dos acidentes graves na pesca amadora.',
    steps: [
      'Ao ouvir trovões ou notar nuvens de tempestade se formando, abaixe a vara de carbono imediatamente e saia de pontas de pedra, áreas descampadas ou barcos metálicos.',
      'No costão, observe a arrebentação por 5 minutos antes de descer para as rochas: séries periódicas mais fortes sobem acima da linha úmida visível.',
      'Evite pescar sozinho em costões isolados e mantenha sempre o mar no seu campo de visão enquanto troca iscas ou refaz nós.',
    ],
  },
  {
    id: 'sun-dehydration',
    title: 'Insolação, Reflexo UV e Desidratação na Água',
    badge: 'Saúde do Pescador',
    summary:
      'A superfície da água reflete até 30% extras de radiação UV para o rosto e os olhos, fazendo o cansaço térmico surgir antes da sensação de sede.',
    steps: [
      'Use óculos polarizados com filtro UV400: além de proteger os olhos do sol e melhorar a leitura da água, funcionam como proteção física caso uma isca volte rápido na fisgada.',
      'Beba água a cada 30 minutos, inclusive em dias nublados ou com vento fresco.',
      'Reaplique protetor em orelhas, nuca, peito do pé e dorso das mãos, os quatro pontos mais expostos.',
    ],
  },
];

export const COURSE_CHAPTERS: CourseChapter[] = [
  {
    id: 'cap-01',
    number: '01',
    shortTitle: 'Primeiros Passos',
    title: 'Primeiros Passos, Tradição dos Iate Clubes e Recordes Brasileiros',
    subtitle: 'Da história do ICRJ e dos recordes mundiais que colocaram o Brasil no mapa da IGFA até a escolha inteligente do seu primeiro conjunto.',
    summary:
      'Conheça a origem da pesca esportiva brasileira (ICRJ 1934, OWC e os 3 recordes mundiais), domine as 5 modalidades e monte seu primeiro kit sem cair em armadilhas.',
    readingMinutes: 14,
    plateImage: PLATES.coverCap01,
    plateCaption: 'Prancha 1.1: Vinheta em aquarela unindo a tradição das lanchas clássicas na costa brasileira e o primeiro conjunto equilibrado de molinete.',
    interactiveToolsLabel: 'Guia de Primeiro Kit · As 5 Modalidades · Recordes Mundiais IGFA',
    learningObjectives: [
      'Conhecer a história da pesca esportiva no Brasil, do ICRJ (1934) aos pódios mundiais no Offshore World Championship.',
      'Entender os 3 recordes mundiais IGFA em águas brasileiras e a escada dos Billfish Slams.',
      'Escolher um primeiro conjunto equilibrado (molinete vs. carretilha) sem cair em armadilhas de vitrine.',
      'Diferenciar as 5 grandes modalidades praticadas no país, do pesqueiro ao talude oceânico.',
    ],
    studyKeyPoints: [
      'O Departamento de Pesca do ICRJ nasceu em 8 de março de 1934 e organizou em 26/01/1963 o 1º Torneio Anual de Peixes de Bico do Brasil com 18 lanchas.',
      'Recorde mundial absoluto IGFA de Marlin-Azul: 636,0 kg (1.402 lb 2 oz) por Paulo Amorim em Vitória (ES), em 29/02/1992, a bordo da lancha Duda Mares.',
      'O Brasil brilha no mundial OWC (Costa Rica): lancha Cocoroca (ICRJ) campeã mundial em 2024, Antígua 3º lugar em 2023 e Meirmão 6º lugar em 2026 com 51 sailfishes.',
      'Grand Slam = 3 espécies de bico no mesmo dia; Super Grand Slam = 4 no dia; Fantasy = 5; Royal Slam = todas as 9 na vida.',
      'Para começar sem frustração, um molinete 2500/3000 em vara de 6\'0" a 6\'6" (12 a 20 lb) evita cabeleiras e resolve quase toda pescaria brasileira.',
    ],
    curiosities: [
      {
        title: 'O Grander de 636 kg que desafia o mundo há mais de 30 anos',
        text: 'Em 29 de fevereiro de 1992 (um ano bissexto!), a cerca de 40 milhas de Vitória (ES), o pescador Paulo Amorim fisgou a bordo da lancha Duda Mares um Marlin-Azul de 636,0 kg (1.402 lb 2 oz) usando uma isca artificial Mold Craft Super Chugger rosa e branca. O feito permanece até hoje como o recorde mundial absoluto All-Tackle da IGFA, prova viva de que o talude brasileiro joga na primeira divisão do planeta.',
      },
      {
        title: 'Ciência via satélite e pratos servidos no Refettorio Gastromotiva',
        text: 'A pesca de iate clube moderna vai muito além de troféus: em parceria com a Universidade de Stanford (liderada no Brasil pelo biólogo Pedro Castilho), equipes do ICRJ já marcaram marlins com transmissores via satélite que revelaram migrações incríveis entre a Carolina do Norte e o Rio de Janeiro em menos de 12 meses. E nos torneios de peixes comestíveis (como dourado e atum), o pescado é doado a projetos sociais como o Refettorio Gastromotiva.',
      },
      {
        title: 'A pegadinha dos "15 rolamentos" na vitrine',
        text: 'Muitos molinetes baratos estampam 12 ou 15 rolamentos na caixa, mas feitos de aço carbono simples sem vedação que travam na primeira neblina salgada. Quatro ou cinco rolamentos blindados de aço inox em uma marca tradicional entregam recolhimento muito mais suave e duram temporadas inteiras.',
      },
    ],
    chapterSummary: [
      'A pesca esportiva organizada no Brasil tem quase um século de história, puxada pelo eixo Sudeste (ICRJ no Rio, ICES em Vitória e YCI em Ilhabela) e reconhecida mundialmente na IGFA e no OWC.',
      'Os três recordes mundiais All-Tackle em águas brasileiras pertencem a Paulo Amorim (Marlin-Azul, 636 kg), Evandro Coser (Marlin-Branco, 82,5 kg) e Eduardo Baumeier (Namorado, 20,2 kg).',
      'O primeiro kit ideal prioriza leveza e equilíbrio (vara 12 a 20 lb + molinete 2500/3000 + multifilamento 20 lb + líder fluorocarbono), jamais peso exagerado.',
      'Com 7.400 km de costa e a maior bacia de água doce do mundo, o Brasil permite evoluir naturalmente por cinco cenários: água doce, mangue/costão, praia, jigging vertical e alto-mar.',
    ],
    sections: [
      {
        id: 'historia-icrj-e-clubes',
        heading: 'De 1934 ao topo do mundo: a história que quase ninguém conta',
        lead: 'Antes de escolher sua primeira vara ou dar o primeiro nó, vale conhecer a história deliciosa de como o Brasil se tornou uma das potências mais respeitadas da pesca esportiva mundial.',
        body: [
          'Tudo começou muito antes das carretilhas de carbono e dos sonares coloridos. Em 8 de março de 1934, dentro do Iate Clube do Rio de Janeiro (ICRJ), nascia oficialmente o Departamento de Pesca. A turma era tão animada que apenas dezessete dias depois, em 25 de março de 1934, já estava realizando sua primeira competição na Baía de Guanabara. Durante décadas, a pesca esportiva fluminense foi ganhando técnica, respeito às regras e espírito de confraria.',
          'O grande salto para as águas azuis profundas aconteceu em 1961, quando a lancha Sayonara participou do tradicional torneio do Jornal do Brasil em mar aberto e abriu os olhos dos comandantes para os gigantes que rondavam além das ilhas costeiras. Dois anos depois, em 26 de janeiro de 1963, dezoito lanchas alinharam para o 1º Torneio Anual de Peixes de Bico do Brasil. Em 1972 o clube realizou o 1º Torneio Internacional em linha fina de 20 lb, e em 1977 trouxe ao país a ILTTA (International Light Tackle Tournament Association), consolidando o famoso circuito do Sudeste junto ao Iate Clube do Espírito Santo (ICES, em Vitória) e ao Yacht Club de Ilhabela (YCI, em São Paulo).',
          'Hoje essa escola brasileira faz barulho lá fora. No Offshore World Championship (OWC), disputado em Quepos, na Costa Rica, reunindo as equipes campeãs de dezenas de países, o pavilhão brasileiro virou figurinha carimbada no pódio: a equipe da lancha Antígua conquistou o 3º lugar mundial em 2023, a Cocoroca (ICRJ) sagrou-se campeã mundial em 2024 e a Meirmão (ICRJ) garantiu um impressionante 6º lugar geral em abril de 2026 com 51 sailfishes soltos em quatro dias de mar.',
        ],
        inlineFigure: {
          src: PLATES.fig01Sayonara,
          alt: 'Lancha esportiva clássica dos anos 1960 com convés de teca navegando no mar azul brasileiro com montanhas costeiras ao fundo',
          caption: 'Inspirada na era pioneira da lancha Sayonara e do 1º Torneio Anual de Peixes de Bico de 1963: quando a pesca esportiva brasileira ganhou as águas azuis do Atlântico.',
          tag: 'HISTÓRIA · TRADIÇÃO NÁUTICA 1963',
        },
      },
      {
        id: 'recordes-premios-slams',
        heading: 'Os 3 recordes mundiais brasileiros, prêmios e a escada dos Slams',
        lead: 'Quando um pescador experiente fala em "bater um Grand Slam" ou "subir um Grander", ele não está inventando moda: está citando títulos oficiais auditados pela IGFA (International Game Fish Association).',
        body: [
          'A costa brasileira ostenta três marcas absolutas All-Tackle que figuram no livro mundial de recordes. Além do lendário Marlin-Azul de 636,0 kg de Paulo Amorim (1992), Vitória também guarda o recorde mundial de Marlin-Branco (82,5 kg / 181 lb 14 oz), registrado por Evandro Coser em 8 de dezembro de 1979. Já nas profundezas rochosas do Rio de Janeiro, em 7 de março de 1998, Eduardo Baumeier garantiu o recorde mundial de Namorado com 20,2 kg (44 lb 8 oz).',
          'Nos grandes torneios atuais, como o Cabo Frio Marlin Invitational e a The Billfish League (TBL), o troféu deixou de ser o peixe morto na balança e passou a celebrar a destreza do pesque-e-solte em vídeo, com pontuação extra para linhas mais finas e bônus de prestígio para os Slams oficiais:',
        ],
        bullets: [
          {
            lead: 'Billfish Grand Slam:',
            text: 'Capturar e soltar 3 espécies diferentes de peixes de bico no mesmo dia (por exemplo, Marlin-Azul, Marlin-Branco e Sailfish). No regulamento do ICRJ, o feito rende +100 pontos extras de bonificação.',
          },
          {
            lead: 'Super Grand Slam e Fantasy Slam:',
            text: 'Quatro espécies de bico no mesmo dia formam o raríssimo Super Grand Slam (feito alcançado por Paulo Amorim em fevereiro de 1996, em águas brasileiras!). Cinco espécies no mesmo dia compõem o quase lendário Fantasy Slam.',
          },
          {
            lead: 'Royal Billfish Slam:',
            text: 'O objetivo de uma vida inteira: registrar todas as 9 espécies reconhecidas de peixes de bico ao redor do mundo.',
          },
          {
            lead: 'O jogo mais humano em 2026:',
            text: 'No OWC 2026, a organização passou a bonificar com pontos extras embarcações que pescam sem Omni Sonar 360°, valorizando novamente a leitura de corrente, aves e sensibilidade da tripulação.',
          },
        ],
      },
      {
        id: 'comecando-sem-misterio',
        heading: 'Seu primeiro kit e os cinco cenários do Brasil',
        lead: 'Você não precisa de uma lancha de 40 pés nem de uma parede cheia de varas para começar bem. O segredo do iniciante inteligente é fugir de dois extremos: o kit frágil de supermercado e a tralha pesada demais comprada "vai que entra um gigante".',
        body: [
          'Existe um mito de bar que diz que molinete é coisa de principiante e que pescador de verdade só usa carretilha. Esqueça isso na hora. Os dois mecanismos existem por razões físicas distintas: o molinete arremessa iscas leves sem drama, enfrenta vento contra com tranquilidade e praticamente elimina a temida cabeleira. Já a carretilha perfil baixo brilha quando você precisa disparar centenas de arremessos curtos e cirúrgicos sob galhadas controlando o voo da isca com o polegar.',
          'Com mais de 7.400 quilômetros de litoral e a maior rede de rios de água doce do planeta, o Brasil oferece cinco escolas naturais para evoluir passo a passo. Quase todo mundo começa em pesqueiros, lagos e represas (acesso fácil, água calma e muito treino de arremesso); depois descobre a magia dos canais de mangue e das praias; e, quando pega gosto pela física da linha, parte para o jigging vertical em parcéis de 40 a 150 metros ou para o azul profundo do talude.',
        ],
        bullets: [
          {
            lead: 'Primeiro kit coringa (água doce e mangue):',
            text: 'Vara de 6\'0" a 6\'6" (1,83 a 1,98 m), potência Média (12 a 17 lb ou 10 a 20 lb) e ação rápida, combinada a um molinete 2500 ou 3000 com drag suave entre 6 e 9 kg.',
          },
          {
            lead: 'Linha que facilita sua vida:',
            text: 'Multifilamento 4X ou 8X de 20 lb (PE 1.5, cerca de 0,20 mm) com 1,5 metro de líder de fluorocarbono (0,35 a 0,40 mm) amarrado na ponta.',
          },
          {
            lead: 'Quando pular para a carretilha:',
            text: 'Quando quiser focar em iscas artificiais para tucunaré, robalo ou traíra. Comece treinando com plugs de 12 a 18 g (nunca iscas ultraleves de 5 g no primeiro dia) e freio magnético ajustado em 70%.',
          },
        ],
        callout: {
          label: 'Dica de ouro antes de embarcar pela primeira vez',
          text: 'Vai fazer sua primeira pescaria embarcada no mar? Nunca compre equipamentos pesados antes de conversar com o comandante. A maioria das lanchas já mantém conjuntos calibrados e padronizados a bordo.',
        },
        inlineFigure: {
          src: PLATES.fig01ReelsCompare,
          alt: 'Estudo técnico comparando um molinete montado abaixo do cabo de cortiça à esquerda e uma carretilha perfil baixo montada sobre o cabo com gatilho à direita',
          caption: 'Duas engenharias complementares: o molinete suspenso sob a vara favorece iscas leves sem cabeleira; a carretilha perfil baixo sobre o gatilho entrega arremessos curtos controlados no polegar.',
          tag: 'PRIMEIRO KIT · MOLINETE VS. CARRETILHA',
        },
      },
    ],
    quiz: [
      {
        id: 'c1-q1',
        chapterId: 'cap-01',
        question: 'Onde foi capturado o recorde mundial absoluto IGFA de Marlin-Azul (636 kg) que segue imbatível há mais de três décadas?',
        options: [
          'Fernando de Noronha (PE), em 2004',
          'Vitória (ES), em 29 de fevereiro de 1992, por Paulo Amorim',
          'Ilhabela (SP), em 1988',
          'Cabo Frio (RJ), em 1998',
        ],
        correctIndex: 1,
        explanation: 'Paulo Amorim estabeleceu o recorde mundial All-Tackle de 636,0 kg (1.402 lb 2 oz) em Vitória (ES) em 29/02/1992, a bordo da Duda Mares.',
      },
      {
        id: 'c1-q2',
        chapterId: 'cap-01',
        question: 'Para um iniciante que busca um primeiro conjunto versátil para pesqueiro, represa e mangue sem sofrer com cabeleiras, qual é a escolha mais indicada?',
        options: [
          'Carretilha oceânica 50W com linha de 80 lb',
          'Molinete tamanho 2500/3000 em vara de 6\'0" a 6\'6" (12 a 20 lb) com linha multifilamento 20 lb e líder fluorocarbono',
          'Vara de praia de 4,50 m com chumbada de 200 g',
          'Qualquer kit barato que anuncie 15 rolamentos na caixa',
        ],
        correctIndex: 1,
        explanation: 'Um conjunto 12 a 20 lb com molinete 2500/3000 é leve, evita cabeleiras no início e atende a maioria das pescarias brasileiras.',
      },
      {
        id: 'c1-q3',
        chapterId: 'cap-01',
        question: 'Qual a diferença entre um IGFA Billfish Grand Slam e um Royal Slam?',
        options: [
          'Grand Slam são 3 espécies de peixes de bico no mesmo dia; Royal Slam são todas as 9 espécies reconhecidas ao longo da vida',
          'Grand Slam vale apenas em água doce e Royal Slam vale apenas no mar',
          'Ambos exigem apenas capturar um peixe acima de 100 kg',
          'Royal Slam exige usar apenas anzol J com farpa',
        ],
        correctIndex: 0,
        explanation: 'Grand Slam = 3 espécies no mesmo dia; Super Grand Slam = 4 no mesmo dia; Fantasy = 5; Royal Slam = todas as 9 espécies na vida.',
      },
    ],
  },
  {
    id: 'cap-02',
    number: '02',
    shortTitle: 'Engenharia da Tralha',
    title: 'Engenharia da Tralha: Varas, Carretilhas, Linhas e Nós',
    subtitle: 'Desvendando blanks de carbono, cerâmicas Fuji, o duelo das carretilhas 50W, a física da bobina vazia, a óptica do fluorocarbono e os nós que nunca escorregam.',
    summary:
      'Inspecione as pranchas de varas e carretilhas, treine 4 nós passo a passo, teste a tensão da bobina vazia e domine o empilhamento de 4 camadas no carretel.',
    readingMinutes: 18,
    plateImage: PLATES.coverCap02,
    plateCaption: 'Prancha 2.1: Bancada técnica em aquarela com blank de carbono trançado, passador cerâmico, carretilha, carretéis de linha, nó FG e balança de calibragem.',
    interactiveToolsLabel: 'Prancha de Varas + Simulador High-Sticking · Treinador de 4 Nós · Carretilha e Oficina Prática',
    learningObjectives: [
      'Diferenciar Potência (libragem) e Ação (ponto de flexão) e desmontar o mito comercial do carbono "IM12".',
      'Evitar a quebra de varas por high-sticking e reconhecer passadores Fuji, cabos bent butt e gimbal.',
      'Calcular o Strike Drag inicial (25% a 33%) e compensar o aumento de tensão quando a bobina esvazia.',
      'Dominar a ciência do fluorocarbono, a tabela japonesa PE, o empilhamento oceânico em 4 camadas e a retenção real dos nós.',
    ],
    studyKeyPoints: [
      'Potência (libragem) mede a resistência para dobrar a vara; Ação (Extra-Rápida a Lenta) indica onde o blank flexiona. Carbono 24T tolera melhor impactos; 30T/40T são mais leves e sensíveis.',
      'Strike Drag ideal com bobina cheia: 25% a 33% (alvo 30%) da classe da linha. Se o diâmetro de linha no carretel cair à metade (50%), a tensão real dobra.',
      'High-Sticking (>65° sob carga) concentra a compressão nos centímetros mais finos da ponta e estoura blanks de carbono.',
      'Índice de refração: Água 1,33 · Fluorocarbono PVDF 1,42 (afunda: 1,78 g/cm³, absorção 0,03%) · Nylon 1,52 (absorve até 10% de água).',
      'Retenção de nós: FG (98% a 100%), Palomar (98%), Alberto (95%), Uni (88% a 92%); Clinch escorrega no multifilamento (~75%).',
    ],
    curiosities: [
      {
        title: 'Por que o fluorocarbono vira "rabinho de porco" quando você aperta o nó seco?',
        text: 'Quando você puxa um nó de fluorocarbono sem molhar, o atrito aquece o polímero PVDF acima do seu limite de deformação. A linha fica branca, áspera e enrolada igual a um fio de telefone antigo, perdendo mais de 30% da resistência antes mesmo de tocar na água. Umidade generosa antes de assentar as voltas elimina o problema na hora.',
      },
      {
        title: 'A história do Wind-On Leader nascido em Cairns nos anos 1970',
        text: 'Antigamente, na hora em que um marlin gigante encostava no barco, o marinheiro precisava enrolar 9 metros de líder grosso ao redor das mãos com luvas para segurar o peixe, uma manobra arriscadíssima. Na década de 1970, na Austrália, o lendário capitão Peter B. Wright popularizou o Wind-On Leader: o líder vai inserido em uma luva fina que entra lisinha pelos passadores direto para dentro da carretilha, revolucionando a segurança no alto-mar.',
      },
      {
        title: 'A bateria invisível que corrói empates no mar',
        text: 'Crimpar cabo de aço inoxidável nu com luva de cobre em água salgada cria uma pequena pilha elétrica chamada corrosão galvânica. A água salgada funciona como eletrólito e enfraquece a emenda por dentro. Para aço inox no mar, use luva de cobre/latão apenas em cabo encapado ou crimpe corretamente respeitando o metal compatível, sempre deixando uma microborda (flare) para não guilhotinar o fio.',
      },
    ],
    chapterSummary: [
      'Leia a vara sempre em três dados: Potência (libragem), Ação (ponto de dobra) e Casting (peso ideal de arremesso em gramas).',
      'Mantenha a vara próxima de 45° na briga e jamais passe de 65° com peixe junto ao barco para evitar quebra por high-sticking.',
      'Na metade do carretel (50%), o braço de alavanca cai pela metade e a tensão efetiva dobra: recue levemente o freio em corridas longas.',
      'Combine Multifilamento na bobina (com cama inicial de nylon contra arbor slip) e líder de Fluorocarbono puro na ponta, usando nós FG, Alberto ou Palomar sempre bem umedecidos.',
    ],
    sections: [
      {
        id: 'anatomia-varas',
        heading: 'Varas: potência, ação, cerâmicas Fuji e o mito do "IM12"',
        lead: 'Olhar as letras miúdas perto do cabo de uma vara parece decifrar código secreto, mas ali está o manual completo de como aquele tubo de carbono (blank) vai se comportar na sua mão.',
        body: [
          'Duas palavras costumam causar confusão até entre pescadores antigos: Potência e Ação. Potência é a "musculatura" da vara (Ultralight, Light, Medium, Heavy), expressa em libras de linha (como 8 a 17 lb ou 20 a 50 lb). Ação descreve a geometria da curva: onde exatamente o blank começa a dobrar quando sofre pressão. Além delas, vale checar o peso de isca (lure weight ou casting), pois jogar uma isca leve demais não carrega o carbono, e uma pesada demais fatiga a estrutura.',
          'Outro clássico de balcão de loja é a sigla "IM12". Na indústria aeroespacial, as designações IM6, IM7 e IM8 são marcas registradas da fabricante norte-americana Hexcel para fibras de módulo intermediário. Quando uma marca genérica imprime "IM12" na vara, trata-se de puro marketing. Na engenharia real, o carbono é classificado por módulo em toneladas: blanks 24T absorvem melhor pancadas acidentais na borda do barco; blanks 30T e 40T são mais rígidos, ultraleves e transmitem até o beliscão tímido de um robalo no fundo.',
        ],
        bullets: [
          {
            lead: 'Passadores Fuji (Fazlite -> Alconite -> SiC -> Torzite):',
            text: 'Durante a disparada de um peixe rápido, o multifilamento gera calor intenso nos anéis. A escala de cerâmicas vai do econômico Fazlite ao ótimo custo-benefício Alconite, até os topos de linha SiC (carbeto de silício) e Torzite, levíssimos e quase imunes a sulcos. Em varas oceânicas pesadas (50 a 130 lb) entram os roldanados (roller guides); e no Slow Pitch brilha a montagem Spiral Wrap (ou Acid Wrap), que gira os passadores para baixo e impede o blank de torcer na mão.',
          },
          {
            lead: 'Cabos, reel seat, gimbal e bent butt:',
            text: 'Nas varas de arremesso, um reel seat vazado deixa seus dedos encostarem direto no carbono para sentir cada toque. No mar aberto, a base traz um encaixe em cruz chamado gimbal para travar no cinto de combate, enquanto cabos metálicos curvos (bent butt, nos tamanhos #1, #2, #4 e #6, como os AFTCO e os articulados Winthrop Adjusta-Butt) baixam o centro de gravidade na cadeira ou no porta-varas.',
          },
          {
            lead: 'O vilão número um das varas novas (high-sticking):',
            text: 'Ergueu a vara acima de 65° com o peixe ao lado do barco? Toda a alavanca migra para os últimos vinte centímetros da ponteira fina, que estala como vidro. O segredo é simples: mantenha 45° e dê um passo para trás.',
          },
        ],
      },
      {
        id: 'carretilhas-e-bobina-vazia',
        heading: 'Carretilhas, duelo das 50W e a física traiçoeira da bobina vazia',
        lead: 'Você já ouviu alguém jurar que a linha "estava podre" porque estourou no meio de uma corrida longa de 250 metros? Na imensa maioria das vezes, a culpa não era da linha, e sim de uma lei física que age dentro do carretel.',
        body: [
          'Imagine que você ajustou o Strike Drag da sua carretilha classe 50 lb com uma balança de mola no cais para exatas 15 lb (30% da classe) de bobina cheia. Enquanto o rolo está cheio, a linha sai longe do eixo central, com ótimo braço de alavanca. Mas quando um marlin ou atum esvazia o carretel até metade do diâmetro (50%), esse braço de alavanca cai pela metade e a força necessária para girar a bobina dobra automaticamente para 30 lb! Some a isso o arrasto hidrodinâmico de centenas de metros de linha cortando a água e você já está perto do ponto de ruptura. Recuar um pouco a alavanca em corridas longas é o truque que separa quem embarca o troféu de quem fica com a linha frouxa na mão.',
          'Na hora de escolher carretilhas, esqueça a corrida numérica de rolamentos e preste atenção à relação de recolhimento e ao CPT (centímetros recolhidos por volta da manivela, calculado por CPT = diâmetro em cm × pi × relação). As siglas japonesas ajudam muito: PG (Power Gear, lenta e cheia de torque para fundo), HG (High Gear, versátil para quase tudo) e XG (Extra High Gear, recolhimento veloz para tirar folga de iscas de superfície).',
        ],
        bullets: [
          {
            lead: 'Duelo dos tanques classe 50W (alto-mar):',
            text: 'Nos iate clubes, três gigantes dominam o corrico pesado: a clássica Shimano Tiagra 50W (famosa pela suavidade lendária do freio e altíssima liquidez), a norte-americana Penn International 50VISX (alumínio usinado e manutenção super prática) e a Okuma Makaira 50WII (freio duplo de altíssima potência e engrenagens helicoidais macias).',
          },
          {
            lead: 'Jigging de precisão e elétricas na regra IGFA:',
            text: 'No jigging vertical em parcéis, referências como a Shimano Ocea Jigger 1500 e a Daiwa 25 Saltiga 300 viraram sonho de consumo pela ergonomia. Já as carretilhas elétricas são proibidas pela IGFA para brigar com o peixe (o combate tem de ser 100% braçal), mas liberadas para o trabalho pesado de recolher dredges e teasers sem anzol ou em pescarias recreativas de deep drop.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig02EmptySpool,
          alt: 'Comparativo técnico em corte de dois carretéis de linha: à esquerda bobina 100% cheia com raio amplo e à direita bobina com 50% de diâmetro junto ao eixo',
          caption: 'A física da bobina vazia: quando o peixe esvazia o carretel até metade do diâmetro (direita), o braço de alavanca cai pela metade e a tensão efetiva dobra automaticamente.',
          tag: 'FÍSICA · BOBINA CHEIA VS. 50%',
        },
      },
      {
        id: 'linhas-fluor-nos',
        heading: 'As 4 camadas do carretel, tabela PE, óptica do fluorocarbono e nós',
        lead: 'A linha é o único fio que une você ao peixe. Entender o que acontece dentro da água com cada polímero muda completamente sua taxa de ações e reduz perdas bobas.',
        body: [
          'No alto-mar moderno, ninguém enche uma carretilha 50 lb com um único carretel de nylon barato. O padrão profissional empilha 4 camadas estratégicas: na base vai o Backing de multifilamento hollow core (400 a 600 jardas de reserva finíssima que dura anos); encamisado por dentro dele entra o Top Shot de monofilamento IGFA (100 a 200 jardas trazendo 15% a 20% de elasticidade para absorver a pancada inicial); na ponta forma-se a Linha Dupla com o nó Bimini Twist (20 a 30 torções retendo quase 100% da força); e conectado loop-to-loop fecha o Wind-On Leader de 7 a 9 metros.',
          'Nas pescarias de arremesso e jigging, o padrão mundial adota a numeração japonesa PE (ou Gou), baseada na espessura histórica dos fios de seda: PE 1.0 corresponde a cerca de 0,165 mm, e o diâmetro cresce pela fórmula prática d ≈ 0,165 × √PE (assim, PE 2.0 tem ~0,235 mm e PE 4.0 tem ~0,33 mm). Como o multifilamento é opaco e vulnerável a pedras e dentes, amarramos na ponta um líder de fluorocarbono (PVDF, inventado pela Kureha/Seaguar): seu índice de refração é 1,42 (muito perto do 1,33 da água, contra 1,52 do nylon), absorve apenas 0,03% de água (contra até 10% do nylon, que enfraquece molhado) e afunda rápido (1,78 g/cm³). Fique atento apenas aos rótulos "fluorocarbon coated", que são nylon comum com verniz fino e não entregam a mesma invisibilidade nem resistência à abrasão do 100% PVDF.',
        ],
        bullets: [
          {
            lead: 'União multifilamento + líder:',
            text: 'O campeão absoluto de delicadeza e força é o Nó FG (98% a 100% de retenção), seguido de perto pelo PR Bobbin (feito com aplicador metálico para cargas pesadas) e pelo rápido Nó Alberto (95%), excelente quando o barco está balançando.',
          },
          {
            lead: 'Anzol, snap e iscas artificiais:',
            text: 'Use Nó Palomar (98%) ou Uni (88% a 92%) em multifilamento, e o Nó Rapala quando quiser deixar uma alça livre para plugs pequenos nadarem soltos. Nunca use o velho nó Clinch em multifilamento: ele desliza e despenca para cerca de 75%.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig02FluoroOptics,
          alt: 'Corte óptico subaquático com raios de sol atingindo duas linhas sobre um robalo: a linha de nylon à esquerda reflete brilho intenso enquanto o fluorocarbono à direita quase desaparece na água',
          caption: 'Óptica subaquática: com índice de refração (1,42) próximo ao da água (1,33), o fluorocarbono 100% PVDF dispersa muito menos reflexos diante de peixes ariscos do que o nylon comum (1,52).',
          tag: 'ÓPTICA · NYLON VS. FLUOROCARBONO',
        },
      },
    ],
    quiz: [
      {
        id: 'c2-q1',
        chapterId: 'cap-02',
        question: 'Você calibra o Strike Drag em 15 lb (30% de uma linha 50 lb) com a bobina cheia. Se o peixe esvaziar metade do diâmetro (50%), qual será a tensão real sem mexer na alavanca?',
        options: [
          'Cai pela metade, para 7,5 lb',
          'Permanece constante em 15 lb',
          'Dobra para cerca de 30 lb (60% da classe), somada ao arrasto da água',
          'Sobe apenas 10%, para 16,5 lb',
        ],
        correctIndex: 2,
        explanation: 'Com metade do raio da bobina, o braço de alavanca cai pela metade e a tensão efetiva dobra: T_eff = T_0 × (100 / 50) = 30 lb.',
      },
      {
        id: 'c2-q2',
        chapterId: 'cap-02',
        question: 'Por que o nó Clinch tradicional deve ser evitado em linhas multifilamento e qual alternativa mantém cerca de 98% da resistência no anzol ou snap?',
        options: [
          'Porque o Clinch escorrega no multifilamento liso (caindo para ~75%); o nó Palomar retém cerca de 98%',
          'Porque o Clinch dissolve em água doce',
          'Porque multifilamento não aceita nenhum tipo de nó',
          'Porque o nó Palomar aumenta o peso da isca',
        ],
        correctIndex: 0,
        explanation: 'Linhas trançadas são muito lisas e escorregam no Clinch (~75%). O Palomar (98%) no anzol e o FG (98% a 100%) no líder são muito mais confiáveis.',
      },
      {
        id: 'c2-q3',
        chapterId: 'cap-02',
        question: 'Por que o líder de fluorocarbono fica menos visível na água do que o monofilamento de nylon?',
        options: [
          'Porque ele flutua na superfície',
          'Porque seu índice de refração (1,42) aproxima-se muito mais do índice da água (1,33) do que o nylon (1,52)',
          'Porque tem elasticidade zero',
          'Porque absorve 10% de água e muda de cor',
        ],
        correctIndex: 1,
        explanation: 'Quanto mais próximo o índice de refração do material está da água (1,33), menor o reflexo de luz na interface submersa.',
      },
    ],
  },
  {
    id: 'cap-clima',
    number: '03',
    shortTitle: 'Clima, Marés e Água',
    title: 'Clima, Marés, Oceanografia e Leitura de Água',
    subtitle: 'Da física da luz debaixo d’água à termoclina das represas, os 3 tipos de rios amazônicos, praias, Ressurgência de Cabo Frio, marés e mitos climáticos.',
    summary:
      'Explore o diagrama hidrográfico em aquarela, simule marés e clima, entenda os rios do Brasil e aprenda a achar os 10% da água onde os peixes vivem.',
    readingMinutes: 16,
    plateImage: PLATES.coverCap03,
    plateCaption: 'Prancha 3.1: Carta hidrográfica em aquarela ligando curva de mangue, galhada, canaleta costeira, sangradouro e ciclo lunar das marés.',
    interactiveToolsLabel: 'Prancha de Leitura de Água · Planejador de Maré e Clima · Guia Lunar',
    learningObjectives: [
      'Entender como a água absorve cada cor de luz por profundidade e como o peixe percebe vibrações e som.',
      'Ler bancos de areia, canaletas e sangradouros em praias, além de remansos, termoclina e rios amazônicos.',
      'Compreender o Talude Continental ("O Corte"), a Corrente do Brasil, a Ressurgência de Cabo Frio e as marés de Sizígia e Quadratura.',
      'Separar folclore de ciência sobre pressão barométrica, Tabela Solunar (1926) e leitura de aves marinhas e balseiros.',
    ],
    studyKeyPoints: [
      'Noventa por cento dos peixes concentram-se em cerca de 10% da água: procure degraus de fundo, bordas de corrente, sombra e oxigênio.',
      'As ligações O-H da água apagam o vermelho a 4,5 a 6 m, laranja/amarelo a 9 a 14 m, verde a 20 a 24 m e deixam apenas azul, silhueta e UV/glow abaixo de 30 m.',
      'Lua Cheia e Nova geram marés de Sizígia (águas vivas, corrente forte); Crescente e Minguante geram Quadratura (águas mortas, água mais limpa).',
      'Uma queda barométrica forte de 0,09 inHg equivale a apenas 3 cm de coluna d’água; luz, temperatura e vento pesam muito mais no apetite do peixe.',
      'Aves no mar entregam a profundidade da presa: Trinta-réis (1 m), Atobás (mergulho de 20 m) e Fragatas (sobrevoam dourados e marlins sem molhar as penas).',
    ],
    curiosities: [
      {
        title: 'Quanto pesa uma queda de pressão barométrica dentro da água?',
        text: 'Muita gente acredita que a queda do barômetro aperta a bexiga natatória (e seu órgão vascular rete mirabile) deixando o peixe inquieto. Mas a água é cerca de 800 vezes mais densa que o ar: uma queda forte de 0,09 inHg (3 hPa) equivale a mudar a profundidade em apenas 3 centímetros! Um peixe sofre muito mais variação subindo um palmo na água. O que realmente dispara a fome antes da frente fria é a cobertura de nuvens (menos sol direto) e o vento mexendo a superfície.',
      },
      {
        title: 'O fenômeno gelado de Cabo Frio no meio do verão carioca',
        text: 'Quem já entrou no mar em Arraial do Cabo ou Cabo Frio num dia escaldante de 36 °C e tomou um choque térmico conhece a Ressurgência. Quando o vento Nordeste sopra firme por dias, empurra a água superficial quente para longe da costa e puxa do fundo águas antárticas em torno de 14 °C carregadas de nutrientes. Esse choque cria uma explosão de plâncton, atraindo sardinhas, anchovas e gigantes pelágicos.',
      },
      {
        title: 'A Tabela Solunar de 1926 realmente funciona?',
        text: 'Criada em 1926 por John Alden Knight, a Tabela Solunar cruza posições da Lua e do Sol para prever horários de pico. Estudos modernos (incluindo análises de registros da NOAA e o estudo clássico de Vinson & Angradi com centenas de milhares de capturas) mostraram um efeito bem modesto, entre 5% e 10% de variação. Em compensação, pescar no amanhecer e no entardecer pode literalmente dobrar suas capturas!',
      },
    ],
    chapterSummary: [
      'Antes do primeiro arremesso, observe a água por cinco minutos: ondas quebrando longe indicam banco raso; água lisa e escura indica canaleta funda; saídas laterais são sangradouros.',
      'Em represas quentes, os peixes ficam acima da termoclina onde há mais oxigênio; após uma friagem brusca pode ocorrer o turnover, exigindo iscas lentas.',
      'No alto-mar, o ponto mágico chama-se Talude ("O Corte", entre 43 e 55 milhas), onde a Corrente do Brasil cria linhas de cor (color breaks), balseiros e atividade de aves.',
      'Luminosidade (amanhecer/pôr do sol), temperatura da água, vento e virada de maré (evitando o reponto parado) mandam muito mais do que qualquer superstição de calendário.',
    ],
    sections: [
      {
        id: 'visao-subaquatica-e-acustica',
        heading: 'O mundo visto pelos olhos (e ouvidos) do peixe',
        lead: 'Antes de escolher a cor da isca ou bater o pé no assoalho do barco, vale entrar por um minuto na cabeça de um predador debaixo d’água.',
        body: [
          'A luz solar não penetra igualmente na coluna d’água. As ligações químicas O-H da molécula de água absorvem comprimentos de onda longos cerca de cem vezes mais rápido que os curtos. Na prática, o vermelho já perde a cor viva entre 4,5 e 6 metros de profundidade e vira um cinza-escuro de alto contraste; laranja e amarelo se apagam entre 9 e 14 metros; o verde resiste até 20 a 24 metros; e abaixo de 30 metros o mundo fica azulado e sombrio, onde brilham contrastes de silhueta, pigmentos UV e acabamento glow.',
          'E quanto ao som? Falar em voz normal dentro do barco quase não atravessa a barreira ar-água, que reflete mais de 99% do ruído aéreo. O que espanta os peixes a dezenas de metros são vibrações transmitidas diretamente pelo casco: deixar cair a caixa de tralha no chão de alumínio, bater a tampa do viveiro ou ligar o motor bruscamente sobre um raso de mangue. Os peixes captam essas ondas de pressão instantaneamente pela linha lateral ao longo do corpo.',
        ],
        inlineFigure: {
          src: PLATES.fig03LightDepth,
          alt: 'Coluna d’água em aquarela mostrando quatro iscas artificiais descendo do raso turquesa ao fundo cobalto, passando de vermelho vivo para âmbar, cinza-esverdeado e silhueta escura',
          caption: 'Absorção seletiva da luz: o vermelho perde saturação já entre 4,5 e 6 m, seguido por laranja/amarelo até 14 m; em águas profundas restam tons azulados, silhueta e brilho UV/glow.',
          tag: 'ÓPTICA · CORES POR PROFUNDIDADE',
        },
      },
      {
        id: 'leitura-praia-rio-represa',
        heading: 'Praias, rios, represas e os 3 mundos da Amazônia',
        lead: 'Peixes seguem uma regra de ouro de economia energética: cerca de 90% deles ficam concentrados em apenas 10% da área disponível, exatamente onde existe comida, abrigo e pouco esforço para nadar.',
        body: [
          'Cada ambiente brasileiro tem sua própria gramática de leitura. Em represas fundas no verão, o sol aquece a camada superior rica em oxigênio (epilímnio), separada das águas frias e pobres em oxigênio do fundo (hipolímnio) por uma fronteira térmica chamada termoclina. A maioria dos predadores patrulha acima ou bem na borda dessa faixa. Já quando uma frente fria violenta esfria rápido a superfície, a água pesada afunda e revira o lago inteiro (fenômeno de turnover), deixando a água turva e os peixes manhosos por alguns dias.',
          'Nos rios de corredeira, esqueça o meio do canal veloz: procure o remanso calmo logo atrás de grandes pedras, troncos submersos ou pontas de ilhas, onde dourados e tucunarés aguardam presas trazidas pela borda da correnteza. Na Amazônia, até a cor do rio conta uma história diferente:',
        ],
        bullets: [
          {
            lead: 'Rios de águas pretas, brancas e claras:',
            text: 'Águas pretas (como o Rio Negro) são ácidas, cor de chá-mate e têm pouquíssimos mosquitos; águas brancas (Solimões e Madeira) carregam sedimentos barrentos dos Andes riquíssimos em nutrientes; e águas claras (Tapajós e Xingu) oferecem transparência cristalina onde o líder de fluorocarbono faz toda a diferença.',
          },
          {
            lead: 'Repiquete e Friagem:',
            text: 'O temido repiquete acontece quando chuvas fortes nas cabeceiras fazem o rio subir de repente no meio da seca, permitindo que os tucunarés voltem para dentro da mata alagada. Já a friagem derruba a temperatura bruscamente no Centro-Oeste e Sul amazônico, pedindo iscas menores e trabalho lento.',
          },
          {
            lead: 'Bancos, canaletas e sangradouros na praia:',
            text: 'Onde a onda quebra longe virando espuma contínua existe um banco raso. Onde a água aparece mais calma, funda e escura está a canaleta. E nos vãos entre dois bancos formam-se os sangradouros (correntes de retorno), verdadeiras esteiras de alimento onde pampos, betaras e robalos caçam nas bordas.',
          },
        ],
      },
      {
        id: 'mares-oceanografia-aves',
        heading: 'Marés, O Corte oceânico, balseiros e o radar natural das aves',
        lead: 'No mar, a correnteza é o motor que liga toda a cadeia alimentar. Saber ler a tábua de marés e o céu sobre o oceano coloca você quilômetros à frente de quem sai no escuro.',
        body: [
          'As marés obedecem ao cabo de guerra gravitacional da Lua e do Sol. Nas Luas Cheia e Nova (alinhamento total), acontecem as marés de Sizígia (águas vivas), com grande diferença de altura e correntezas fortes que arrastam alimento nos mangues, mas podem turvar a água costeira. Nos Quartos Crescente e Minguante, ocorrem as marés de Quadratura (águas mortas), com variação suave e água mais limpa em praias e parcéis. Em qualquer lua, os horários de ouro são as duas últimas horas da enchente e as duas primeiras da vazante, evitando o estofo (ou reponto), quando a água para completamente antes de virar.',
          'Saindo para alto-mar no Sudeste, o grande destino tem apelido próprio entre os comandantes: "O Corte", o degrau do Talude Continental entre 43 e 55 milhas náuticas da costa, onde o fundo despenca de 150 metros para mais de 1.000 metros. Ali a quente Corrente do Brasil encontra águas costeiras mais frias criando linhas nítidas de contraste (color breaks) e faixas de algas e troncos flutuantes chamados balseiros, verdadeiros oásis de sombra onde dourados-do-mar e wahoos se reúnem.',
        ],
        bullets: [
          {
            lead: 'Leitura das aves marinhas:',
            text: 'Trinta-réis (aves pequenas e ágeis) indicam iscas bem na flor d’água (até 1 m); Atobás fecham as asas e mergulham feito flechas até 20 m atrás de cardumes de atuns e bonitos; e as majestosas Fragatas, que não podem molhar as penas, ficam planando em círculos exatamente sobre dourados e peixes de bico que perseguem peixes-voadores.',
          },
          {
            lead: 'O momento mágico de "encachorrar":',
            text: 'Quando dezenas de dourados-do-mar ou atuns entram em frenesi alimentar cercando a lancha atrás de uma isca (no jargão náutico, o cardume "encachorrou"), manter um peixe fisgado dentro d’água segura o resto do bando por perto para o grupo inteiro brincar em sequência.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig03BirdsBalseiro,
          alt: 'Cena oceânica em aquarela de tronco à deriva e algas de sargaço abrigando dourados-do-mar e cardume sob trinta-réis rasantes, atobás mergulhando e fragata planando alto',
          caption: 'Oásis em alto-mar: sob o balseiro abrigam-se dourados e iscas, enquanto trinta-réis (1 m), atobás (mergulho até 20 m) e fragatas no alto entregam onde está a ação.',
          tag: 'OCEANOGRAFIA · AVES E BALSEIRO',
        },
      },
    ],
    quiz: [
      {
        id: 'c-clima-q1',
        chapterId: 'cap-clima',
        question: 'Ao observar uma praia por cinco minutos antes de arremessar, como você identifica uma canaleta funda favorável aos peixes?',
        options: [
          'É o trecho onde as ondas quebram com espuma branca forte bem longe da areia',
          'É a faixa de água mais escura e calma entre a beira da areia e o banco externo, sem arrebentação constante',
          'É sempre a parte mais seca da areia perto do calçadão',
          'Não é possível identificar estruturas pela superfície da água',
        ],
        correctIndex: 1,
        explanation: 'A onda arrebenta sobre o banco raso; já a faixa mais escura e calma indica maior profundidade (canaleta), por onde os peixes circulam em busca de alimento.',
      },
      {
        id: 'c-clima-q2',
        chapterId: 'cap-clima',
        question: 'Qual a principal característica das marés de Quadratura (Quarto Crescente e Minguante) comparadas às de Sizígia (Cheia e Nova)?',
        options: [
          'Têm amplitude menor, corrente mais suave e costumam deixar a água mais limpa',
          'Fazem o mar secar completamente por três dias',
          'Geram as correntes mais violentas do mês',
          'Impedem totalmente a pesca de praia',
        ],
        correctIndex: 0,
        explanation: 'Na Quadratura, Sol e Lua formam 90° em relação à Terra, reduzindo a variação de maré e mantendo a água geralmente mais calma e limpa.',
      },
      {
        id: 'c-clima-q3',
        chapterId: 'cap-clima',
        question: 'Por que a queda barométrica isolada de 0,09 inHg não explica fisicamente desconforto na bexiga natatória dos peixes?',
        options: [
          'Porque peixes não possuem órgãos internos',
          'Porque essa variação atmosférica equivale a apenas cerca de 3 centímetros de coluna d’água, enquanto luz, temperatura e vento pesam muito mais',
          'Porque a pressão atmosférica não existe sobre o oceano',
          'Porque o barômetro só funciona acima de 1.000 metros de altitude',
        ],
        correctIndex: 1,
        explanation: 'A água é cerca de 800 vezes mais densa que o ar: 0,09 inHg equivale a ~3 cm de profundidade. A atividade pré-frente responde principalmente à queda de luminosidade e agitação superficial.',
      },
    ],
  },
  {
    id: 'cap-03',
    number: '04',
    shortTitle: 'Iscas, Corrico e Sonar',
    title: 'Iscas Artificiais, Técnicas Brasileiras, Corrico e Eletrônica',
    subtitle: 'Das zaras, rigs soft, pesqueiros e Slow Pitch Jigging até o spread oceânico, Bait-and-Switch, barcos de pesca e o uso real de CHIRP, Radar e VHF.',
    summary:
      'Use o assistente de iscas, treine cadência no metrônomo, explore o spread oceânico, domine jigging, surfcasting, fly e a eletrônica de bordo.',
    readingMinutes: 18,
    plateImage: PLATES.coverCap04,
    plateCaption: 'Prancha 4.1: Coluna d’água em aquarela reunindo isca de superfície, plug de meia-água, camarão soft no fundo e metal jig com assist hooks.',
    interactiveToolsLabel: 'Prancha do Spread · Assistente + Metrônomo de Iscas · Coluna d’Água · Eletrônica e Dimensionadores',
    learningObjectives: [
      'Escolher e trabalhar iscas artificiais (superfície, meia-água e montagens soft) e os 5 arremessos essenciais.',
      'Conhecer técnicas brasileiras específicas: pesqueiros, surfcasting, costão rochoso, Speed/Slow Pitch Jigging e Fly Fishing.',
      'Montar um spread oceânico de 5 a 7 posições, preparar ballyhoo e executar o Bait-and-Switch sem "sancocho".',
      'Operar os fundamentos de embarcações esportivas, rádio VHF (Canais 16 e 72), sonar CHIRP e Radar em Bird Mode.',
    ],
    studyKeyPoints: [
      'Em água clara, use cores naturais e nado sutil; em água turva, priorize silhueta forte (chartreuse, osso, preto) e vibração/rattlin; no frio, jerkbaits suspending com pausas de 3 a 30 s.',
      'Slow Pitch Jigging (criado por Norihiro Sato): cerca de 1 g por pé de fundo (~3,3 g/m) com Assist Hooks; Surfcasting: shock leader de 10 lb por onça de chumbada.',
      'No corrico oceânico (7 a 9 nós), teasers e dredges atraem o marlin para o Bait-and-Switch; para wahoo (High-Speed Trolling), navega-se a 12 a 16 nós.',
      'VHF no Brasil: Canal 16 (emergência/chamada inicial), Canal 72 (barco-a-barco), Canal 70 (DSC/MMSI), sempre no modo U com Squelch bem ajustado.',
    ],
    curiosities: [
      {
        title: 'O teste dos 10 segundos do ballyhoo e a fama do "sancocho"',
        text: 'No corrico oceânico, um ballyhoo (peixe-agulha) montado um milímetro torto gira igual a uma broca, torce a linha inteira e espanta qualquer predador. Por isso todo bom marinheiro testa cada isca por 10 segundos ao lado da popa antes de soltá-la no tangão. E se o marlin atacar e o pescador puxar cedo demais antes de o peixe virar com a isca, arranca o ballyhoo da boca dele e leva no cais a brincadeira de ter dado um "sancocho"!',
      },
      {
        title: 'Como destocar uma garoupa sem arrebentar a linha',
        text: 'Quando uma garoupa ou badejo morde perto da pedra no costão ou parcel e corre para dentro da toca, ela abre os opérculos e trava o corpo nas rochas. Puxar com toda a força só vai ralar o líder até estourar. O truque clássico dos veteranos é exatamente o oposto: abra um pouco o freio, deixe a linha frouxa (ou sob tensão bem levinha) por 30 a 60 segundos. Sentindo que a pressão sumiu, muitas vezes o peixe sai sozinho da toca e você retoma a briga!',
      },
      {
        title: 'Arremessando debaixo de galhadas com Skipping',
        text: 'Sabe aquela brincadeira de infância de jogar pedrinha chata quicando na superfície da lagoa? No arremesso Skipping, o pescador usa exatamente essa física com iscas soft (shads ou frogs) para fazê-las deslizar quicando sob raízes de mangue e trapiches onde nenhum arremesso comum conseguiria chegar.',
      },
    ],
    chapterSummary: [
      'A escolha da isca segue três perguntas simples: profundidade do peixe, clareza da água e disposição (temperatura) do predador.',
      'Cada cenário brasileiro tem técnicas próprias: cevadeira e anteninha nos pesqueiros, shock leader e chumbada pirâmide na praia, Slow Pitch nos parcéis e tabela AFFTA (#3 a #12) no Fly.',
      'No corrico oceânico, as 6 posições (Teasers, Short/Long Corner, Short/Long Rigger e Shotgun) simulam um cardume fugindo na esteira da lancha.',
      'VHF no Canal 16 em escuta, CHIRP High/Low para ler fundo e cardumes e Radar em Bird Mode fecham a tríade eletrônica do mar aberto.',
    ],
    sections: [
      {
        id: 'optica-artificiais-arremessos',
        heading: 'O universo das iscas artificiais, rigs soft e os 5 arremessos',
        lead: 'Abrir uma caixa de iscas coloridas pela primeira vez parece entrar numa loja de doces. Mas todas elas se dividem em apenas três andares da água: superfície, meia-água e fundo.',
        body: [
          'Na superfície brilham a Zara (toques ritmados de ponta de vara que desenham um "Z" chamado walking the dog), o Stick (também apelidado de catimbinha, alternando toques e pausas como um peixinho moribundo), o Popper (boca côncava que cospe água), a barulhenta Hélice (adorada pelos grandes tucunarés-açus) e os Frogs anti-enrosco para vegetação fechada. Na meia-água entram os Twitchbaits, os Crankbaits com barbela e os indispensáveis Jerkbaits suspending: em dias gelados após frentes frias, deixar uma isca suspending parada imóvel por 3, 10 ou até 30 segundos costuma provocar o ataque que o recolhimento rápido nunca conseguiria.',
          'Para o fundo e estruturas, as iscas soft (camarões, shads e minhocas de silicone) resolvem quase tudo conforme a montagem: Jig Head (anzol chumbado clássico para canais limpos), No Sinker (sem peso para cair devagar em rasos), Texas e Florida Rig (anzol offset escondido dentro do silicone com chumbo bala para passar dentro de galhadas), Carolina Rig (chumbo correndo acima do líder longo) e Drop Shot (chumbada na ponta final deixando a isca suspensa dançando no mesmo ponto). E para colocar a isca onde o peixe mora, vale treinar os 5 arremessos: Overhead (por cima da cabeça, máximo alcance), Side Arm (lateral, excelente contra o vento), Pitching e Flipping (pêndulos silenciosos de curta distância sem espantar o peixe) e o divertido Skipping.',
        ],
        inlineFigure: {
          src: PLATES.fig04LureLayers,
          alt: 'Corte subaquático em aquarela exibindo os três andares das iscas artificiais: popper na superfície, jerkbait suspenso na meia-água e camarão soft anti-enrosco junto às raízes de mangue',
          caption: 'Os três andares da água: superfície com popper ou zara, meia-água com jerkbait suspending nas pausas e fundo junto às raízes com camarão soft em montagem anti-enrosco.',
          tag: 'CAMADAS · SUPERFÍCIE, MEIA-ÁGUA E FUNDO',
        },
      },
      {
        id: 'modalidades-brasileiras-pratica',
        heading: 'Pesqueiros, praia, costão, Slow Pitch Jigging e Fly Fishing',
        lead: 'Poucos países criaram tantas técnicas engenhosas quanto o Brasil. Do tambaqui no pesqueiro ao olho-de-boi a 120 metros de fundo, cada ambiente pede um ritmo próprio.',
        body: [
          'Nos pesqueiros brasileiros, os grandes tambaquis e tambacus deram origem a um vocabulário próprio: a dupla boia cevadeira + anteninha (imitando ração na flor d’água), o manhosinho e o palminho (isca bem rente à superfície), o diretinho (sem boia no meio do lago) e o dedo duro (pequena boia marcadora no fundo). Já na pesca natural de água doce, destacam-se o camarão vivo (mantido em aerador entre 18 e 24 °C), a rodada (barco descendo o rio solto), o sabiki para capturar iscas e a pesca de espera no Araguaia (onde às vezes se soltam 200 metros de linha rio abaixo para escapar dos botos espertos que acompanham o barco!).',
        ],
        bullets: [
          {
            lead: 'Surfcasting (praia) e Costão Rochoso:',
            text: 'Na praia, varas longas (3,90 a 4,50 m) usam shock leader dimensionado em 10 lb para cada onça (28 g) de chumbada, alternando chumbos Gota (distância), Pirâmide (correnteza média) e Grampo/Garateia (corrente forte). No costão, segurança vem antes do peixe: nunca dê as costas para o mar, evite chinelo liso em pedra úmida e lembre da técnica de afrouxar a linha para destocar garoupas.',
          },
          {
            lead: 'Speed Jigging vs. Slow Pitch Jigging:',
            text: 'Enquanto o Speed Jigging usa recolhimento vigoroso e contínuo para predadores explosivos como olho-de-boi e atum, o Slow Pitch Jigging (criado pelo mestre japonês Norihiro Sato) emprega varas parabólicas levíssimas e toques cadenciados para fazer o metal jig planar na descida (Long Falling) armado com Assist Hooks, usando cerca de 1 g por pé de fundo (~3,3 g/m).',
          },
          {
            lead: 'Fly Fishing e Ultralight / BFS:',
            text: 'No Fly, quem tem peso para arremessar não é a isca, mas a própria linha classificada na tabela AFFTA (do leve #3 para trutas e lambaris até o poderoso #12 para tarpons e dourados gigantes, medido em grains nos primeiros 30 pés). E no Ultralight ou BFS (Bait Finesse System), conjuntos de 2 a 6 lb transformam até peixes de 1 kg em brigas memoráveis.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig04SlowPitch,
          alt: 'Metal jig prateado planando de lado com assist hooks sobre uma laje rochosa enquanto um olho-de-boi sobe para inspecionar a queda',
          caption: 'Slow Pitch Jigging sobre parcel: o metal jig assimétrico plana na descida (Long Falling) imitando uma presa ferida, momento em que acontecem cerca de 80% dos ataques de olho-de-boi e olhete.',
          tag: 'PARCEL · SLOW PITCH JIGGING',
        },
      },
      {
        id: 'corrico-barcos-eletronica',
        heading: 'Corrico oceânico, cascos de pesca e a eletrônica da cabine',
        lead: 'Quando a lancha cruza a barra rumo ao azul, o barco inteiro vira uma grande máquina de atração combinando espuma, outriggers e instrumentos eletrônicos de alta precisão.',
        body: [
          'No spread clássico de corrico entre 7 e 9 nós, cinco a sete varas trabalham em escada da 2ª à 7ª onda atrás das hélices (Short/Long Corner, Short/Long Rigger nos tangões e Shotgun ao centro). Nas competições mais técnicas entra o eletrizante Bait-and-Switch: primeiro um dredge (cardume submerso sem anzol) e teasers trazem o marlin ou sailfish até poucos metros da popa; quando o peixe aparece com as nadadeiras elétricas acesas, o marinheiro recolhe o teaser e o pescador lança uma isca armada com Circle Hook (pitch bait), dando alguns segundos de linha solta (drop-back) para o peixe virar com segurança. Já para o velocista wahoo, entra o High-Speed Trolling entre 12 e 16 nós com chumbada inline e cabo de aço.',
        ],
        bullets: [
          {
            lead: 'Embarcações e conforto de combate:',
            text: 'As Sportfisher com flybridge dominam o corrico oceânico com ampla praça de popa, cadeira de combate (fighting chair) ou espaço stand-up e Tuna Tubes (tubos com água salgada bombeada que mantêm bonitos vivos). As Center Console oferecem circulação livre em 360° para poppers, jigging e fly; e as Walkaround equilibram uma pequena cabine frontal com passagem lateral até a proa.',
          },
          {
            lead: 'Sonar CHIRP, Omni Sonar e Bird Mode:',
            text: 'High CHIRP (130 a 250 kHz) desenha com nitidez cardumes em lajes rasas e médias; Medium CHIRP equilibra alcance e detalhe; Low CHIRP (28 a 75 kHz) varre até a quebra do talude. O Omni Sonar 360° (como Furuno CSH8L/CSH10) rastreia peixes ao redor do casco, enquanto o Radar em Bird Mode localiza bandos de aves a várias milhas.',
          },
          {
            lead: 'Rádio VHF Marítimo na prática:',
            text: 'No Brasil, opere no modo U (americano), ajuste o Squelch exatamente até silenciar a chiadeira, cadastre seu código MMSI de 9 dígitos na Anatel para emergências digitais no Canal 70, mantenha o Canal 16 livre para socorro e chamada inicial, use Canais 68/69 com marinas e migre para o Canal 72 para conversar entre lanchas.',
          },
        ],
      },
    ],
    quiz: [
      {
        id: 'c3-q1',
        chapterId: 'cap-03',
        question: 'Qual cor desaparece primeiro com a profundidade (já entre 4,5 e 6 metros) por causa da absorção das ligações O-H da água?',
        options: ['Azul', 'Verde', 'Vermelho', 'Violeta'],
        correctIndex: 2,
        explanation: 'A água absorve fótons vermelhos cerca de 100 vezes mais rápido que azuis; já aos 5 a 6 m o vermelho aparece como silhueta escura.',
      },
      {
        id: 'c3-q2',
        chapterId: 'cap-03',
        question: 'No Slow Pitch Jigging em um parcel a 90 metros (~295 pés) com correnteza moderada, qual a referência prática de peso inicial do jig?',
        options: [
          '30 g fixos',
          'Cerca de 1 grama por pé de profundidade (~300 g), ajustando conforme a correnteza',
          'Sempre metade da chumbada de praia',
          '1 grama a cada 10 metros',
        ],
        correctIndex: 1,
        explanation: 'A referência prática do Slow Pitch é cerca de 1 g por pé (~3,3 g/m), subindo o peso se a deriva ou corrente apertar.',
      },
      {
        id: 'c3-q3',
        chapterId: 'cap-03',
        question: 'No rádio VHF marítimo no Brasil, qual é a função do Canal 16 e qual canal serve para conversa barco-a-barco?',
        options: [
          'Canal 16 é exclusivo para emergência (Mayday/Pan-Pan) e chamada inicial; Canal 72 é barco-a-barco',
          'Canal 16 serve para conversar durante o torneio inteiro',
          'Canal 70 serve para transmissão de música',
          'Não existe diferença prática entre os canais VHF',
        ],
        correctIndex: 0,
        explanation: 'O Canal 16 (156,8 MHz) deve permanecer livre para emergências e chamadas iniciais; após o contato, migra-se para um canal de trabalho como o 72.',
      },
    ],
  },
  {
    id: 'cap-04',
    number: '05',
    shortTitle: 'Pesque-e-Solte',
    title: 'Anzóis, Barotrauma, Biologia e Pesque-e-Solte Científico',
    subtitle: 'O que estudos reais com centenas de peixes provaram sobre Circle Hooks, farpas, alicates de boca, barotrauma, marcação científica e reprodução das espécies.',
    summary:
      'Compare Circle Hook Inline (0°), Offset (15°) e Anzol J no diagrama anatômico, analise os estudos de Cooke (2022) e USF (2023) e simule a Lei de Boyle.',
    readingMinutes: 16,
    plateImage: PLATES.coverCap05,
    plateCaption: 'Prancha 5.1: Manejo horizontal com mãos molhadas na devolução do robalo e detalhe do Circle Hook Inline sem farpa.',
    interactiveToolsLabel: 'Diagrama Anatômico de Anzóis · Dados Cooke (2022) · Simulador de Barotrauma',
    learningObjectives: [
      'Ler a numeração universal de anzóis e entender por que o desvio Offset (15°) anula a proteção do Circle Hook.',
      'Aplicar os protocolos comprovados por Cooke (2022), Lépine (2023) e os estudos sobre Lip-Gripper e regra dos 10 segundos.',
      'Diferenciar peixes fisóclistos e fisóstomos, combater o barotrauma com descompressor e reanimar peixes de bico corretamente.',
      'Entender a biologia reprodutiva crítica de robalos, garoupas, tucunarés, piraíbas e meros para pescar com responsabilidade.',
    ],
    studyKeyPoints: [
      'Estudo na Guatemala (360 sailfishes): Circle Hook Inline (0°) teve 1,83× mais fisgadas, 20,75× menos sangramento e 85% de engate no canto da boca (vs. 27% no J-Hook). Offset de 15° sobe a fisgada profunda para 44%.',
      'Cooke et al. (2022): amassar a farpa cai rasgos de 39,1% para 6,5%; cortar a linha em anzol engolido reduz lesão branquial de 40,8% para 0%.',
      'Estudos em Bahamas (2007) e Austrália (2008): suspender peixes pelo Lip-Gripper causa lesão em 100% na vertical e ainda 80% a 81% mesmo na horizontal.',
      'Barotrauma (>15 a 20 m): estudo da USF (2023) provou que descompressores (SeaQualizer/Moro BFDD) dobram a sobrevivência contra a punção por agulha (50% a 75% de erro).',
      'Biologia: Robalo nasce macho e vira grande fêmea (hermafroditismo protândrico); Garoupa nasce fêmea e vira macho dominante (protogínico).',
    ],
    curiosities: [
      {
        title: 'O teste da mesa para desmascarar anzol Offset na loja',
        text: 'Nem sempre a embalagem deixa claro se um Circle Hook é realmente Inline (0°) ou tem torção lateral (Offset). Apoie o anzol deitado sobre um balcão plano: se o olho, a haste e a ponta tocarem todos juntos na superfície sem levantar, é um legítimo Inline 0°.',
      },
      {
        title: 'O marlin reanimado que nadou 419 milhas em 46 dias',
        text: 'Muita gente duvida se um peixe de bico realmente sobrevive após uma briga longa. Um estudo clássico de telemetria em Porto Rico acompanhou marlins reanimados corretamente (com a lancha andando devagar para a frente): um deles se recuperou tão bem que percorreu impressionantes 419 milhas náuticas em apenas 46 dias após a soltura!',
      },
      {
        title: 'O teste da apneia na hora da fotografia',
        text: 'Quer nunca mais exagerar no tempo de foto com o peixe fora d’água? Prenda sua própria respiração no segundo exato em que erguer o peixe para a câmera. Quando der vontade de respirar de novo (em torno de 10 segundos), é o sinal biológico perfeito para colocá-lo de volta na água.',
      },
    ],
    chapterSummary: [
      'Com isca natural visando pesque-e-solte, use Circle Hook Inline (0°) e nunca dê tranco seco: apenas recolha firme até a ponta girar no canto da boca.',
      'Amassar a farpa derruba lesões em seis vezes com perda mínima de embarque (93% vs. 96% segundo Lépine et al., 2023).',
      'Apoie sempre o peixe na horizontal com as mãos molhadas, evite pendurá-lo pelo alicate de boca e respeite a regra dos 10 segundos fora d’água.',
      'Em peixes fisóclistos de fundo (>15 a 20 m), use descompressor em vez de furar com agulha; na marcação científica (Tag & Release), aplique a tag a 45° no dorso e jamais faça speed tagging.',
    ],
    sections: [
      {
        id: 'geometria-anzois-estudos',
        heading: 'Numeração de anzóis e o experimento dos 360 sailfishes',
        lead: 'Escolher o anzol certo não é detalhe de vitrine: é a linha divisória entre devolver um peixe saudável que vai se reproduzir por mais dez anos ou condená-lo em silêncio após a foto.',
        body: [
          'A escala universal de tamanhos parece curiosa no início, mas faz sentido rápido: nos números simples (do 18 até o 1), quanto maior o número, menor o anzol; a partir do 1/0 até o 12/0, a lógica inverte e quanto maior o número, maior o anzol. Cada desenho tem seu território: Maruseigo e Chinu funcionam maravilhosamente com iscas naturais leves e redondos; Wide Gap e Offset/EWG armam iscas soft sem enroscar; e garateias reforçadas (2X a 6X) seguram a mordida brutal do tucunaré-açu sem abrir.',
          'Mas a maior revolução da pesca moderna veio dos experimentos científicos de campo na Guatemala (com 360 sailfishes) e na Flórida (75 sailfishes) comparando o tradicional Anzol J com o Circle Hook em iscas naturais. Os resultados deixaram o mundo da pesca de queixo caído:',
        ],
        bullets: [
          {
            lead: 'Circle Hook Inline (0°):',
            text: 'Com a ponta voltada a 90° para a haste no mesmo plano, ele entregou 1,83 vez MAIS taxa de fisgada efetiva, 20,75 vezes MENOS sangramento e 85% de engates limpos no canto da boca (apenas 2% profundos). O único segredo é não dar tranco seco: apenas aplique tensão firme e contínua.',
          },
          {
            lead: 'A armadilha do Circle Offset (15°):',
            text: 'Basta uma pequena torção lateral de 15° na ponta para destruir a magia! O desvio expõe o bico do anzol na garganta e faz a fisgada profunda disparar para 44%, empatando com o perigoso Anzol J comum (apenas 27% no canto da boca).',
          },
        ],
      },
      {
        id: 'manejo-cientifico-cooke',
        heading: 'Farpas, Lip-Gripper, 10 segundos e reanimação no costado',
        lead: 'Um peixe que bate a cauda e desaparece no fundo não está necessariamente salvo. Pesquisas de fisiologia pesqueira mostraram exatamente o que salva e o que machuca nos dois minutos decisivos após a captura.',
        body: [
          'A grande revisão científica de Cooke et al. (2022) e o levantamento de Lépine et al. (2023) desmontaram o velho medo de perder peixes com anzol sem farpa: amassar a farpa com alicate liso derruba rasgos esofágicos de 39,1% para 6,5% e sangramentos de 30,4% para 8,7%, mantendo praticamente a mesma taxa de embarque (93% sem farpa contra 96% com farpa!). E se o peixe engolir o anzol fundo perto das guelras? Tentar arrancar com alicate fere as brânquias em 40,8% dos casos; cortar a linha rente à boca zera a lesão branquial (0%) e o organismo expulsa ou oxida o metal com o tempo.',
          'Outro hábito popular que a ciência colocou em xeque foi o alicate de contenção labial (Lip-Gripper ou Boga Grip). Estudos conduzidos nas Bahamas (2007, com bonefish) e na Austrália (2008, com barramundi) comprovaram que pendurar peixes pesados verticalmente pela boca causa lesão mandibular ou espinhal em 100% dos exemplares e, mesmo usado na horizontal, o alicate metálico ainda machucou 80% a 81% das bocas ao torcer sob o debate do peixe. Nada supera as mãos bem molhadas apoiando a barriga na horizontal por no máximo 10 segundos fora d’água.',
          'Já no alto-mar, ao reanimar marlins ou sailfishes cansados ao lado da lancha, lembre-se de uma regra inegociável: a embarcação precisa avançar devagar PARA A FRENTE (1 a 2 nós) para a água oxigenada entrar pela boca e sair pelas guelras. Dar marcha à ré empurra água no sentido contrário e pode asfixiar o peixe em minutos.',
        ],
        inlineFigure: {
          src: PLATES.fig05ReviveForward,
          alt: 'Mãos com luvas ao lado do costado da lancha segurando gentilmente o bico de um sailfish submerso enquanto bolhas oxigenadas passam da boca para as guelras em movimento frontal',
          caption: 'Reanimação correta ao costado: lancha avançando suave para a frente (1 a 2 nós) para renovar oxigênio da boca até as guelras até o peixe recuperar força e cor.',
          tag: 'REANIMAÇÃO · FLUXO FRONTAL 1–2 NÓS',
        },
      },
      {
        id: 'barotrauma-biologia-especies',
        heading: 'Barotrauma, Tag & Release e a biologia secreta dos grandes reprodutores',
        lead: 'Pescar em parcéis profundos ou atrás de grandes matrizes exige entender um pouco de física de pressão e biologia reprodutiva para não derrubar, sem querer, uma geração inteira de peixes.',
        body: [
          'Os peixes dividem-se em dois grupos anatômicos: os fisóstomos (que têm um canal ligando a bexiga natatória ao esôfago para soltar gás) e os fisóclistos (como garoupas, badejos, pargos e namorados), cuja bexiga é totalmente fechada. Pela Lei de Boyle (+1 atmosfera a cada 10 metros), subir um peixe fisóclisto de 50 metros faz o ar interno expandir seis vezes, empurrando o estômago pela boca e saltando os olhos (barotrauma). Em 2023, um estudo da University of South Florida (USF) comprovou que devolver esses peixes ao fundo com um dispositivo descompressor (como SeaQualizer ou Moro BFDD) dobra a taxa de sobrevivência frente à antiga prática de furar com agulha, que erra o órgão correto em 50% a 75% das tentativas amadoras.',
          'Nos grandes torneios e barcos de pesquisa, muitos pescadores também praticam o Tag & Release em parceria com a The Billfish Foundation (que já soma mais de 280 mil registros de marcação): a etiqueta é inserida com aplicador em ângulo de 45° na musculatura dorsal, longe dos órgãos vitais, com o peixe calmo e controlado (jamais faça o perigoso "speed tagging" com o peixe saltando longe do barco).',
        ],
        bullets: [
          {
            lead: 'Robalo (hermafroditismo protândrico):',
            text: 'Quase todo robalo nasce macho e, apenas quando fica grande e maduro, transforma-se em fêmea reprodutora. Abater os maiores robalos-flecha elimina justamente as fêmeas mais férteis do estuário.',
          },
          {
            lead: 'Garoupa (hermafroditismo protogínico):',
            text: 'Funciona exatamente ao contrário: nasce fêmea e só os indivíduos mais velhos e enormes tornam-se machos dominantes. Retirar os gigantes deixa o recife sem machos para fecundar os ovos.',
          },
          {
            lead: 'Tucunaré, Piraíba e Mero:',
            text: 'Na época de ninho, o casal de tucunarés protege os filhotes com ferocidade; se retirados do ponto, predadores devoram a ninhada em minutos. Na bacia do Araguaia, o Projeto PeixAra documentou a queda do tamanho médio da gigante piraíba de 156,6 cm para 128,4 cm pela sobrepesca; e o colossal mero segue sob proteção estrita no Brasil pelo crescimento lentíssimo.',
          },
        ],
        callout: {
          label: 'Explore todas as 22 espécies brasileiras em aquarela',
          text: 'Abra a aba "Guia de Espécies" no menu superior para consultar a ficha naturalista de cada peixe brasileiro em ordem alfabética (A a Z), com prancha em aquarela, habitat, tralha ideal e status legal.',
        },
        inlineFigure: {
          src: PLATES.fig05DescenderBoyle,
          alt: 'Corte vertical do oceano em aquarela mostrando um dispositivo descompressor descendo uma garoupa de volta ao recife profundo com bolhas de ar comprimidas no fundo e expandidas na superfície',
          caption: 'Lei de Boyle na prática: o dispositivo descompressor leva o peixe fisóclisto de volta à pressão do parcel profundo, recomprimindo o gás da bexiga natatória sem perfurar órgãos.',
          tag: 'BAROTRAUMA · DESCOMPRESSOR',
        },
      },
    ],
    quiz: [
      {
        id: 'c4-q1',
        chapterId: 'cap-04',
        question: 'O que acontece com a taxa de fisgada profunda (esôfago/guelra) ao trocar um Circle Hook Inline (0°) por um Circle Hook Offset (15°)?',
        options: [
          'Cai para zero',
          'Salta de apenas 2% para 44%, igualando o índice perigoso do Anzol J comum',
          'Não muda absolutamente nada',
          'Impede o peixe de morder a isca',
        ],
        correctIndex: 1,
        explanation: 'A ponta desviada lateralmente (offset 15°) engancha antes de chegar ao canto da boca, elevando a fisgada profunda de 2% para 44%.',
      },
      {
        id: 'c4-q2',
        chapterId: 'cap-04',
        question: 'Qual é a forma mais segura e comprovada cientificamente de devolver um peixe de fundo capturado a 60 m com sinais de barotrauma?',
        options: [
          'Jogá-lo na superfície até afundar sozinho',
          'Usar um dispositivo descompressor (como SeaQualizer) para recomprimi-lo na profundidade de origem',
          'Segurá-lo na vertical pelo lip-gripper por 2 minutos',
          'Furar o estômago exposto com uma faca',
        ],
        correctIndex: 1,
        explanation: 'O descompressor usa a pressão hidrostática do fundo (Lei de Boyle) para reverter o barotrauma sem risco de perfurar órgãos internos.',
      },
      {
        id: 'c4-q3',
        chapterId: 'cap-04',
        question: 'Ao reanimar um marlin ou sailfish exausto ao lado da lancha antes da soltura, como o comandante deve conduzir a embarcação?',
        options: [
          'Em marcha à ré para puxar o peixe para trás',
          'Apenas em movimento lento para a frente (1 a 2 nós), mantendo fluxo natural de água oxigenada da boca para as guelras',
          'Parado com os motores desligados em mar parado',
          'Em alta velocidade a 12 nós',
        ],
        correctIndex: 1,
        explanation: 'Peixes de bico dependem de ventilação por fluxo frontal; dar ré força água ao contrário nas lamelas branquiais e pode sufocá-los.',
      },
    ],
  },
  {
    id: 'cap-05',
    number: '06',
    shortTitle: 'IGFA e Lei 2026',
    title: 'Regras IGFA, Bastidores de Torneios, Bandeiras e Lei 2026',
    subtitle: 'As 11 classes IGFA, os bastidores de um torneio de iate clube em 7 etapas, a linguagem secreta das bandeiras e a legislação ambiental brasileira atualizada.',
    summary:
      'Audite sua montagem IGFA, consulte a matriz de classes 20 a 130 lb, monte a adriça de bandeiras e domine a Licença Gov.br e as Portarias MMA 2026.',
    readingMinutes: 16,
    plateImage: PLATES.coverCap06,
    plateCaption: 'Prancha 6.1: Adriça de bandeiras de soltura, ilha santuário costeira protegida, bússola náutica e trena de auditoria IGFA.',
    interactiveToolsLabel: 'Auditor IGFA + Matriz 20 a 130 lb · Adriça de Bandeiras · Calendário e Quadro Legal 2026',
    learningObjectives: [
      'Aplicar os limites da IGFA para Linha Dupla, Líder, vara e a regra dos primeiros 5 metros, evitando as 6 causas de desclassificação.',
      'Conhecer os bastidores de um torneio de pesca em 7 etapas e os critérios de validação do Official Release.',
      'Ler e hastear corretamente a hierarquia de bandeiras (1 a 7) no tangão de boreste.',
      'Emitir a Carteira Federal pelo Gov.br sem cair em golpes e respeitar as Portarias MMA 2026, Cota Zero estadual, Piracema e Unidades de Conservação.',
    ],
    studyKeyPoints: [
      'IGFA (>20 lb salgada): Linha Dupla máx. 9,14 m (30 ft), Líder máx. 9,14 m (30 ft), soma combinada máx. 12,19 m (40 ft). Até 20 lb: 4,57 m / 6,10 m. Vara: ponta mín. 101,6 cm e cabo máx. 68,58 cm.',
      '6 Desclassificações IGFA: terceiro tocar na vara/carretilha/linha principal, apoiar vara na borda (rail-rodding), passar vara após fisgada, carretilha elétrica no combate, mutilação do peixe ou linha acima da classe.',
      'Official Release: marinheiro toca o líder (ou o nó entra na ponteira), peixe identificado em vídeo contínuo com Objeto do Dia e devolvido vivo.',
      'Licença Federal Gov.br 2026: R$ 20 (desembarcada) e R$ 60 (embarcada), isenta para aposentados, mulheres 60+ e homens 65+; lembre de clicar em "Enviar solicitação".',
      'Portarias GM/MMA nº 1.666 e 1.667/2026 (em vigor desde 27/10/2026): proteção rigorosa a mero, miragaia, peroá, badejo-mira, tambaqui selvagem, pargo-verdadeiro, tarpon, atum-azul e tubarões/raias; 500 m de plataformas (NORMAM).',
    ],
    curiosities: [
      {
        title: 'O detalhe da GoPro que já custou troféus em campeonato',
        text: 'Em torneios de soltura com validação por vídeo contínuo, tirar a câmera da cabine com ar-condicionado na hora do ataque faz a lente embaçar por condensação em segundos e invalida a identificação da espécie! Tripulações experientes deixam a câmera aclimatada na caixa aberta do lado de fora pelo menos 20 minutos antes do Lines In.',
      },
      {
        title: 'Por que bandeiras de soltura voam de cabeça para baixo?',
        text: 'Na etiqueta clássica dos iate clubes, hastear a bandeira do marlin ou sailfish invertida no tangão de boreste avisa ao cais ainda no horizonte que o peixe foi devolvido vivo ao mar. A flâmula "T" logo abaixo celebra a marcação científica (Tag & Release). E atenção à elegância: nunca deixe as bandeiras erguidas depois do meio-dia do dia seguinte!',
      },
      {
        title: 'Cuidado com o golpe da carteira de pesca nos anúncios de busca',
        text: 'Ao pesquisar "carteira de pescador" na internet, surgem sites patrocinados cobrando R$ 150 a R$ 300 por um serviço que custa apenas R$ 20 (desembarcada) ou R$ 60 (embarcada) direto no portal oficial gov.br. E outro detalhe: após pagar o boleto/PIX no Gov.br, muita gente esquece de voltar ao sistema para clicar no botão final "Enviar solicitação" e acaba pescando sem o PDF emitido!',
      },
    ],
    chapterSummary: [
      'A IGFA define 11 classes de linha (de 2 a 130 lb) e exige combate individual sem ajuda física na vara, carretilha ou linha principal.',
      'Em torneios modernos como o Cabo Frio Marlin Invitational, linhas mais finas rendem pontuação multiplicada e o registro em vídeo com Objeto do Dia valida o Official Release.',
      'A Licença Federal do Gov.br é simples, barata (R$ 20 / R$ 60) e obrigatória para adultos não isentos; estrangeiros sem CPF também dispõem de fluxo próprio no portal.',
      'Respeite integralmente as Portarias GM/MMA 1.666 e 1.667/2026, a IN SEAP 12/2005 (marlins), regimes estaduais de Cota Zero, a Piracema e as 5 áreas marinhas de exclusão.',
    ],
    sections: [
      {
        id: 'igfa-na-pratica',
        heading: 'Regras IGFA: 11 classes, 5 metros de tolerância e as 6 desclassificações',
        lead: 'Os regulamentos da International Game Fish Association existem desde 1939 com uma missão simples: garantir que toda captura registrada seja uma disputa justa entre um único pescador e o peixe dentro da classe declarada.',
        body: [
          'A IGFA organiza o esporte em 11 classes de linha, da levíssima 2 lb (1 kg) até a pesada 130 lb (60 kg). Nos recordes mundiais, uma amostra da linha é enviada a laboratório para comprovar que ela realmente rompe abaixo do limite declarado. Mas atenção: desde a atualização de 2017, a regra dos primeiros 5 metros permite emendar linhas ou reparar abrasões mantendo a auditoria justa, enquanto o tamanho da vara segue limites exatos (ponta mínima de 101,6 cm / 40 polegadas e cabo máximo de 68,58 cm / 27 polegadas).',
        ],
        bullets: [
          {
            lead: 'Limites de Linha Dupla e Líder (água salgada):',
            text: 'Acima de 20 lb (30, 50, 80 e 130 lb), cada segmento pode chegar a 9,14 m (30 pés), mas a soma combinada dos dois jamais pode ultrapassar 12,19 m (40 pés). Até 20 lb, o teto individual é 4,57 m (15 pés) e o combinado é 6,10 m (20 pés).',
          },
          {
            lead: 'As 6 causas clássicas de desclassificação (DQ):',
            text: '1) Qualquer outra pessoa tocar na vara, carretilha ou linha principal durante a briga (mesmo para ajustar o freio); 2) Apoiar a vara na borda do barco para fazer alavanca (rail-rodding); 3) Passar a vara para outro pescador depois da fisgada; 4) Usar carretilha elétrica no combate; 5) Peixe mutilado por tubarão ou hélice; 6) Usar anzóis ou comprimentos fora do regulamento.',
          },
          {
            lead: 'Os 3 critérios do Official Release:',
            text: 'A soltura conta pontos quando o marinheiro segura o líder (leadering) ou o nó de ligação entra na ponteira da vara, a espécie é claramente identificada no vídeo oficial e o peixe é solto vivo.',
          },
        ],
      },
      {
        id: 'bastidores-torneio-e-bandeiras',
        heading: 'Por dentro de um torneio de iate clube e o código das bandeiras',
        lead: 'Quem nunca acompanhou um campeonato oceânico imagina que os barcos simplesmente saem e voltam com histórias. Na prática, um torneio sério parece uma operação de relojoaria suíça dividida em sete etapas.',
        body: [
          'Tudo começa com 30 dias de antecedência na autorização oficial do Ministério da Pesca e Aquicultura (MPA). Na véspera da largada acontece a Reunião de Comandantes, onde são conferidos os canais de VHF, horários exatos de Lines In (linhas na água) e Lines Out (linhas recolhidas) e entregue o Cartão ou Objeto do Dia, que precisa aparecer no vídeo contínuo de cada soltura para provar a data da captura.',
          'Para sentir o nível de competitividade no Brasil, basta olhar o 32º Cabo Frio Marlin Invitational: embarcações tradicionais como Picante, Picolos e Greenflash disputam cada soltura ponto a ponto, com pontuação diferenciada conforme a classe de linha escolhida (pescar Marlin-Azul em linha 30 lb exige muito mais braço e tática do que em 80 lb, e paga muito mais pontos na tabela!). No regresso ao cais, ninguém precisa perguntar quem teve um grande dia: basta olhar para o tangão de boreste e ler a adriça de bandeiras, ordenada do topo para a base (1. Marlin-Azul, 2. Marlin-Branco, 3. Sailfish, 4. Atum, 5. Wahoo, 6. Dourado e 7. Flâmula "T" de Tag & Release).',
        ],
        inlineFigure: {
          src: PLATES.fig06OfficialRelease,
          alt: 'Marinheiro de luvas na popa da lancha tocando o líder com um marlin vivo na espuma enquanto outro tripulante registra a soltura oficial com câmera',
          caption: 'Official Release em torneios modernos: o marinheiro segura o líder (leadering) ao lado do costado, a espécie é gravada em vídeo contínuo com o Objeto do Dia e o peixe segue livre sem sair d’água.',
          tag: 'TORNEIO · OFFICIAL RELEASE EM VÍDEO',
        },
      },
      {
        id: 'lei-brasileira-2026',
        heading: 'Licença Gov.br, Portarias MMA 2026 e as 5 áreas fechadas',
        lead: 'Pescar dentro da lei no Brasil custa menos que um almoço, evita multas pesadíssimas e garante que nossos rios e recifes continuem cheios de vida.',
        body: [
          'A Carteira de Pescador Amador federal é emitida exclusivamente no portal gov.br: custa R$ 20 por ano na categoria Desembarcada e R$ 60 na Embarcada (válida em todo o país). Aposentados, mulheres a partir de 60 anos e homens a partir de 65 anos têm isenção da taxa, e turistas estrangeiros sem CPF contam com cadastro específico no portal.',
          'Em relação às espécies protegidas, o Brasil atualizou profundamente o marco ambiental com as Portarias GM/MMA nº 1.666 e 1.667/2026 (em vigor desde 27 de outubro de 2026), além de normas permanentes e estaduais que todo pescador precisa ter na ponta da língua:',
        ],
        bullets: [
          {
            lead: 'Espécies protegidas em 2026:',
            text: 'Captura e retenção proibidas para mero, miragaia, peroá, badejo-mira, pargo-verdadeiro, chernes, tambaqui selvagem de rio (pesqueiros de aquicultura têm regra própria), tarpon, atum-azul e diversos tubarões e raias. Atenção: embora o marlin-branco tenha saído de uma lista específica de extinção, continua sob devolução obrigatória em todo o Brasil pela IN SEAP 12/2005; e a garoupa-verdadeira tem defeso reprodutivo de 1º de novembro a 28 de fevereiro.',
          },
          {
            lead: 'Regimes estaduais rigorosos e Piracema:',
            text: 'Além da Piracema nacional (1º/nov a 28/fev), consulte sempre a regra estadual: Mato Grosso aplica a lei do Transporte Zero (até 2029), Goiás e Tocantins operam sob Cota Zero, Mato Grosso do Sul proíbe o abate do dourado (até março de 2027) e Minas Gerais exige licença própria do IEF.',
          },
          {
            lead: '5 Unidades de Conservação críticas e plataformas:',
            text: 'Nunca lance linha sem checar o mapa náutico junto ao Monumento Natural das Ilhas Cagarras (RJ), Estação Ecológica de Tamoios (Angra/Paraty), RESEX Marinha de Arraial do Cabo (regras exclusivas de pescadores locais), Parque Estadual da Laje de Santos e Refúgio de Alcatrazes (SP). E pela norma da Marinha (NORMAM), é terminantemente proibido aproximar-se a menos de 500 metros de plataformas de petróleo.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig06CoastalSanctuary,
          alt: 'Ilhas rochosas costeiras brasileiras cobertas de Mata Atlântica acima da água e cardumes livres sobre recifes preservados abaixo da linha d’água',
          caption: 'Berçários naturais protegidos (como Cagarras e Alcatrazes): áreas de exclusão de pesca funcionam como bancos genéticos que reabastecem toda a costa ao redor.',
          tag: 'CONSERVAÇÃO · SANTUÁRIOS COSTEIROS',
        },
      },
    ],
    quiz: [
      {
        id: 'c5-q1',
        chapterId: 'cap-05',
        question: 'Na classe 50 lb (>20 lb em água salgada), se você montar um Wind-On Leader de 9,14 m (30 pés), qual o máximo permitido para sua Linha Dupla (Bimini)?',
        options: ['9,14 m (30 pés)', '3,05 m (10 pés), pois a soma combinada não pode exceder 12,19 m (40 pés)', '6,10 m (20 pés)', 'Não existe limite combinado'],
        correctIndex: 1,
        explanation: 'Acima de 20 lb em água salgada, o teto combinado é 12,19 m (40 pés): 9,14 m + 3,05 m = 12,19 m.',
      },
      {
        id: 'c5-q2',
        chapterId: 'cap-05',
        question: 'Qual situação gera desclassificação (DQ) imediata no regulamento IGFA?',
        options: [
          'O marinheiro segurar o líder (leadering) quando o peixe encosta no barco',
          'Um colega segurar a vara ou regular o freio da carretilha enquanto o pescador ajeita o cinto durante a briga',
          'Usar carretilha elétrica apenas para recolher um dredge sem anzol',
          'Usar Circle Hook inline em isca natural',
        ],
        correctIndex: 1,
        explanation: 'Pela regra IGFA, qualquer assistência física de terceiros na vara, carretilha ou linha principal durante o combate desclassifica a captura.',
      },
      {
        id: 'c5-q3',
        chapterId: 'cap-05',
        question: 'Qual a distância mínima legal de segurança que embarcações de pesca esportiva devem manter de plataformas de petróleo no mar brasileiro?',
        options: ['50 metros', '150 metros', '500 metros (zona de exclusão obrigatória)', 'Não há restrição se o mar estiver calmo'],
        correctIndex: 2,
        explanation: 'A zona de segurança de 500 metros ao redor de plataformas de petróleo (NORMAM) é estritamente proibida à navegação e pesca.',
      },
    ],
  },
  {
    id: 'cap-06',
    number: '07',
    shortTitle: 'Cais, Segurança e Revisão',
    title: 'Vida de Cais, Manutenção, Etiqueta e Deck de Revisão',
    subtitle: 'O ritual pós-mar em 5 passos, os 10 erros que entregam um "calça branca", a Lei Suprema da Banana, primeiros socorros e 24 cartões para fechar o curso.',
    summary:
      'Execute o checklist pós-mar salvo na nuvem, monte sua mochila, evite os 10 erros clássicos, aprenda a etiqueta de convés e treine nos 24 flashcards.',
    readingMinutes: 14,
    plateImage: PLATES.coverCap07,
    plateCaption: 'Prancha 7.1: Fim de tarde no cais de madeira com rack de varas, borrifador de névoa doce, microfibra, calçado de sola clara e bolsa estanque.',
    interactiveToolsLabel: 'Checklist Pós-Mar e Mochila · Segurança · 24 Cartões de Memória · Glossário (38 Verbetes)',
    learningObjectives: [
      'Executar o protocolo pós-mar em 5 etapas sem corroer passadores nem destruir vedações MagSealed.',
      'Reconhecer e evitar os 10 erros clássicos que entregam um iniciante no cais ou na represa.',
      'Dominar os mandamentos de etiqueta e superstições de bordo, além das 6 perguntas inteligentes para puxar conversa com comandantes.',
      'Revisar os conceitos essenciais nos 24 cartões de memória e no glossário antes de brincar na Prova Final.',
    ],
    studyKeyPoints: [
      'Sequência pós-mar: 1) fechar drag, 2) enxaguar com névoa suave de água doce fria (nunca jato nem balde), 3) secar à sombra, 4) aliviar drag ao guardar, 5) lubrificar sem WD-40 nem óleo comum em MagSealed.',
      'Clássicos que entregam um "calça branca": enrolar multifilamento sem cama de nylon (arbor slip), dar tranco no Circle Hook, apertar fluorocarbono a seco e levantar a vara no high-sticking.',
      'Etiqueta de bordo: sola clara (non-marking), protetor em creme antes de subir, respeitar a Lei Suprema da Banana, gritar "Fish On!" na fisgada e zero lixo no mar.',
      'Em caso de trovões, abaixe imediatamente varas de carbono por serem excelentes condutoras de eletricidade.',
    ],
    curiosities: [
      {
        title: 'Por que o sal "invisível" destrói uma carretilha dentro do armário?',
        text: 'Quando a maresia seca sobre parafusos e pés de passadores, os microcristais de cloreto de sódio penetram sob o verniz e funcionam como pequenas esponjas higroscópicas que sugam umidade do ar mesmo com a tralha guardada no escuro. Cinco minutos de névoa doce suave ao descer no cais economizam anos de oficina.',
      },
      {
        title: 'A verdadeira origem da Lei Suprema da Banana a bordo',
        text: 'Tente subir em uma lancha de pesca com uma banana na mochila e observe o olhar assustado do comandante! A superstição nasceu nos navios mercantes do Caribe nos séculos passados: barcos carregados de banana precisavam correr para a fruta não apodrecer (rápido demais para pescar no trajeto) e ainda traziam aranhas tropicais escondidas nos cachos. Hoje a brincadeira é levada a sério por respeito à tradição, sem contar que casca no piso de fibra é tombo certo.',
      },
      {
        title: 'O que é "zóio de lula" na roda de cais?',
        text: 'Se alguém brincar no pier dizendo que você ficou com "zóio de lula", leve no bom humor: é o apelido carinhoso dos pescadores para quem exagerou na pescaria ou passou horas encarando a ponta da vara no sol com os olhos arregalados esperando o ataque. Faz parte da resenha saudável que torna esse esporte tão acolhedor!',
      },
    ],
    chapterSummary: [
      'Feche o drag para vedar a carretilha na lavagem suave e solte completamente o drag na hora de guardar para não achatar os discos de carbono.',
      'Jamais borrife WD-40 em molinetes ou carretilhas modernas: ele dissolve graxas protetoras e estraga vedações magnéticas MagSealed.',
      'Evitar os 10 erros clássicos (arbor slip, nó a seco, high-sticking, tranco no Circle Hook) transforma sua curva de aprendizado já na primeira semana.',
      'Boa convivência no convés (sola clara, creme solar fora do barco, zero lixo e perguntas curiosas ao comandante) abre todas as portas nos clubes e marinas.',
    ],
    sections: [
      {
        id: 'ritual-pos-mar',
        heading: 'Cinco minutos no cais que economizam anos de equipamento',
        lead: 'A água salgada é incansável: mesmo quando sua carretilha não cai no mar, o spray salino carregado pelo vento entra em cada fresta. A boa notícia é que proteger sua tralha leva menos de cinco minutos.',
        body: [
          'Esqueça receitas mirabolantes e siga sempre a ordem exata das 5 etapas ao retornar do mar ou do mangue:',
        ],
        bullets: [
          {
            lead: '1. Feche totalmente o drag antes de molhar:',
            text: 'Apertar o freio comprime as vedações internas e impede que a água empurre sal para dentro dos discos de carbono e rolamentos.',
          },
          {
            lead: '2. Enxágue com névoa suave de água doce fria:',
            text: 'Use um borrifador ou chuveirinho bem manso sobre passadores, reel seat e carretilha. Nunca aponte jato forte (ele injeta sal para dentro dos rolamentos!) e jamais mergulhe o equipamento em baldes.',
          },
          {
            lead: '3. Sacuda o excesso e seque à sombra:',
            text: 'Passe uma flanela de microfibra com carinho especial nos pés dos passadores e deixe secar em local arejado longe do sol escaldante.',
          },
          {
            lead: '4. Alivie o freio até o mínimo ao guardar:',
            text: 'Armazenar carretilhas com o drag apertado esmaga as arruelas de carbono, criando trancos (stick-slip) na próxima pescaria.',
          },
          {
            lead: '5. Lubrificação cirúrgica (ZERO WD-40):',
            text: 'O WD-40 tradicional é um solvente desengripante: ele lava embora a graxa marinha original e destrói o ferrofluido de molinetes Daiwa MagSealed. Use apenas óleo sintético específico de pesca onde o fabricante indicar.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig07PostSeaRinse,
          alt: 'Bancada de madeira com molinete de freio fechado e vara apoiados sobre flanela de microfibra recebendo névoa fina de borrifador de água doce ao lado de frasco conta-gotas de óleo',
          caption: 'Ritual pós-mar sem corrosão: freio fechado, névoa suave de água doce fria (jamais jato sob pressão), secagem à sombra em microfibra e freio totalmente aliviado ao guardar.',
          tag: 'MANUTENÇÃO · NÉVOA DOCE PÓS-MAR',
        },
      },
      {
        id: 'dez-erros-calca-branca',
        heading: 'Os 10 erros clássicos que entregam um "calça branca"',
        lead: 'Todo grande pescador já cometeu quase todos os tropeços abaixo no começo da caminhada. Conhecê-los antes da sua próxima saída corta anos de frustração.',
        body: [
          'Seja na beira de um pesqueiro ou na popa de uma lancha oceânica, os mesmos deslizes se repetem:',
        ],
        bullets: [
          {
            lead: 'Arbor slip e carretel mal cheio:',
            text: 'Enrolar multifilamento direto no eixo metálico liso faz o rolo inteiro girar em falso quando um peixe grande puxa. Sempre faça antes 10 a 15 voltas de nylon como base, e preencha o carretel deixando 2 mm de margem (nem vazio demais perdendo arremesso, nem estufado gerando cabeleira).',
          },
          {
            lead: 'Tranco no Circle Hook e nó a seco:',
            text: 'Dar ferrada seca no anzol circular arranca o anzol da boca do peixe; apertar fluorocarbono sem molhar queima o polímero no "rabinho de porco"; e usar nó Clinch em multifilamento solta o peixe da sua vida.',
          },
          {
            lead: 'High-sticking, freio travado e pressa na água fria:',
            text: 'Erguer a vara acima de 65° quebra a ponta; travar o drag no máximo estoura a linha; recolher rápido demais no frio passa longe do predador letárgico; e pendurar peixe pesado verticalmente no alicate machuca quem você queria soltar.',
          },
        ],
      },
      {
        id: 'cultura-etiqueta-conves',
        heading: 'Os 10 mandamentos de etiqueta, superstições e as 6 perguntas de cais',
        lead: 'Pescar bem também é sobre ser a melhor companhia possível no barco ou no barranco. Respeito à natureza, bom humor e curiosidade genuína conquistam qualquer tripulação.',
        body: [
          'No convés de uma lancha, pequenas atitudes fazem você parecer veterano já no primeiro embarque: use calçado náutico de sola clara (non-marking) para não riscar o piso branco; passe protetor solar em creme antes de subir (spray deixa a fibra feita sabão!); honre a Lei Suprema da Banana levando maçã ou uvas; jamais "encomende" peixe antes de sair do cais ("hoje vou pegar dois dourados pro jantar" dá azar na hora!); grite "Fish On!" quando fisgar para todos abrirem espaço e recolherem linhas vizinhas; nunca toque em varas calibradas ou eletrônicos sem pedir; leve todo o lixo e pedaços de linha de volta para terra; use óculos polarizados (protegem contra UV e contra garateias voando); e abaixe varas de carbono ao primeiro sinal de trovão.',
          'Quer quebrar o gelo e aprender em uma manhã o que levaria meses lendo sozinho? Chegue sem pose, diga que está dando os primeiros passos e puxe conversa com perguntas inteligentes como: "Qual a temperatura da água hoje?", "Vocês estão usando spread completo ou bait-and-switch com circle hook?" ou "Onde devo me posicionar se entrar um ataque duplo (double header)?". Nas ferramentas interativas logo abaixo, marque seu checklist pós-mar, monte sua mochila, revise primeiros socorros e teste sua memória nos 24 cartões!',
        ],
        inlineFigure: {
          src: PLATES.fig07DeckEtiquette,
          alt: 'Natureza-morta em aquarela com tênis náutico de sola branca, protetor solar em creme, óculos polarizados, maçã verde, uvas e uma pequena banana discretamente riscada no canto',
          caption: 'Cartilha bem-humorada de embarque: sola clara (non-marking), protetor em creme antes de subir, óculos polarizados, frutas práticas e respeito à lendária Lei Suprema da Banana.',
          tag: 'CONVÉS · ETIQUETA DE EMBARQUE',
        },
      },
    ],
    quiz: [
      {
        id: 'c6-q1',
        chapterId: 'cap-06',
        question: 'Como deve estar o freio (drag) da carretilha durante o enxágue em água doce e depois ao guardá-la?',
        options: [
          'Aberto na lavagem e fechado ao guardar',
          'Fechado na lavagem (para vedar contra entrada de sal/água) e completamente aliviado ao guardar',
          'Aberto nas duas etapas',
          'Fechado nas duas etapas',
        ],
        correctIndex: 1,
        explanation: 'Fechar o drag veda durante o enxágue suave; aliviar completamente ao guardar evita comprimir e deformar os discos de carbono.',
      },
      {
        id: 'c6-q2',
        chapterId: 'cap-06',
        question: 'Por que nunca se deve borrifar WD-40 tradicional dentro de carretilhas e molinetes modernos?',
        options: [
          'Porque congela em dias quentes',
          'Porque atua como solvente que dissolve a graxa marinha protetora e degrada sistemas vedados como o MagSealed',
          'Porque aumenta o peso da bobina',
          'Porque desbota a linha',
        ],
        correctIndex: 1,
        explanation: 'WD-40 remove a graxa das engrenagens e compromete o fluido magnético de vedação em molinetes modernos.',
      },
      {
        id: 'c6-q3',
        chapterId: 'cap-06',
        question: 'Por que protetor solar em spray é evitado a bordo de embarcações esportivas?',
        options: [
          'Porque interfere no GPS',
          'Porque o aerossol oleoso cai no piso de fibra, deixando o convés escorregadio e manchando estofados',
          'Porque dissolve cabos de aço',
          'Porque assusta aves marinhas',
        ],
        correctIndex: 1,
        explanation: 'O spray deixa o gelcoat molhado muito escorregadio, criando risco real de quedas durante o combate.',
      },
    ],
  },
];

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'final-01',
    chapterId: 'cap-01',
    question: 'Qual o peso e o local do recorde mundial absoluto IGFA de Marlin-Azul que pertence ao Brasil?',
    options: [
      '412,0 kg em Ilhabela (SP)',
      '636,0 kg (1.402 lb 2 oz) em Vitória (ES), capturado por Paulo Amorim em 1992',
      '520,5 kg em Salvador (BA), em 2001',
      '710,0 kg em Cabo Frio (RJ), em 1985',
    ],
    correctIndex: 1,
    explanation: 'Paulo Amorim capturou o Grander histórico de 636,0 kg em Vitória (ES) em 29/02/1992, recorde mundial absoluto All-Tackle.',
  },
  {
    id: 'final-02',
    chapterId: 'cap-02',
    question: 'Ao calibrar uma carretilha para classe 50 lb com Strike Drag em 15 lb (30%) de bobina cheia, o que ocorre com a tensão efetiva se o peixe reduzir o diâmetro da linha no carretel pela metade (50%)?',
    options: [
      'A tensão efetiva dobra para cerca de 30 lb (além do arrasto da linha na água)',
      'A tensão efetiva cai para 7,5 lb',
      'A tensão efetiva permanece exatamente em 15 lb',
      'O freio trava automaticamente em zero',
    ],
    correctIndex: 0,
    explanation: 'Pela física da alavanca (T_eff = T_0 × 100 / %cheio), reduzir o raio à metade dobra a tensão necessária para liberar linha.',
  },
  {
    id: 'final-03',
    chapterId: 'cap-02',
    question: 'Qual a diferença técnica entre Potência e Ação de uma vara de pesca?',
    options: [
      'São sinônimos para o comprimento total em pés',
      'Potência é a resistência (libragem) necessária para dobrar o blank; Ação é o ponto ao longo do blank onde a curva começa',
      'Potência define o número de passadores; Ação define a cor da resina',
      'Ação só existe em varas de bambu',
    ],
    correctIndex: 1,
    explanation: 'Potência (Light, Medium, Heavy) mede força/libragem; Ação (Extra-Fast, Fast, Moderate, Slow) descreve onde o blank flexiona.',
  },
  {
    id: 'final-04',
    chapterId: 'cap-clima',
    question: 'Na leitura de uma praia para pesca de arremesso, o que caracteriza uma canaleta produtiva e qual é a diferença entre Sizígia e Quadratura?',
    options: [
      'Canaleta é a faixa mais escura e calma entre bancos de areia; Sizígia traz correntes fortes (Cheia/Nova) e Quadratura traz variação menor e água mais limpa',
      'Canaleta é sempre o topo da duna seca; Sizígia ocorre apenas no inverno',
      'Quadratura gera as ondas mais altas e correntes mais violentas do mês',
      'Fases da Lua não influenciam a altura das marés costeiras',
    ],
    correctIndex: 0,
    explanation: 'Peixes patrulham as canaletas fundas e bordas de sangradouros; na Sizígia a amplitude é máxima, enquanto a Quadratura produz fluxo mais suave.',
  },
  {
    id: 'final-05',
    chapterId: 'cap-03',
    question: 'Na tática de corrico oceânico, qual é o papel do conjunto de Teasers e Dredges sem anzol?',
    options: [
      'Reduzir o consumo de combustível do barco',
      'Simular um cardume na esteira para atrair predadores até a popa e executar o Bait-and-Switch',
      'Substituir os outriggers em mares agitados',
      'Medir a salinidade superficial do oceano',
    ],
    correctIndex: 1,
    explanation: 'Teasers e dredges despertam o instinto de caça do marlin ou sailfish, aproximando o peixe da popa para a apresentação da isca armada.',
  },
  {
    id: 'final-06',
    chapterId: 'cap-03',
    question: 'No Slow Pitch Jigging em um parcel a 90 metros (~295 pés) de profundidade com correnteza moderada, qual a gramatura inicial recomendada?',
    options: ['60 g', '120 g', 'Cerca de 300 g (aproximadamente 1 g por pé de profundidade)', '800 g'],
    correctIndex: 2,
    explanation: '90 m equivalem a ~295 pés; aplicando cerca de 1 g por pé, chegamos à faixa ideal de ~300 g, ajustável conforme a corrente.',
  },
  {
    id: 'final-07',
    chapterId: 'cap-04',
    question: 'Qual a forma correta de fisgar um peixe que atacou uma isca natural armada com Circle Hook Inline (0°)?',
    options: [
      'Dar duas ferradas bruscas com a ponta da vara acima da cabeça',
      'Aplicar tensão contínua e suave (sem tranco seco) para o anzol deslizar e girar no canto da boca',
      'Soltar toda a linha até acabar o carretel',
      'Usar sempre anzol com offset de 15°',
    ],
    correctIndex: 1,
    explanation: 'A tensão progressiva permite que a geometria circular inline (0°) pivote naturalmente na comissura labial, evitando engolimento profundo.',
  },
  {
    id: 'final-08',
    chapterId: 'cap-04',
    question: 'O que comprovam os dados empíricos de conservação (Cooke et al., 2022) sobre pendurar peixes pesados na vertical pelo alicate de boca (lip-gripper)?',
    options: [
      'É o método mais seguro para peixes acima de 10 kg',
      'Causa lesão mandibular ou espinhal em 100% dos casos; o peixe deve ser sempre apoiado na horizontal com mãos molhadas',
      'Não causa impacto se o peixe ficar fora d’água por 3 minutos',
      'Substitui o descompressor em casos de barotrauma',
    ],
    correctIndex: 1,
    explanation: 'O peso corporal suspenso apenas pela mandíbula gera lesões severas; apoie sempre a barriga na horizontal e devolva em até 10 segundos.',
  },
  {
    id: 'final-09',
    chapterId: 'cap-05',
    question: 'Na regra IGFA de água salgada para classes acima de 20 lb (30 lb, 50 lb, 80 lb), qual o comprimento máximo permitido para a soma de Linha Dupla + Líder?',
    options: ['6,10 m (20 pés)', '9,14 m (30 pés)', '12,19 m (40 pés)', '18,28 m (60 pés)'],
    correctIndex: 2,
    explanation: 'Acima de 20 lb: máximo 9,14 m (30 ft) para cada segmento individual e máximo 12,19 m (40 ft) combinados.',
  },
  {
    id: 'final-10',
    chapterId: 'cap-06',
    question: 'Qual sequência representa o protocolo correto de manutenção pós-mar para preservar carretilhas e discos de freio?',
    options: [
      'Jato de alta pressão, banho de WD-40 e guardar com freio travado',
      'Fechar o freio, enxaguar com névoa suave de água doce, secar à sombra (sem WD-40) e aliviar totalmente o freio ao guardar',
      'Mergulhar a carretilha inteira em balde de água quente com detergente',
      'Nunca lavar com água doce para não enferrujar',
    ],
    correctIndex: 1,
    explanation: 'Drag fechado veda durante o enxágue suave; evitar WD-40 protege graxas e MagSealed; drag aliviado preserva as arruelas de carbono.',
  },
];
