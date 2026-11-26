export interface GlossaryTermEntry {
  id: string;
  term: string;
  aliases?: string[];
  category: 'Equipamento' | 'Água e Clima' | 'Técnica' | 'Biologia' | 'Regras e Cais';
  shortDef: string;
}

export const INLINE_GLOSSARY_TERMS: GlossaryTermEntry[] = [
  {
    id: 'high-sticking',
    term: 'high-sticking',
    aliases: ['High-Sticking'],
    category: 'Equipamento',
    shortDef:
      'Erro de erguer a vara acima de 65° com o peixe próximo ao barco, concentrando toda a carga na ponta fina e quebrando o blank de carbono.',
  },
  {
    id: 'blank',
    term: 'blank',
    aliases: ['blanks'],
    category: 'Equipamento',
    shortDef:
      'Corpo tubular (geralmente de fibra de carbono ou fibra de vidro) que forma a espinha dorsal da vara de pesca e determina potência e ação.',
  },
  {
    id: 'strike-drag',
    term: 'Strike Drag',
    aliases: ['strike drag'],
    category: 'Equipamento',
    shortDef:
      'Posição pré-calibrada da alavanca de freio (geralmente entre 25% e 33% da resistência da linha) usada durante a fisgada e a briga inicial.',
  },
  {
    id: 'drag',
    term: 'drag',
    category: 'Equipamento',
    shortDef:
      'Sistema de freio interno da carretilha ou molinete que libera linha sob tensão controlada para cansar o peixe sem arrebentar o fio.',
  },
  {
    id: 'cabeleira',
    term: 'cabeleira',
    aliases: ['cabeleiras', 'backlash'],
    category: 'Equipamento',
    shortDef:
      'Emaranhado de linha na carretilha quando o carretel gira mais rápido do que a isca puxa o fio no arremesso.',
  },
  {
    id: 'fluorocarbono',
    term: 'fluorocarbono',
    aliases: ['Fluorocarbono', 'PVDF'],
    category: 'Equipamento',
    shortDef:
      'Polímero denso (PVDF) com índice de refração (1,42) próximo ao da água (1,33), muito discreto e resistente à abrasão em líderes.',
  },
  {
    id: 'multifilamento',
    term: 'multifilamento',
    aliases: ['Multifilamento', 'braid'],
    category: 'Equipamento',
    shortDef:
      'Linha trançada de polietileno de alta resistência (4X ou 8X fios), bem mais fina que o nylon e com elasticidade quase zero.',
  },
  {
    id: 'hollow-core',
    term: 'hollow core',
    aliases: ['Hollow Core'],
    category: 'Equipamento',
    shortDef:
      'Multifilamento oco usado como base (backing) em carretilhas oceânicas, permitindo emendar o top shot por dentro sem criar nó saliente.',
  },
  {
    id: 'backing',
    term: 'backing',
    aliases: ['Backing'],
    category: 'Equipamento',
    shortDef:
      'Camada de reserva no fundo do carretel que aumenta a capacidade de linha e impede o fio de patinar no eixo.',
  },
  {
    id: 'top-shot',
    term: 'top shot',
    aliases: ['Top Shot', 'top shots'],
    category: 'Equipamento',
    shortDef:
      'Trecho superior de monofilamento (100 a 200 jardas) sobre o backing, trazendo elasticidade para amortecer ataques no alto-mar.',
  },
  {
    id: 'wind-on',
    term: 'Wind-On Leader',
    aliases: ['wind-on', 'Wind-On'],
    category: 'Equipamento',
    shortDef:
      'Líder reforçado com conexão loop-to-loop lisa que passa livremente pelos passadores e entra na carretilha com segurança.',
  },
  {
    id: 'bimini-twist',
    term: 'Bimini Twist',
    aliases: ['Bimini'],
    category: 'Equipamento',
    shortDef:
      'Nó clássico de 20 a 30 torções que dobra a linha principal (Linha Dupla) retendo praticamente 100% da resistência nominal.',
  },
  {
    id: 'no-fg',
    term: 'Nó FG',
    aliases: ['nó FG'],
    category: 'Equipamento',
    shortDef:
      'Emenda de atrito entre multifilamento e líder que desliza suavemente pelos passadores mantendo 98% a 100% da força da linha.',
  },
  {
    id: 'no-palomar',
    term: 'Nó Palomar',
    aliases: ['nó Palomar', 'Palomar'],
    category: 'Equipamento',
    shortDef:
      'Nó simples e extremamente seguro (~98% de retenção) para atar anzóis, snaps e giradores em multifilamento ou nylon.',
  },
  {
    id: 'arbor-slip',
    term: 'arbor slip',
    category: 'Equipamento',
    shortDef:
      'Deslizamento de todo o rolo de multifilamento sobre o eixo liso do carretel quando falta uma cama inicial de nylon ou fita.',
  },
  {
    id: 'bent-butt',
    term: 'bent butt',
    aliases: ['Bent Butt'],
    category: 'Equipamento',
    shortDef:
      'Cabo curvo metálico usado em varas oceânicas para baixar o centro de gravidade na cadeira de combate ou no porta-varas.',
  },
  {
    id: 'gimbal',
    term: 'gimbal',
    category: 'Equipamento',
    shortDef:
      'Encaixe em cruz na base do cabo da vara que trava no pino do cinto de combate, impedindo que a vara gire na mão.',
  },
  {
    id: 'reel-seat',
    term: 'reel seat',
    category: 'Equipamento',
    shortDef:
      'Assento onde a carretilha ou molinete é fixado na vara; modelos vazados transmitem direto aos dedos a vibração do blank.',
  },
  {
    id: 'shock-leader',
    term: 'shock leader',
    category: 'Equipamento',
    shortDef:
      'Arranque mais grosso na ponta da linha de praia (10 lb por onça de chumbo) que absorve o tranco explosivo do arremesso.',
  },
  {
    id: 'magsealed',
    term: 'MagSealed',
    category: 'Equipamento',
    shortDef:
      'Vedação com fluido magnético de molinetes modernos contra água salgada. Nunca deve receber WD-40 ou óleo comum.',
  },
  {
    id: 'circle-hook',
    term: 'Circle Hook',
    aliases: ['circle hook', 'anzol circular'],
    category: 'Biologia',
    shortDef:
      'Anzol com ponta curvada a 90° em direção à haste: sem tranco seco, ele desliza até girar sozinho no canto da boca do peixe.',
  },
  {
    id: 'barotrauma',
    term: 'barotrauma',
    aliases: ['Barotrauma'],
    category: 'Biologia',
    shortDef:
      'Expansão dos gases internos (como a bexiga natatória) em peixes trazidos de grandes profundidades (>15 a 20 m) pela queda de pressão.',
  },
  {
    id: 'fisoclisto',
    term: 'fisóclisto',
    aliases: ['fisóclistos'],
    category: 'Biologia',
    shortDef:
      'Peixe com bexiga natatória fechada (como garoupas, badejos e namorados), incapaz de expelir gás rápido e muito sensível ao barotrauma.',
  },
  {
    id: 'descompressor',
    term: 'descompressor',
    aliases: ['descompressores', 'SeaQualizer'],
    category: 'Biologia',
    shortDef:
      'Dispositivo com peso e gatilho de profundidade que devolve o peixe ao fundo para recomprimir o gás com segurança pela Lei de Boyle.',
  },
  {
    id: 'hermafroditismo-protandrico',
    term: 'hermafroditismo protândrico',
    category: 'Biologia',
    shortDef:
      'Estratégia biológica (como no Robalo) em que o peixe nasce macho e, ao crescer e amadurecer, transforma-se em grande fêmea matriz.',
  },
  {
    id: 'hermafroditismo-protoginico',
    term: 'hermafroditismo protogínico',
    category: 'Biologia',
    shortDef:
      'Estratégia biológica (como na Garoupa) em que o indivíduo nasce fêmea e apenas os exemplares mais velhos viram machos dominantes.',
  },
  {
    id: 'canaleta',
    term: 'canaleta',
    aliases: ['canaletas'],
    category: 'Água e Clima',
    shortDef:
      'Faixa mais funda e escura entre a areia e o banco externo da praia onde a água corre calma e os peixes circulam caçando.',
  },
  {
    id: 'sangradouro',
    term: 'sangradouro',
    aliases: ['sangradouros'],
    category: 'Água e Clima',
    shortDef:
      'Canal transversal de retorno da água entre dois bancos de areia na praia, que arrasta crustáceos e atrai predadores às suas bordas.',
  },
  {
    id: 'remanso',
    term: 'remanso',
    aliases: ['remansos'],
    category: 'Água e Clima',
    shortDef:
      'Bolsa de água mais lenta atrás de pedras, galhadas ou curvas de rio onde predadores descansam esperando presas trazidas pela correnteza.',
  },
  {
    id: 'sizigia',
    term: 'Sizígia',
    aliases: ['sizígia'],
    category: 'Água e Clima',
    shortDef:
      'Maré de águas vivas (Lua Cheia e Lua Nova) com maior amplitude entre cheia e seca e correntes costeiras mais fortes.',
  },
  {
    id: 'quadratura',
    term: 'Quadratura',
    aliases: ['quadratura'],
    category: 'Água e Clima',
    shortDef:
      'Maré de águas mortas (Quarto Crescente e Minguante) com menor variação de nível, correntes suaves e água geralmente mais limpa.',
  },
  {
    id: 'reponto',
    term: 'reponto',
    aliases: ['estofo'],
    category: 'Água e Clima',
    shortDef:
      'Breve intervalo de água quase parada no pico da maré cheia ou seca, logo antes de a corrente inverter de direção.',
  },
  {
    id: 'termoclina',
    term: 'termoclina',
    aliases: ['Termoclina'],
    category: 'Água e Clima',
    shortDef:
      'Camada intermediária em represas e lagos onde a temperatura e o oxigênio caem bruscamente, delimitando até onde os peixes costumam caçar.',
  },
  {
    id: 'turnover',
    term: 'turnover',
    category: 'Água e Clima',
    shortDef:
      'Inversão térmica quando a superfície esfria rápido e afunda, misturando camadas pobres em oxigênio e deixando a pescaria mais lenta por alguns dias.',
  },
  {
    id: 'repiquete',
    term: 'repiquete',
    aliases: ['Repiquete'],
    category: 'Água e Clima',
    shortDef:
      'Subida súbita do nível de rios amazônicos causada por chuvas nas cabeceiras durante a seca, espalhando os peixes para dentro da mata alagada.',
  },
  {
    id: 'ressurgencia',
    term: 'ressurgência',
    aliases: ['Ressurgência'],
    category: 'Água e Clima',
    shortDef:
      'Fenômeno (famoso em Cabo Frio) em que o vento Nordeste afasta água superficial quente e traz água profunda fria e rica em nutrientes.',
  },
  {
    id: 'talude',
    term: 'talude',
    aliases: ['Talude', 'O Corte'],
    category: 'Água e Clima',
    shortDef:
      'Degrau submarino onde a plataforma continental despenca para grandes profundidades (acima de 200 m), corredor clássico de marlins e atuns.',
  },
  {
    id: 'balseiro',
    term: 'balseiro',
    aliases: ['balseiros'],
    category: 'Água e Clima',
    shortDef:
      'Acúmulo flutuante de algas, troncos ou detritos em alto-mar que gera sombra e abriga peixinhos, atraindo dourados-do-mar e wahoos.',
  },
  {
    id: 'spread',
    term: 'spread',
    category: 'Técnica',
    shortDef:
      'Desenho escalonado das linhas e iscas arrastadas atrás da lancha no corrico oceânico (corners, riggers e shotgun) para simular um cardume.',
  },
  {
    id: 'teaser',
    term: 'teaser',
    aliases: ['teasers', 'Teasers'],
    category: 'Técnica',
    shortDef:
      'Chamariz sem anzol rebocado próximo à popa para despertar predadores e fazê-los subir à superfície antes da apresentação da isca armada.',
  },
  {
    id: 'dredge',
    term: 'dredge',
    aliases: ['dredges', 'Dredges'],
    category: 'Técnica',
    shortDef:
      'Armação submersa sem anzol com dezenas de réplicas de peixes ou lulas que cria a ilusão de um cardume compacto na esteira do barco.',
  },
  {
    id: 'bait-and-switch',
    term: 'Bait-and-Switch',
    aliases: ['bait-and-switch'],
    category: 'Técnica',
    shortDef:
      'Tática oceânica de atrair o marlin com um teaser sem anzol, recolher o chamariz e lançar imediatamente uma isca armada com circle hook (pitch bait).',
  },
  {
    id: 'ballyhoo',
    term: 'ballyhoo',
    category: 'Técnica',
    shortDef:
      'Peixe-agulha preparado artesanalmente para corrico oceânico; bem equilibrado, nada reto na superfície sem girar nem torcer a linha.',
  },
  {
    id: 'sancocho',
    term: 'sancocho',
    category: 'Técnica',
    shortDef:
      'Na gíria do alto-mar, errar o tempo de soltura da linha (drop-back) e arrancar a isca da boca do peixe de bico antes que ele vire.',
  },
  {
    id: 'slow-pitch',
    term: 'Slow Pitch Jigging',
    aliases: ['Slow Pitch', 'slow pitch'],
    category: 'Técnica',
    shortDef:
      'Técnica japonesa de jigging vertical que usa varas parabólicas finas e toques cadenciados para fazer o metal jig planar na queda como presa ferida.',
  },
  {
    id: 'assist-hook',
    term: 'assist hook',
    aliases: ['assist hooks', 'Assist Hooks'],
    category: 'Técnica',
    shortDef:
      'Anzol único ligado ao metal jig por cordão flexível (kevlar/solid ring), permitindo que o peixe sugue o anzol facilmente e reduzindo enroscos no fundo.',
  },
  {
    id: 'suspending',
    term: 'suspending',
    category: 'Técnica',
    shortDef:
      'Isca artificial de flutuabilidade neutra que permanece imóvel na profundidade exata durante as pausas do recolhimento, decisiva na água fria.',
  },
  {
    id: 'rattlin',
    term: 'rattlin',
    category: 'Técnica',
    shortDef:
      'Esferas internas dentro da isca artificial que produzem chocalho sonoro de baixa frequência, ajudando predadores a localizar a isca em água turva.',
  },
  {
    id: 'outrigger',
    term: 'outrigger',
    aliases: ['outriggers', 'tangões', 'tangão'],
    category: 'Técnica',
    shortDef:
      'Longas hastes laterais (tangões) abertas a bombordo e boreste da lancha para afastar as linhas de corrico e evitar que se cruzem nas curvas.',
  },
  {
    id: 'tuna-tubes',
    term: 'Tuna Tubes',
    category: 'Técnica',
    shortDef:
      'Tubos verticais com bombeamento constante de água salgada que mantêm bonitos e cavalinhas vivos e oxigenados como isca em alto-mar.',
  },
  {
    id: 'chirp',
    term: 'CHIRP',
    category: 'Técnica',
    shortDef:
      'Tecnologia de sonar que emite varredura contínua de frequências em vez de um único pulso, separando peixes colados ao fundo com alta nitidez.',
  },
  {
    id: 'omni-sonar',
    term: 'Omni Sonar',
    category: 'Técnica',
    shortDef:
      'Sonar multidirecional em 360° capaz de rastrear cardumes e marlins a centenas de metros ao redor do casco da embarcação.',
  },
  {
    id: 'bird-mode',
    term: 'Bird Mode',
    category: 'Técnica',
    shortDef:
      'Modo calibrado de radares marítimos de antena aberta que detecta bandos de aves marinhas caçando sobre cardumes a várias milhas de distância.',
  },
  {
    id: 'squelch',
    term: 'Squelch',
    aliases: ['squelch'],
    category: 'Técnica',
    shortDef:
      'Controle do rádio VHF que filtra a chiadeira estática de fundo; deve ser girado apenas até o ruído silenciar para não perder sinais fracos.',
  },
  {
    id: 'mmsi',
    term: 'MMSI',
    category: 'Regras e Cais',
    shortDef:
      'Código numérico de 9 dígitos registrado na Anatel que identifica a embarcação nos pedidos automáticos de socorro digital (DSC no Canal 70).',
  },
  {
    id: 'grander',
    term: 'Grander',
    category: 'Regras e Cais',
    shortDef:
      'Título lendário dado no alto-mar a um marlin ou atum gigante que ultrapassa 1.000 libras (453,6 kg), como o recorde brasileiro de 636 kg.',
  },
  {
    id: 'grand-slam',
    term: 'Grand Slam',
    category: 'Regras e Cais',
    shortDef:
      'Feito oficial da IGFA ao capturar e soltar 3 espécies diferentes de peixes de bico no mesmo dia (4 espécies formam o Super Grand Slam).',
  },
  {
    id: 'leadering',
    term: 'leadering',
    category: 'Regras e Cais',
    shortDef:
      'Momento final da briga oceânica em que o marinheiro segura o líder (já fora da linha principal) para fotografar, marcar ou soltar o peixe.',
  },
  {
    id: 'official-release',
    term: 'Official Release',
    category: 'Regras e Cais',
    shortDef:
      'Soltura validada em torneio quando o marinheiro toca o líder (ou o nó entra na ponteira), o peixe é identificado em vídeo e liberado vivo.',
  },
  {
    id: 'piracema',
    term: 'Piracema',
    aliases: ['piracema'],
    category: 'Regras e Cais',
    shortDef:
      'Período anual de defeso (geralmente 1º de novembro a 28 de fevereiro) em que os peixes nativos sobem os rios para se reproduzir.',
  },
  {
    id: 'non-marking',
    term: 'non-marking',
    category: 'Regras e Cais',
    shortDef:
      'Solado claro de borracha náutica que oferece firmeza no convés molhado sem deixar riscos pretos no piso branco (gelcoat) da lancha.',
  },
  {
    id: 'calca-branca',
    term: 'calça branca',
    category: 'Regras e Cais',
    shortDef:
      'Expressão bem-humorada de cais e iate clubes para quem está estreando no convés e ainda está pegando o ritmo dos jargões náuticos.',
  },
];

