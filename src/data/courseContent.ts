import type { QuizQuestion } from '../lib/courseProgress';
import type { RodActionId } from '../lib/fishingMath';
import { PLATES } from './coursePlates';
import type {
  BackpackKit,
  CourseChapter,
  CourseTrack,
  FishingSeasonBand,
  HotspotSpec,
  WorldRecordItem,
} from './courseTypes';
import { CHAPTERS_PART_1 } from './chaptersPart1';
import { CHAPTERS_PART_2 } from './chaptersPart2';
import { CHAPTERS_PART_3 } from './chaptersPart3';

export { PLATES };
export type {
  BackpackKit,
  CourseChapter,
  CourseTrack,
  FishingSeasonBand,
  HotspotSpec,
  WorldRecordItem,
};

export const COURSE_TRACKS: CourseTrack[] = [
  {
    id: 'trilha-1',
    number: 'Trilha I',
    title: 'Fundamentos Universais',
    subtitle: 'Os sentidos biológicos do predador, óptica subaquática, leitura de água, marés e eletrônica naval',
    chapterIds: ['cap-01', 'cap-02'],
  },
  {
    id: 'trilha-2',
    number: 'Trilha II',
    title: 'A Engenharia do Equipamento',
    subtitle: 'Física de varas e freios, ciência de polímeros, nós de alta retenção, iscas e biomecânica da fisgada',
    chapterIds: ['cap-03', 'cap-04', 'cap-05'],
  },
  {
    id: 'trilha-3',
    number: 'Trilha III',
    title: 'As Arenas de Pesca',
    subtitle: 'Dos 4 palcos clássicos brasileiros (praia, pesqueiros, costão e rios/mangues) às modalidades de elite',
    chapterIds: ['cap-06', 'cap-07'],
  },
  {
    id: 'trilha-4',
    number: 'Trilha IV',
    title: 'Ciência, Lei e Cultura',
    subtitle: 'Fisiologia do pesque-e-solte, legislação brasileira 2026, regras IGFA, bandeiras de boreste e segurança',
    chapterIds: ['cap-08', 'cap-09'],
  },
];

export const COURSE_CHAPTERS: CourseChapter[] = [
  ...CHAPTERS_PART_1,
  ...CHAPTERS_PART_2,
  ...CHAPTERS_PART_3,
];

export const WORLD_RECORDS: WorldRecordItem[] = [
  {
    species: 'Marlin-Azul do Atlântico',
    scientific: 'Makaira nigricans',
    weight: '636,0 kg',
    imperial: '1.402 lb 2 oz',
    angler: 'Paulo Amorim',
    location: 'Vitória (ES) · 29/02/1992',
    note: 'Capturado no talude capixaba a bordo da lancha Duda Mares, este Grander permanece como recorde mundial absoluto All-Tackle da IGFA há mais de três décadas.',
  },
  {
    species: 'Marlin-Branco',
    scientific: 'Kajikia albida',
    weight: '82,5 kg',
    imperial: '181 lb 14 oz',
    angler: 'Evandro Coser',
    location: 'Vitória (ES) · 08/12/1979',
    note: 'Marca histórica registrada em águas brasileiras. Hoje todos os Istiophoridae operam sob soltura obrigatória permanente (IN SEAP nº 12/2005).',
  },
  {
    species: 'Namorado',
    scientific: 'Pseudopercis numida',
    weight: '20,2 kg',
    imperial: '44 lb 8 oz',
    angler: 'Eduardo Baumeier',
    location: 'Cabo Frio (RJ) · 1998',
    note: 'Exemplar endêmico de parcéis profundos (60 a 160 m) da costa sudeste. Espécie fisóclista vulnerável (VU) que exige descompressor nas devoluções.',
  },
];

export const FIVE_MODALITIES = [
  {
    name: 'Pesqueiros, Rios e Represas (Água Doce)',
    depth: '1 a 25 m (Tanques esportivos, várzeas, poços e corredeiras)',
    targets: 'Tucunaré, Dourado, Trairão, Tambaqui (pesqueiros), Pintado, Piraíba, Pirarucu',
    tackle: 'Conjunto versátil 12 a 20 lb (pincho) · 40 a 60 lb (cevadeira) · 80 a 130 lb (espera de grandes bagres a 200 m).',
    beginnerNote: 'Porta de entrada acolhedora para treinar arremesso, sensibilidade de linha e manejo em berço molhado.',
  },
  {
    name: 'Estuário, Mangue e Costão Rochoso',
    depth: '0,5 a 25 m (Gamboas de maré e espumeiros de granito)',
    targets: 'Robalo-Flecha, Robalo-Peva, Anchova, Xaréu, Sargos, Tarpon',
    tackle: 'Varas rápidas 12 a 25 lb, multifilamento PE 1.0 a 2.5, camarão soft no jighead e plugs suspending.',
    beginnerNote: 'Escola fina de maré e segurança: no costão, leia as séries por 10 min e jamais pise no limo preto úmido.',
  },
  {
    name: 'Pesca de Praia (Surfcasting)',
    depth: '1ª à 3ª canaleta e bordas de sangradouros',
    targets: 'Pampo, Betara, Corvina, Robalo, Guaivira',
    tackle: 'Varas longas 3,90 a 4,50 m, molinete cônico long-cast e Shock Leader (10 lb por onça de chumbo) + dedeira.',
    beginnerNote: 'Antes de arremessar longe, leia onde a onda falha: a vala verde-escura a 30 m costuma guardar os melhores peixes.',
  },
  {
    name: 'Vertical Jigging (Speed e Slow Pitch)',
    depth: '35 a 180 m (Parcéis, lajes, cabeços e naufrágios)',
    targets: 'Olho-de-Boi, Olhete, Garoupa, Badejo, Namorado, Pargo-Rosa',
    tackle: 'Varas parabólicas técnicas, PE 1.5 a 4.0 e metal jigs de 80 a 400 g (~1 g por pé / 3,3 g/m de fundo).',
    beginnerNote: 'Modalidade cirúrgica de profundidade: tenha sempre descompressor pronto a bordo para reverter barotrauma.',
  },
  {
    name: 'Corrico Oceânico, Fly Fishing e BFS',
    depth: 'Talude (80 a 1.500 m) no Offshore · Rasos técnicos no Fly e BFS',
    targets: 'Marlin-Azul, Marlin-Branco, Sailfish, Atum, Wahoo · Fly (#3 a #12) · BFS (2 a 6 g)',
    tackle: 'Offshore: Lever Drag 2-Speed 30W–80W a 7–9 nós (Wahoo 12–16 nós) · Fly: linha WF + Strip-Set · BFS: bobina <7 g.',
    beginnerNote: 'Os laboratórios máximos da precisão mecânica, do trabalho de equipe no azul até a sutileza minimalista.',
  },
];

