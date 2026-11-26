import type { CourseChapter } from './courseTypes';
import { PLATES } from './coursePlates';

export const CHAPTERS_PART_2: CourseChapter[] = [
  {
    id: 'cap-04',
    number: '04',
    shortTitle: 'O Elo Invisível',
    title: 'O Elo Invisível — Linhas, Líderes, Nós de Alta Tensão, Crimpagem e Ferragens',
    subtitle: 'Trilha 2 · A Engenharia do Equipamento · PVDF vs. Nylon vs. PE/Gou, 4 camadas oceânicas, nós, crimpagem e anzóis',
    summary:
      'O peixe mais caro da sua vida quase nunca se perde por defeito de fábrica — perde-se na ciência das conexões. Domine polímeros, escala japonesa PE, tração real vs. nominal de nós, crimpagem sem corrosão galvânica e geometria de anzóis.',
    readingMinutes: 20,
    plateImage: PLATES.coverCap02,
    plateCaption:
      'Prancha 04 · Índice de refração e gravidade específica dos polímeros, sistema offshore de 4 camadas e nós de alta tensão.',
    interactiveToolsLabel: 'Treinador de Nós Passo a Passo + Camadas do Carretel, Escala PE e Crimpagem',
    learningObjectives: [
      'Comparar Monofilamento (Nylon), Fluorocarbono 100% PVDF e Multifilamento (4X, 8X, 12X, Hollow Core 16X) em óptica, densidade e absorção.',
      'Converter a escala japonesa PE (Gou) em milímetros (d ≈ 0,165 × √PE) e estruturar o sistema oceânico de 4 camadas com Wind-On Leader.',
      'Distinguir retenção sobre carga nominal vs. carga real de ruptura nos nós Bimini Twist, FG, SF, PR, Alberto, Palomar, Uni e Rapala.',
      'Executar crimpagem em milímetros prevenindo corrosão galvânica (alumínio vs. cobre/latão) e selecionar anzóis e garatéias (2X a 6X).',
    ],
    studyKeyPoints: [
      'Fluorocarbono 100% (PVDF) não é invisível, mas tem refração ~1,42, absorve só 0,03% de água e afunda (1,77–1,79 g/cm³ — proibido como linha principal em superfície!).',
      'Escala PE mede diâmetro (d ≈ 0,165 × √PE), não força direta: uma PE 2.0 X8 moderna rompe perto de 35–40 lb e uma PE 4.0 atinge 60–70 lb.',
      'Retenção real vs. nominal: numa trançada 15 lb que rompeu a 34,4 lb reais, o FG melhorado reteve 80,9% da carga real contra 55,8% do Double Uni de 5 voltas.',
      'Crimpagem (>80–100 lb): luva de alumínio para mono/fluoro e luva de cobre/latão para cabo de aço inox (alumínio + inox no sal gera corrosão galvânica!).',
    ],
    curiosities: [
      {
        title: 'A Invenção do Wind-On Leader em Cairns',
        text: 'Desenvolvido no início dos anos 1970 na Austrália pelo capitão Peter B. Wright após seu irmão e marinheiro quebrar a mão na temporada de marlin negro, o Wind-On Leader em luva de Dacron/hollow core passa liso pelos passadores e elimina o perigoso handlining de nove metros ao lado do casco.',
      },
      {
        title: 'Luvas Pretas Contra a Mordida Errada do Wahoo',
        text: 'Em montagens oceânicas para wahoo, especialistas substituem luvas metálicas prateadas reluzentes por luvas pretas fosfatizadas — o brilho da luva prateada na água azul atrai ataques diretos sobre a crimpagem, decepando o conjunto.',
      },
    ],
    chapterSummary: [
      'Umedeça sempre o fluorocarbono e o nylon antes do aperto lento para não vitrificar o polímero em "rabinho de porco".',
      'Faça o Nó FG (com acabamento Rizzuto) ou PR Bobbin em casa sob boa luz e guarde o Alberto ou Double Uni para emergências sob vento no barco.',
      'No número 1 inverte-se a escala dos anzóis (18 -> 1 diminui; 1/0 -> 12/0 cresce), e nas garatéias 2X–6X mede-se a espessura do arame, sem jamais descalibrar plugs pequenos.',
    ],
    activeRecall: [
      {
        question:
          'Por que usar fluorocarbono 100% puro como linha principal para trabalhar uma isca zara de superfície é um erro de física básica?',
        hint: 'Porque o PVDF puro possui gravidade específica elevada (1,77 a 1,79, contra 1,14 do nylon e 0,97 do multifilamento que flutua): ele afunda, puxa o bico da isca de superfície para baixo e mata o nado em zigue-zague.',
      },
      {
        question:
          'Por que misturar luvas de crimpagem de alumínio com cabos de aço inoxidável em água salgada cria uma falha silenciosa?',
        hint: 'Alumínio em contato direto com aço inoxidável imerso no eletrólito da água salgada sofre corrosão galvânica acelerada que compromete rapidamente a luva. Use alumínio para mono/fluoro e reserve cobre ou latão para cabos de aço.',
      },
      {
        question:
          'Em um teste real com multifilamento de 15 lb nominal, qual a diferença prática entre retenção calculada sobre a libragem nominal versus a carga real de ruptura da linha, e por que o Nó Clinch comum falha na trançada?',
        hint: 'Muitas trançadas rompem bem acima do rótulo (ex.: 15 lb nominal rompendo a 34,4 lb reais): um nó que aguenta 27,8 lb exibe ">100% nominal", mas ~80,9% da carga real (Nó FG melhorado). Já o Nó Clinch comum cai drasticamente no multifilamento porque as fibras UHMWPE lisas escorregam por dentro das voltas.',
      },
    ],
    sections: [
      {
        id: 'cap04-sec1',
        heading: 'O "Rabinho de Porco" de Cem Dólares',
        body: [
          'A cena repete-se todos os fins de semana no manguezal e nos parcéis: um peixe de troféu explode na isca, a vara dobra em arco perfeito e, em dois segundos, a linha volta frouxa. O pescador recolhe, olha a ponta do líder de fluorocarbono e encontra aquele espiralzinho retorcido e queimado — o famigerado "rabinho de porco". Imediatamente ele xinga a marca da linha. Só que a linha era excelente. O culpado foram dois descuidos químicos e mecânicos: apertar o nó de fluorocarbono a seco, aquecendo e vitrificando o PVDF por fricção, ou aplicar um Nó Clinch de monofilamento em uma linha multifilamento trançada que simplesmente escorregou. O peixe mais caro da sua vida quase nunca se perde por defeito de fábrica — perde-se na ciência das conexões.',
        ],
      },
      {
        id: 'cap04-sec2',
        heading: 'Polímeros, Escala PE, Tração de Nós e Corrosão Galvânica',
        body: [
          'Três famílias químicas dominam os carretéis modernos — Monofilamento (Nylon), Fluorocarbono (resina PVDF desenvolvida pela japonesa Kureha/Seaguar) e Multifilamento (PE / UHMWPE, fibras como Spectra e Dyneema) — e cada uma responde de maneira distinta à luz, à água e à tração. Primeiro, destrua o maior clichê das embalagens: o fluorocarbono não é invisível. Seu índice de refração (~1,42) aproxima-se mais do da água doce (~1,33) e salgada (~1,35) do que o nylon (1,52 a 1,62 conforme a formulação), reduzindo o desvio de luz a cerca de um terço do monofilamento — porém a diferença não é zero, a geometria cilíndrica ainda gera reflexo luminoso, o índice não neutraliza a luz polarizada que muitos peixes percebem e, acima de tudo, o diâmetro da linha influencia mais a visibilidade do que o índice de refração. Em água turva ou barrenta, a vantagem óptica desaparece por completo; ali o fluorocarbono se justifica pela alta resistência à abrasão em pedras e galhos e pela durabilidade química: segundo dados de ensaio da fabricante Kureha/Seaguar, o PVDF absorve apenas 0,03% de água e resiste aos raios UV, enquanto o nylon absorve até 10% do próprio peso em água e pode perder até 20% de resistência após 100 horas de exposição solar. Leia sempre o rótulo com rigor: "100% Fluorocarbon" é PVDF puro, ao passo que linhas "fluorocarbon-coated" são apenas nylon comum com verniz superficial. Por afundar (gravidade específica de 1,77 a 1,79, contra 1,14 do nylon e 0,97 do multifilamento, que flutua, segundo dados da Kureha e da Varivas), o fluorocarbono puro jamais deve ser usado como linha principal em iscas de superfície, pois puxa o bico da isca para baixo e mata o nado.',
          'No universo do multifilamento, dois códigos na embalagem decidem a compra: o número de fios trançados (4X, 8X, 12X, 16X) e a classificação japonesa PE (ou Gou). Linhas 4X trançam quatro filamentos mais espessos e compactados, resultando em textura áspera e mais ruidosa nos passadores, porém mais barata e resistente à abrasão bruta em pedrais e vegetação densa. Linhas 8X e 12X entrelaçam mais fibras finas em seção redonda e lisa, reduzindo o atrito para entregar arremessos mais longos, menos barulho e melhor corte na água. Já o Hollow Core (16X) possui núcleo oco que permite emendar linhas por dentro da própria trança sem nenhum nó, apertando como uma "armadilha de dedo chinesa" sob tensão. Quanto à escala japonesa PE (Gou) — derivada da antiga numeração oriental de fios de seda, padronizada pela Toray em 1947 na base de 1 Gou = 0,165 mm e unificada pela JAFTMA em 2010 —, guarde uma regra de ferro: PE mede diâmetro (área da seção transversal), jamais força direta em libras. O diâmetro padrão obedece com precisão notável (erro inferior a 2,3% em toda a tabela) à relação geométrica:',
          'A antiga regra de bolso (PE × 10 = libras) funciona hoje apenas como piso conservador: conforme um levantamento de varejo especializado abrangendo 698 linhas PE comerciais, trançadas 8X modernas de alta densidade (como Varivas Avani SMP ou YGK X-Braid) rompem bem acima disso — uma PE 2.0 típica aproxima-se de 35–40 lb, e uma PE 4.0 atinge 60–70 lb. Compre pelo número PE para acertar capacidade no carretel e corte na correnteza, mas regule o freio pela resistência real em libras.',
          'Nos carretéis oceânicos pesados, essa engenharia organiza-se em uma arquitetura de quatro camadas sequenciais que superou o antigo carretel cheio de nylon grosso. Na base vai o Backing (400 a 600 jardas de multifilamento fino, geralmente hollow core de 30 a 80 lb), que dura várias temporadas e assegura enorme reserva contra corridas de marlin. Conectado ao backing (idealmente por emenda interna sem nó no hollow core) entra o Top Shot (100 a 200 jardas de monofilamento na classe desejada, como 30, 50 ou 80 lb), devolvendo amortecimento elástico na pancada e permitindo renovar só a camada superficial degradada pelo sol. Na extremidade do top shot forma-se a Linha Dupla (Double Line), dobrando a linha principal com o nó Bimini Twist para absorver choques finais. Por fim, acopla-se o Wind-On Leader — inovação desenvolvida no início dos anos 1970 em Cairns (Austrália) pelo capitão Peter B. Wright quando seu irmão e marinheiro quebrou a mão na temporada de marlin negro. O wind-on insere 21 a 25 pés de líder pesado em uma luva de Dacron ou hollow core com laço na ponta, unido loop-to-loop à linha dupla: ele passa liso pelos passadores e enrola diretamente no carretel sem travar em destorcedores na ponteira, eliminando o perigoso handlining (puxar nove metros de líder pesado na mão com um gigante agitado ao lado do casco).',
          'Na ciência dos nós, uma distinção técnica valiosa separa o especialista do amador: percentuais de "100% de retenção" em bancos de dados referem-se à resistência nominal impressa na caixa, mas muitas linhas trançadas rompem bem acima do rótulo. Em ensaios em máquina de tração da IGFA citados por revisões de equipamento, uma linha trançada nominal de 15 lb só rompeu a 34,4 lb reais — nela, o Nó FG melhorado reteve 80,9% dessa carga real e o FG padrão 73,4%, contra 55,8% de um Double Uni de 5 voltas. Em duelos práticos publicados pelo portal técnico Salt Strong (multifilamento 10 lb unido a líder fluorocarbono 30 lb), o FG derrotou o Alberto em 5 de 5 puxadas (superando 17 lb, contra 8,7 a 14,6 lb do Alberto). Nos terminais, o desempenho varia conforme a marca e o revestimento da linha: o Palomar é referência clássica em mono, fluoro e trançadas macias, mas em ensaios da revista Field & Stream caiu para 63% em um multifilamento fundido específico (FireLine 14 lb), enquanto o Uni Knot (com 7 a 10 voltas extras) superou o Palomar na média do teste da Salt Strong com PowerPro 10 lb (20,21 lb vs. 18,36 lb). Na beira d\'água, prevalece a máxima pragmática: um nó de 90% bem assentado supera um nó de 99% mal executado.',
          'Acima de 80 a 100 lb de líder, nós tornam-se volumosos e menos confiáveis, cedendo lugar à crimpagem (crimping) com luvas metálicas (sleeves) e alicate calibrado. Quatro cuidados distinguem uma crimpagem segura: selecionar a luva pelo diâmetro exato em milímetros da linha (a menor luva onde o líder entre justo), nunca apenas pela libragem da caixa; usar luvas de alumínio (preferencialmente double-barrel, de dois canais paralelos) para monofilamento e fluorocarbono, reservando cobre ou latão para cabos de aço — pois alumínio em contato com aço inoxidável na água salgada sofre corrosão galvânica acelerada que compromete rapidamente a luva; jamais esmagar as extremidades da luva sobre o monofilamento, preservando um leve alargamento (flare) nas pontas e protegendo a alça junto ao anzol com tubo anti-atrito (chafe tubing); e escolher luvas pretas em montagens para wahoo, porque luvas prateadas reluzentes atraem mordidas erradas diretamente na crimpagem. Em arame rígido de fio único (single-strand wire) contra dentes de wahoo e cavala, dispensa-se a luva e executa-se a torção manual Haywire Twist.',
          'Na ponta extrema da linha fecham o sistema os anzóis, garatéias e ferragens. Na numeração dos anzóis, o número 1 é o ponto de inversão da escala: do nº 18 ao nº 1, quanto maior o número, menor o anzol (um nº 18 serve para lambari e tilápia); a partir do 1/0 até o 12/0, quanto maior o número, maior o anzol (um 10/0 atende pirararas, jaús e garoupas). Sem conversão padronizada em milímetros entre marcas, avalie visualmente abertura (gap), comprimento da haste, espessura do arame e proporção em relação à isca (que deve cobrir o corpo deixando a ponta livre).',
          'Nas garatéias, as siglas 2X, 3X, 4X e 6X designam resistência estrutural do arame, não tamanho. Garatéias 3X são leves e cravam fácil; 4X equilibram força e peso; 6X são reforçadas para predadores brutos como tucunaré-açu e dourado. Instalar garatéias 6X pesadas demais ou snaps superdimensionados em plugs pequenos de superfície ou suspending altera a flutuabilidade e arruína o nado. Giradores são essenciais em colheres, surfcasting e rodada para anular torção, enquanto empates de aço flexível são indispensáveis contra dentes cortantes de dourado, cachorra e peixe-espada (e comuns em traíras), mas devem ser dispensados em pesqueiros de tambas ou águas limpas com peixes ariscos, onde derrubam o volume de ações.',
        ],
        formula: {
          latexText: 'd (mm) ≈ 0,165 × √PE   (Padrão JAFTMA · Base 1 Gou = 0,165 mm, erro < 2,3%)',
          caption: 'Relação geométrica da escala japonesa PE (Gou): PE mede área transversal / diâmetro, jamais força direta em libras.',
        },
        chartId: 'cap04-lines-knots',
        tables: [
          {
            caption: 'Escala Japonesa PE (JAFTMA), Diâmetro Padrão e Resistência Real no Brasil',
            headers: ['Escala PE (Gou)', 'Diâmetro Padrão JAFTMA', 'Resistência Típica 4X / Padrão', 'Resistência X8 Alta Densidade', 'Aplicação Prática no Brasil'],
            rows: [
              ['PE 0.4', '0,104 mm', '6–8 lb', '8 lb', 'Ultralight extremo, BFS, micro-jigs, tilápia e saicanga'],
              ['PE 0.6 – 0.8', '0,128 – 0,148 mm', '10–12 lb', '12–16 lb', 'Ultralight pesado, robalo peva finesse, micro-jigs'],
              ['PE 1.0 – 1.5', '0,165 – 0,205 mm', '15–22 lb', '20–30 lb', 'Robalo em mangue, tucunaré azul/amarelo leve, SPJ leve'],
              ['PE 2.0', '0,235 mm', '22–30 lb', '30–40 lb', 'Coringa: tucunaré azul, robalo flecha, slow pitch médio'],
              ['PE 3.0', '0,285 mm', '30–45 lb', '45–55 lb', 'Dourado, anchova, xaréu, traíra no mato, jigging versátil'],
              ['PE 4.0', '0,330 mm', '40–50 lb', '60–70 lb', 'Tucunaré-açu (Amazônia), garoupa, trairão, speed jigging pesado'],
              ['PE 6.0', '0,405 mm', '60–80 lb', '90–100+ lb', 'Olho-de-boi grande, popping pesado, atuns'],
              ['PE 8.0 – 10.0', '0,470 – 0,520 mm', '80–100 lb', '120–150 lb', 'Pesca oceânica pesada, deep drop e grandes pirararas/piraíbas'],
            ],
          },
          {
            caption: 'Desempenho Comparativo de Nós e Conexões (*ensaios Sport Fishing Magazine, FishingKnots, Salt Strong e IscaBox)',
            headers: ['Conexão / Nó', 'Função Principal', 'Desempenho Relativo em Testes Publicados*', 'Regra Crítica de Execução'],
            rows: [
              [
                'Bimini Twist',
                'Formar linha dupla (double line) em mono ou multi',
                'Muito alto (~98–100% nominal); padrão oceânico IGFA',
                'Exige 20–30 torções uniformes e prática para travar sem embolar',
              ],
              [
                'Nó FG',
                'Unir multifilamento fino a líder grosso de fluoro/mono',
                'Líder de campo (~73–81% real / ~98–100% nominal); perfil finíssimo',
                'Passa suave em micro-passadores sem dobrar o líder; exige aperto firme (cinch) e acabamento seguro (como Rizzuto) — fazer em casa',
              ],
              [
                'Nó SF',
                'Alternativa simplificada ao FG muito popular no Brasil',
                'Alto (~90–95% em guias nacionais); passa bem nos passadores',
                'Trabalha muito bem em líderes acima de 0,60 mm sem exigir ferramentas',
              ],
              [
                'Nó PR (Bobbin)',
                'Jigging pesado, popping de atuns e competição extrema',
                'Máximo (~84–99,5% em ensaios publicados)',
                'Exige ferramenta (bobbin) e bancada calma — difícil no mar agitado',
              ],
              [
                'Alberto / Double Uni',
                'Refazer emenda multi–líder rapidamente no barco balançando',
                'Bom (~85–90% nominal); Alberto tende a superar o Albright comum',
                'Mais volumoso que o FG; vence pela rapidez emergencial sob vento',
              ],
              [
                'Palomar / Uni / San Diego Jam',
                'Terminais (anzol, snap, girador, jig)',
                'Muito alto (~94–98% nominal; Uni 7–10 voltas no multi)',
                'Jamais substituir por Clinch comum em multifilamento (cai a 75% por escorregamento)',
              ],
              [
                'Nó Rapala (Non-Slip Loop)',
                'Amarrar líder diretamente a plugs rígidos sem snap',
                'Alto em uso leve e médio',
                'Cria alça aberta que preserva máxima liberdade de nado da isca',
              ],
            ],
          },
          {
            caption: 'Geometria e Operação dos Principais Modelos de Anzol',
            headers: ['Modelo de Anzol', 'Geometria-Chave', 'Espécies e Uso Ideal', 'Regra Crítica de Operação'],
            rows: [
              [
                'Maruseigo',
                'Haste longa, arame fino a médio, penetração fácil',
                'Iscas miúdas (massa, minhoca, camarão pequeno); tilápia, piau, praia',
                'Haste longa afasta a linha dos dentes e facilita desanzolar',
              ],
              [
                'Chinu',
                'Haste curta, curva fechada, ferro reforçado',
                'Boca dura e mordida esmagadora: pacu, tambaqui, tambacu, carpa, sargo',
                'Haste curta reduz alavanca na briga e resiste sem abrir',
              ],
              [
                'Circle Hook (Sem Offset)',
                'Ponta curvada para dentro em "unha", alinhada no plano da haste',
                'Isca natural de fundo, espera e bait-and-switch: marlins, sailfish, pirarara, pintado, robalo, garoupa',
                'Jamais dê fisgada seca: recolha firme ou suba o drag suavemente para cravar no canto da boca; evite modelos com offset',
              ],
              [
                'Wide Gap (Robaleiro)',
                'Abertura larga, arame fino e leve',
                'Camarão vivo, manjuba, lambari (robalo, tucunaré)',
                'Arame fino fere menos a isca viva, mantendo-a nadando por mais tempo',
              ],
              [
                'Offset / EWG',
                'Degrau em zigue-zague abaixo do olho',
                'Iscas soft (shads, criaturas, minhocas) para traíra, black bass, tucunaré',
                'Permite ocultar a ponta no silicone em montagem anti-enrosco',
              ],
              [
                'Live Bait / Octopus / O\'Shaughnessy',
                'Forjados super-reforçados (2X a 4X+)',
                'Iscas vivas grandes, assist hooks, anchova, garoupa, olho-de-boi',
                'Alta resistência estrutural à tração e corrosão salina',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig02FluoroOptics,
          alt: 'Ilustração comparativa em aquarela da refração óptica e densidade entre nylon, multifilamento e fluorocarbono PVDF',
          tag: 'FIGURA 4.1 · ÓPTICA E GRAVIDADE ESPECÍFICA DOS POLÍMEROS',
          caption:
            'Comparação em coluna d’água: multifilamento PE flutua (0,97), nylon tem refração 1,52–1,62 e absorve até 10% de água, enquanto o fluorocarbono 100% PVDF tem índice ~1,42 e afunda (1,77–1,79).',
        },
      },
      {
        id: 'cap04-sec3',
        heading: 'Da Bancada ao Convés',
        body: [
          'Trate suas conexões como revisão pré-voo: execute o Nó FG (ou PR Bobbin no jigging pesado) em casa, sob boa luz, umedecendo sempre o fluorocarbono antes do aperto lento para não vitrificar o polímero, finalizando com arremate seguro como o Rizzuto. Guarde o Alberto ou o Double Uni para refazer um líder rompido sob vento forte no barco. Para casar bitolas em arremesso técnico sobre fundo limpo, use guias proporcionais de partida (por exemplo, PE 0.8 com fluoro de 12–20 lb; PE 1.5 com 30–40 lb; PE 3.0 com 60–80 lb), elevando a bitola sobre pedrais ou bocas abrasivas.',
        ],
      },
      {
        id: 'cap04-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro número um é apertar nós de fluorocarbono ou monofilamento a seco, queimando a resina por atrito e gerando rupturas súbitas em "rabinho de porco". O segundo erro é instalar garatéias 6X pesadas ou snaps gigantes em plugs pequenos, afundando o bico de iscas de superfície e descalibrando jerkbaits. O terceiro descuido, perigoso fisicamente, é enrolar multifilamento na mão nua para puxar enroscos: fibras trançadas sob tensão cortam pele e dedos profundamente.',
        ],
      },
      {
        id: 'cap04-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'O sistema mecânico está finalmente completo e fundamentado na física — da ação do blank ao último milímetro do anzol. Agora você entende o peixe (Cap. 1), sabe ler onde ele mora (Cap. 2) e segura nas mãos uma tralha equilibrada e matematicamente conectada (Caps. 3–4). Falta o instante decisivo que transforma preparação em explosão na superfície: como gerar o ataque através da escolha e apresentação da isca, tema do Capítulo 5.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap04-q1',
        chapterId: 'cap-04',
        question:
          'Por que o Fluorocarbono 100% (PVDF) jamais deve ser usado como linha principal para trabalhar iscas de superfície (zaras, sticks e poppers)?',
        options: [
          'Porque ele flutua demais na superfície.',
          'Porque sua gravidade específica elevada (1,77 a 1,79) faz a linha afundar, puxando o bico da isca para baixo e matando o nado.',
          'Porque ele absorve 25% de água em meia hora.',
          'Porque seu índice de refração é maior que o do diamante.',
        ],
        correctIndex: 1,
        explanation:
          'Enquanto o multifilamento flutua (0,97), o PVDF puro afunda rapidamente (1,77–1,79), afogando o trabalho das iscas topwater se usado como linha principal.',
      },
      {
        id: 'cap04-q2',
        chapterId: 'cap-04',
        question:
          'Em crimpagem oceânica (>80–100 lb), qual combinação de materiais evita a corrosão galvânica acelerada em água salgada?',
        options: [
          'Luvas de alumínio em cabos de aço inoxidável e luvas de cobre em monofilamento.',
          'Luvas de alumínio (double-barrel) para monofilamento/fluorocarbono e luvas de cobre ou latão para cabos de aço inox, escolhendo luvas pretas para wahoo.',
          'Esmagar totalmente as pontas da luva sobre o monofilamento sem deixar flare.',
          'Escolher a luva apenas pela libragem impressa na caixa.',
        ],
        correctIndex: 1,
        explanation:
          'Alumínio em contato com aço inox na água salgada sofre corrosão galvânica rápida; usa-se alumínio em polímeros e cobre/latão em cabo de aço.',
      },
      {
        id: 'cap04-q3',
        chapterId: 'cap-04',
        question:
          'O que mede exatamente a escala japonesa PE (Gou) e qual fórmula aproxima seu diâmetro padrão em milímetros?',
        options: [
          'Mede força exata em quilogramas (PE × 20).',
          'Mede diâmetro / área de seção transversal (base 1 Gou = 0,165 mm), seguindo d (mm) ≈ 0,165 × √PE.',
          'Mede elasticidade percentual da linha.',
          'Mede quantidade de verniz de fluorocarbono.',
        ],
        correctIndex: 1,
        explanation:
          'Padronizada pela JAFTMA na base 1 Gou = 0,165 mm, a escala PE expressa bitola geométrica (d ≈ 0,165√PE), enquanto a ruptura em libras depende da densidade da trança (4X vs. X8).',
      },
      {
        id: 'cap04-q4',
        chapterId: 'cap-04',
        question:
          'Na numeração de anzóis e garatéias, qual o significado do ponto de inversão no nº 1 e das siglas 2X, 3X, 4X e 6X?',
        options: [
          'Quanto maior o número de 1 a 18, maior o anzol; 6X significa seis pontas.',
          'Do nº 18 ao nº 1 o anzol cresce conforme o número diminui, e de 1/0 a 12/0 cresce conforme o número sobe; nas garatéias, 2X a 6X indica a resistência/espessura estrutural do arame.',
          'Todos os fabricantes usam conversão idêntica em milímetros.',
          'Garatéias 6X melhoram a flutuação de micro-plugs suspending.',
        ],
        correctIndex: 1,
        explanation:
          'O nº 1 inverte a escala de tamanho dos anzóis, enquanto 2X–6X define o reforço do arame das garatéias (trocar por 6X pesada em plug pequeno arruína a flutuabilidade).',
      },
    ],
  },
  {
    id: 'cap-05',
    number: '05',
    shortTitle: 'O Gatilho e a Apresentação',
    title: 'O Gatilho e a Apresentação — Iscas Artificiais, Naturais e Domínio do Arremesso',
    subtitle: 'Trilha 2 · A Engenharia do Equipamento · Óptica de cores, plugs, 6 soft rigs, skipping, isca viva, rodada e espera de 400 m',
    summary:
      'Na apresentação da isca, profundidade, tipo de isca e cadência vencem nuances de pintura na grande maioria das vezes. Domine a óptica aplicada, o trabalho de superfície e meia-água, as seis montagens soft, os seis arremessos técnicos e a logística da isca viva.',
    readingMinutes: 19,
    plateImage: PLATES.coverCap04,
    plateCaption:
      'Prancha 05 · Seleção óptica de cores, camadas de atuação de plugs e rigs soft, skipping e condução de iscas naturais.',
    interactiveToolsLabel: 'Treinador de Cadência de Iscas + Simulador de Ferrada e Combate',
    learningObjectives: [
      'Selecionar cores por transparência e luz (ghost/oliva na limpa; chartreuse/preto na turva; preto/roxo à noite; UV vs. Glow).',
      'Trabalhar Zara, Stick, Popper, Hélice, Frog, Twitchbait, Jerkbait Suspending (pausas de 3–30 s), Crankbait, Spinnerbait e Chatterbait.',
      'Montar os 6 Soft Rigs (Jig Head/Ned, No Sinker, Texas, Florida, Carolina e Drop Shot) e executar os 6 arremessos com carretilha.',
      'Conservar camarão vivo (18–24 °C, aerador, puçá) e aplicar sabiki, elastricot, Rodada, Espera (400 m na piraíba) e Corrico costeiro.',
    ],
    studyKeyPoints: [
      'No Jerkbait suspending em água fria (15–22 °C), cerca de 80% das pancadas ocorrem durante a pausa imóvel de 3 a 10+ segundos.',
      'UV reflete radiação solar ultravioleta residual; Glow (fosforescente) emite luz própria após recarga de lanterna em 70–90 m ou à noite.',
      'Skipping: isca compacta lançada a 10°–20° quica 3 a 5 vezes sobre a água, alcançando 8 a 12 m sob decks, píeres e árvores.',
      'Espera da piraíba no Araguaia: soltam-se ~200 m subindo o rio para driblar os botos, exigindo ≥400 m de mono 0,90–0,92 mm no carretel.',
    ],
    curiosities: [
      {
        title: 'Por Que Preto e Roxo Escuro Brilham à Noite',
        text: 'Contrariando o senso comum humano, em noites escuras ou no crepúsculo as iscas pretas e roxo-escuras destacam-se mais do que cores claras translúcidas porque recortam a silhueta opaca mais nítida contra o resíduo luminoso do céu visto de baixo pelo predador.',
      },
      {
        title: 'Ajuste Fino de Densidade com Fita de Chumbo',
        text: 'Como a temperatura altera a densidade da água, especialistas em jerkbait suspending colam micro-tiras adesivas de chumbo na barriga do plug para mantê-lo perfeitamente neutro, imóvel no nível dos olhos do peixe durante pausas de até 30 segundos no inverno.',
      },
    ],
    chapterSummary: [
      'Profundidade, família de isca e ritmo das pausas superam trocas compulsivas de cor no mesmo plug.',
      'As seis montagens de iscas soft resolvem desde estruturas rasas sem peso (No Sinker) até galhadas fechadas (Texas/Florida) e peixes manhosos (Carolina/Drop Shot).',
      'Na superfície (especialmente com frog e popper), nunca fisgue no susto visual do estouro: aguarde sentir o peso real na linha.',
    ],
    activeRecall: [
      {
        question:
          'Em um dia pós-frente fria (água a 18 °C), qual o erro mais comum ao trabalhar um jerkbait suspending e como a densidade da água pode exigir ajuste físico na isca?',
        hint: 'O erro mais comum é recolher continuamente sem respeitar as pausas longas (3 a 10 s, chegando a 15–30 s no frio, quando ocorrem ~80% dos ataques) ou movimentar o ombro em vez de 2–4 chicotadas secas de pulso. Como a água mais fria é mais densa, pode ser necessário colar micro-tiras de fita de chumbo na barriga para calibrar a flutuação neutra.',
      },
      {
        question:
          'Qual a diferença mecânica entre Texas Rig, Carolina Rig e Drop Shot, e qual cenário de campo pede cada um?',
        hint: 'Texas Rig: chumbo bullet correndo à frente de anzol Offset com ponta oculta para galhadas e vegetação pesada (Florida Rig trava o chumbo com stopper). Carolina Rig: chumbo na linha principal antes do girador + líder ≥30 cm deixando o soft descer solto e lento atrás para peixes manhosos. Drop Shot: chumbo na extremidade inferior mantendo o soft suspenso e vibrando no mesmo ponto em fundos irregulares.',
      },
      {
        question:
          'Por que a pesca de espera da piraíba no Rio Araguaia exige carretilhas com pelo menos 400 metros de monofilamento 0,90–0,92 mm?',
        hint: 'Para evitar que botos roubem as iscas perto da canoa, os guias soltam cerca de 200 m de linha subindo o rio antes de poitar: somando 200 m já na água + ~100 m da primeira arrancada + ~100 m de margem de segurança na briga, o carretel precisa comportar no mínimo 400 m.',
      },
    ],
    sections: [
      {
        id: 'cap05-sec1',
        heading: 'A Febre da Caixa de Mil Cores',
        body: [
          'Em uma represa do Sudeste, dois amigos pescam no mesmo barco com o mesmo modelo de plug de meia-água. Em duas horas, o pescador da proa embarca sete tucunarés; o da popa não leva um único toque e já trocou de cor oito vezes — da cabeça vermelha para a osso, da osso para a sardinha, da sardinha para a transparente. Ele acredita estar diante de um mistério cromático. Bastaria olhar para as mãos dos dois: enquanto o da popa recolhe continuamente na mesma velocidade monótona, o da proa imprime duas chicotadas curtas de pulso e deixa a isca suspending completamente imóvel por cinco segundos — pausa que, segundo guias especializados da modalidade, concentra cerca de 80% das pancadas. Na apresentação da isca, profundidade, tipo de isca e cadência vencem nuances de pintura na grande maioria das vezes.',
        ],
      },
      {
        id: 'cap05-sec2',
        heading: 'Óptica Aplicada à Caixa de Iscas e Gatilhos Neurológicos',
        body: [
          'Conectando diretamente a óptica molecular do Capítulo 1 à escolha prática de cores, você para de comprar iscas por impulso. Em água clara e rasa, onde todos os comprimentos de onda ainda iluminam os cones visuais do predador, o peixe inspeciona detalhes de perto: favoreça tons naturais, translúcidos (ghost), prateados, oliva e green pumpkin. Em água turva ou barrenta, onde partículas em suspensão dispersam a luz em poucos palmos, contraste e vibração assumem o comando: cores fortes como chartreuse (verde-limão), laranja, firetiger, rosa ou preto sólido, somadas a chocalhos (rattling) e lâminas vibratórias. À noite ou no crepúsculo, contrariando o senso comum, preto e roxo escuro brilham porque desenham a silhueta mais nítida contra o céu visto de baixo, enquanto branco e osso atuam como coringas universais por refletirem qualquer resíduo de luz disponível. Por fim, jamais confunda UV com Glow: pigmentos UV refletem radiação ultravioleta natural (ótimos em dias nublados ou água levemente turva, mas limitados pela penetração do UV), enquanto tintas Glow (fosforescentes) emitem luz própria após recarga de lanterna, fazendo diferença real em jigs profundos (70–90 m) e na pesca noturna.',
          'Por trás de qualquer bote a uma artificial existem dois gatilhos distintos: alimentação (imitar uma presa natural vulnerável) e reação ou territorialidade (provocar um bote reflexo ou agressivo mesmo quando o peixe não está faminto).',
        ],
      },
      {
        id: 'cap05-sec3',
        heading: 'Artificiais, Soft Rigs, Arremessos Técnicos e a Maestria da Isca Viva',
        body: [
          'Nas iscas artificiais de superfície (topwater), palco dos ataques mais explosivos, cinco formatos definem o jogo. A Zara exige toques ritmados de ponta de vara baixa para deslizar em zigue-zague contínuo (walking the dog). O Stick flutua inclinado e responde à técnica da catimbinha, mergulhando e emergindo de forma errática como peixe agonizante. O Popper tem frente côncava que borrifa água com estouros graves seguidos de pausas para atrair predadores à distância. A Hélice (propbait) abre um grande rastro sonoro e visual em puxadas secas — lendária para o tucunaré-açu amazônico, que frequentemente explode na isca durante a pausa de 2 a 3 segundos. E o Frog / Rat (sapos e ratos de borracha oca com anzol duplo embutido anti-enrosco) desliza sobre tapetes de aguapé e capim arrancando traíras da vegetação fechada.',
          'Quando o peixe recusa subir, o sol aperta ou a água esfria, entram subsuperfície e meia-água. O Twitchbait (como a clássica Biruta nacional) trabalha errático logo abaixo da película em toques curtos. O Jerkbait suspending — plug alongado de flutuação neutra — é a arma letal de água fria (15 a 22 °C) e pós-frente fria: aplicam-se 2 a 4 chicotadas secas de pulso (sem movimentar o ombro) seguidas por pausas longas de 3 a 10 segundos (chegando a 15–30 segundos no frio), momento que concentra cerca de 80% dos ataques segundo guias da modalidade. Como a temperatura muda a densidade da água, especialistas calibram a flutuação neutra colando micro-tiras de fita de chumbo na barriga da isca e dão preferência a monofilamento (12–17 lb), fluorocarbono (12–14 lb) ou multifilamento com líder longo para que a elasticidade evite arrancar garatéias da boca do peixe. Para cobrir grandes áreas rapidamente entram o Crankbait (cuja barbela controla a profundidade de mergulho) e o Lipless (meia-água afundante sem barbela), enquanto Spinnerbaits (lâminas giratórias) e Chatterbaits (lâmina frontal vibratória combinada a saia de silicone e trailer soft) se destacam em águas turvas ou frias estimulando diretamente a linha lateral.',
          'Na base da coluna d\'água e dentro de galhadas impossíveis para garatéias brilham as iscas soft (shads, camarões, minhocas e criaturas de silicone/plastisol). Conhecer suas seis montagens (rigs) eleva imediatamente sua eficácia:',
          'Para colocar a isca exatamente na boca do peixe, a pesca com carretilha desenvolveu seis arremessos específicos: Overhead Cast (acima da cabeça, padrão em área aberta); Side Arm e Backhand Cast (laterais, sob galhos e contra o vento); Pitching (lançamento pendular baixo, curto e silencioso); Flipping (depósito vertical cirúrgico em frestas de galhada); e Skipping — técnica avançada em que uma isca compacta é chicoteada paralelamente à superfície em ângulo de 10° a 20° para quicar de 3 a 5 vezes sobre a água como pedra chata, alcançando de 8 a 12 metros sob decks, píeres e árvores pendentes.',
          'Mas engana-se quem subestima a isca viva e natural: em águas turvas, frias ou com peixes ariscos, sua assinatura química, visual e vibratória frequentemente supera qualquer artificial. No mar, o camarão vivo é a isca mais versátil, mas exige logística rigorosa: caixa ou balde de 10–20 L com aerador ligado ininterruptamente à sombra, água do próprio ponto entre 18 e 24 °C (trocando 30% a 50% a cada 2–3 horas), 2 ou 3 pedras no fundo para abrigo e manuseio sempre com puçá, jamais com mão seca. Com anzol fino 1/0 a 3/0 (Wide Gap ou Circle), isca-se pelo rostro/chifre (entre os olhos) ou pelas costas (sob a carapaça atrás da cabeça) para máximo tempo de vida e nado natural, ou pela penúltima seção da cauda para provocar nado em fuga. Peixes vivos (lambari, tuvira, sardinha, parati) devem ser anzolados pelo lombo à frente da dorsal (sem atingir a espinha) ou pelas narinas. Para garantir iscas vivas no mar antes de navegar ao ponto principal, quase toda lancha leva chicotes sabiki — linhas com seis pequenos anzóis enfeitados com fibras brilhantes trabalhados verticalmente sobre cardumes de sardinha ou carapau detectados no sonar. Entre iscas mortas e de praia, a lula vence pela resistência a arremessos pesados; sardinha e savelha destacam-se pelo óleo e cheiro; tatuíra e corrupto (capturado na areia com bomba manual de sucção de PVC) devem permanecer em areia úmida à sombra; e iscas moles (camarão descascado, filé, marisco) ganham firmeza quando amarradas ao anzol com elastricot (linha elástica fina) sem tampar a ponta.',
          'Na embarcação, três técnicas clássicas estruturam a pesca natural e mista: a Rodada — símbolo do Pantanal e grandes rios para dourado, pintado, cachara e jaú — deixa o barco descer solto com a correnteza enquanto o pescador conduz a isca viva (tuvira ou lambari) rente ao fundo com chumbada oliva ajustada à força d\'água; a Espera mantém a isca parada em poços e canais — no Rio Araguaia, para evitar que botos roubem as iscas das gigantes piraíbas, os guias soltam cerca de 200 metros de linha subindo o rio antes de poitar a canoa, razão pela qual a carretilha precisa comportar no mínimo 400 m de monofilamento 0,90–0,92 mm (200 m soltos + 100 m da primeira arrancada + 100 m de margem de briga); e o Corrico costeiro arrasta iscas 20 a 50 metros atrás do barco motorizado calibrando a velocidade ao alvo: cerca de 0,5 a 3 nós para isca viva lenta (1 a 1,5 nós no robalo-flecha), 2 a 6 nós para artificiais costeiras (anchova, bonito) e 5 a 9 nós para pelágicos de superfície (dourado-do-mar, atuns).',
        ],
        tables: [
          {
            caption: 'As Seis Montagens Fundamentais de Iscas Soft (Rigs)',
            headers: ['Montagem (Rig)', 'Arquitetura Mecânica', 'Ponta do Anzol', 'Aplicação Tática Ideal'],
            rows: [
              [
                'Jig Head / Ned Rig',
                'Anzol com cabeça de chumbo moldada + shad ou camarão soft',
                'Exposta',
                'Águas mais limpas de enrosco, canais de mangue (robalo), bordas e fundo (tucunaré)',
              ],
              [
                'No Sinker',
                'Apenas anzol e líder de fluorocarbono, sem chumbo (ou anzol lastreado leve)',
                'Oculta ou exposta',
                'Superfície e subsuperfície muito lenta sobre vegetação ou estruturas rasas',
              ],
              [
                'Texas Rig',
                'Chumbo cônico (bullet) correndo livre à frente de anzol Offset',
                'Oculta no silicone (anti-enrosco)',
                'Galhadas densas, pedrais e vegetação pesada (traíra, black bass, tucunaré)',
              ],
              [
                'Florida Rig',
                'Variação do Texas com o chumbo travado junto à isca por um stopper',
                'Oculta (anti-enrosco)',
                'Afundamento mais rápido em poços fundos ou vegetação fechada',
              ],
              [
                'Carolina Rig',
                'Chumbo correndo na linha principal antes do girador + líder (mín. 30 cm) + soft',
                'Oculta ou exposta',
                'Peixes manhosos: o chumbo toca o fundo enquanto a isca desce solta e devagar atrás',
              ],
              [
                'Drop Shot / Down Shot',
                'Chumbo específico abaixo ou acoplado mantendo o soft suspenso e vibrando',
                'Exposta (Chinu/Mosquito) ou Offset',
                'Manter a isca trabalhando no mesmo ponto em fundos irregulares ou para corvinas embarcadas',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig04LureLayers,
          alt: 'Corte em aquarela mostrando iscas de superfície, meia-água suspending/crankbait e montagens soft de fundo',
          tag: 'FIGURA 5.1 · ARQUITETURA DA APRESENTAÇÃO NA COLUNA D’ÁGUA',
          caption:
            'Estratificação das apresentações: superfície (zara, stick, popper, hélice, frog), meia-água (twitchbait, jerkbait suspending, crankbait) e fundo (soft rigs e isca natural).',
        },
      },
      {
        id: 'cap05-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro mais corriqueiro é trocar obsessivamente a cor do plug sem mudar profundidade, modelo ou ritmo e duração das pausas. O segundo erro é matar o camarão vivo no balde deixando a caixa no sol, omitindo a troca parcial de água ou manipulando-o com mãos secas. O terceiro deslize clássico na pesca de superfície (especialmente com frog em traíras ou popper grande) é dar a ferrada no susto visual do estouro, arrancando a isca antes de sentir o peso do peixe na linha.',
        ],
      },
      {
        id: 'cap05-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Você concluiu a formação nuclear (Peixe + Localização + Apresentação): entende a máquina biológica do peixe, lê a arquitetura das águas, equilibra a física de varas, carretilhas, linhas e nós e domina o cardápio completo de apresentações artificiais e naturais. Agora é hora de colocar esse arsenal à prova nos grandes palcos geográficos do país — da arrebentação das praias aos costões rochosos, dos pesqueiros técnicos aos rios amazônicos — conhecendo cara a cara o dossiê tático das espécies brasileiras no Capítulo 6.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap05-q1',
        chapterId: 'cap-05',
        question:
          'Qual a diferença física entre pigmentos UV e tintas Glow (fosforescentes) em iscas artificiais e metal jigs?',
        options: [
          'São nomes comerciais idênticos para a mesma tinta branca.',
          'Pigmentos UV apenas refletem radiação ultravioleta solar disponível; tintas Glow emitem luz própria após recarga com lanterna, fazendo diferença real em 70–90 m e à noite.',
          'Tintas UV funcionam a 300 m no breu absoluto sem luz.',
          'Tintas Glow só funcionam sob sol do meio-dia em água rasa.',
        ],
        correctIndex: 1,
        explanation:
          'O UV depende de radiação ultravioleta incidente, enquanto o Glow armazena energia luminosa e brilha no escuro profundo ou noturno.',
      },
      {
        id: 'cap05-q2',
        chapterId: 'cap-05',
        question:
          'Ao trabalhar um Jerkbait suspending em água fria (15 a 22 °C), em qual fase ocorre cerca de 80% das pancadas?',
        options: [
          'Durante recolhimento contínuo em velocidade máxima.',
          'Durante as pausas longas (3 a 10 segundos, ou até 15–30 s no frio intenso) em que a isca paira imóvel após 2 a 4 chicotadas de pulso.',
          'Apenas quando a isca bate na areia da margem.',
          'Enquanto o plug flutua alto na superfície.',
        ],
        correctIndex: 1,
        explanation:
          'A suspensão neutra imóvel após as chicotadas curtas de pulso dispara a imensa maioria dos ataques de predadores em baixa atividade térmica.',
      },
      {
        id: 'cap05-q3',
        chapterId: 'cap-05',
        question:
          'Quais são os cuidados essenciais para manter o camarão vivo saudável durante toda a pescaria no mar ou estuário?',
        options: [
          'Balde fechado no sol sem aerador e pegar sempre com mão seca.',
          'Caixa/balde de 10–20 L à sombra com aerador ininterrupto, água do ponto entre 18 e 24 °C (troca de 30–50% a cada 2–3 h), 2–3 pedras no fundo para abrigo e manuseio sempre com puçá.',
          'Misturar gelo de água doce clorada diretamente nos camarões.',
          'Cortar o rostro antes de colocar no viveiro.',
        ],
        correctIndex: 1,
        explanation:
          'Oxigenação constante, controle térmico à sombra, renovação parcial da água, apoio no fundo e uso de puçá evitam estresse térmico e amônia.',
      },
      {
        id: 'cap05-q4',
        chapterId: 'cap-05',
        question:
          'Na pesca de superfície com frog sobre aguapés ou popper grande, qual o erro clássico no momento do ataque?',
        options: [
          'Usar multifilamento flutuante.',
          'Dar a ferrada no susto visual do estouro, arrancando a isca antes de sentir o peso do peixe na linha.',
          'Trabalhar com a ponta da vara baixa.',
          'Fazer pausas de 2 a 3 segundos.',
        ],
        correctIndex: 1,
        explanation:
          'Reagir apenas ao som/visão da explosão tira a isca antes que o peixe feche a boca e carregue a linha.',
      },
    ],
  },
  {
    id: 'cap-06',
    number: '06',
    shortTitle: 'Os Grandes Palcos do Brasil',
    title: 'Os Grandes Palcos do Brasil — Praia, Costão, Pesqueiros e a Enciclopédia Estratégica de Espécies',
    subtitle: 'Trilha 3 · As Arenas de Pesca · Surfcasting (OTG 38°–42°), costão seguro, sistemas de pesqueiro e 20+ ícones brasileiros',
    summary:
      'Cada ambiente brasileiro impõe suas próprias leis físicas, táticas e de sobrevivência. A maturidade do pescador revela-se na capacidade de intercalar repertórios, adaptando tralha, postura e estratégia ao palco e à biologia exata da espécie-alvo.',
    readingMinutes: 23,
    plateImage: PLATES.fig06CoastalSanctuary,
    plateCaption:
      'Prancha 06 · Arrebentação de praia, costões rochosos, pesqueiros técnicos e a enciclopédia de espécies de água doce e salgada.',
    interactiveToolsLabel: 'Laboratório das 4 Arenas: Praia, Pesqueiros, Costão e Grandes Rios',
    learningObjectives: [
      'Dimensionar tralha de praia (3,90–4,20 m, shock leader 10 lb/28 g, chumbadas Gota/Pirâmide/Unha e arremessos OTG e Pêndulo a 38°–42°).',
      'Cumprir as regras inegociáveis de sobrevivência no costão rochoso e destravar garoupas entocadas afrouxando a linha por 30–60 s.',
      'Operar nos pesqueiros brasileiros com Anteninha, Manhosinho, Palminho, Diretinho e ponteira inteligente ("dedo-duro").',
      'Dominar diagnóstico anatômico, habitat, iscas e alertas legais dos grandes ícones da água doce e salgada brasileira.',
    ],
    studyKeyPoints: [
      'Surfcasting: 10 lb (4,5 kg) de arranque para cada 28 g (1 oz) de chumbo; OTG e Pêndulo buscam saída entre 38° e 42° iniciando pelos quadris.',
      'Costão: nunca pescar sozinho nem virar as costas ao mar; observar séries por 15–20 min; se a garoupa entocar, afrouxar 30–60 s.',
      'Pesqueiros: Anteninha, Manhosinho, Palminho e Diretinho na cevadeira/torpedo; no inverno priorizar das 11h às 16h mais fundo.',
      'Diagnósticos rápidos: Traíra (língua áspera) vs. Trairão (lisa); Robalo-Peva (2º raio anal > 3º) vs. Flecha (inverso); lóbulo dorsal nos Marlins.',
    ],
    curiosities: [
      {
        title: 'Por Que Iniciar o Arremesso Pelos Braços Desperdiça Até 40% da Potência',
        text: 'Nos lançamentos de longa distância de praia (OTG — Off-The-Ground e Pêndulo), a cadeia cinética parte da rotação dos quadris e pernas transferindo torque para o tronco e só por último aos braços em ângulo de 38° a 42°. Disparar os braços cedo descarrega o blank antes da hora.',
      },
      {
        title: 'A Tática Contraintuitiva Para Tirar Garoupa da Toca',
        text: 'Se uma garoupa conseguir travar nas fendas de granito, puxar à força só serra o líder nas cracas. Afrouxar completamente a linha por 30 a 60 segundos faz o peixe relaxar os opérculos e nadadeiras acreditando ter escapado, saindo sozinho da fenda!',
      },
    ],
    chapterSummary: [
      'Três degraus estruturais de potência de vara organizam toda a pesca nacional: leve/médio (12–25 lb), médio-pesado (20–50 lb) e pesado (40–120 lb).',
      'Segurança física no costão rochoso e responsabilidade ecológica (jamais introduzir tucunarés onde são exóticos) são inegociáveis.',
      'Saber separar em segundos espécies sósias (Mero vs. Garoupa, Pargo-Verdadeiro vs. Pargo-Rosa, Marlin-Branco vs. Azul) protege o estoque e o pescador.',
    ],
    activeRecall: [
      {
        question:
          'Você vai pescar na praia com chumbada de 112 g (4 oz) e multifilamento fino. Qual a resistência mínima recomendada para o shock leader (arranque) e qual o seu comprimento ideal?',
        hint: 'Pela regra de 10 lb para cada 28 g (1 oz) de chumbo, 112 g (4 oz) pedem um shock leader de no mínimo 40 lb (~18 kg), com comprimento equivalente a 2 a 3 vezes o tamanho da vara mais algumas voltas de segurança no carretel.',
      },
      {
        question:
          'Como diferenciar na mão, em segundos, uma traíra de um trairão, um pintado de um cachara, um robalo-flecha de um peva e um marlin-azul de um marlin-branco?',
        hint: 'Traíra = língua áspera vs. Trairão = língua lisa; Pintado = pintas redondas vs. Cachara = listras verticais (Caparari = tigrado); Robalo-Peva = 2º raio da nadadeira anal maior que o 3º (no Flecha ocorre o inverso); Marlin-Azul = lóbulo dorsal anterior pontiagudo menor que a altura do corpo vs. Marlin-Branco = lóbulo dorsal arredondado maior que a altura do corpo.',
      },
      {
        question:
          'Durante uma briga no costão, uma garoupa conseguiu entocar sob uma pedra. Qual a sequência exata de ações para recuperá-la sem estourar o líder?',
        hint: 'Evite puxar cegamente contra a rocha: afrouxe completamente a linha por 30 a 60 segundos para que a garoupa relaxe acreditando ter escapado e saia sozinha da toca, retomando então pressão firme em novo ângulo lateral.',
      },
    ],
    sections: [
      {
        id: 'cap06-sec1',
        heading: 'O Perigo de Tratar Todo Peixe Como Igual',
        body: [
          'Um pescador acostumado a represas de tucunaré chega pela primeira vez a um costão rochoso do litoral sudeste. Com a mesma vara rápida de 17 lb e o mesmo tênis liso de cidade, pisa na pedra escura molhada pelas ondas, dá as costas para o mar para ajeitar a mochila e, quando finalmente engata uma garoupa de quatro quilos, deixa o peixe tomar três metros de linha para "curtir a briga". Em dois segundos, a garoupa trava dentro de uma fenda de granito — e minutos depois uma série de ondas maiores quase o arrasta para a espuma. Cada ambiente brasileiro impõe suas próprias leis físicas, táticas e de sobrevivência. A maturidade do pescador revela-se na capacidade de intercalar repertórios, adaptando tralha, postura e estratégia ao palco e à biologia exata da espécie-alvo.',
        ],
      },
      {
        id: 'cap06-sec2',
        heading: 'A Ciência e a Engenharia dos Três Grandes Palcos Acessíveis',
        body: [
          'Na Pesca de Praia (Surfcasting), o desafio é vencer a arrebentação e ancorar a isca exatamente nas valas e bordas de sangradouros mapeados no Capítulo 2. Usam-se varas longas de 3,90 a 4,20 m (ação média-pesada) que dão alavanca ao lançamento e mantêm a linha elevada sobre a espuma das ondas, pareadas a molinetes long cast (carretel de saia longa e baixo atrito, tamanhos 6000 a 10000 com 200–300 m de linha). Ao arremessar chumbadas de 80 a 150 g com linha fina ou multifilamento, é obrigatório montar um arranque (shock leader): trecho mais grosso com comprimento de 2 a 3 vezes a vara mais algumas voltas no carretel, dimensionado na regra de 10 lb (4,5 kg) para cada 28 g (1 oz) de chumbo — uma chumbada de 100 g pede arranque de cerca de 40 lb (18 kg). A geometria da chumbada acompanha o mar: Gota/Aerodinâmica para mar calmo e alcance máximo; Pirâmide para areia mole e corrente moderada; e Grampo/Unha (com hastes de arame) para ancorar em arrebentação pesada, sempre com chicotes limpos de girador e 1 ou 2 pernadas curtas acima da chumbada. Para romper a barreira de distância além do arremesso comum acima da cabeça, guias técnicos da comunidade de longcasting recomendam o lançamento OTG (Off-The-Ground, chumbada apoiada na areia atrás do corpo) e o Pêndulo (chumbada balançada no ar somando momento gravitacional ao torque rotacional), buscando ângulo de saída entre 38° e 42° e iniciando o movimento pelos quadris e pernas antes dos braços — pois disparar os braços primeiro pode desperdiçar parcela expressiva da potência (estimada em até 40% em guias da modalidade).',
          'No Costão Rochoso, casa de garoupas, badejos, sargos, anchovas, xaréus e robalos, o primeiro pilar não é técnico, é segurança de vida, pois o ambiente concentra o maior risco de acidentes fatais da pesca recreativa. As regras não admitem exceção: nunca pesque sozinho; nunca vire as costas para o mar; observe as séries de ondas por 15 a 20 minutos ao chegar (ressacas pós-tempestade trazem ondas inesperadas muito acima da média mesmo em dias de sol); evite ondas acima de 1,5 m e jamais se posicione sobre pedra molhada pelo mar; vista colete salva-vidas e calçado antiderrapante apropriado. No combate junto às pedras, aplique pressão máxima imediata na fisgada para impedir que garoupas e badejos entoquem; se o peixe conseguir travar dentro de uma toca, evite puxar cegamente: afrouxe completamente a linha por 30 a 60 segundos para que ele relaxe acreditando ter escapado e saia sozinho, retomando então pressão firme em novo ângulo lateral.',
          'Já os Pesqueiros Brasileiros desenvolveram uma escola técnica sofisticada voltada a tambacus, tambaquis e pacus de grande porte. Em torno da boia cevadeira (que dispersa ração na queda formando um cone de atração) ou da boia torpedo, quatro montagens dominam a tática: Anteninha (chicote a partir de 1,50 m em linha 0,40–0,47 mm resistente à abrasão, terminando em EVAs/miçangas simulando ração boiando); Manhosinho (variação discreta com anzol menor e uma miçanga para peixe arisco); Palminho (chicote longo com pequena boia-guia regulando a profundidade exata abaixo da película); e Diretinho (chicote sem boia-guia a partir de ~1,30 m, com opção de micro-chumbo arroz para afundar mais depressa). Nos dias frios de outono e inverno, a fisiologia ectotérmica manda trocar a madrugada gelada pela janela das 11h às 16h, pescando mais fundo. Na pesca fina de tilápias, a técnica de referência emprega varas telescópicas/lisas adaptadas com ponteira inteligente ("dedo-duro"), indicador ultrassensível que revela beliscões quase imperceptíveis em massa japonesa ou milho cozido azedo mesmo sob vento.',
        ],
        inlineFigure: {
          src: PLATES.waterReading,
          alt: 'Prancha em aquarela da leitura de praia, canaletas, costão rochoso e estuário de manguezal',
          tag: 'FIGURA 6.1 · OS GRANDES PALCOS COSTEIROS E ESTUARINOS',
          caption:
            'Leitura integrada de bancos, valas e sangradouros no surfcasting, posicionamento acima da linha úmida no costão e canais de maré.',
        },
      },
      {
        id: 'cap06-sec3',
        heading: 'Enciclopédia Estratégica das Espécies Brasileiras',
        body: [
          'Conhecer o peixe significa ligar habitat, comportamento, isca-chave e potência de vara em uma única leitura rápida. O gráfico a seguir consolida a escala estrutural de potência de vara recomendada para treze grupos icônicos da pesca brasileira, revelando claramente os três grandes degraus de equipamento: leve/médio (12–25 lb), médio-pesado (20–50 lb) e pesado (40–120 lb).',
        ],
        chartId: 'cap06-power-map',
        tables: [
          {
            caption: 'Os Ícones da Água Doce Brasileira',
            headers: [
              'Espécie (Nome Científico)',
              'Porte de Referência',
              'Habitat Principal',
              'Iscas-Chave',
              'Nuance Biológica e Tática de Especialista',
            ],
            rows: [
              [
                'Tucunaré (Cichla spp., ~15 espécies)',
                '1,5–8 kg; recorde Açu 13,19 kg (Rio Negro)',
                'Estruturas de represas e lagos amazônicos (26–32 °C)',
                'Hélice, zara, popper, jerkbait, shad',
                'Família Cichlidae (açu C. temensis, azul C. piquiti, amarelo C. monoculus, borboleta C. orinocensis, fogo C. mirianae); ocelo na cauda; jamais soltar em bacias onde é exótico',
              ],
              [
                'Dourado (Salminus brasiliensis / S. franciscanus)',
                '5–25 kg (relatos >30 kg)',
                'Corredeiras, cachoeiras, confluências e barrancos',
                'Plug meia-água, colher, tuvira, lambari',
                'Migrador de piracema; ataca presas de até 70% do próprio tamanho; empate de aço (~30 cm) obrigatório; saltos em série',
              ],
              [
                'Traíra / Trairão (Hoplias malabaricus / H. aimara)',
                'Traíra 0,5–4+ kg / Trairão >30 kg',
                'Traíra: água parada/mato; Trairão: corredeiras/pedrais',
                'Frog, soft anti-enrosco, hélice grande',
                'Traíra tem língua áspera e responde a pausas de 2–5 s; trairão tem língua lisa e ataca recolhimento agressivo; alicate de bico longo obrigatório',
              ],
              [
                'Cachorra-Larga (Hydrolycus armatus)',
                '4–10 kg (até 18–20 kg)',
                'Corredeiras e pedrais turbulentos amazônicos',
                'Plug meia-água 10–15 cm, popper, colher',
                'Dois longos caninos inferiores que se encaixam em cavidades no crânio; empate de aço obrigatório; 100% esportiva',
              ],
              [
                'Matrinxã (Brycon amazonicus)',
                '2–6 kg (40–60 cm, até 70–80 cm)',
                'Rios de água clara com correnteza e mata pendente',
                'Frutas à deriva, fly, micro-plugs',
                '"Come fruta como pacu e briga como dourado"; salta para pegar frutos nos galhos',
              ],
              [
                'Tambaqui / Pacu / Tambacu (C. macropomum / P. mesopotamicus / híbrido)',
                'Pacu >8–30 kg / Tambaqui >30–40 kg',
                'Amazônia (tambaqui), Paraná-Paraguai (pacu) e pesqueiros',
                'Frutas, massa, ração, anteninha, miçanga',
                'Dentes semelhantes a molares humanos; tambaqui selvagem proibido desde 24/11/2026 (Port. 1.667/1.748), aquicultura/pesqueiros livres',
              ],
              [
                'Pintado / Cachara / Caparari (Pseudoplatystoma spp.)',
                '1–1,5 m (até 40–80 kg)',
                'Canais fundos, barrancos e poços de grandes rios',
                'Tuvira, lambari, muçum (rodada/espera)',
                'Distinção de pele: Pintado = pintas redondas; Cachara = listras verticais; Caparari = tigrado (só Amazônia); esporões rígidos peitorais e dorsal',
              ],
              [
                'Pirarara (Phractocephalus hemioliopterus)',
                'Até 1,5–1,8 m e 70–80 kg',
                'Poços fundos e galhadas (Amazônia e Araguaia)',
                'Piranha viva/cabeça, pedaços de peixe',
                'Cauda vermelha inconfundível; corre imediatamente para a galhada após a fisgada',
              ],
              [
                'Piraíba (Brachyplatystoma filamentosum)',
                '0,8–2,2 m (até 2,5 m e 200–300 kg)',
                'Canal principal profundo e fortemente oxigenado',
                'Peixes grandes inteiros na espera (200 m soltos)',
                'Projeto PeixAra (Araguaia) registrou queda significativa de ~28 cm no porte médio (156,6 para 128,4 cm em 2021–2024); fotografar e soltar dentro d\'água',
              ],
            ],
          },
          {
            caption: 'Os Ícones da Água Salgada (Mangues, Praias, Costões e Mar Aberto)',
            headers: [
              'Espécie (Nome Científico)',
              'Porte de Referência',
              'Habitat e Temporada (SE/S)',
              'Iscas-Chave',
              'Nuance Biológica e Diagnóstico de Especialista',
            ],
            rows: [
              [
                'Robalo-Flecha / Peva (Centropomus undecimalis / C. parallelus)',
                'Flecha 2–6 kg (até 25 kg) / Peva até ~5 kg',
                'Mangues, canais estuarinos, bocas de barra e costões (Baía da Ribeira)',
                'Camarão vivo/soft + jig head, twitchbait, zara',
                'Intolerante a água <18 °C; na nadadeira anal, o peva tem o 2º raio maior que o 3º (no flecha ocorre o inverso); hermafroditismo protândrico no gênero',
              ],
              [
                'Garoupa-Verdadeira / Badejos (Epinephelus marginatus / Mycteroperca spp.)',
                'Garoupa 3–20 kg (até 60 kg); Badejo-mira até ~10 kg',
                'Tocas em costões, parcéis, lajes e naufrágios (5–100+ m)',
                'Lula, sardinha, metal/slow jig, shads grandes',
                'Hermafrodita protogínica; sofre barotrauma; nunca confundir com o Mero (E. itajara, queda >80% em 65 anos, proibição total e crime ambiental)',
              ],
              [
                'Olho-de-Boi / Olhete (Seriola dumerili / S. lalandi)',
                'Olho-de-boi 15–35 kg (até 80 kg); Olhete até ~40 kg',
                'Ilhas, parcéis e naufrágios (20–100 m); o ano todo no RJ (pico nov–mar)',
                'Speed/slow jigs 80–200 g, isca viva, poppers 18–25 cm',
                'Olhete tem corpo mais alongado e cauda amarelada; olho-de-boi exibe faixa escura diagonal atravessando o olho; combate vertical brutal',
              ],
              [
                'Xaréu (Caranx hippos, C. latus, C. lugubris)',
                'Médio a grande porte',
                'Costões, recifes rasos (0–30 m), praias e estuários',
                'Metal jigs rápidos, poppers, plugs, sardinha/parati',
                'Caça cooperativa em alta velocidade; brigas com grandes exemplares podem passar de 1 hora',
              ],
              [
                'Anchova (Pomatomus saltatrix)',
                'Médio porte (mín. 35 cm SE/S)',
                'Espumeiras de costões e ilhas (forte no inverno RJ–SC com águas frias)',
                'Plugs rápidos, poppers, metal jigs, filé de savelha',
                'Dentes serrilhados criam debate tático: empate de aço em isca natural vs. fluorocarbono 0,50–0,60 mm em artificiais em água limpa (ou 10 cm de shock tippet metálico no fly)',
              ],
              [
                'Namorado e Pargo-Rosa (Pseudopercis numida / Pagrus pagrus)',
                'Namorado até 20+ kg (recorde RJ 20,2 kg)',
                'Fundo rochoso/misto (15–300 m); Cabo Frio/Arraial (ressurgência, out–mar)',
                'Slow jigging, pargueira com lula/sardinha',
                'Namorado tem vida longa (~30 anos) e maturação tardia (~5 anos); cuidado para não confundir pargo-rosa com pargo-verdadeiro (Lutjanus purpureus, EN em 2026)',
              ],
              [
                'Bijupirá / Cobia (Rachycentron canadum)',
                'Médio a grande porte pelágico-costeiro',
                'Boias, troncos, plataformas e manchas de sargaço',
                'Isca viva e arremesso visual junto a estruturas flutuantes',
                'Predador curioso associado a balseiros',
              ],
              [
                'Peixe-Espada (Trichiurus lepturus)',
                '30–99 cm (mín. federal IN 53: 70 cm; FIPERJ: 60 cm)',
                'Píeres, trapiches e águas costeiras à noite sob luz',
                'Jig vertical 20–60 g, tira de sardinha/lula com boia luminosa',
                'Nada na vertical de cabeça para cima; conte os segundos de queda até a 1ª batida para repetir a camada; aço obrigatório e mãos longe dos dentes',
              ],
              [
                'Pampo, Corvina e Betara (Trachinotus carolinus / Micropogonias furnieri / Menticirrhus spp.)',
                'Corvina 1–3 kg (>6 kg); Betara 0,2–1,2 kg',
                'Pampo: espuma rasa (0,5–3 m); Corvina/Betara: valas arenosas/lamosas',
                'Tatuíra viva, corrupto, camarão, minhoca-de-praia, micro-jigs 10–20 g',
                'Pampo tem pico no início da enchente; betara tem barbilhão no queixo; corvina forma cardumes no frio e à noite',
              ],
              [
                'Sargo-de-Dente e Sargo-de-Beiço (Archosargus probatocephalus / Anisotremus surinamensis)',
                '30–45 cm (sargo-de-beiço até 76 cm e 5,8 kg)',
                'Pilastras de píeres, costões com cracas e tocas',
                'Craca raspada, marisco, caranguejo-eremita, camarão',
                'Sargo-de-dente tem dentes semelhantes aos humanos e come de dia; sargo-de-beiço caça à noite',
              ],
              [
                'Peixes de Bico (Makaira nigricans, Kajikia albida, Istiophorus platypterus, Tetrapturus pfluegeri)',
                'Marlin Azul até 636–700 kg; Branco até 82,5–100 kg; Vela até ~90 kg',
                'Alto-mar além do corte; Sudeste out–fev/mar (pico nov–jan)',
                'Corrico (plugs de saia, ballyhoo, bait-and-switch)',
                'Diagnóstico dorsal: Marlin Azul = lóbulo anterior pontiagudo menor que a altura do corpo; Marlin Branco = arredondado maior que a altura; Sailfish = vela gigante; Spearfish = cai bruscamente após o 9º raio. Pesque-e-solte obrigatório',
              ],
              [
                'Dourado-do-Mar, Wahoo e Atuns (Coryphaena hippurus, Wahoo, Thunnus spp.)',
                'Pelágicos médios a gigantes',
                'Águas azuis quentes, balseiros e sob aves (dourado pico nov–jan)',
                'Corrico 6–9 nós (dourado/atuns); 12–16+ nós com aço (wahoo)',
                'Dourado-do-mar não tem parentesco com o dourado de rio; alerta legal: atum-azul (Thunnus thynnus) é espécie Em Perigo (EN) de captura proibida',
              ],
            ],
          },
        ],
      },
      {
        id: 'cap06-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro mais grave deste capítulo é pisar na rocha escura molhada do costão ou virar as costas para a rebentação — nenhuma captura vale uma queda no mar revolto. O segundo erro, de forte impacto ecológico, é transportar e soltar tucunarés em bacias onde eles não são nativos, onde podem reduzir populações de peixes pequenos locais. O terceiro deslize é confundir espécies visualmente próximas com estatuto legal radicalmente diferente — como confundir um mero jovem com garoupa, ou um marlin-branco com marlin-azul em vídeo de torneio sem checar a forma do lóbulo dorsal.',
        ],
      },
      {
        id: 'cap06-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Você agora tem o mapa completo do Brasil pesqueiro nas mãos — da arrebentação ao pesqueiro, da galhada do Rio Negro às lajes de Cabo Frio. A partir deste ponto, o currículo entra em sua espiral mais refinada: as quatro especializações de elite onde a física da água, dos barcos, da inércia e das linhas opera no limite máximo da técnica — Corrico Oceânico (Big Game), Pesca Vertical (Slow Pitch vs. Speed Jigging), Fly Fishing e BFS — no Capítulo 7.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap06-q1',
        chapterId: 'cap-06',
        question:
          'Pela regra técnica de dimensionamento no Surfcasting, qual a resistência recomendada do arranque (shock leader) para lançar uma chumbada de 100 g e qual o ângulo ótimo no OTG/Pêndulo?',
        options: [
          '15 lb de arranque e ângulo vertical de 75°.',
          'Cerca de 40 lb / 18 kg (regra de 10 lb para cada 28 g de chumbo, com 2 a 3× a vara), buscando saída entre 38° e 42° iniciando o movimento pelos quadris e pernas.',
          'Cabo de aço de 200 lb e lançamento apenas com o pulso.',
          'Não se usa arranque com multifilamento fino na praia.',
        ],
        correctIndex: 1,
        explanation:
          '10 lb por onça (28 g) absorve o disparo balístico (~40 lb para 100 g), enquanto iniciar pelos quadris rumo a 38°–42° evita desperdiçar até 40% da potência.',
      },
      {
        id: 'cap06-q2',
        chapterId: 'cap-06',
        question:
          'Na enciclopédia de espécies, como diferenciar anatomicamente o Robalo-Peva (C. parallelus) do Robalo-Flecha (C. undecimalis) e o Marlin-Branco do Marlin-Azul?',
        options: [
          'Pela cor da língua em ambos os casos.',
          'Na nadadeira anal, o Peva tem o 2º raio maior que o 3º (inverso no Flecha); na dorsal, o Marlin-Branco tem lóbulo anterior arredondado maior que a altura do corpo (pontiagudo e menor que a altura no Azul).',
          'O Robalo-Peva não possui linha lateral.',
          'O Marlin-Azul não possui nadadeira dorsal.',
        ],
        correctIndex: 1,
        explanation:
          'A proporção entre o 2º e 3º raios anais separa Peva de Flecha, e a altura/arredondamento do lóbulo dorsal separa Marlin-Branco de Marlin-Azul em vídeos e solturas.',
      },
      {
        id: 'cap06-q3',
        chapterId: 'cap-06',
        question:
          'O que registrou o Projeto PeixAra sobre a Piraíba no Rio Araguaia e qual a conduta obrigatória no manejo?',
        options: [
          'Aumento do porte médio para 2,40 m; fotografar na areia seca.',
          'Queda significativa de ~28 cm no porte médio (de 156,6 cm para 128,4 cm entre 2021–2024), exigindo fotografar e soltar o exemplar sempre dentro d’água.',
          'Extinção completa da espécie em toda a Amazônia.',
          'Dispensa de linha acima de 100 metros.',
        ],
        correctIndex: 1,
        explanation:
          'A redução documentada pelo Projeto PeixAra reforça o manejo estrito dentro d’água para proteger as matrizes de piraíba.',
      },
      {
        id: 'cap06-q4',
        chapterId: 'cap-06',
        question:
          'Quais são as regras inegociáveis de segurança antes e durante a pesca em costão rochoso?',
        options: [
          'Pescar sozinho sobre a pedra escura molhada para alcançar água mais funda.',
          'Nunca pescar sozinho nem virar as costas para o mar, observar as séries por 15 a 20 min ao chegar, evitar ondas >1,5 m, jamais pisar na pedra molhada e usar colete + calçado antiderrapante.',
          'Puxar enroscos dando trancos secos de costas para a rebentação.',
          'Descer em dias de ressaca pós-tempestade porque o sol abriu.',
        ],
        correctIndex: 1,
        explanation:
          'Observar as séries por 15–20 minutos, manter-se fora da rocha molhada e usar colete/antiderrapante previne o maior risco fatal da pesca recreativa.',
      },
    ],
  },
];