export type GlossaryToken =
  | { type: 'text'; value: string }
  | { type: 'term'; value: string; entry: GlossaryTermEntry };

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface CompiledMatcher {
  regex: RegExp;
  lookup: Map<string, GlossaryTermEntry>;
}

let cachedMatcher: CompiledMatcher | null = null;

function getMatcher(): CompiledMatcher {
  if (cachedMatcher) return cachedMatcher;

  const lookup = new Map<string, GlossaryTermEntry>();
  const allForms: string[] = [];

  for (const entry of INLINE_GLOSSARY_TERMS) {
    const forms = [entry.term, ...(entry.aliases ?? [])];
    for (const form of forms) {
      const key = form.toLowerCase();
      if (!lookup.has(key)) {
        lookup.set(key, entry);
        allForms.push(form);
      }
    }
  }

  // Sort longest first so multi-word technical terms win over single-word substrings
  allForms.sort((a, b) => b.length - a.length);

  const alternation = allForms.map(escapeRegExp).join('|');
  // Unicode letter/number boundaries so Portuguese accents (á, ç, ó, etc.) never split words falsely
  const regex = new RegExp(`(?<![\\p{L}\\p{N}_])(${alternation})(?![\\p{L}\\p{N}_])`, 'giu');

  cachedMatcher = { regex, lookup };
  return cachedMatcher;
}

/**
 * Splits a block of editorial prose into plain text and highlighted glossary terms.
 * Highlights each unique term at most once per text block so prose stays clean and readable.
 */
export function tokenizeWithGlossary(
  text: string,
  maxHighlightsPerBlock = 6
): GlossaryToken[] {
  if (!text) return [];

  const { regex, lookup } = getMatcher();
  regex.lastIndex = 0;

  const tokens: GlossaryToken[] = [];
  const seenIds = new Set<string>();
  let lastIndex = 0;
  let highlightCount = 0;

  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (highlightCount >= maxHighlightsPerBlock) break;

    const matchedStr = match[0];
    const start = match.index;
    const entry = lookup.get(matchedStr.toLowerCase());

    if (!entry || seenIds.has(entry.id)) {
      continue;
    }

    if (start > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, start) });
    }

    tokens.push({ type: 'term', value: matchedStr, entry });
    seenIds.add(entry.id);
    highlightCount += 1;
    lastIndex = start + matchedStr.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return tokens;
}