export const BEGINNER_KIT_PROFILES = [
  {
    id: 'primeiro-kit',
    label: 'Quero meu primeiro kit versátil',
    reelType: 'Molinete tamanho 2500 ou 3000 (4 a 6 rolamentos blindados · drag 6 a 9 kg)',
    rodSpec: 'Vara 6\'0" a 6\'6" (1,83 a 1,98 m) · Potência Média (10 a 20 lb ou 12 a 17 lb) · Ação Rápida (Carbono 24T/30T)',
    lineSpec: 'Multifilamento 4X ou 8X de 20 lb (PE 1.5, ~0,20 mm) sobre cama de nylon + 1,5 m de líder 100% fluorocarbono 0,37 mm',
    whyItWorks:
      'Zero risco de cabeleira contra o vento, arremessa desde camarão soft de 5 g até plugs de 18 g e atende represas, rios, pesqueiros leves e manguezais.',
    avoidTrap:
      'Fuja de kits genéricos anunciando "Carbono IM12" ou "18 rolamentos": Hexcel encerrou a tabela oficial no IM10 e rolamentos sem blindagem oxidam na primeira saída.',
  },
  {
    id: 'carretilha-artificiais',
    label: 'Quero precisão em artificiais (Tucunaré / Robalo / Dourado)',
    reelType: 'Carretilha perfil baixo · Chassi de alumínio · Relação 7.1:1 a 8.1:1 · Freio centrífugo, magnético ou DC',
    rodSpec: 'Vara 5\'8" a 6\'3" · Potência Média (14 a 17 lb no Sudeste; 20 a 25 lb para Dourado/Açu) · Ação Rápida',
    lineSpec: 'Multifilamento 8X de 25 a 40 lb (PE 2.0 a 3.0) + líder fluorocarbono 0,42 a 0,52 mm com Nó FG ou Alberto',
    whyItWorks:
      'O polegar pousado na bobina freia o plug no ar a centímetros da estrutura, permitindo centenas de pinchos diários sem fadiga.',
    avoidTrap:
      'Não comece regulando freios no zero com isca de 4 g contra o vento: inicie com zara/plug de 12–16 g e freio magnético em 70%.',
  },
  {
    id: 'praia-costeira',
    label: 'Quero pescar na praia ou costão',
    reelType: 'Molinete 4000–5000 SW (costão) ou 6000–8000 Carretel Cônico Long-Cast (praia)',
    rodSpec: 'Costão: 7\'6" a 9\'0" (15 a 30 lb) · Praia: 3,90 a 4,20 m (casting 100 a 200 g)',
    lineSpec: 'Praia: PE 1.2 + Shock Leader cônico (10 lb/oz de chumbo = 50–60 lb) · Costão: PE 2.5 + fluoro 0,52 mm',
    whyItWorks:
      'Combina linha principal finíssima que corta o vento lateral com ponteira de arranque capaz de suportar mais de 50 lb de aceleração no lançamento.',
    avoidTrap:
      'Nunca apoie o molinete na areia (use fincador) e jamais arremesse chumbo pesado com multifilamento sem dedeira e sem travar o drag antes.',
  },
  {
    id: 'embarcado-mar',
    label: 'Vou embarcar em parcéis ou alto-mar',
    reelType: 'Jigging: Molinete 6000–8000 SW ou Carretilha Slow Pitch · Corrico: Lever Drag 2-Speed 30W a 50W',
    rodSpec: 'Jigging: Vara parabólica PE 2–4 · Corrico: Stand-Up 5\'6" a 6\'0" classe 30–50 lb com passadores cerâmicos/roldanas',
    lineSpec: 'Vertical: Multi multicolorido PE 2.5 a 4.0 · Offshore: Backing Hollow Core + Top Shot Nylon IGFA + Wind-On (≤ 12,19 m soma)',
    whyItWorks:
      'Prioriza dissipação térmica, vedação contra salmoura e reserva de torque na marcha reduzida quando o peixe afunda.',
    avoidTrap:
      'Converse com o capitão antes de investir: lanchas oceânicas já possuem jogos padronizados de corrico calibrados para torneio.',
  },
];

export const ROD_HOTSPOTS: HotspotSpec[] = [
  {
    id: 'extra-fast-arc',
    label: 'Ação Extra-Rápida',
    xPct: 38,
    yPct: 12,
    title: 'Curva Extra-Rápida (Terço Superior)',
    detail:
      'Apenas os últimos 20% a 25% da ponteira dobram. Transmite toques sutis no fundo e crava anzol único de imediato, mas exige atenção rigorosa contra high-sticking (>65°).',
    metric: 'Flexão: 25% ponta · Bisturi tátil',
  },
  {
    id: 'parabolic-arc',
    label: 'Ação Lenta / Parabólica',
    xPct: 45,
    yPct: 58,
    title: 'Curva Parabólica (Slow Pitch e Amortecimento)',
    detail:
      'A flexão distribui-se por até 80% do blank, amortecendo cabeçadas violentas, protegendo linhas finas PE e impulsionando jigs assimétricos para o planeio lateral.',
    metric: 'Flexão: 80% do blank · Mola progressiva',
  },
  {
    id: 'carbon-blank',
    label: 'Blank Carbono Trançado',
    xPct: 83,
    yPct: 20,
    title: 'A Verdade Técnica: 24T, 30T e 40T vs. o Mito do "IM12"',
    detail:
      'A Hexcel encerrou sua escala aeroespacial oficial no IM10 ("IM12" é puro marketing). Avalie blanks pelo módulo real: 24T (robusto contra impactos), 30T (equilíbrio ideal) e 40T (levíssimo, porém mais sensível a choques e ângulos agudos).',
    metric: '24T tenaz · 30T versátil · 40T ultrassensível',
  },
  {
    id: 'fuji-guide',
    label: 'Passador Fuji Cerâmico',
    xPct: 83,
    yPct: 50,
    title: 'Passadores Cerâmicos (Alconite, SiC e Torzite)',
    detail:
      'Dissipam o calor intenso gerado pelo multifilamento em corridas rápidas sem abrir sulcos cortantes, enquanto armações inclinadas K-Frame expulsam laçadas de vento.',
    metric: 'Dissipação térmica · Anti-enrosco K-Frame',
  },
  {
    id: 'reel-seat',
    label: 'Reel Seat e Cabo',
    xPct: 83,
    yPct: 80,
    title: 'Reel Seat Exposto, Stand-Up e Gimbal',
    detail:
      'Nos conjuntos de arremesso, o contato direto do dedo com o blank amplifica a leitura de fundo; no oceano, o pé cruzado (gimbal) encaixa no cinto transferindo a carga dos braços para as pernas.',
    metric: 'Acústica tátil · Alavanca biomecânica',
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
    bestFor: 'Camarão soft no jighead, anzol offset em estrutura e fisgadas em boca óssea dura.',
    caution: 'Vulnerável ao high-sticking (>65°) ao lado do barco e pode rasgar bocas finas com freio fechado.',
  },
  {
    id: 'fast',
    name: 'Rápida',
    flexLabel: 'Dobra no 1/3 superior',
    bestFor: 'Escolha universal para zaras, sticks, twitchbaits, Tucunaré, Robalo e Dourado.',
    caution: 'Calibre o drag entre 25% e 30% quando usar multifilamento sem elasticidade.',
  },
  {
    id: 'moderate',
    name: 'Moderada',
    flexLabel: 'Dobra até metade do blank',
    bestFor: 'Crankbaits de barbela longa, hélices pesadas, iscas com garatéias pequenas e corrico.',
    caution: 'Exige varrida mais ampla em fisgadas longas se combinada com nylon elástico.',
  },
  {
    id: 'slow',
    name: 'Lenta (Parabólica)',
    flexLabel: 'Dobra progressivamente até o cabo',
    bestFor: 'Slow Pitch Jigging, Fly Fishing, Ultralight e amortecimento de grandes corridas em linha fina.',
    caution: 'Nunca bombeie levantando acima de 60° no Slow Pitch: trabalhe apontando baixo na linha (straight-pull).',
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
      'Calibrada com balança no cais entre 25% e 33% da linha na bobina cheia. Se o peixe esvaziar metade do raio do carretel, recue a alavanca para compensar F = τ / r.',
    metric: 'Strike: 25%–33% da classe',
  },
  {
    id: 'planetary-gears',
    label: 'Engrenagens 2-Speed',
    xPct: 25,
    yPct: 57,
    title: 'Caixa 2-Speed e Rolamentos Blindados',
    detail:
      'Marcha alta recolhe folga rápida quando o marlin corre para o barco; marcha baixa (1.3:1–1.7:1) vence atuns e garoupas no torque puro.',
    metric: 'Alta: CPT rápido · Baixa: torque bruto',
  },
  {
    id: 'spool-layers',
    label: 'Carretel e Camadas',
    xPct: 48,
    yPct: 62,
    title: 'Empilhamento Sem Arbor Slip e Controle de Inércia',
    detail:
      'Todo multifilamento exige cama inicial de nylon ou fita no eixo metálico. No alto-mar, empilham-se Hollow Core, Top Shot, Bimini Twist e Wind-On.',
    metric: 'Raio 50% = Tensão 2× (F = τ / r)',
  },
  {
    id: 'carbon-drag',
    label: 'Discos de Carbono',
    xPct: 65,
    yPct: 58,
    title: 'Arruelas de Carbono (Carbontex / HT-100)',
    detail:
      'Dissipam calor sem trancos iniciais (stick-slip). Guarde sempre a carretilha com o freio aliviado para não achatar os discos.',
    metric: 'Zero stick-slip térmico',
  },
];

export const SPOOL_LAYERS = [
  {
    id: 'backing',
    order: '01',
    name: 'Backing (Multifilamento Hollow Core + Cama)',
    spec: '400 a 600 yd · 50 a 80 lb · Base sobre cama anti-arbor slip',
    color: '#5F6368',
    detail:
      'Multiplica a capacidade do carretel por anos. Inicie sempre com 12 voltas de nylon no eixo de alumínio para impedir que o bloco inteiro patine sob tração.',
  },
  {
    id: 'topshot',
    order: '02',
    name: 'Top Shot (Monofilamento IGFA)',
    spec: '100 a 200 yd · Amortecimento elástico de 20%–25%',
    color: '#1A73E8',
    detail:
      'Inserido por dentro do Hollow Core (emenda finger-trap sem nó), absorve o impacto violento do ataque a 8 nós e facilita trocas econômicas.',
  },
  {
    id: 'double',
    order: '03',
    name: 'Linha Dupla (Bimini Twist)',
    spec: '2,5 a 3,0 m · Retenção de 98% a 100%',
    color: '#1F1F1F',
    detail:
      'Dobra a resistência no trecho final de maior abrasão. Atenção IGFA (>20 lb): Linha Dupla + Líder somados não podem passar de 12,19 m (40 pés).',
  },
  {
    id: 'windon',
    order: '04',
    name: 'Wind-On Leader (Sistema Peter Wright)',
    spec: '7,0 a 9,0 m · Loop-to-Loop que entra nos passadores',
    color: '#188038',
    detail:
      'Elimina o perigo antigo de enrolar líder na mão (hand-lining) com peixe verde na popa, permitindo recolher o líder suavemente para dentro do carretel.',
  },
] as const;

export const LINE_COMPARISON = [
  {
    material: 'Multifilamento (PE / UHMWPE)',
    refraction: 'Opaco (Exige líder)',
    density: '0,97 g/cm³ (Flutua)',
    stretch: '< 3% (Sensibilidade total)',
    waterAbs: '0% (Impermeável)',
    role: 'Linha principal moderna (mm ≈ 0,165 × √PE): corta vento e correnteza e transmite cada toque no fundo.',
  },
  {
    material: 'Fluorocarbono 100% (PVDF)',
    refraction: '1,42 (Água = 1,33)',
    density: '1,78 g/cm³ (Afunda rápido)',
    stretch: '12% a 15%',
    waterAbs: '0% (Mantém força)',
    role: 'Padrão-ouro em líderes: quase invisível na água limpa e duríssimo contra ostras, pedras e lixas bucais.',
  },
  {
    material: 'Monofilamento (Nylon / Poliamida)',
    refraction: '1,52 (Mais visível)',
    density: '1,14 g/cm³ (Neutro/lento)',
    stretch: '20% a 30% (Mola)',
    waterAbs: 'Até 10% (Perde 10%–15%)',
    role: 'Excelente amortecedor para hélices/garatéias finas, top shots de corrico e cama antiderrapante no eixo.',
  },
];

export const KNOT_RETENTION_DATA = [
  { name: 'Nó FG (Multi -> Líder Fluoro)', retention: 99, verdict: 'Mais fino do mundo: abraça o líder reto sem dobrá-lo e passa livre nos micro-passadores.' },
  { name: 'Nó Palomar (Anzol / Girador / Snap)', retention: 98, verdict: 'Dupla passagem pelo olho: rápido, simétrico e imbatível em multifilamento e fluorocarbono.' },
  { name: 'Nó Alberto (Multi -> Líder Rápido)', retention: 95, verdict: 'Sete voltas de ida e sete de volta na alça do líder: ideal para refazer rápido em barco balançando.' },
  { name: 'Non-Slip Loop / Rapala (Plugs)', retention: 92, verdict: 'Cria uma gota livre no pitão que destrava o zigue-zague natural de zaras, sticks e minnows.' },
  { name: 'Clinch Comum em Multifilamento', retention: 72, verdict: 'REPROVADO no multi liso: escorrega sob impacto; restrinja-o ao nylon ou substitua pelo Palomar.' },
];

export const REEL_50W_DUEL = [
  {
    model: 'Shimano Tiagra 50W LRS',
    strength: 'Padrão histórico dos iate clubes brasileiros: curva de freio sedosa, vedação confiável e altíssima revenda.',
    tradeoff: 'Conjunto um pouco mais pesado em combates longos stand-up.',
  },
  {
    model: 'Penn International 50VISW',
    strength: 'Usinagem robusta americana, ajuste flexível Versa-Drag e acesso mecânico simples.',
    tradeoff: 'Acionamento de câmbio e alavanca mais firme e industrial.',
  },
  {
    model: 'Okuma Makaira 50WII SEa',
    strength: 'Sistema Dual Force Drag banhado em graxa Cal’s e engrenagens helicoidais silenciosas de altíssimo torque.',
    tradeoff: 'Rede de peças específicas mais concentrada nos grandes centros.',
  },
];

export const TROLLING_POSITIONS: HotspotSpec[] = [
  {
    id: 'teaser-dredge',
    label: 'Teasers / Dredge',
    xPct: 50,
    yPct: 48,
    title: 'Teasers e Dredges (Chamarizes Sem Anzol)',
    detail:
      'Simulam bola compacta de sardinhas/lulas colada à espuma das hélices para erguer Marlins e Sailfish na cara da popa no Bait-and-Switch.',
    metric: '1ª e 2ª onda · Zero anzol · Atração pura',
  },
  {
    id: 'short-corner',
    label: 'Short Corner',
    xPct: 38,
    yPct: 63,
    title: 'Short Corner (Borda Curta · 2ª Onda)',
    detail:
      'Isca grande de cabeça chanfrada (slant/plunger) soltando túnel de fumaça branca logo atrás da popa. Posição favorita do grande Marlin-Azul.',
    metric: '15 a 20 m · Classe 50 a 80 lb',
  },
  {
    id: 'long-corner',
    label: 'Long Corner',
    xPct: 62,
    yPct: 64,
    title: 'Long Corner (Borda Longa · 3ª Onda)',
    detail:
      'Trabalha escalonada uma onda atrás do Short Corner evitando embolar nas curvas da embarcação.',
    metric: '25 a 30 m · Transição da esteira',
  },
  {
    id: 'short-rigger',
    label: 'Short Rigger',
    xPct: 16,
    yPct: 67,
    title: 'Short Rigger (Clipe Interno · 4ª Onda)',
    detail:
      'Aberta pelo outrigger exatamente no corredor entre a espuma turbulenta e a água azul limpa. Campeã para Dourados, Atuns e Marlins.',
    metric: '30 a 40 m · Corredor lateral',
  },
  {
    id: 'long-rigger',
    label: 'Long Rigger',
    xPct: 85,
    yPct: 67,
    title: 'Long Rigger (Ponta Externa · 5ª/6ª Onda)',
    detail:
      'Água azul limpa fora do ruído do casco: perfeita para ballyhoo natural armado com Circle Hook Inline 0° para Marlin-Branco e Sailfish.',
    metric: '45 a 60 m · Água limpa externa',
  },
  {
    id: 'shotgun',
    label: 'Shotgun (Centro)',
    xPct: 50,
    yPct: 87,
    title: 'Shotgun / Way-Back (Centro · 7ª Onda)',
    detail:
      'Lá atrás no fim da esteira com jet head ou bullet: fatal para Albacoras-Laje (Yellowfin) ariscas e Wahoos.',
    metric: '80 a 100 m · Centro distante',
  },
];

export const WATER_ZONES = [
  {
    id: 'surface',
    name: 'Superfície e Epilímnio (0 a 6 m)',
    color: '#188038',
    lightNote: 'Fótons vermelhos são absorvidos ~100× mais rápido que azuis: aos 5–6 m o vermelho já vira cinza-chumbo escuro.',
    species: 'Tucunaré, Robalo, Dourado, Traíra, Dourado-do-Mar, Sailfish',
    tactic: 'Zaras, sticks, poppers e hélices. Água limpa pede cores translúcidas/naturais; água turva pede cítrico/osso/preto e vibração.',
  },
  {
    id: 'thermocline',
    name: 'Meia-Água e Termoclina (6 a 30 m)',
    color: '#1A73E8',
    lightNote: 'Laranja e amarelo somem até ~14 m; o verde chega a ~22 m. Em represas estratificadas, os peixes ativos ficam ACIMA da termoclina.',
    species: 'Atum-Amarelo, Anchova, Olhete, Cavala, Tucunaré pós-frente fria',
    tactic: 'Jerkbaits suspending com pausas longas (regra Q10), crankbaits, shads e speed jigging guiado pelo High CHIRP.',
  },
  {
    id: 'shelf',
    name: 'Parcéis, Lajes e Fundos (30 a 180 m)',
    color: '#174EA6',
    lightNote: 'Restam azul-violeta, contraste negro de silhueta, UV/Glow e ondas acústicas na linha lateral.',
    species: 'Garoupa, Badejo (C&R Port. 59-C), Sirigado (C&R), Namorado, Olho-de-Boi, Pargo-Rosa',
    tactic: 'Slow Pitch Jigging (~3,3 g/m) e descompressor obrigatório a bordo para reverter barotrauma pela Lei de Boyle.',
  },
  {
    id: 'pelagic-drop',
    name: 'Quebra do Talude e Ressurgência (> 200 m)',
    color: '#202124',
    lightNote: 'Encontro da água verde fria rica em nutrientes (14–17 °C em Cabo Frio) com o azul quente (25 °C) da Corrente do Brasil.',
    species: 'Marlin-Azul, Marlin-Branco, Sailfish, Espadarte, Wahoo, Albacora-Bandolim',
    tactic: 'Cruze SST, Low CHIRP e as aves: Trinta-réis (1 m), Atobás em picada (20 m) e Fragatas secas no alto sombreando troféus.',
  },
];

export const BOAT_ELECTRONICS_DATA = [
  {
    id: 'vhf',
    title: 'Rádio VHF Marítimo e DSC',
    subtitle: 'Modo Americano (U) · Canais 16, 70 e 72',
    points: [
      'Canal 16 (156,8 MHz): exclusivo para socorro (Mayday), urgência (Pan-Pan), avisos (Sécurité) e chamada rápida de 5 segundos.',
      'Canal 70: reservado digitalmente ao botão vermelho Distress DSC integrado ao GPS (exige registro MMSI de 9 dígitos na Anatel).',
      'Canal 72: conversa tática barco-a-barco na pescaria; Canais 68/69: marinas e iate clubes. Jamais opere na tabela Internacional (I) no Brasil.',
    ],
  },
  {
    id: 'sonar',
    title: 'Sonar CHIRP (High vs. Low) e Omni 360°',
    subtitle: 'Varredura multifrequência da coluna d’água',
    points: [
      'High CHIRP (130–250 kHz): feixe estreito de altíssima definição até ~80 m que separa predadores colados ao parcel ou naufrágio.',
      'Low CHIRP (28–75 kHz): ondas longas que alcançam 300 a 760 m no corte do talude marcando cardumes fundos e termoclina.',
      'Omni Sonar 360°: rastreia marlins lateralmente a centenas de metros; no OWC 2026 há pontuação bônus para quem pesca sem Omni Sonar.',
    ],
  },
  {
    id: 'radar',
    title: 'Radar Bird Mode e Mapas SST',
    subtitle: 'Olhos eletrônicos além do horizonte',
    points: [
      'Antenas abertas (open-array) no modo aves detectam bandos ativos entre 4 e 15 milhas náuticas antes de qualquer binóculo.',
      'Mapas de satélite SST (Temperatura Superficial) e Clorofila revelam na véspera a parede exata entre água costeira e água azul.',
    ],
  },
  {
    id: 'hulls',
    title: 'Arquitetura de Cascos e Tuna Tubes',
    subtitle: 'Sportfisher, Center Console e Catamarã',
    points: [
      'Sportfisher (Flybridge): praça de popa baixa e visão alta do capitão para ler marlins subindo nos teasers.',
      'Center Console / Walkaround: giro livre 360° para poppers, fly, jigging e arremesso costeiro.',
      'Tuna Tubes: tubos pressurizados de alto fluxo que mantêm bonitos e cavalinhas vivos sem bater o focinho.',
    ],
  },
];

export const CONSERVATION_CHART_DATA = {
  hookGeometry: [
    { label: 'Circle Inline (0°)', mouthPct: 85, gutPct: 2, bleedPct: 4, note: 'Ponta alinhada à haste: escorrega da garganta e trava na comissura labial (~98% de soltura limpa).' },
    { label: 'Circle Offset (15°)', mouthPct: 52, gutPct: 44, bleedPct: 19, note: 'ARMADILHA: o desvio lateral fisga estômago/brânquias igual ao Anzol J e reprova na IGFA!' },
    { label: 'Anzol J Comum', mouthPct: 27, gutPct: 44, bleedPct: 26, note: 'Em isca natural engolida, quase metade resulta em lesão visceral profunda.' },
  ],
  cookeHandling: [
    { label: 'Anzol sem farpa (amassada)', injuryPct: 6.5, comparison: 'vs. 39,1% com farpa', summary: 'Reduz em 6× a lesão tecidual e garante liberação dentro da Regra dos 10 Segundos.' },
    { label: 'Cortar a linha (engolido)', injuryPct: 0, comparison: 'vs. 40,8% tentando arrancar', summary: 'Anzol fundo nas brânquias? Corte o líder rente à boca em vez de rasgar órgãos com alicate.' },
    { label: 'Apoio horizontal molhado', injuryPct: 4, comparison: 'vs. 100% no Lip-Gripper vertical', summary: 'Pendurar peixes pesados verticalmente pela boca lesiona mandíbula e vértebras em 100% dos casos.' },
  ],
};

export const IGFA_CLASS_MATRIX = [
  { cls: '20 lb (10 kg)', maxDouble: '4,57 m (15 ft)', maxLeader: '4,57 m (15 ft)', maxCombined: '6,10 m (20 ft)', strike30: '6 lb (2,7 kg)', typicalUse: 'Sailfish técnico, Marlin-Branco leve, Dourado e Robalo' },
  { cls: '30 lb (15 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '9 lb (4,1 kg)', typicalUse: 'Torneios de Marlin-Branco, Sailfish e Albacora-Laje' },
  { cls: '50 lb (24 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '15 lb (6,8 kg)', typicalUse: 'Classe rainha dos iate clubes brasileiros (Marlin-Azul e Atum)' },
  { cls: '80 lb (37 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '24 lb (10,9 kg)', typicalUse: 'Marlin-Azul Grander, Wahoo High-Speed e Piraíba' },
  { cls: '130 lb (60 kg)', maxDouble: '9,14 m (30 ft)', maxLeader: '9,14 m (30 ft)', maxCombined: '12,19 m (40 ft)', strike30: '39 lb (17,7 kg)', typicalUse: 'Cadeira oceânica pesada para gigantes e Espadarte abissal' },
];

export const TROPHY_FLAGS = [
  {
    id: 'marlin-azul',
    rank: 1,
    name: '#1 · Marlin-Azul (Topo da Adriça)',
    color: '#174EA6',
    accent: '#FFFFFF',
    rule: 'Posição #1 suprema no topo do outrigger de boreste. Hasteada de cabeça para baixo celebra a soltura viva obrigatória.',
  },
  {
    id: 'marlin-branco',
    rank: 2,
    name: '#2 · Marlin-Branco / Spearfish',
    color: '#1A73E8',
    accent: '#FFFFFF',
    rule: 'Posição #2 logo abaixo do Marlin-Azul. Retenção 100% proibida no Brasil (IN SEAP nº 12/2005) — voa sempre invertida.',
  },
  {
    id: 'sailfish',
    rank: 3,
    name: '#3 · Sailfish (Agulhão-Vela)',
    color: '#188038',
    accent: '#FFFFFF',
    rule: 'Posição #3 fechando a nobreza dos peixes de bico (Istiophoridae), também hasteada invertida na soltura.',
  },
  {
    id: 'dourado',
    rank: 4,
    name: '#4 · Dourado-do-Mar (Mahi-Mahi)',
    color: '#B06000',
    accent: '#FFFFFF',
    rule: 'Posição #4 na hierarquia clássica de boreste, imediatamente abaixo dos peixes de bico.',
  },
  {
    id: 'wahoo',
    rank: 5,
    name: '#5 · Wahoo (Cavala-Impigem)',
    color: '#374151',
    accent: '#FFFFFF',
    rule: 'Posição #5 do velocista oceânico capturado em corrico rápido (12 a 16 nós), abaixo do Dourado e acima dos Atuns.',
  },
  {
    id: 'atum',
    rank: 6,
    name: '#6 · Atuns (Yellowfin / Albacoras)',
    color: '#C5221F',
    accent: '#FFFFFF',
    rule: 'Posição #6 destinada aos tunídeos oceânicos, abaixo do Wahoo e acima da flâmula de Tubarão.',
  },
  {
    id: 'tubarao',
    rank: 7,
    name: '#7 · Tubarão (Soltura Imediata)',
    color: '#5F6368',
    accent: '#FFFFFF',
    rule: 'Posição #7 na base das espécies na adriça de boreste (espécies ameaçadas têm captura proibida; soltura imediata na água).',
  },
  {
    id: 'release-tag',
    rank: 8,
    name: 'Flâmula "T" (Tag Científico · Arriar até 12h)',
    color: '#0F766E',
    accent: '#FFFFFF',
    rule: 'Voa abaixo da bandeira invertida quando o peixe recebeu Tag de telemetria/marcação. Arrie todas as bandeiras até 12h00 do dia seguinte.',
  },
];

export const POST_SALTWATER_STEPS = [
  {
    id: 'step-1-drag',
    title: '1. Feche totalmente o freio (Drag) antes de molhar',
    detail:
      'Apertar o freio comprime as juntas e veda a caixa das arruelas de carbono, impedindo que a água de lavagem arraste sal externo para dentro.',
  },
  {
    id: 'step-2-rinse',
    title: '2. Enxágue com névoa suave de água doce fria (sem jato forte)',
    detail:
      'Passe chuveirinho fraco ou borrifador em passadores, linha, reel seat e chassi. Jamais use lavadora de pressão nem mergulhe em balde.',
  },
  {
    id: 'step-3-dry',
    title: '3. Sacuda o excesso e seque à sombra com microfibra',
    detail:
      'Limpe bem os pés dos passadores (onde a salmoura se esconde sob a resina) e deixe respirar fora do sol e fora de capas fechadas úmidas.',
  },
  {
    id: 'step-4-no-wd40',
    title: '4. PROIBIDO WD-40 tradicional: use apenas óleo náutico de pesca',
    detail:
      'O WD-40 comum é solvente: derrete a graxa marinha das engrenagens e destrói o fluido magnético MagSealed. Pingue apenas 1 gota de óleo sintético específico no rolete guia.',
  },
  {
    id: 'step-5-release-drag',
    title: '5. Alivie totalmente o freio (Free) para guardar no armário',
    detail:
      'Com tudo seco, solte estrela ou alavanca até zero pressão para as arruelas de carbono não sofrerem deformação permanente.',
  },
];

export const BEGINNER_TEN_ERRORS = [
  { error: 'Comprar tralha superdimensionada e cair no marketing do "IM12 / 18 rolamentos"', fix: 'Comece leve e equilibrado (vara 24T/30T de 12–20 lb + molinete 2500/3000 com 4–6 rolamentos blindados).' },
  { error: 'Amarrar multifilamento direto no carretel liso e usar nó Clinch simples', fix: 'Faça 12 voltas de cama de nylon (evita arbor slip) e use Palomar nos terminais e FG/Alberto no líder.' },
  { error: 'Apertar nó de fluorocarbono a seco', fix: 'Lubrifique sempre com saliva ou água antes de puxar para o calor do atrito não vitrificar o polímero.' },
  { error: 'Levantar a vara acima de 65° com o peixe colado ao barco (High-Sticking)', fix: 'Mantenha o ângulo seguro perto de 45° para carregar o butt da vara sem explodir a ponteira.' },
  { error: 'Girar a manivela do molinete enquanto o peixe toma linha no freio', fix: 'Pare de girar enquanto o drag canta! Girar em falso torce toda a linha e gera cabeleiras depois.' },
  { error: 'Dar tranco seco com Circle Hook ou afrouxar linha no salto do Dourado', fix: 'No Circle Inline 0° apenas recolha firme; no Dourado mantenha linha 100% esticada e vara baixa (reverência é só no Tarpon!).' },
  { error: 'Lançar chumbo pesado na praia sem Shock Leader e sem dedeira', fix: 'Use arranque de 10 lb por onça de chumbo (150 g -> 50–60 lb), freio travado no disparo e dedeira protetora.' },
  { error: 'Deixar o peixe 1 minuto no ar ou pendurá-lo verticalmente pelo queixo', fix: 'Aplique a Regra dos 10 Segundos (prenda o fôlego!), mãos molhadas na horizontal e descompressor no fundo.' },
  { error: 'Confundir Pargo-Verdadeiro (proibido) com Pargo-Rosa ou reter Sirigado/Tambaqui selvagem', fix: 'Confira a nadadeira anal (pontuda = proibido; redonda = rosa) e consulte o Guia de Bolso 2026 antes de abater.' },
  { error: 'Bater papo no Canal 16 do VHF ou borrifar WD-40 na carretilha após o mar', fix: 'Use Canal 16 só para chamada/socorro (mude pro 72) e lave a tralha com drag fechado sem solventes.' },
];

export const DECK_ETIQUETTE_RULES = [
  {
    error: 'Embarcar com banana na mochila',
    fix: 'Mais antiga tradição dos iate clubes e lanchas oceânicas: além do folclore de espantar o peixe, a casca é um perigo no convés. Leve maçã ou uvas!',
  },
  {
    error: 'Subir a bordo de sola preta ou chinelo liso em costão/convés',
    fix: 'No barco, use tênis náutico de sola clara (non-marking); no costão, calçado fechado aderente (jamais pise no limo preto!).',
  },
  {
    error: 'Borrifar protetor solar aerossol (spray) dentro do barco',
    fix: 'A névoa de silicone cai no piso de fibra e vira sabão invisível perigosíssimo. Aplique protetor em creme antes de subir.',
  },
  {
    error: 'Mexer nas varas de corrico ou no sonar sem falar com o capitão',
    fix: 'Cada carretilha no spread tem distância, freio e soma IGFA medidos pela tripulação. Pergunte sempre antes de tocar.',
  },
  {
    error: 'Dar chicotadas dobrando a vara para soltar isca presa no galho/pedra',
    fix: 'Aponte a vara RETA como uma lança para o enrosco, enrole a linha num pano/bastão e puxe em linha reta poupando o carbono.',
  },
];

export const SMART_PIER_QUESTIONS = [
  'Qual a temperatura na quebra do talude hoje e onde a água azul está encostando?',
  'Vocês estão rodando spread de lures ou fazendo bait-and-switch com ballyhoo no Circle Inline?',
  'Em que profundidade o CHIRP marcou mais bolas de sardinha e termoclina nesta semana?',
  'Com quantos quilos está calibrado o Strike nas carretilhas 30 lb e 50 lb da lancha?',
  'Qual a minha posição na praça de popa se entrar um ataque duplo (double header)?',
  'Onde fica o descompressor de fundo e a câmera para registrarmos as solturas sem passar de 10 segundos no ar?',
];

export const BRAZIL_FISHING_CALENDAR: FishingSeasonBand[] = [
  {
    id: 'piracema-sudeste',
    region: 'Bacias Sudeste / Centro-Oeste / Sul',
    title: 'Piracema (Defeso Reprodutivo de Rios)',
    months: ['closed', 'closed', 'good', 'peak', 'good', 'off', 'off', 'good', 'peak', 'peak', 'closed', 'closed'],
    summary:
      'Entre 1º de novembro e 28 de fevereiro a reprodução fecha ou restringe severamente a pesca de nativos em rios (confira sempre a portaria estadual vigente da bacia).',
  },
  {
    id: 'marlin-es-rj-ba',
    region: 'Talude Oceânico (ES · RJ · BA · SP)',
    title: 'Temporada de Marlins, Sailfish e Dourados',
    months: ['peak', 'peak', 'good', 'off', 'off', 'off', 'off', 'off', 'good', 'peak', 'peak', 'peak'],
    summary:
      'De outubro a março a Corrente do Brasil encosta água azul quente (25–27 °C) em Vitória, Cabo Frio, Ilhabela e Canavieiras — auge mundial do C&R oceânico.',
  },
  {
    id: 'amazonia-negro',
    region: 'Bacia Amazônica (Rio Negro / Afluentes)',
    title: 'Vazante e Seca do Tucunaré-Açu e Piraíba',
    months: ['peak', 'peak', 'good', 'off', 'off', 'off', 'off', 'good', 'peak', 'peak', 'peak', 'peak'],
    summary:
      'Com o rio descendo entre setembro e fevereiro (atenção aos repiquetes!), o Tucunaré-Açu sai do igapó para lagoas e os poços concentram grandes bagres.',
  },
  {
    id: 'robalo-mangue',
    region: 'Estuários e Manguezais (ES · RJ · SP · PR · SC)',
    title: 'Robalo-Flecha e Peva (Atenção aos Defesos Estaduais!)',
    months: ['good', 'good', 'peak', 'peak', 'closed', 'closed', 'good', 'good', 'good', 'good', 'closed', 'closed'],
    summary:
      'Maio–junho fecha no ES; novembro–dezembro fecha em RJ/SP/PR (1–15 dez SC); e de 15 mar a 15 set há restrição em foz de rios RJ–RS. Respeite mín. 50 cm no Flecha!',
  },
  {
    id: 'serranideos-59c',
    region: 'Parcéis e Recifes Costeiros Brasileiros',
    title: 'Sirigado, Badejo-Amarelo e Garoupas (Port. 59-C/2018)',
    months: ['good', 'good', 'good', 'good', 'peak', 'peak', 'good', 'closed', 'closed', 'good', 'good', 'good'],
    summary:
      'Sirigado e Badejo-Amarelo são 100% C&R amador o ano inteiro, além de defeso total de captura entre 1º de agosto e 30 de setembro. Tenha descompressor!',
  },
];

export const BACKPACK_CHECKLISTS: BackpackKit[] = [
  {
    id: 'pesqueiro',
    label: 'Pesqueiro / Represa',
    subtitle: 'Cevadeira, manhosinho e manejo limpo sobre berço úmido',
    items: [
      'Licença de Pesca Amadora Gov.br (represas públicas) e documento',
      'Alicate bico longo para desfisgar rápido e anzóis sem farpa',
      'Boias cevadeiras, chicotes de fluorocarbono 0,40–0,50 mm, EVAs e miçangas',
      'Protetor solar em creme FPS 50+, camisa UV, boné e óculos polarizados UV400',
      'Água (mín. 2 L) e saquinho para recolher 100% das sobras de linha',
      'Passaguá emborrachado e respeito absoluto ao tapete/berço molhado',
    ],
  },
  {
    id: 'mangue-rio',
    label: 'Rio / Mangue / Caiaque',
    subtitle: 'Precisão silenciosa, proteção contra insetos e segurança náutica',
    items: [
      'Colete salva-vidas homologado (vestido o tempo todo em caiaque/canoa)',
      'Dry bag estanque para celular, chave presencial e bateria extra',
      'Repelente com icaridina e lanterna de cabeça carregada',
      'Carretel de fluorocarbono 100% (0,35 a 0,52 mm) e tesoura para PE',
      'Puçá de tela emborrachada (preserva o muco e evita garatéia na mão)',
      'Régua/fita úmida para conferir medidas mínimas sem queimar o peixe',
    ],
  },
  {
    id: 'praia-costao',
    label: 'Praia e Costão',
    subtitle: 'Alcance aerodinâmico na areia e aderência vital na pedra',
    items: [
      'Fincador ("secretária") de PVC/alumínio para manter o molinete longe da areia',
      'Dedeira de arremesso + Shock Leader cônico reserva (50–60 lb)',
      'Bota/sapatilha com feltro ou travas para costão (jamais chinelo liso!)',
      'Bomba de corrupto ou caixa térmica compacta com camarão/sardinha fresca',
      'Garrafa de água doce para limpar lentes polarizadas e mãos',
      'Tábua de marés e previsão de ondulação/trovoadas checadas na véspera',
    ],
  },
  {
    id: 'barco-mar',
    label: 'Embarcado (Parcéis e Alto-Mar)',
    subtitle: 'Etiqueta de iate clube, descompressão e segurança offshore',
    items: [
      'Tênis náutico de sola clara (non-marking) e corta-vento impermeável',
      'Protetor solar em CREME passado no cais (proibido spray no convés!)',
      'Dispositivo descompressor (SeaQualizer/peso invertido) para peixes de fundo',
      'Comprimido anti-enjoo tomado 1h antes de soltar as amarras, se necessário',
      'Frutas práticas como maçã/uvas e isotônicos (zero banana a bordo!)',
      'Carteira Embarcada Gov.br salva offline + linha 50 lb no estojo de 1ºs socorros',
    ],
  },
];

export const SAFETY_PROTOCOLS = [
  {
    id: 'hook-skin',
    title: 'Anzol Cravado na Pele: Técnica String-Yank e Limites Médicos',
    badge: 'Primeiros Socorros',
    summary:
      'JAMAIS puxe um anzol com farpa direto para trás no alicate (rasga nervos e tendões). Se atingir olhos, pálpebra, rosto, pescoço, articulação ou vaso profundo, NÃO mexa: corte apenas a linha, imobilize e vá ao hospital.',
    steps: [
      'Em fisgadas superficiais simples em músculo/pele grossa (antebraço, palma carnosa ou dorso da mão) longe de pontos nobres e sem pronto-socorro acessível, aplica-se a Técnica do Fio (String-Yank).',
      'Passe uma alça dupla de linha 40–50 lb na curva do anzol; com o polegar da outra mão, PRESSIONE o olho/haste do anzol bem firme para baixo contra a pele (isso desengata a farpa interna).',
      'Com a haste pressionada, dê um único puxão rápido e decidido na linha, paralelo à pele no sentido oposto à entrada, lave com água limpa/antisséptico e confira vacina antitetânica.',
    ],
  },
  {
    id: 'costao-ondas',
    title: 'Raios no Carbono, Costão Rochoso e Arraias no Raso',
    badge: 'Prevenção Fatal',
    summary:
      'Três riscos ambientais reais que exigem reação imediata sem "só mais um último arremesso".',
    steps: [
      'Trovoada à vista ou vara "zunindo" com estática: deite todas as varas de grafite/carbono imediatamente no fundo do barco e busque abrigo em terra.',
      'Costão: leia o mar 10 minutos do alto, use solado técnico, fique fora da pedra preta de limo e nunca dê as costas às séries.',
      'Praias de rio na Amazônia/Centro-Oeste: caminhe na água rasa ARRASTANDO os pés na areia ("stingray shuffle") para espantar arraias antes de pisar.',
    ],
  },
  {
    id: 'sun-dehydration',
    title: 'Armadura Ocular (Óculos Polarizados) e Fadiga Térmica',
    badge: 'Proteção Contínua',
    summary:
      'Óculos polarizados não servem apenas para enxergar o peixe através do reflexo: são o EPI número 1 dos seus olhos contra chumbos e garatéias que escapam sob tensão.',
    steps: [
      'Mantenha óculos de policarbonato polarizado no rosto do primeiro ao último arremesso (inclusive nublado ou ao entardecer com lente âmbar/amarela).',
      'Hidrate-se a cada 30 minutos intercalando água e sais minerais — o vento marítimo disfarça a perda de suor.',
      'Proteja nuca, orelhas, lábios e dorso das mãos contra o duplo reflexo solar do espelho d’água.',
    ],
  },
];

export const FINAL_EXAM_QUESTIONS: QuizQuestion[] = [
  {
    id: 'final-01',
    chapterId: 'cap-01',
    question:
      'Em um parcel oceânico limpo a 22 metros de profundidade, como se comporta visualmente uma isca vermelha e o que ocorre com um Robalo ectotérmico quando uma frente fria derruba o estuário de 26 °C para 17 °C?',
    options: [
      'O vermelho brilha mais fundo; no frio o Robalo acelera caçando hélices rápidas.',
      'Aos 22 m o vermelho vira silhueta escura/preta por absorção dos fótons longos já aos ~5 m; e pela Regra Q10 a queda de ~10 °C reduz o metabolismo pela metade, exigindo iscas suspending/soft com pausas longas.',
      'A isca fica invisível e o Robalo sobe para tomar sol na superfície.',
      'Apenas a cor amarela chega a 100 m e a temperatura não afeta peixes ósseos.',
    ],
    correctIndex: 1,
    explanation:
      'A óptica da água apaga o vermelho nos primeiros 5–6 m (virando contraste escuro no fundo), enquanto o Q10 desacelera enzimas no frio exigindo apresentações lentas.',
  },
  {
    id: 'final-02',
    chapterId: 'cap-01',
    question:
      'Por que devolver vivos os maiores exemplares (>70–75 cm) tanto de Robalo quanto de Garoupa-Verdadeira é vital sob a ótica reprodutiva?',
    options: [
      'Porque exemplares grandes têm carne imprópria em todas as espécies.',
      'Porque ambos apresentam hermafroditismo sequencial oposto: no Robalo (protândrico) todos os gigantes são as fêmeas matrizes; na Garoupa (protogínica) os gigantes são os raros machos reprodutores do cardume.',
      'Porque só se reproduzem após completarem 30 anos.',
      'Porque são fisóstomos migratórios de água doce.',
    ],
    correctIndex: 1,
    explanation:
      'Retirar sistematicamente o topo de tamanho elimina quase 100% de um dos sexos reprodutivos (fêmeas no Robalo, machos na Garoupa).',
  },
  {
    id: 'final-03',
    chapterId: 'cap-02',
    question:
      'No Tribunal da Ciência sobre pressão barométrica, o que significa uma queda brusca de 3 hPa na água e qual a leitura correta das aves marinhas no offshore?',
    options: [
      '3 hPa equivalem a 20 metros de pressão; Fragatas mergulham a 30 m de profundidade.',
      '3 hPa equivalem a apenas ~3 cm de coluna d’água (luz, vento e temperatura disparam o ataque); no mar, Trinta-réis belisca a 1 m, Atobá mergulha a 20 m e a Fragata seca no alto sombra dourados e marlins.',
      'O barômetro trava a linha lateral e gaivotas indicam turnover.',
      'Queda barométrica só ocorre na Lua Cheia.',
    ],
    correctIndex: 1,
    explanation:
      'A variação hidrostática de 3 hPa é minúscula (~0,003 atm); já na leitura oceânica, a Fragata sem óleo nas penas denuncia grandes predadores empurrando presas para cima.',
  },
  {
    id: 'final-04',
    chapterId: 'cap-02',
    question:
      'Em navegação costeira e oceânica no Brasil, qual o padrão correto de operação do Rádio VHF e do Sonar CHIRP?',
    options: [
      'VHF no modo Internacional (I) batendo papo no Canal 16; Low CHIRP para água rasa de 3 metros.',
      'VHF no modo Americano (U), Canal 16 exclusivo para socorro/chamada rápida, Canal 70 para DSC digital (MMSI) e Canal 72 para pesca; High CHIRP para definição rasa/média e Low CHIRP para penetrar no talude fundo.',
      'Desligar o Canal 16 para economizar bateria e conversar no Canal 70.',
      'Usar High CHIRP de 250 kHz para ler 750 metros de fundo.',
    ],
    correctIndex: 1,
    explanation:
      'A tabela U rege o Brasil (16 socorro, 70 DSC, 72 pesca), enquanto High CHIRP separa alvos rasos e Low CHIRP alcança grandes profundidades.',
  },
  {
    id: 'final-05',
    chapterId: 'cap-03',
    question:
      'Qual a física exata que explica (1) a dobra de tensão na linha quando um peixe leva metade do raio do carretel e (2) a quebra instantânea da vara erguida a 80° ao lado do barco?',
    options: [
      'Aquecimento magnético do alumínio e defeito do carbono IM12.',
      '1) Efeito Bobina Vazia (F = τ / r: metade do raio duplica a força exigida para vencer o torque constante do freio); 2) High-Sticking (>65° isola o butt grosso e flamba a parede fina da ponteira).',
      'Perda de 50% do freio no final do carretel e excesso de passadores.',
      'Torção do rolete do molinete.',
    ],
    correctIndex: 1,
    explanation:
      'Reduzir r à metade dobra F = τ / r (exigindo aliviar a alavanca na corrida longa), e passar de 65° destrói a distribuição parabólica da vara.',
  },
  {
    id: 'final-06',
    chapterId: 'cap-04',
    question:
      'Ao montar um conjunto moderno com Multifilamento PE e Líder 100% Fluorocarbono, quais cuidados evitam falha catastrófica do carretel até a isca?',
    options: [
      'Enrolar o multi direto no metal liso, atar nó Clinch seco e usar argolas comuns de ferro.',
      'Fazer cama inicial de nylon no eixo (anti-arbor slip), unir o líder com Nó FG/Alberto umedecido, usar Palomar ou Non-Slip Loop na ponta e escolher argolas/snaps de inox marinho para evitar corrosão galvânica.',
      'Usar líder de multifilamento contra pedras porque ele afunda 1,78 g/cm³.',
      'Queimar o meio do nó FG com isqueiro até derreter o líder.',
    ],
    correctIndex: 1,
    explanation:
      'Cama evita giro em falso, lubrificação protege o PVDF (refração 1,42), FG/Palomar retêm ~98%–99% e metais nobres compatíveis evitam pilha galvânica.',
  },
  {
    id: 'final-07',
    chapterId: 'cap-05',
    question:
      'Compare a conduta técnica correta durante o salto de um Tarpon no mar versus o salto de um Dourado (Salminus brasiliensis) no rio com isca artificial:',
    options: [
      'Afrouxar totalmente a linha nos dois peixes.',
      'No Tarpon cede-se a vara à frente ("Bow to the King") para o peso do peixe não estourar o líder; no Dourado mantém-se tensão contínua absoluta com ponta de vara baixa rente à água para a isca não se soltar da boca óssea.',
      'Puxar o Tarpon para trás no alto do pulo e abrir o carretel no Dourado.',
      'Levantar a vara a 90° nos dois casos.',
    ],
    correctIndex: 1,
    explanation:
      'Dar folga ao Dourado de boca dura cospe imediatamente as garatéias; já no Tarpon pesado com anzol único, a reverência salva o líder.',
  },
  {
    id: 'final-08',
    chapterId: 'cap-06',
    question:
      'No Surfcasting (pesca de praia) com chumbada de 150 g (~5,3 oz), por que um Shock Leader de 50–60 lb e o uso de dedeira são obrigatórios mesmo quando o alvo é um Pampo de 2 kg?',
    options: [
      'Porque o Pampo tem dentes cortantes como o Wahoo.',
      'Pela regra balística de 10 lb por onça de chumbo: a aceleração da vara longa gera mais de 50 lb de tração no disparo, rompendo linhas finas como um tiro e ferindo o dedo se o freio não estiver travado com dedeira.',
      'Apenas para deixar a isca flutuando na superfície.',
      'Para substituir o fincador de areia.',
    ],
    correctIndex: 1,
    explanation:
      'A força inercial F = m × a no arremesso pendular supera 22–25 kgf; o arranque grosso recebe toda a carga nas 5 voltas iniciais.',
  },
  {
    id: 'final-09',
    chapterId: 'cap-06',
    question:
      'Na pesca especializada da gigante Piraíba nos rios amazônicos e no Araguaia, qual a razão da isca ser largada a ~200 m do barco e de o peixe jamais ser arrastado para a areia seca?',
    options: [
      'Para fugir das piranhas de superfície e economizar linha.',
      'Soltar a ~200 m evita que os botos (atraídos pelo barco) roubem a isca branca inteira, e manter o peixe n’água rasa previne queimaduras no couro e colapso de órgãos internos documentados pelo Projeto PeixAra.',
      'Porque a lei exige no mínimo 200 m de líder.',
      'Para capturar a Piraíba no sistema Manhosinho.',
    ],
    correctIndex: 1,
    explanation:
      'A tática dos 200 m dribla os botos, enquanto o manejo dentro d’água protege as matrizes de couro contra gravidade e areia escaldante.',
  },
  {
    id: 'final-10',
    chapterId: 'cap-07',
    question:
      'Sobre Slow Pitch Jigging e Fly Fishing, assinale a combinação 100% correta de princípios técnicos:',
    options: [
      'No Slow Pitch usa-se 10 g a 100 m ferrando para cima a 85°; no Fly fisga-se erguendo a vara ("trout-set") para Tarpon.',
      'No Slow Pitch calcula-se ~1 g por pé (~3,3 g/m) e a maioria dos ataques ocorre na queda horizontal do jig; no Fly a massa da linha carrega o blank entre paradas 10h–2h e fisga-se grandes peixes no Strip-Set.',
      'No Fly usa-se chumbo de 80 g na ponta para carregar o líder.',
      'Speed Jigging e Slow Pitch usam exatamente a mesma vara rígida de corrico 130 lb.',
    ],
    correctIndex: 1,
    explanation:
      'O Slow Pitch seduz predadores demersais no planeio da descida (~3,3 g/m), enquanto o Fly depende do loop estreito 10h–2h e da tração direta do Strip-Set.',
  },
  {
    id: 'final-11',
    chapterId: 'cap-08',
    question:
      'Um Badejo subiu estufado de 55 metros de profundidade (6,5 atm -> 1 atm) e, em outra vara, um peixe engoliu um Circle Hook. Quais as decisões científicas corretas para máxima sobrevivência?',
    options: [
      'Furar o estômago na boca do Badejo, deixar 60 segundos posando para foto e usar sempre Circle Offset 15°.',
      'Usar dispositivo descompressor (Lei de Boyle) para recomprimir o Badejo em profundidade sem furar o estômago, respeitar no máximo 10 segundos no ar com mãos molhadas na horizontal e empregar exclusivamente Circle Inline (0°), cortando a linha se engolido fundo.',
      'Puxar o peixe para frente e para trás pelo rabo por cinco minutos.',
      'Pendurar pelo lip-gripper vertical até desinchar sozinho.',
    ],
    correctIndex: 1,
    explanation:
      'Descompressor reverte os gases sem trauma cirúrgico, <10s preserva as lamelas branquiais e o Circle Inline 0° reduz engolimento visceral a ~2%.',
  },
  {
    id: 'final-12',
    chapterId: 'cap-08',
    question:
      'De acordo com as Portarias GM/MMA nº 1.666, 1.667 e 1.748 de 2026, a Portaria 59-C/2018 e a IN SEAP 12/2005, qual das alternativas descreve corretamente o status legal das espécies?',
    options: [
      'Pargo-Verdadeiro (Lutjanus purpureus), Miragaia e Peroá estão liberados, e apenas o Pargo-Rosa foi proibido.',
      'Estão PROIBIDOS na natureza: Pargo-Verdadeiro (anal pontuda), Miragaia, Peroá, Mero e Tambaqui selvagem (desde 24/11/2026); Sirigado e Badejo-Amarelo são 100% C&R amador; Peixes de Bico seguem proibidos para abate (IN 12/2005); e o Pargo-Rosa (Pagrus pagrus, anal redonda) segue permitido no SE/S.',
      'Tambaqui selvagem é liberado na Amazônia e proibido em pesqueiros.',
      'Marlin-Branco pode ser comercializado livremente nos clubes.',
    ],
    correctIndex: 1,
    explanation:
      'Este é o resumo fiel do ordenamento pesqueiro de 2026: atenção redobrada à distinção Pargo-Verdadeiro vs. Pargo-Rosa e à vedação do Tambaqui selvagem.',
  },
  {
    id: 'final-13',
    chapterId: 'cap-08',
    question:
      'No cais de um estuário no Rio de Janeiro em maio, um pescador mede um Robalo de linha lateral preta bem marcada até o fim da cauda e 6 raios moles na nadadeira anal medindo 43 cm. Ele pode abater esse exemplar?',
    options: [
      'Sim, porque todo robalo acima de 30 cm está liberado.',
      'Não: linha lateral preta até a cauda e 6 raios moles identificam o Robalo-Flecha (Centropomus undecimalis), cujo tamanho mínimo legal é 50 cm (35 cm no RJ vale apenas para o Robalo-Peva, de 7 raios moles).',
      'Sim, desde que corte a cauda.',
      'Não, porque maio é defeso estadual no RJ.',
    ],
    correctIndex: 1,
    explanation:
      'Robalo-Flecha tem mínimo legal de 50 cm; exemplares abaixo disso devem ser devolvidos imediatamente na água.',
  },
  {
    id: 'final-14',
    chapterId: 'cap-09',
    question:
      'Qual a regra IGFA para soma de Linha Dupla + Líder em classes salgadas acima de 20 lb (ex.: 50 lb) e qual a ordem correta do TOPO para a BASE das bandeiras no outrigger de boreste?',
    options: [
      'Soma máxima de 20 m; bandeiras com Atum acima de Dourado e Wahoo.',
      'Máximo 9,14 m (30 ft) cada e máximo 12,19 m (40 ft) combinados; bandeiras a boreste na ordem: #1 Marlin-Azul -> #2 Marlin-Branco -> #3 Sailfish -> #4 Dourado-do-Mar -> #5 Wahoo -> #6 Atum -> #7 Tubarão.',
      'Líder ilimitado se usar Wind-On; bandeiras hasteadas a bombordo.',
      'Máximo 6,10 m combinados em 80 lb e bandeiras mantidas por 7 dias.',
    ],
    correctIndex: 1,
    explanation:
      'O teto combinado de 40 pés (12,19 m) e a hierarquia exata de boreste (#4 Dourado, #5 Wahoo, #6 Atum) são marcas clássicas da cultura oceânica oficial.',
  },
  {
    id: 'final-15',
    chapterId: 'cap-09',
    question:
      'Encerrada a pescaria embarcada no mar, qual o protocolo impecável de conservação do equipamento e de etiqueta a bordo?',
    options: [
      'Passar protetor spray no convés, lavar carretilha com freio aberto em jato forte, aplicar WD-40 e guardar com freio travado.',
      'Usar calçado de sola clara e protetor em creme antes de subir; na volta, fechar o freio, enxaguar com névoa suave de água doce fria, secar à sombra SEM usar WD-40 tradicional e aliviar totalmente o freio (Free) ao guardar.',
      'Deixar o sal secar por uma semana antes de lavar com água quente.',
      'Conversar no Canal 16 enquanto desmonta o carretel.',
    ],
    correctIndex: 1,
    explanation:
      'Esse ritual evita quedas no gelcoat, protege graxas e MagSealed contra solventes e preserva os discos de carbono por décadas.',
  },
];
