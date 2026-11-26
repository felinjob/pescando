import type { CourseChapter } from './courseTypes';
import { PLATES } from './coursePlates';

export const CHAPTERS_PART_3: CourseChapter[] = [
  {
    id: 'cap-07',
    number: '07',
    shortTitle: 'A Elite Técnica',
    title: 'A Elite Técnica — Corrico Oceânico (Big Game), Pesca Vertical, Fly Fishing e BFS',
    subtitle: 'Trilha 3 · As Arenas de Pesca · Spread de 5 linhas, Bait-and-Switch, Speed vs. SPJ, Fly (AFFTA) e inércia BFS',
    summary:
      'Nas modalidades de elite, a força bruta é o inimigo número um. Seja enganando um marlin no bait-and-switch, fazendo um jig de 150 g planar a cem metros de profundidade no slow pitch, propagando uma onda de linha de fly no ar ou arremessando uma isca de dois gramas em uma carretilha BFS, vence quem domina a física sutil do movimento.',
    readingMinutes: 22,
    plateImage: PLATES.coverCap03,
    plateCaption:
      'Prancha 07 · Arquitetura da esteira oceânica (spread), hidrodinâmica do Slow Pitch Jigging, alavanca do Fly e baixa inércia BFS.',
    interactiveToolsLabel: 'Simulador de Esteira Offshore, Slow Pitch Jigging, Relógio de Fly e BFS',
    learningObjectives: [
      'Distinguir Sportfisher, Center Console e Walkaround, organizar o spread de 5 varas + teasers/dredges e executar o Bait-and-Switch sem sancocho.',
      'Calcular a redução de 52,9% no arrasto vertical com PE fino e diferenciar Speed Jigging de Slow Pitch Jigging (~1 g/pé ou ~3,3 g/m).',
      'Compreender o orçamento energético do arremesso de Fly (~80% alavanca de 3ª classe + ~20% mola) e a numeração oficial AFFTA em grains.',
      'Quantificar o momento de inércia rotacional (I = ½mr²) em carretéis BFS (1.147 vs. 4.416 g·mm² — 3,85× menos resistência inicial).',
    ],
    studyKeyPoints: [
      'Corrico oceânico: 6–9 nós padrão vs. 12–16+ nós High-Speed (wahoo); descongelar ballyhoo em água salgada e testar por 10 s ao lado do casco.',
      'Arrasto a 200 m sob corrente de 1,5 m/s (~3 nós): 177,6 N (~39,9 lb) no mono 0,70 mm vs. 83,7 N (~18,8 lb) no PE 4.0 (-52,9%).',
      'Fly Fishing: linha casada pela tabela AFFTA (peso dos primeiros 30 pés / ~9 m em grains; 1 g ≈ 15,4 grains), paradas secas às 10h e 2h.',
      'BFS: carretel raso de ~5,6 g com 40 m de PE 0.6 reduz a inércia para ~1.147 g·mm² (jamais aplicar o antigo "drop test" nem encher o carretel).',
    ],
    curiosities: [
      {
        title: 'Por Que Água Doce Estraga o Ballyhoo no Alto-Mar',
        text: 'No preparo artesanal do ballyhoo (agulhinha), descongelar em água doce amolece a pele por osmose e desfaz a isca no corrico. Barcos de competição descongelam sempre em água salgada, flexionam a coluna até nadar em S e fazem o teste obrigatório de 10 segundos ao lado do casco.',
      },
      {
        title: '80% Alavanca + 20% Mola na Física do Fly',
        text: 'Contrariando a metáfora popular de "arco e flecha", análises físicas do arremesso de fly demonstram que a vara atua primariamente (~80% do orçamento energético em lançamentos longos) como alavanca flexível de terceira classe que amplifica o curso e a velocidade da mão, somada a ~20% do retorno elástico do blank.',
      },
    ],
    chapterSummary: [
      'No Bait-and-Switch com circle hook sem offset, mantenha freespool (drop-back) por alguns segundos para o marlin engolir antes de subir suavemente o drag.',
      'Varas parabólicas finas de Slow Pitch Jigging existem para impulsionar o jig na queda — na briga, aponte a vara baixa acompanhando a linha.',
      'No BFS, limite o abastecimento a 30–50 m de linha fina para preservar a baixíssima inércia rotacional (I = ½mr²).',
    ],
    activeRecall: [
      {
        question:
          'Por que o uso de multifilamento PE 2.0 no lugar de monofilamento grosso é fisicamente indispensável no Slow Pitch Jigging em 70 m de profundidade, e por que a vara de SPJ nunca deve trabalhar em ângulo alto durante a briga?',
        hint: 'O empuxo lateral da correnteza cresce diretamente com o diâmetro da linha (a 200 m em 3 nós, o PE 4.0 já reduz o arrasto em 52,9% frente ao mono 0,70 mm; PE 1.0–2.5 corta ainda mais a água permitindo ao jig descer vertical e planar na queda). Já a vara fina parabólica de SPJ foi projetada para dar vida ao jig, nunca para erguer peixes como guindaste — erguê-la em high-sticking fratura o blank; brigue apontando-a baixa.',
      },
      {
        question:
          'Qual a diferença tática entre o corrico padrão (6–9 nós) e o High-Speed Trolling (12–16+ nós), e o que causa o erro conhecido como sancocho no Bait-and-Switch?',
        hint: 'O corrico padrão (6–9 nós) emprega naturais (ballyhoo a 7–8 nós) e saias artificiais para marlins, dourados e atuns; o High-Speed (12–16+ nós) visa o wahoo cobrindo o dobro de oceano com cabeças metálicas em cabo de aço, trolling weights (24–48 oz) e shock leaders grossos. O sancocho ocorre ao apressar o drag/tranco antes do drop-back no bait-and-switch, arrancando a isca e trazendo só a cabeça da agulhinha.',
      },
      {
        question:
          'Usando o conceito de momento de inércia (I = ½mr²), explique por que colocar 150 m de linha em uma carretilha BFS sabota sua capacidade de lançar iscas de 3 g.',
        hint: 'Como o momento de inércia rotacional cresce com a massa girante m e com o quadrado do raio r (I = ½mr²), adicionar 150 m de linha concentra massa justamente na periferia externa do carretel (maior r), multiplicando a resistência inicial ao giro e impedindo que uma micro-isca de 3 g acelere o carretel sem chicoteamento e cabeleira.',
      },
    ],
    sections: [
      {
        id: 'cap07-sec1',
        heading: 'O "Sancocho" das Quarenta Milhas e a Ilusão da Força Bruta',
        body: [
          'A quarenta e cinco milhas de Cabo Frio, uma lancha sportfisher desliza a sete nós e meio sobre a borda azul do talude. Subitamente, atrás do teaser de boreste, uma sombra de duzentos quilos irrompe da esteira "acendendo" em faixas azul-elétricas de pura excitação predatória. O marinheiro puxa o teaser, o pescador solta a isca natural (pitch bait) montada com circle hook e o marlin-azul abre a boca para abocanhá-la. Preso ao reflexo de anos pescando tucunaré, o convidado empurra a alavanca do lever drag para Strike cedo demais e dá um tranco violento. A linha vem leve: na ponta do anzol sobrou apenas a cabeça da agulhinha — o infame sancocho. Nas modalidades de elite, a força bruta é o inimigo número um. Seja enganando um marlin no bait-and-switch, fazendo um jig de 150 g planar a cem metros de profundidade no slow pitch, propagando uma onda de linha de fly no ar ou arremessando uma isca de dois gramas em uma carretilha BFS, vence quem domina a física sutil do movimento.',
        ],
      },
      {
        id: 'cap07-sec2',
        heading: '1. O Barco Oceânico e a Mecânica do Corrico (Big Game)',
        body: [
          'No convés de um iate clube, três arquiteturas de embarcação estruturam a frota de pesca: o Sportfisher / Flybridge (ex.: Viking, Merritt, Garnet Offshore — comando elevado com visão privilegiada para avistar peixes nos teasers, motores diesel de centro, manobra de ré backing down excepcional sobre marlins e autonomia para campanhas de vários dias, ao custo de operação elevada e combate focado na popa); o Center Console (CC) (ex.: Fishing 240/265 CC e grandes offshores multimotores — casco em V profundo, pesca 360° da popa à proa, velocidades de cruzeiro/ponta de 50 a 65 mph nos modelos maiores e categoria própria Outboard Division em torneios, com cabine compacta ou ausente); e o Walkaround (WA) (cabine na proa com corredor lateral rebaixado equilibrando abrigo/pernoite leve e mobilidade ao redor do casco). No convés, reconheça cinco peças-chave: tangões (outriggers) com adriças (halyards) e prendedores calibráveis (release clips) que afastam as linhas da espuma das hélices e evitam nós nas curvas; Tuna Tubes (tubos verticais com bombeamento contínuo de água do mar por baixo que mantêm bonitos e pequenos atuns vivos em deslocamento); viveiro (livewell); e cadeira de briga (fighting chair) (usada com bucket harness em linhas pesadas de 80–130 lb) versus operação stand-up com cinto/harness de gimbal (como Black Magic Equaliser).',
          'Corricar (trolling) em alto-mar é coreografar um cardume ilusório atrás da popa: o spread. Para visualizá-lo em planta, imagine a lancha avançando com os dois tangões abertos lateralmente a bombordo e a boreste: imediatamente atrás das hélices forma-se um cone central turbulento de água branca (a esteira de espuma) ladeado por corredores abertos de água limpa. O princípio hidrodinâmico central é posicionar cada isca armada no terço inferior da face de uma onda de pressão criada pelo casco (como um surfista descendo a parede da onda), escalonando lados e distâncias sem deixar vãos nem permitir cruzamentos nas curvas. Mais próximos à popa, dentro da zona interna da esteira, correm dredges e teasers sem anzol para levantar predadores das profundezas, enquanto as cinco linhas armadas se escalonam progressivamente da segunda onda até a posição mais recuada ao centro (shotgun), conforme a arquitetura abaixo:',
          'A velocidade do barco transforma completamente o alvo: o corrico oceânico padrão opera entre 6 e 9 nós (7–8 nós com naturais como ballyhoo/agulhinha; 7–9+ nós com artificiais de saia; 4–6 nós para colheres metálicas atrás de planers). Para a velocíssima cavala wahoo, entra o High-Speed Trolling entre 12 e 16+ nós, cobrindo o dobro de oceano com iscas pesadas de cabeça metálica (bullet/jet heads) montadas em cabo de aço, antecedidas por chumbadas de corrico (trolling weights de 24 a 48 oz) e shock leaders grossos que mantêm tudo submerso sem saltar. No preparo artesanal do ballyhoo, o detalhe decide o dia: descongele sempre em água salgada (água doce amolece a pele e desfaz a isca), esprema suavemente as vísceras, flexione a coluna (backbone) até o corpo nadar em S, quebre o bico pela metade para 6–8 nós (ou remova-o inteiro acima de 10 nós) e amarre um chin weight (1/4 a 1 oz) com arame de cobre ou pin rig. Antes de abrir linha, toda boa tripulação faz o teste de 10 segundos ao lado do casco em marcha lenta: se o ballyhoo girar feito hélice, precisa ser refeito na hora — isca rodando não gera ataque.',
          'A joia tática dos torneios é o Bait-and-Switch: a lancha puxa dredges (armações com dezenas de iscas simulando um cardume tridimensional logo abaixo da superfície, operados em carretilha elétrica com chumbo de 6 a 15 lb) e teasers de superfície (daisy chains de lulas ou plugs sem anzol). Quando um marlin ou sailfish sobe atrás do teaser — acendendo em azul-elétrico —, quem avista anuncia imediatamente o lado e a posição; o comandante inicia uma curva suave para abrir um corredor de água limpa, o marinheiro recolhe o teaser puxando o predador até o alcance visual da popa e o pescador libera o pitch bait (isca natural já armada com circle hook sem offset em espera no cockpit). No instante em que o peixe foca na área, arranca-se o teaser para fora d\'água; competitivo, o predador gira e abocanha o pitch bait. Nesse momento crucial, mantém-se a carretilha em freespool (drop-back) por alguns segundos para o peixe virar e engolir bem a isca antes de subir suavemente o drag — apressar a tensão resulta no sancocho.',
        ],
        tables: [
          {
            caption: 'Arquitetura Hidrodinâmica do Spread Oceânico de Cinco Linhas',
            headers: ['Posição no Spread', 'Distância / Onda Típica', 'Arquitetura de Isca', 'Papel Tático na Esteira'],
            rows: [
              [
                'Short Corner',
                '2ª a 3ª onda (~8–15 m da popa)',
                'Maior e mais agressiva: cup face / chugger ou slant head',
                'Gera forte rastro de bolhas (smoke trail), mergulha a cada 4–5 s e serve de referência visual para acertar a velocidade do barco',
              ],
              [
                'Long Corner',
                'Lado oposto, 4ª a 5ª onda (~15–25 m)',
                'Isca média complementar (flat head ou slant head)',
                'Corre mais limpa fora do trajeto do short corner, evitando emaranhados nas curvas',
              ],
              [
                'Short Rigger',
                'Presa ao tangão (~20–35 m / 50–80 pés)',
                'Slant head, flat head ou cup face média',
                'Frequentemente a posição mais produtiva: trabalha exatamente na fronteira entre a espuma (água branca) e a água limpa',
              ],
              [
                'Long Rigger',
                'Tangão oposto (~35–50 m / 100–150 pés)',
                'Isca mais reta e discreta (bullet ou flat head)',
                'Ferramenta de busca em água limpa para peixes cautelosos que evitam o barulho próximo à popa',
              ],
              [
                'Shotgun',
                'Centro, bem recuada (~150–250+ pés)',
                'Jet head, flat head ou cedar plug',
                'A "dorminhoca" (sleeper): captura atuns desconfiados ou peixes que seguem a esteira à distância',
              ],
            ],
          },
        ],
      },
      {
        id: 'cap07-sec3',
        heading: '2. A Revolução Vertical: Speed Jigging vs. Slow Pitch Jigging (SPJ)',
        body: [
          'Em parcéis, lajes e naufrágios de 20 a 200+ metros, a hidrodinâmica das linhas finas (Capítulo 4) e a elasticidade dos blanks (Capítulo 3) sustentam duas escolas opostas. Para dimensionar fisicamente por que o multifilamento fino é indispensável na pesca vertical, uma modelagem hidrodinâmica simples de uma "barriga" de 200 m de linha exposta a uma corrente transversal de 1,5 m/s (~3 nós) estima 177,6 N (~39,9 lb) de empuxo lateral sobre um monofilamento de 0,70 mm (50 lb), contra 83,7 N (~18,8 lb) sobre um multifilamento PE 4.0 (0,33 mm) — uma redução de 52,9% no arrasto. No Slow Pitch Jigging, criado pelo pescador japonês Norihiro Sato sob a filosofia "menos é mais", linhas ainda mais finas (PE 1.0 a PE 2.5/3.0 com líder de fluorocarbono de 30 a 50 lb) permitem cortar a correnteza para que o jig desça vertical e plane na queda.',
        ],
        formula: {
          latexText: 'F_D = ½ · ρ · v² · C_D · (d · L)   →   200 m a 1,5 m/s: Mono 0,70 mm = 177,6 N (~39,9 lb) vs. PE 4.0 (0,33 mm) = 83,7 N (~18,8 lb) [-52,9%]',
          caption: 'Arrasto hidrodinâmico transversal sobre a coluna de linha: reduzir o diâmetro pela metade corta mais da metade da barriga na correnteza.',
        },
        tables: [
          {
            caption: 'Comparativo Técnico: Speed Jigging vs. Slow Pitch Jigging (SPJ)',
            headers: ['Critério Técnico', 'Speed Jigging (Jumping Jig)', 'Slow Pitch Jigging (SPJ)'],
            rows: [
              [
                'Filosofia de Atração',
                'Simular presa saudável em fuga acelerada rumo à superfície',
                '"A arte da queda": simular presa ferida planando e tombando na descida, fase em que ocorre a maioria dos ataques',
              ],
              [
                'Vara e Carretilha',
                'Varas mais curtas e rígidas; molinetes robustos (3000 para 40–70 g até 8000–20000 para 150–600 g)',
                'Varas parabólicas finas e altamente elásticas (6\'1"–6\'9", cabo longo 15"–18") casadas ao peso exato do jig; carretilhas star drag estreitas (Ocea Jigger, Saltiga) recolhendo 80–100 cm/volta com manivela longa (8–10 cm)',
              ],
              [
                'Linha e Regra de Peso',
                'PE 3.0 a PE 6.0',
                'PE 1.0 a PE 2.5 (até PE 3.0); regra base de ~1 g por pé de profundidade (~3,3 g/m) (40–100 g em 10–40 m; 120–200 g glow em 70–90 m), aumentando se a correnteza inclinar a linha',
              ],
              [
                'Cadência e Ferragem',
                'Ritmo atlético intenso e contínuo; assist hook reforçado no topo',
                'Baixa fadiga: 1/4, 1/2 ou 1 volta de manivela carregando o blank para a própria vara impulsionar o jig; no Long Falling, ergue-se ~3 m para queda controlada de 2 m; assist hooks em cordão de kevlar e solid ring (duplo no topo + simples curto embaixo)',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig04SlowPitch,
          alt: 'Ilustração técnica em aquarela do Slow Pitch Jigging mostrando o impulso da vara parabólica e o ataque na queda horizontal',
          tag: 'FIGURA 7.1 · BIOMECÂNICA DO SLOW PITCH JIGGING',
          caption:
            'Filosofia de Norihiro Sato ("menos é mais"): a elasticidade da vara parabólica projeta o jig assimétrico para planar horizontalmente na queda.',
        },
      },
      {
        id: 'cap07-sec4',
        heading: '3. A Inversão da Física: Fly Fishing e Bait Finesse System (BFS)',
        body: [
          'Duas escolas de precisão levam a mecânica do arremesso a extremos opostos. No Fly Fishing, como a mosca quase não tem massa, a física inverte-se: você arremessa o peso da própria linha de fly, e a mosca pega carona na ponta. Contrariando a metáfora simplista do "arco e flecha", análises físicas do arremesso de fly apontam que a vara atua primariamente (~80% do orçamento energético em lançamentos longos) como uma alavanca flexível de terceira classe que amplifica o curso e a velocidade da mão, somada a cerca de 20% do efeito mola do blank descarregando. Mantendo a ponteira em trajetória reta no plano do arremesso com paradas secas (classicamente às 10h e 2h) e sem "chicotear", propaga-se um loop estreito que minimiza o arrasto aerodinâmico — o maior dissipador de energia no voo —, enquanto o afinamento cônico (taper) da linha e do líder concentra a energia cinética até pousar a mosca suavemente. Vara, carretilha e linha (floating, intermediate ou sinking, ligadas ao backing atrás e a leader + tippet à frente) devem casar no mesmo número da tabela oficial AFFTA (#1 a #15), definida pelo peso em grains (1 g ≈ 15,4 grains) dos primeiros 30 pés (~9 m) da linha, excluindo a ponta fina:',
          'Já no Ultralight (varas até 7 lb, molinetes 500–2000 e iscas de 1 a 7 g) e na sua vertente moderna de carretilha, o BFS (Bait Finesse System), o obstáculo físico que impedia carretilhas convencionais de lançar micro-iscas abaixo de 5 g tem um único nome: momento de inércia rotacional (I = ½mr² para um cilindro, crescendo com a massa e o quadrado do raio). Em uma estimativa física comparativa de carretéis, uma carretilha padrão (carretel vazio de ~16 g somado a 100 m de PE 2.0) apresenta inércia rotacional em torno de 4.416 g·mm²; já uma carretilha BFS (carretel raso usinado de cerca de 5,6 g, como na linha Shimano Curado BFS com rolamentos cerâmicos, carregado com apenas 40 m de PE 0.6) reduz a inércia total para cerca de 1.147 g·mm² — 3,85 vezes menos resistência ao início do giro. Isso permite que uma micro-isca arranque o carretel sem chicoteamento violento. Um detalhe de praticantes japoneses da modalidade: o BFS não se resume ao ultralight delicado — no Japão, também é usado com fluorocarbono mais grosso e varas firmes para lançar iscas minúsculas com precisão cirúrgica em cobertura densa sem a memória em espiral do molinete.',
        ],
        formula: {
          latexText: 'I = ½ · m · r²   →   Carretilha Padrão (~4.416 g·mm²) vs. Carretilha BFS (~1.147 g·mm²) = 3,85× menos inércia rotacional',
          caption: 'Momento de inércia rotacional do carretel: aliviar a massa periférica e usar apenas 30–50 m de linha fina destrava arremessos de 2 a 4 g.',
        },
        tables: [
          {
            caption: 'Tabela Oficial AFFTA de Linhas de Fly Fishing e Aplicações no Brasil',
            headers: ['Numeração AFFTA', 'Peso dos Primeiros 30 Pés (Grains)', 'Equivalência (Gramas)', 'Aplicação Típica no Brasil'],
            rows: [
              ['#3 – #4', '100 – 120 grains', '6,5 – 7,8 g', 'Saicanga, lambari, tilápia pequena e truta em riachos'],
              ['#5', '140 grains', '9,1 g', 'Tilápia, truta, piraputanga e matrinxã em águas limpas'],
              ['#6', '160 grains', '10,4 g', 'Conjunto inicial mais equilibrado do país: tucunaré médio, robalo peva, traíra'],
              ['#8', '210 grains', '13,6 g', 'Mais usado no Brasil para predadores: tucunaré grande, dourado, robalo-flecha, anchova leve'],
              ['#10 – #12', '280 – 380 grains', '18,2 – 24,6 g', 'Dourados maiores, anchova pesada e predadores costeiros/oceânicos'],
            ],
          },
        ],
      },
      {
        id: 'cap07-sec5',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'No Slow Pitch Jigging, o erro mais caro do mundo é tentar brigar com o peixe erguendo a vara parabólica fina acima da cabeça (high-sticking): varas de SPJ existem para dar vida ao jig, nunca para erguer peixes como guindaste — durante a briga, aponte a vara baixa acompanhando a linha e confie no freio e na manivela. No BFS, jamais aplique o antigo "drop test" (apertar o botão de sintonia fina até a isca descer devagar) nem encha demais o carretel raso: solte a sintonia até sentir apenas um micro-jogo lateral mínimo, confie no freio magnético e carregue apenas 30 a 50 m de linha para não adicionar massa girante. No Corrico, nunca ignore um ballyhoo girando na água no teste de 10 segundos, e jamais toque na alavanca do drag de um companheiro no meio de um drop-back.',
        ],
      },
      {
        id: 'cap07-sec6',
        heading: 'Síntese de Retenção',
        body: [
          'Você escalou toda a pirâmide técnica da pesca esportiva — do barranco às especialidades mais sofisticadas do planeta. Mas de nada serve gerar a fisgada perfeita se você arrebentar o conjunto na briga, matar sem querer o troféu que pretendia devolver à vida ou sofrer uma multa ambiental de dezenas de milhares de reais por desconhecer as regras vigentes em 2026. No Capítulo 8, entramos na hora da verdade: combate, ciência da sobrevivência e legislação atualizada.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap07-q1',
        chapterId: 'cap-07',
        question:
          'Qual a regra prática de peso do jig no Slow Pitch Jigging e por que jamais se deve erguer a vara parabólica de SPJ acima da cabeça durante a briga?',
        options: [
          '50 g fixos em qualquer fundo, erguendo a vara a 90° para rebocar o peixe.',
          'Base de ~1 g por pé (~3,3 g/m); varas finas de SPJ existem para impulsionar o jig, devendo trabalhar baixas acompanhando a linha durante o combate para não fraturar.',
          '1.000 g com linha monofilamento 0,90 mm.',
          '15 g flutuando na superfície.',
        ],
        correctIndex: 1,
        explanation:
          'A proporção de ~1 g/pé (~3,3 g/m) mantém a verticalidade na queda, e brigar com a vara baixa evita quebrar o blank parabólico fino por high-sticking.',
      },
      {
        id: 'cap07-q2',
        chapterId: 'cap-07',
        question:
          'No arremesso de Fly Fishing, como se divide fisicamente o orçamento energético da vara e o que define a numeração oficial AFFTA?',
        options: [
          '100% efeito arco-e-flecha e o peso em gramas da mosca seca.',
          'Cerca de 80% alavanca flexível de terceira classe + ~20% efeito mola do blank; a numeração AFFTA mede o peso em grains dos primeiros 30 pés (~9 m) da linha.',
          '50% rotação da carretilha e o diâmetro em milímetros do líder.',
          'Chicoteio contínuo sem paradas no ar.',
        ],
        correctIndex: 1,
        explanation:
          'A vara de fly amplifica o curso/velocidade como alavanca de 3ª classe (~80%) somada a ~20% de mola, calibrada pelo peso em grains dos primeiros 30 pés da linha.',
      },
      {
        id: 'cap07-q3',
        chapterId: 'cap-07',
        question:
          'O que causa o erro chamado "sancocho" durante o Bait-and-Switch para peixes de bico?',
        options: [
          'Descongelar o ballyhoo em água salgada.',
          'Apressar a tensão / empurrar o lever drag para Strike cedo demais sem conceder o drop-back em freespool, arrancando a isca e trazendo só a cabeça da agulhinha.',
          'Usar circle hook sem offset.',
          'Recolher o teaser quando o marlin sobe iluminado.',
        ],
        correctIndex: 1,
        explanation:
          'Com circle hook em isca natural, é essencial manter alguns segundos de freespool (drop-back) para o marlin girar e engolir antes de subir suavemente o drag.',
      },
      {
        id: 'cap07-q4',
        chapterId: 'cap-07',
        question:
          'Como deve ser regulado o botão de sintonia fina e a capacidade de linha em uma carretilha BFS moderna?',
        options: [
          'Apertar toda a sintonia no drop test tradicional e encher com 150 m de linha grossa.',
          'Soltar a sintonia até restar apenas um micro-jogo lateral mínimo, confiar no freio magnético e carregar apenas 30 a 50 m de linha fina para manter baixa inércia (~1.147 g·mm²).',
          'Travar o carretel com alicate.',
          'Usar monofilamento 0,70 mm até a borda.',
        ],
        correctIndex: 1,
        explanation:
          'No BFS elimina-se o atrito mecânico do eixo ("drop test" antigo) e limita-se a linha a 30–50 m para reduzir a inércia rotacional em ~3,85 vezes.',
      },
    ],
  },
  {
    id: 'cap-08',
    number: '08',
    shortTitle: 'Combate, Soltura e Lei 2026',
    title: 'O Combate, a Ciência do Retorno e o Marco Legal Brasileiro (Base 2026/2027)',
    subtitle: 'Trilha 4 · Ciência, Lei e Cultura · Protocolo empírico de C&R, descompressor, Licença MPA e Portarias 1.666/1.667/1.748',
    summary:
      'Devolver um peixe à água deixou de ser gesto simbólico para se tornar protocolo técnico mensurável — amparado hoje pelo marco jurídico ambiental brasileiro atualizado em 2026.',
    readingMinutes: 24,
    plateImage: PLATES.coverCap05,
    plateCaption:
      'Prancha 08 · Ciência empírica do Catch & Release, recompressão de barotrauma e matriz regulatória brasileira de novembro de 2026.',
    interactiveToolsLabel: 'Simulador de Anzóis, Lei de Boyle e Consulta Rápida da Legislação 2026',
    learningObjectives: [
      'Conduzir fisgadas (garatéia vs. circle hook), saltos ("bow to the king" no tarpon vs. linha firme no dourado) e soltura em ≤10 segundos.',
      'Fundamentar com dados controlados o uso de anzol sem farpa, corte de linha em anzol engolido, circle hook non-offset, mãos molhadas e descending device.',
      'Emitir corretamente a Licença Federal MPA no gov.br (R$ 20 / R$ 60, clicando em "Enviar solicitação") e cumprir cotas federais vs. Cota Zero estaduais.',
      'Aplicar as Portarias GM/MMA 1.666, 1.667 e 1.748/2026 (mero, miragaia, peroá, pargo-verdadeiro, tambaqui silvestre), Portaria 59-C/2018 e UCs.',
    ],
    studyKeyPoints: [
      'Circle hook sem offset: 85% no canto da boca e 2% profundo (vs. 46% no anzol J e 44% no circle com offset de ~15°!).',
      'Boga Grip vertical lesionou 100% dos bonefish/barramundi estudados (80%–81% mesmo na horizontal); mãos nuas molhadas tiveram lesões quase nulas.',
      'Descending devices (SeaQualizer / Moro BFDD) dobram a sobrevivência em barotrauma; 50%–75% dos pescadores erram o ponto da agulha (venting).',
      'Novembro/2026: Peroá e Miragaia proibidos desde 27/10/2026; Tambaqui silvestre proibido desde 24/11/2026; Sirigado 100% C&R amador; Garoupa em defeso 1º nov–28 fev.',
    ],
    curiosities: [
      {
        title: '419 Milhas Náuticas Após Cinco Minutos de Reanimação',
        text: 'Relato documentado pela Florida Sportsman acompanhou por satélite um marlin-azul exausto em Porto Rico que foi reanimado por mais de cinco minutos com o barco avançando suavemente para a frente: o peixe sobreviveu plenamente e percorreu 419 milhas náuticas nos 46 dias seguintes.',
      },
      {
        title: 'A Armadilha do Botão "Enviar Solicitação" no Gov.br',
        text: 'Muitos pescadores pagam o Pix/GRU de R$ 20 ou R$ 60 da Licença Federal do MPA achando que já estão regulares, mas esquecem de retornar à tela do portal gov.br e clicar em "Enviar solicitação" — sem esse clique final, a licença não é emitida!',
      },
    ],
    chapterSummary: [
      'Amassar a farpa mantém a taxa de embarque (93% vs. 96%, p = 0,20) e derruba rasgos esofágicos (39,1% -> 6,5%); se engolir fundo, corte a linha rente.',
      'Norma estadual mais restritiva sempre prevalece sobre o teto federal (MT, MS, GO e TO operam com fortes restrições e regimes de Cota Zero).',
      'Jamais lance linha em Unidades de Conservação de proteção integral (Cagarras, Tamoios, Alcatrazes, Laje de Santos), na RESEX de Arraial do Cabo sem cadastro ou a menos de 500 m de plataformas de petróleo.',
    ],
    activeRecall: [
      {
        question:
          'Por que um circle hook com deslocamento lateral (offset) de 15° destrói o benefício conservacionista comprovado no estudo da Guatemala/Flórida?',
        hint: 'Enquanto o circle hook sem offset (non-offset) cravou 85% das vezes no canto da boca e gerou apenas 2% de fisgadas profundas (contra 46% do anzol J), o deslocamento lateral (offset severo de ~15°) fez a ponta exposta enganchar internamente, elevando a fisgada profunda para 44% e anulando toda a proteção.',
      },
      {
        question:
          'Como um pescador de lancha recreativa diferencia o regime legal atual (novembro de 2026) de uma garoupa-verdadeira, um badejo-quadrado (sirigado), um peroá e um marlin-branco?',
        hint: 'Garoupa-verdadeira (VU com plano Port. 41/2018): permitida fora do defeso entre 47/50 e 73 cm, mas 100% PROIBIDA no defeso de 1º nov a 28 fev; Sirigado/badejo-quadrado (Port. 59-C/2018): permitido ao amador EXCLUSIVAMENTE em pesque-e-solte (e defeso total ago–set); Peroá (EN na Port. 1.667/2026): proibição total de retenção o ano inteiro; Marlin-branco: saiu da lista em 2026, mas segue com devolução viva obrigatória e venda proibida pela IN SEAP nº 12/2005.',
      },
      {
        question:
          'Em uma captura a 45 metros de profundidade de uma garoupa com o estômago projetado pela boca, por que o descending device (como SeaQualizer ou Moro BFDD) é tecnicamente superior à perfuração com agulha (venting)?',
        hint: 'Levantamentos indicam que 50% a 75% dos pescadores erram o ponto anatômico ao usar agulha (perfurando órgãos vitais), enquanto estudo de 2023 da University of South Florida constatou que garoupas e pargos devolvidos ao fundo com dispositivos descompressores tiveram o dobro da probabilidade de sobrevivência.',
      },
    ],
    sections: [
      {
        id: 'cap08-sec1',
        heading: 'O Peixe Que "Saiu Nadando Bem" e Morreu Duas Horas Depois',
        body: [
          'Um pescador orgulhoso embarca um tucunaré-açu de oito quilos, prende o animal verticalmente no ar por um alicate de contenção (Boga Grip) para sessenta segundos de fotos sob o sol forte, arranca a garatéia com farpa rasgando o canto das guelras e devolve o gigante à água. O peixe bate a cauda duas vezes e desaparece. O pescador celebra o "pesque-e-solte exemplar". O que a biologia da conservação demonstrou na última década é incômodo e cristalino: muitos peixes aparentemente "sadios" ao nadar para longe morrem horas ou dias depois devido a exposição prolongada ao ar, lesão interna de anzol, trauma mandibular/vertebral pelo alicate ou barotrauma não tratado. Devolver um peixe à água deixou de ser gesto simbólico para se tornar protocolo técnico mensurável — amparado hoje pelo marco jurídico ambiental brasileiro atualizado em 2026.',
        ],
      },
      {
        id: 'cap08-sec2',
        heading: 'A Ciência do Combate e da Sobrevivência Pós-Captura',
        body: [
          'O combate começa no milissegundo da fisgada, e a mecânica varia drasticamente com a geometria do anzol (Capítulo 4). Em bocas ósseas com plugs de garatéia ou softs de anzol J/Offset (tucunaré, dourado, traíra, cachorra), a ferrada precisa ser firme — aguardando apenas um instante até sentir o peso do peixe nos ataques de superfície. Já com Circle Hook em iscas naturais ou pitch bait, contrarie o reflexo automático: jamais dê fisgada seca, pois o tranco arranca o anzol antes que sua ponta curvada gire e trave no canto da mandíbula; recolha com pressão constante ou avance suavemente a alavanca do drag. Nos saltos acrobáticos, duas escolas opostas regem o convés: diante de gigantes como o tarpon, aplica-se o "bow to the king" — baixar e apontar a vara para o peixe no ar para aliviar a tensão excessiva e evitar que a linha rompa ou rasgue o anzol contra as placas branquiais; já no dourado de rio, a orientação clássica é não deixar a linha bambear no salto, porque sua boca dura facilita que ele sacuda a cabeça e cuspa a isca. Durante toda a briga, mantenha a vara em ângulo seguro sem cometer high-sticking e ajuste o freio conforme o carretel esvazia (Capítulo 3).',
          'Quando o peixe encosta no barco, evidências empíricas controladas redefiniram o protocolo de Catch & Release — consolidadas no painel científico abaixo:',
          'Os números desmontam os argumentos tradicionais contra o manejo conservacionista. Primeiro, amassar a farpa não compromete o embarque quando a linha permanece esticada: estudo controlado de Lépine et al. (2023) registrou 93% de embarque sem farpa contra 96% com farpa (diferença estatisticamente não significativa, p = 0,20), enquanto Cooke et al. (2022) documentaram quedas expressivas em rasgos esofágicos (39,1% → 6,5%, p < 0,001), sangramento (30,4% → 8,7%, p = 0,02) e perda de arrancada (32,6% → 10,9%, p = 0,02), embora a queda na mortalidade isolada (19,6% → 6,5%) não tenha atingido significância estatística (p = 0,12). Segundo, se o peixe engolir o anzol fundo, nunca tente removê-lo pelas guelras — cortar a linha rente zera lesões branquiais (40,8% → 0%) e rasgos esofágicos (42,9% → 0%). Terceiro, em iscas naturais, o circle hook sem offset (non-offset) supera o anzol J até na eficiência: em estudo de campo com 360 peixes-vela em Iztapa (Guatemala, complementado por testes de offset com 75 exemplares no sul da Flórida), o circle hook sem offset gerou 1,83x mais fisgadas por batida, risco de sangramento 20,75x menor, 85% de fisgadas no canto da boca (vs. 27% no anzol J) e apenas 2% de fisgadas profundas (vs. 46% no anzol J) — contudo, um deslocamento lateral (offset severo de ~15°) fez a fisgada profunda disparar para 44%, anulando a proteção e explicando por que torneios sérios (como o IGFA Open e a lei da Costa Rica) exigem modelos non-offset. Desempenho alinhado apareceu em red drum (95,8% fisgados na mandíbula no circular vs. 45,6% no anzol J; e revisão de 18 estudos de Cooke & Suski, 2004, não encontrou diferença na eficiência de captura em metade dos trabalhos).',
          'No manuseio, a ciência estabelece duas regras centrais: máximo de 10 segundos fora d\'água (estudo fisiológico identificou peixes maiores, acima de 328 mm, especialmente sensíveis acima desse limiar) e mãos nuas e molhadas sustentando o peixe na horizontal, usando passaguás sem nó emborrachados (evitando panos e luvas secas que removem o muco protetor). Caso precise usar alicate de contenção (lip grip / Boga Grip) por segurança com predadores dentuços, jamais pendure o peixe verticalmente: nos estudos com bonefish (Bahamas, 2007) e barramundi (Austrália, 2008), a suspensão vertical lesionou a boca de 100% dos exemplares (com rasgos na membrana mandibular e, no barramundi, desalinhamento vertebral persistente mesmo após três semanas); e mesmo na horizontal com apoio o alicate ainda lesionou 80% a 81% dos peixes, enquanto o grupo controle manuseado apenas com mãos nuas molhadas apresentou lesões quase nulas.',
          'Na pesca oceânica de peixes de bico, nunca retire o animal da água para foto: junto à popa, segura-se o bico com luvas e remove-se o anzol com de-hooker ou corta-se o líder rente (jamais "estoure" o líder puxando seco). Se o peixe apresentar letargia, palidez ou olho voltado para baixo e para trás, reanime-o em pé na água com o barco andando devagar somente para a frente (nunca para trás!) para forçar água oxigenada nas brânquias até recuperar cor viva e batida firme de cauda — relato da Florida Sportsman documentou um marlin-azul reanimado por mais de cinco minutos em Porto Rico e marcado por satélite que nadou 419 milhas náuticas nos 46 dias seguintes. Em pescarias profundas (acima de ~15 a 20 metros / 50–60 pés), peixes fisóclistos — como garoupas, badejos, pargos e chernes, sem ducto ligando a bexiga ao estômago — sofrem barotrauma: a bexiga expande, o estômago projeta-se pela boca e o peixe não consegue submergir. Embora uma revisão de 76 comparações (Eberts & Somers, 2017) tenha apontado benefícios médios tanto para perfuração com agulha (venting) quanto para descompressor quando executados com perfeição, levantamentos indicam que 50% a 75% dos pescadores erram o ponto anatômico ao usar agulha, perfurando órgãos vitais, e um estudo de 2023 da University of South Florida no Golfo do México constatou que garoupas e pargos devolvidos ao fundo com dispositivos descompressores (descending devices) — como o SeaQualizer (acionado por pressão em 30/50/70, 50/100/150 ou 100/200/300 pés) ou o brasileiro Moro Fishing BFDD — tiveram o dobro da probabilidade de sobrevivência. Na marcação científica (Tag & Release, cujo maior banco privado pertence à The Billfish Foundation com mais de 280 mil registros), o dardo cirúrgico deve ser aplicado com bastão (tagging stick) em golpe firme a cerca de 45° no músculo dorsal, logo atrás da cabeça e dos opérculos e acima da linha lateral — nunca em peixe saltando (speed tagging). Na recaptura de peixe já marcado, corta-se apenas o tubo plástico laranja externo (mantendo a ponta cirúrgica no músculo), mede-se da mandíbula inferior à furca da cauda e registram-se os dados no portal tagbillfish.org.',
        ],
        chartId: 'cap08-catch-release',
        formula: {
          latexText: 'P₁ · V₁ = P₂ · V₂   (Lei de Boyle: P = 1 + profundidade/10 atm → a 50 m [6 atm], o gás expande 6× na superfície)',
          caption: 'Física do barotrauma em peixes fisóclistos e recompressão imediata com descending device (SeaQualizer / Moro BFDD).',
        },
        inlineFigure: {
          src: PLATES.fig05DescenderBoyle,
          alt: 'Diagrama em aquarela da Lei de Boyle mostrando expansão da bexiga natatória e devolução ao fundo com dispositivo descompressor',
          tag: 'FIGURA 8.1 · BAROTRAUMA E DISPOSITIVOS DESCOMPRESSORES',
          caption:
            'Acima de 15–20 m, peixes fisóclistos sofrem expansão gasosa; dispositivos descompressores dobram a probabilidade de sobrevivência sem risco de perfurar órgãos vitais.',
        },
      },
      {
        id: 'cap08-sec3',
        heading: 'Legislação Brasileira Atualizada (Posição Novembro 2026)',
        body: [
          'No Brasil, ignorar licença, defeso ou restrições locais resulta em multas a partir de R$ 700 até R$ 100.000, apreensão de tralha, barco e veículo, e responsabilização criminal com detenção de 1 a 3 anos (Lei nº 9.605/1998). Dois princípios jurídicos regem o campo: a norma estadual mais restritiva sempre prevalece sobre a federal, e o regulamento de um torneio pode ser mais restritivo que a lei, nunca mais permissivo.',
          'A Licença Federal de Pesca Amadora ou Esportiva é exigida de toda pessoa física (brasileira ou estrangeira) que pesque com vara equipada com molinete/carretilha ou pratique pesca subaquática em apneia — inclusive em represas simples e pescarias guiadas (a licença do guia cobre a embarcação, mas cada pescador a bordo precisa da sua); dispensada apenas para quem pesca exclusivamente com linha de mão ou caniço simples sem molinete/carretilha. Ela é emitida exclusivamente online pelo portal gov.br (evite sites intermediários que cobram taxa de entrega, taxa ambiental ou vitalícia), vale por 1 ano em todo o país e custa R$ 20,00 (Categoria A — Desembarcada) ou R$ 60,00 (Categoria B — Embarcada, cobrindo margem, barco, caiaque e apneia — respiração artificial/cilindro é estritamente proibida na pesca amadora). O pagamento via Pix/cartão libera licença provisória imediata de 30 dias e a definitiva em até 24 horas (boleto leva até 7 dias corridos mediante anexo de comprovante), mas atenção crucial: pagar a guia não finaliza o processo — é obrigatório voltar ao gov.br e clicar em "Enviar solicitação". Homens ≥ 65 anos, mulheres ≥ 60 anos, aposentados e pessoas com deficiência são isentos da taxa (mas devem cadastrar-se e portar o documento, válido em PDF no celular); convidados estrangeiros sem CPF podem ter a licença solicitada por um brasileiro no gov.br informando o número do passaporte.',
          'Como atualização regulatória de fim de 2026, o MPA encerrou em 18 de novembro de 2026 a consulta pública da Portaria MPA nº 762/2026 (DOU de 02/10/2026), minuta voltada à revisão da antiga IN MPA nº 05/2012: o texto mantém as taxas em R$ 20 e R$ 60, mas propõe a futura entrega de Relatório Individual de Monitoramento até o 5º dia útil do mês seguinte (obrigatório somente quando o sistema/app oficial entrar no ar, sob pena de bloqueio de nova licença por 6 meses), antecedência de 45 dias para autorização de torneios (hoje 30 dias) e isenção expressa para menores de 12 anos.',
          'Pela INI MPA/MMA nº 09/2012, o pescador amador restringe-se a linha de mão, caniço simples, caniço com molinete ou carretilha, espingarda de mergulho em apneia, bomba manual de sucção de iscas e puçá-de-siri (redes de emalhe e tarrafas são proibidas). É proibido comercializar o pescado e proibido transportar ou armazenar peixe sem cabeça, em postas ou filés (descaracterização que impede conferir o tamanho mínimo), salvo mediante nota fiscal de comércio. O teto federal geral (Art. 6º da INI MPA/MMA nº 09/2012) é de 10 kg + 1 exemplar em águas continentais e estuarinas e 15 kg + 1 exemplar em águas marinhas — mas diversos estados estratégicos operam sob regimes rigorosos de Cota Zero em 2026:',
          'Publicadas no DOU em 28/04/2026 (assinadas em 27/04/2026), as Portarias GM/MMA nº 1.666/2026 e nº 1.667/2026 revogaram a antiga Portaria MMA nº 445/2014 e renovaram a Lista Nacional Oficial de Espécies da Fauna Ameaçadas de Extinção — Peixes e Invertebrados Aquáticos. Segundo levantamentos setoriais das novas normas, a lista completa reúne 490 espécies aquáticas (154 CR, 176 EN, 160 VU e 0 EW), sendo 116 espécies no recorte setorial de peixes marinhos ósseos, tubarões e raias (90 listadas na tabela marinha da FIPERJ-RJ de 2026: 61 cartilaginosos e 29 ósseos). A Portaria nº 1.666/2026 mantém proteção integral (proibição de captura, transporte, armazenamento, guarda, manejo, beneficiamento e comercialização) para espécies listadas sem Plano de Recuperação ativo — a captura incidental não constitui crime desde que o exemplar seja liberado vivo ou descartado imediatamente no ato. O prazo geral de adaptação de 180 dias para novas proibições marinhas encerrou-se em 27 de outubro de 2026. Para o tambaqui selvagem (Colossoma macropomum, incluído como VU após declínio estimado de 30% a 40% em três gerações), a Portaria GM/MMA nº 1.748/2026 (assinada em 24/07 e publicada em 27/07/2026; também citada na imprensa em regras transitórias do peroá) fixou transição de 120 dias encerrada em 23/11/2026 — assim, a proibição integral para o tambaqui silvestre entrou em vigor em 24 de novembro de 2026, mantendo plenamente liberados exemplares de aquicultura devidamente licenciada e pesqueiros com comprovação de origem (Art. 3º, § 2º da Portaria 1.666/2026).',
          '*Regra de prudência do clube: onde existem pequenas diferenças entre as normas federais originais (IN MMA 53/2005 ou Portarias 40/41/2018) e a tabela consolidada da FIPERJ-RJ de agosto/setembro de 2026 (como 47 vs. 50 cm na garoupa, 30 vs. 35 cm no robalo-peva, 70 vs. 60 cm no espada, 40 vs. 35 cm no peixe-batata ou 35 vs. 40 cm na tainha), adote sempre o parâmetro mais conservador. Na Piracema 2026/2027 (em curso neste fim de novembro de 2026), o defeso reprodutivo de nativas vai de 1º/11/2026 a 28/02/2027 em SP, MG, PR, GO, TO e rio Paraná/MS (5/11 a 28/02 no rio Paraguai/MS; 1º/10 a 31/01 em MT e na bacia do Uruguai em RS/SC; e 15/11 a 15/03 para as principais espécies em RO, com tambaqui estadual de 1º/10 a 31/03 e pirarucu de 1º/11 a 30/04), interditando permanentemente lagoas marginais, faixas de 500 m em confluências e desembocaduras, e faixas no entorno de barragens, cachoeiras e corredeiras (frequentemente 1.000 m, variando de 200 m a 1.500 m conforme a bacia).',
          'Mesmo com licença válida e peixe dentro da medida, lançar linha em áreas de proteção integral ou exclusão gera autuações pesadíssimas: MoNa das Ilhas Cagarras (RJ) (proteção integral abrangendo Cagarra, Filhote da Cagarra, Palmas, Comprida, Redonda e Filhote da Redonda + faixa marinha de 10 m; Ilha Rasa, Praça Onze, Tijucas e Maricás ficam fora); ESEC de Tamoios (Angra/Paraty, RJ) (proibidos fundeio, desembarque, permanência e qualquer tipo de pesca); RESEX Marinha de Arraial do Cabo (RJ) (armadilha clássica: lanchas de esporte e recreio não podem realizar pesca amadora na RESEX salvo barcos de beneficiários cadastrados no ICMBio, e onde houver permissão prévia exigem-se 300 m dos pontos interditados e 100 m dos costões); Laje de Santos, Refúgio de Alcatrazes e ESEC Tupinambás (SP) (proibição total inclusive na zona de amortecimento de Alcatrazes, com multas de R$ 40 mil em flagrante); e Plataformas de Petróleo e Parques Eólicos Marítimos (normas NORMAM da Marinha proíbem navegação e pesca num raio mínimo de 500 metros).',
        ],
        tables: [
          {
            caption: 'Cotas Federais vs. Estaduais de Transporte (Posição Novembro 2026)',
            headers: ['Esfera / Estado', 'Norma Vigente (Novembro 2026)', 'Cota de Transporte e Restrições Críticas'],
            rows: [
              [
                'Federal (Teto Geral)',
                'INI MPA/MMA nº 09/2012 (Art. 6º)',
                '10 kg + 1 exemplar (continentais e estuarinas); 15 kg + 1 exemplar (marinhas), sujeito a regras locais',
              ],
              [
                'Mato Grosso (MT)',
                'Lei nº 12.197/2023 + Lei nº 12.434/2024 (Transporte Zero)',
                'Proibidos transporte, armazenamento e comércio por 5 anos (desde 01/01/2024) de 12 espécies (Cachara, Caparari, Dourado, Jaú, Matrinxã, Pintado/Surubim, Piraíba, Piraputanga, Pirarara, Pirarucu, Trairão e Tucunaré); demais espécies até 2 kg ou 1 exemplar',
              ],
              [
                'Mato Grosso do Sul (MS)',
                'Decreto nº 15.375/2020 + Lei nº 5.321/2019',
                '1 exemplar nativo + até 5 piranhas; Dourado proibido (captura, embarque e transporte vedados até 31/03/2027 — apenas pesque-e-solte)',
              ],
              [
                'Goiás (GO)',
                'IN Semad nº 17/2026 (maio/junho 2026)',
                'Cota Zero mantida para nativas (ampliando lista de exóticas/alóctones liberadas); na Piracema, esportiva só em reservatórios no pesque-e-solte sem fisga',
              ],
              [
                'Tocantins (TO)',
                'Portarias Naturatins nº 44 e 47/2026 (março 2026)',
                'Cota Zero de transporte renovada por 3 anos (desde 01/03/2026) nas bacias Tocantins/Araguaia; consumo no local até 3 kg',
              ],
              [
                'Minas Gerais (MG)',
                'Portarias IEF (154/2011 São Francisco; 31/2025 Rio Doce)',
                'Exige carteira estadual do IEF; na Piracema, nativas 100% proibidas e exóticas/híbridos limitados a 3 kg + 1 exemplar/dia',
              ],
              [
                'Amazonas (AM)',
                'Normativa Estadual',
                '10 kg + 1 exemplar, exceto tucunaré (peixe-símbolo da pesca esportiva estadual)',
              ],
            ],
          },
          {
            caption: 'Matriz Regulatória Consolidada — Marinho / Sudeste e Sul (Posição Novembro 2026)',
            headers: [
              'Espécie (Popular / Científico)',
              'Status 2026 (Port. 1.667/2026)',
              'Regime para Pesca Amadora / Esportiva',
              'Comprimento Total (CT)',
              'Defeso (RJ / SE-S)',
            ],
            rows: [
              [
                'Mero (Epinephelus itajara)',
                'CR (sem plano)',
                'PROIBIÇÃO TOTAL (moratória desde 2002; soltura imediata na água)',
                'Proibida retenção',
                'Ano inteiro',
              ],
              [
                'Miragaia / Piraúna (Pogonias courbina)',
                'CR (inclusão 2026)',
                'PROIBIÇÃO TOTAL (fiscalização severa em 2026)',
                'Proibida retenção',
                'Ano inteiro',
              ],
              [
                'Peroá / Peixe-Porco (Balistes capriscus)',
                'EN (inclusão 2026)',
                'PROIBIÇÃO TOTAL',
                'Proibida retenção',
                'Ano inteiro',
              ],
              [
                'Badejo-Mira (Mycteroperca acutirostris) e Pargo-Verdadeiro (Lutjanus purpureus)',
                'EN (badejo inclusão; pargo agravado de VU→EN)',
                'PROIBIÇÃO TOTAL (pargo sob novo controle da Port. Interm. MPA/MMA nº 66/2026)',
                'Proibida retenção',
                'Ano inteiro',
              ],
              [
                'Chernes (P. americanus CR; H. nigritus e H. flavolimbatus EN), Tarpon (VU), Atum-Azul (EN), Tubarões e Raias (CR/EN/VU)',
                'Ameaçados sem plano',
                'PROIBIÇÃO TOTAL de retenção/abate amador (mesmo tubarão-azul só tem cota comercial ICCAT — soltar sempre na amadora!)',
                'Proibida retenção',
                'Ano inteiro',
              ],
              [
                'Marlin-Azul (M. nigricans) e Marlin-Branco (K. albida)',
                'Azul VU; Branco saiu da lista em 2026',
                'Devolução viva obrigatória e venda proibida para ambos pela IN SEAP nº 12/2005 (pesque-e-solte esportivo)',
                'Pesque-e-solte',
                'Contínuo',
              ],
              [
                'Garoupa-Verdadeira (Epinephelus marginatus)',
                'VU (Plano Port. 41/2018)',
                'Uso controlado permitido a amadores fora do defeso; proibida a todas as embarcações no defeso',
                '47 a 73 cm (Port. 41/2018; FIPERJ lista mín. 50 cm — usar 50–73 cm)*',
                '1º nov a 28 fev (EM VIGOR agora!)',
              ],
              [
                'Sirigado/Badejo-Quadrado, Badejo-Amarelo, Garoupa-S.-Tomé e Caranha',
                'EN / VU (Plano Port. 59-C/2018)',
                'Na pesca amadora/esportiva permitida EXCLUSIVAMENTE em PESQUE-E-SOLTE (Art. 2º, § 2º)!',
                'Ref. comercial: 60–65 / 45 / 45 / 50 cm',
                '1º ago a 30 set (defeso total)',
              ],
              [
                'Cherne-Verdadeiro (H. niveatus) e Peixe-Batata (L. villarii)',
                'VU (Plano Port. 40/2018)',
                'Uso controlado respeitando mínimo; defeso 100–600 m (dirigido à frota comercial na letra, respeitado integralmente pelos clubes)',
                '45 cm (cherne) / 40 cm (batata na Port. 40; FIPERJ lista 35 cm)*',
                '1º set a 31 out (100–600 m, SE/S)',
              ],
              [
                'Robalo-Flecha e Robalo-Peva',
                'Não listados',
                'Permitida dentro da cota e medida mínima',
                '50 cm (flecha) / 30–35 cm (peva — usar 35 cm no RJ)*',
                'Defesos estaduais (ES 1º/05–30/06; PR 1º/11–31/12; barras RJ–RS 15/03–15/09)',
              ],
              [
                'Anchova, Corvina, Peixe-Espada, Tainha, Betara',
                'Não listadas (corvina sob monitoramento em 2026)',
                'Respeitar medidas mínimas da IN MMA 53/2005 e portarias sazonais anuais (tainha/camarões)',
                'Anchova 35; Corvina 25; Espada 70 (FIPERJ 60); Tainha 40 (IN 53: 35); Betara 20 cm',
                'Anchova Litoral Sul (PR/SC/RS): 1º dez a 31 mar; Camarões (RJ–RS): 28/01–30/04',
              ],
            ],
          },
        ],
      },
      {
        id: 'cap08-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro jurídico mais comum é pescar garoupa-verdadeira em novembro/dezembro aproveitando a abertura do verão, esquecendo que o defeso (1º nov – 28 fev) coincide integralmente com a alta temporada oceânica, ou embarcar badejo-quadrado/caranha ignorando que a Portaria 59-C/2018 só os permite no pesque-e-solte para amadores. O segundo erro fatal é perfurar a bexiga de um peixe de fundo no chute com agulha em vez de manter um descending device permanente a bordo. O terceiro erro é achar que pagar a guia da licença do MPA encerra o cadastro sem clicar em "Enviar solicitação" no gov.br.',
        ],
      },
      {
        id: 'cap08-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Você agora une ciência de combate, responsabilidade biológica mensurável e blindagem jurídica plena para 2026/2027. Falta apenas o último degrau para concluir a transformação no Mestre Híbrido: entrar em qualquer marina, clube náutico ou roda de comandantes dominando a história, as regras internacionais da IGFA, o protocolo de bandeiras, a manutenção cirúrgica da tralha e o código de honra do cais. Vamos ao Capítulo 9.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap08-q1',
        chapterId: 'cap-08',
        question:
          'Qual foi o impacto empírico observado nos estudos da Guatemala e do sul da Flórida ao substituir um circle hook sem offset (non-offset) por um circle hook com offset severo (~15°)?',
        options: [
          'Reduziu ainda mais o sangramento para 0%.',
          'Fez a taxa de fisgada profunda disparar de 2% para 44% (quase igual aos 46% do anzol J), anulando a proteção conservacionista.',
          'Aumentou a fisgada no canto da boca para 99%.',
          'Foi tornado obrigatório pela IGFA.',
        ],
        correctIndex: 1,
        explanation:
          'O circle hook sem offset cravou 85% no canto da boca com apenas 2% de fisgada profunda; já o offset de ~15° saltou para 44% de lesão profunda.',
      },
      {
        id: 'cap08-q2',
        chapterId: 'cap-08',
        question:
          'Pela legislação vigente em novembro de 2026, qual o regime aplicável ao Tambaqui silvestre, ao Sirigado (Badejo-Quadrado) e à Garoupa-Verdadeira no verão?',
        options: [
          'Todos os três têm cota livre de 15 kg + 1 exemplar em novembro e dezembro.',
          'Tambaqui silvestre com proibição integral desde 24/11/2026 (Port. 1.748/2026; aquicultura/pesqueiros livres); Sirigado exclusivo em pesque-e-solte amador (Port. 59-C/2018); Garoupa-Verdadeira proibida no defeso de 1º nov a 28 fev.',
          'Apenas o Peroá e a Miragaia estão liberados.',
          'O Marlin-Branco passou a ter venda livre no cais.',
        ],
        correctIndex: 1,
        explanation:
          'Em novembro de 2026 vigoram integralmente a proibição do tambaqui silvestre (24/11/2026), o C&R obrigatório do sirigado (Port. 59-C/2018) e o defeso da garoupa (1º nov–28 fev).',
      },
      {
        id: 'cap08-q3',
        chapterId: 'cap-08',
        question:
          'Nos estudos com bonefish (Bahamas) e barramundi (Austrália), qual o efeito da suspensão vertical por alicate de contenção (Boga Grip) frente ao manuseio com mãos nuas molhadas?',
        options: [
          'Zero lesões no alicate vertical e 50% nas mãos molhadas.',
          'A suspensão vertical lesionou 100% dos exemplares (incluindo desalinhamento vertebral persistente), e até na horizontal lesionou 80–81%, contra lesões quase nulas com mãos nuas molhadas (<10 s fora d’água).',
          'O pano seco protege melhor o muco do que mãos molhadas.',
          'Arrancar anzol profundo pelas guelras é mais seguro que cortar a linha.',
        ],
        correctIndex: 1,
        explanation:
          'A suspensão vertical concentrou o peso na mandíbula e coluna lesionando 100% dos peixes; mãos nuas molhadas na horizontal e ≤10 s fora d’água são o padrão científico.',
      },
      {
        id: 'cap08-q4',
        chapterId: 'cap-08',
        question:
          'Qual cuidado final indispensável deve ser cumprido no portal gov.br após pagar o Pix/cartão da Licença Federal do MPA (R$ 20 ou R$ 60)?',
        options: [
          'Aguardar o envio pelos Correios pagando taxa de entrega.',
          'Retornar ao portal gov.br e clicar obrigatoriamente em "Enviar solicitação" para efetivar a emissão da licença.',
          'Usar cilindro de ar comprimido na pesca amadora.',
          'Transportar o peixe fatiado em filés sem cabeça e sem nota fiscal.',
        ],
        correctIndex: 1,
        explanation:
          'Pagar a guia sozinho não conclui o cadastro: é obrigatório voltar ao gov.br e clicar em "Enviar solicitação".',
      },
    ],
  },
  {
    id: 'cap-09',
    number: '09',
    shortTitle: 'Cultura de Cais, IGFA e Manutenção',
    title: 'Cultura de Cais, Regras IGFA, Manutenção de Precisão e Etiqueta de Bordo',
    subtitle: 'Trilha 4 · Ciência, Lei e Cultura · ICRJ 1934, OWC, tetos IGFA (40 ft), bandeiras de boreste, pós-mar e glossário',
    summary:
      'No universo dos iate clubes e das grandes rodas de pesca, a excelência não termina na fisgada: ela vive nos detalhes das regras, na conservação do equipamento e na etiqueta silenciosa do convés.',
    readingMinutes: 22,
    plateImage: PLATES.coverCap06,
    plateCaption:
      'Prancha 09 · Tradição oceânica brasileira desde 1934, protocolo de bandeiras no tangão de boreste e manutenção de precisão.',
    interactiveToolsLabel: 'Auditor IGFA 40 Pés, Adriça de Boreste #1–#7, Checklist Pós-Mar e Glossário',
    learningObjectives: [
      'Conhecer os marcos históricos dos iate clubes brasileiros (ICRJ 1934, ICES, YCI), o OWC (2023–2026) e os 3 recordes mundiais All-Tackle.',
      'Auditar classes IGFA (regra dos 5 m homogêneos de 2017), tetos combinados (3,04 m / 6,10 m / 12,19 m), desclassificações e Official Release.',
      'Organizar a adriça do tangão de boreste do topo (1º Marlin Azul) à base (7º Tubarão), invertendo solturas e baixando até o meio-dia.',
      'Executar os 5 passos de manutenção pós-mar (proibindo WD-40 e protegendo MagSealed), os 10 mandamentos de bordo e o glossário.',
    ],
    studyKeyPoints: [
      'Recordes mundiais IGFA no Brasil: Marlin Azul 636 kg (Paulo Amorim, 1992), Marlin Branco 82,5 kg (Evandro Coser, 1979) e Namorado 20,2 kg (Eduardo Baumeier, 1998).',
      'Teto combinado IGFA (>20 lb mar): máx. 9,14 m individual de dupla e líder, porém soma combinada ≤ 12,19 m (40 ft) — líder de 9,14 m limita a dupla a 3,05 m!',
      'Bandeiras no tangão de boreste: 1º Marlin Azul → 2º Branco/Spearfish → 3º Sailfish → Flâmula T → 4º/5º Dourado/Wahoo → 6º Atuns → 7º Tubarão (baixar até 12h).',
      'Pós-mar: fechar drag → névoa suave → secar à sombra → soltar totalmente o drag → zero WD-40 (lava graxa) e zero óleo em MagSealed.',
    ],
    curiosities: [
      {
        title: 'O Brasil no Topo do Offshore World Championship (OWC)',
        text: 'Em Quepos (Costa Rica), a equipe Cocoroca (ICRJ) sagrou-se campeã mundial do OWC em 2024, a Antigua conquistou o 3º lugar em 2023 e, em abril de 2026 — edição histórica que atribuiu pontuação maior para solturas feitas sem sonar omnidirecional —, a equipe Meirmão (ICRJ) alcançou o 6º lugar geral com 51 sailfishes liberados.',
      },
      {
        title: 'Por Que Nunca Guardar a GoPro no Ar-Condicionado da Cabine',
        text: 'Em torneios oceânicos, deixar a câmera na cabine refrigerada antes do combate faz a lente condensar e embaçar imediatamente ao sair para o calor úmido da popa — anulando a filmagem contínua obrigatória do Objeto do Dia, toque no líder e soltura!',
      },
    ],
    chapterSummary: [
      'Ninguém além do pescador pode tocar na vara, carretilha ou linha (incluindo linha dupla) durante a briga, nem descansar a vara na borda.',
      'As bandeiras de captura sobem no tangão de boreste (invertidas no pesque-e-solte) e devem ser baixadas até o meio-dia do dia seguinte.',
      'Postura humilde, segurança coletiva ("Peixe! Limpe a água!"), respeito aos marinheiros e perguntas técnicas precisas abrem todas as portas no cais.',
    ],
    activeRecall: [
      {
        question:
          'Por que, em uma pescaria oceânica na classe 50 lb pela IGFA, usar uma linha dupla de 4,5 metros junto com um wind-on leader de 8,5 metros anula uma captura recorde mesmo ambos estando abaixo de 9,14 metros individualmente?',
        hint: 'Porque nas classes de água salgada acima de 20 lb (30–130 lb), embora o limite individual da linha dupla e do líder seja 9,14 m (30 ft) cada, o teto combinado (dupla + líder) é de 12,19 m (40 ft). Somando 4,5 m + 8,5 m = 13,0 m, excede-se o limite em 81 cm, gerando desclassificação.',
      },
      {
        question:
          'Qual a diferença exata de ordem e significado entre hastear a bandeira do marlin-azul em pé no tangão de bombordo versus invertida no topo do tangão de boreste com uma flâmula vermelha "T" logo abaixo?',
        hint: 'As bandeiras de captura devem ser hasteadas na adriça do tangão de boreste (lado direito olhando para a proa), nunca a bombordo, com peixes de bico sempre no topo (1º lugar para o marlin-azul). Em pé significaria peixe embarcado/retido (ilegal no Brasil pela IN 12/2005); invertida (de ponta-cabeça) significa Catch & Release (liberado vivo), e a flâmula vermelha com "T" branco logo abaixo indica Tag & Release (marcação científica).',
      },
      {
        question:
          'Explique o porquê mecânico de fechar o drag antes de borrifar água doce na carretilha pós-mar e soltá-lo totalmente depois de seca — e por que o WD-40 jamais entra nessa rotina.',
        hint: 'Fechar firmemente o drag antes da névoa suave comprime os discos e veda o conjunto contra entrada de água e sal nas arruelas internas; soltá-lo totalmente após secar evita comprimir e marcar os discos no armazenamento. Já o WD-40 age como solvente e lava a graxa original das engrenagens e o óleo dos rolamentos.',
      },
    ],
    sections: [
      {
        id: 'cap09-sec1',
        heading: 'A Soltura de Campeão Que Valeu Zero Pontos',
        body: [
          'O barco cruza a linha de chegada do torneio oceânico com três bandeiras de peixe-vela tremulando de ponta-cabeça no tangão de boreste. A tripulação comemora no píer como campeã da etapa — até a comissão técnica abrir o cartão SD da GoPro. No primeiro vídeo, a lente está completamente embaçada porque a câmera ficou guardada na cabine com ar-condicionado antes da ação. No segundo, um amigo bem-intencionado encostou a mão no cabo da vara por dois segundos para "ajudar a ajeitar o cinto" — violação direta das regras da IGFA. No terceiro, o líder de 9 metros somado à linha dupla de 4 metros ultrapassou em 81 centímetros o teto combinado de 12,19 m. Em dez minutos de auditoria, um dia épico no mar virou zero pontos. No universo dos iate clubes e das grandes rodas de pesca, a excelência não termina na fisgada: ela vive nos detalhes das regras, na conservação do equipamento e na etiqueta silenciosa do convés.',
        ],
      },
      {
        id: 'cap09-sec2',
        heading: 'Iate Clubes, Recordes e a Bíblia da IGFA',
        body: [
          'Nos clubes náuticos tradicionais do Brasil, a pesca esportiva divide espaço histórico com a vela oceânica. O marco institucional nasceu no Iate Clube do Rio de Janeiro (ICRJ), cujo Departamento de Pesca foi formalmente criado em 8 de março de 1934 e organizou apenas 17 dias depois, em 25 de março de 1934, a primeira competição de pesca esportiva do país. Em 1961, um torneio patrocinado pelo Jornal do Brasil com vitória da lancha Sayonara estreou competitivamente a pesca oceânica em mar aberto; em 26 de janeiro de 1963, 18 lanchas inauguraram o tradicionalíssimo Torneio Anual de Peixes de Bico; em 1972 nasceu o 1º Torneio Internacional de Pesca Oceânica (linha leve de 20 lb); e em 1977 o clube sediou pela primeira vez o circuito da International Light Tackle Tournament Association (ILTTA). Ao lado do Iate Clube do Espírito Santo (ICES) em Vitória (56ª temporada oceânica em 2024/2025) e do Yacht Club de Ilhabela (YCI), essa tradição sustenta cinco modalidades ao longo do ano: Pesca Oceânica (Big Game) (out–fev/mar, 43–55 MN da costa, 100% pesque-e-solte para peixes de bico), Pesca Costeira (ilhas, lajes e parcéis, chegando à 59ª edição anual no ICRJ em 2026), Open 25\' / Iscas Artificiais (criado em 1994 para a entressafra em lanchas menores), Pesca de Cais (porta de entrada familiar e juvenil nos píeres) e Pesca Submarina (sempre em apneia, acumulando títulos mundiais).',
          'No topo do prestígio global está o Offshore World Championship (OWC), disputado todo abril na Marina Pez Vela, em Quepos (Costa Rica), aberto apenas a equipes campeãs de torneios classificatórios oficiais como o Torneio de Peixes de Bico, o Marlin Rio, o Cabo Frio Marlin Invitational e o torneio do YCI. O Brasil ocupa lugar de destaque nesse cenário: a equipe Cocoroca (ICRJ) sagrou-se campeã mundial em 2024, a Antigua alcançou o 3º lugar em 2023, e na edição de abril de 2026 (38 equipes de 20 países — marcante pela regra que atribuiu pontuação maior para liberações feitas sem auxílio de sonar omnidirecional) a equipe Meirmão (ICRJ) terminou no 6º lugar geral com 51 sailfishes liberados. Três Recordes Mundiais All-Tackle da IGFA feitos no Brasil integram a cultura obrigatória de cais: o célebre Marlin Azul do Atlântico de 636 kg (1.402 lb 2 oz / 635,99 kg) de Paulo Amorim (29/02/1992, Vitória-ES, lancha Duda Mares, em uma Mold Craft Super Chugger rosa e branca — invicto há mais de três décadas); o Marlin Branco de 82,5 kg (181 lb 14 oz) de Evandro Coser (08/12/1979, Vitória-ES); e o Namorado de 20,2 kg (44 lb 8 oz, com alguns blogs nacionais citando 22,2 kg por divergência de conversão) de Eduardo Baumeier (07/03/1998, Rio de Janeiro). Somam-se os cobiçados IGFA Slams em um mesmo dia civil: Grand Slam (3 espécies de bico, rendendo 100 pontos extras no Torneio de Peixes de Bico do ICRJ), Super Grand Slam (4 espécies — alcançado por Paulo Amorim em fevereiro de 1996 com marlin branco, marlin azul, sailfish e espadarte), Fantasy Slam (5 espécies no mesmo dia) e o vitalício Royal Billfish Slam (todas as 9 espécies de bico reconhecidas pela IGFA). Clubes contemporâneos unem ainda esporte, ciência e impacto social — exemplificados no ICRJ pela doação de peixes de oceano ao Refettorio Gastromotiva e pela parceria com a Universidade de Stanford (com o biólogo Pedro Castilho) para marcação por satélite de marlins azuis, que já rastreou um exemplar migrando da Carolina do Norte (EUA) até o Rio de Janeiro ao longo de 12 meses.',
          'A IGFA padroniza 11 classes oficiais de linha em água salgada: 2, 4, 6, 8, 12, 16, 20, 30, 50, 80 e 130 lb (1 kg a 60 kg). Desde abril de 2017, a classe de qualquer captura é classificada pela resistência à ruptura dos primeiros 5 metros (16,5 pés) de linha homogênea imediatamente anteriores à linha dupla, líder ou anzol — mudança que liberou o backing de multifilamento mais forte sem desclassificar um top shot leve. Para recorde de classe de linha (Line Class), o peso do peixe precisa equivaler a pelo menos metade da libragem empregada; a vara deve ter ponta mínima de 101,6 cm (40 pol.) e cabo máximo de 68,58 cm (27 pol.) medidos a partir do centro sob a carretilha (exceto varas de praia). Atenção matemática máxima aos tetos regulamentares de rigging:',
          'Observe a armadilha: acima de 20 lb, o teto combinado (12,19 m) é menor que a soma dos máximos individuais (9,14 m + 9,14 m) — logo, usar um líder no limite de 9,14 m limita a linha dupla a no máximo 3,05 m. Memorize também os seis motivos clássicos de desclassificação pela IGFA:',
          'Na operação administrativa de um torneio oceânico do clube, sete passos estruturam a etapa: (1) autorização no MPA por PJ registrada no RGP (30 dias de antecedência na regra vigente; 45 dias na minuta 762/2026), vaga para observador em torneios de atuns e afins e mapas de bordo; (2) Reunião de Comandantes e entrega do Cartão/Objeto do Dia (código exclusivo anti-fraude que deve aparecer nos vídeos); (3) Lines In e relato de fisgadas/solturas ao Rádio-Controle no canal VHF designado; (4) Lines Out (peixes fisgados e reportados antes do fechamento podem ser combatidos até o fim); (5) entrega do Release Card e cartões SD com filmagem contínua provando objeto do dia, espécie, toque no líder e liberação — dica de ouro: jamais guarde a câmera/GoPro na cabine com ar-condicionado antes da ação, ou a lente embaçará na saída para a popa quente e úmida; (6) pontuação ponderada por classe de linha (como no 32º Cabo Frio Marlin Invitational de janeiro de 2025, onde a equipe Picante venceu a 1ª etapa liberando 1 marlin azul em 80 lb à frente da Picolos em 130 lb, e a campeã geral Greenflash consolidou o título liberando marlins em 80 lb e 50 lb; em empates, vence quem pontuou primeiro); e (7) pesagem oficial dos peixes de carne (meat fish) e confraternização.',
        ],
        inlineFigure: {
          src: PLATES.fig01Sayonara,
          alt: 'Aquarela histórica retratando a tradição dos torneios oceânicos brasileiros iniciada pela lancha Sayonara em 1961 no ICRJ',
          tag: 'FIGURA 9.1 · MEMÓRIA OCEÂNICA BRASILEIRA (1934–2026)',
          caption:
            'Do Departamento de Pesca do ICRJ (1934) e da histórica lancha Sayonara (1961) aos títulos mundiais no OWC e recordes All-Tackle.',
        },
        bullets: [
          {
            lead: '1. Toque de terceiros na tralha',
            text: 'Desde a fisgada até o embarque ou soltura, ninguém além do pescador pode tocar na vara, na carretilha ou na linha (incluindo a linha dupla); o marinheiro só pode segurar o líder quando este alcança a mão ou a emenda encosta na ponteira.',
          },
          {
            lead: '2. Apoio indevido da vara',
            text: 'É proibido descansar a vara na borda do barco (gunwale), no porta-varas ou em qualquer objeto durante a briga.',
          },
          {
            lead: '3. Ajuda física ao pescador',
            text: 'Ninguém pode segurar ou escorar o corpo do pescador para aliviar pressão física (apenas um toque rápido para evitar queda é tolerado).',
          },
          {
            lead: '4. Mutilação prévia',
            text: 'Ferimentos causados antes do embarque por tubarões, outros peixes ou hélices que perfurem ou removam carne desclassificam o peixe (arranhões de líder e cicatrizes antigas curadas são aceitos).',
          },
          {
            lead: '5. Equipamentos e iscas proibidos',
            text: 'Carretilhas elétricas/motorizadas, linhas de arame (wire lines), peixe enroscado em mais de uma linha, troca de tralha no meio da briga, carne ou sangue de mamíferos como isca/ceva, garatéias ou anzóis duplos em iscas naturais (máximo de 2 anzóis simples fixos na isca natural; garatéias até 3 unidades apenas em plugs artificiais), bicheiro acima de 2,44 m / 8 pés (proibido na categoria All-Tackle Length), corda de cauda (tail rope) acima de 9,14 m / 30 pés, arpões/lanças e quebra da vara reduzindo a ponta abaixo do mínimo.',
          },
          {
            lead: '6. Validação de Soltura Oficial (Official Release)',
            text: 'Pela IGFA, um peixe de bico só é oficialmente liberado (com líder dentro do limite) quando ocorre uma de três ações: o marinheiro segura o líder com o peixe ainda fisgado; o destorcedor encosta na ponteira da vara; ou o nó/emenda entre linha principal/dupla e wind-on leader passa pela ponteira da vara.',
          },
        ],
        tables: [
          {
            caption: 'Tetos Regulamentares de Rigging da IGFA e Strike Drag Recomendado',
            headers: [
              'Modalidade / Classe IGFA',
              'Máx. Linha Dupla',
              'Máx. Líder',
              'Teto Combinado (Dupla + Líder)',
              'Strike Drag Recomendado (25%–33%)',
            ],
            rows: [
              ['Água Doce (todas as classes)', '1,82 m (6 ft)', '1,82 m (6 ft)', '3,04 m (10 ft)', '25%–33% da classe'],
              [
                'Água Salgada até 20 lb (10 kg)',
                '4,57 m (15 ft)',
                '4,57 m (15 ft)',
                '6,10 m (20 ft)',
                '2 lb: 0,5–0,7 lb até 20 lb: 5,0–6,7 lb',
              ],
              [
                'Água Salgada > 20 lb (30–130 lb)',
                '9,14 m (30 ft)',
                '9,14 m (30 ft)',
                '12,19 m (40 ft) (regra de compensação!)',
                '30 lb: 7,5–10 lb; 50 lb: 12,5–16,7 lb; 80 lb: 20–26,7 lb; 130 lb: 32,5–43,3 lb',
              ],
            ],
          },
        ],
      },
      {
        id: 'cap09-sec3',
        heading: 'O Protocolo de Bandeiras no Tangão de Boreste',
        body: [
          'Ao regressar à marina, as embarcações anunciam sua jornada na adriça do tangão de boreste (starboard outrigger, lado direito olhando para a proa), respeitando uma hierarquia rigorosa de cima para baixo: peixes de bico sempre ocupam o topo, acima de qualquer peixe de carne. A orientação da bandeira conta a história: em pé = peixe embarcado/retido; de ponta-cabeça (invertida) = Catch & Release (liberado vivo); flâmula vermelha com letra "T" branca logo abaixo = Tag & Release (marcado cientificamente); flâmula vermelha lisa também assinala soltura (originária do West Palm Beach Fishing Club em 1938), e bandeira vermelha com anzol branco significa barco em briga (Hooked-Up).',
          'Nunca misture tamanhos de bandeiras na mesma adriça, mantenha espaçamento simétrico e baixe todas as bandeiras até o meio-dia do dia seguinte — deixá-las hasteadas depois disso é visto como ostentação deselegante e, na tradição dos portos de big game, rende encontrá-las arrancadas e pregadas na madeira do cais.',
        ],
        tables: [
          {
            caption: 'Hierarquia Oficial de Bandeiras no Tangão de Boreste (Topo → Base)',
            headers: ['Ordem (Topo → Base)', 'Espécie / Sinal', 'Desenho Tradicional', 'Regra de Quantidade e Etiqueta'],
            rows: [
              ['1º (Topo)', 'Marlin Azul', 'Retangular azul com marlin branco (ou branca com azul)', '1 bandeira por exemplar capturado; invertida se liberado'],
              ['2º', 'Marlin Branco / Spearfish', 'Azul-escuro ou preto com silhueta branca', 'Sempre abaixo do azul; invertida se liberado'],
              [
                '3º',
                'Peixe-Vela (Sailfish)',
                'Fundo branco com sailfish azul',
                'Abaixo dos marlins (em dias múltiplos, pode-se usar 1 bandeira + flâmulas vermelhas de soltura)',
              ],
              ['Sinalizador', 'Tag & Release / C&R', 'Vermelha com "T" branco (ou vermelha lisa)', 'Posicionada imediatamente abaixo da respectiva bandeira da espécie'],
              [
                '4º / 5º',
                'Dourado-do-Mar / Wahoo',
                'Dourado: amarela com peixe azul; Wahoo: laranja com peixe branco',
                'Tradicionalmente hasteia-se apenas uma bandeira por espécie, qualquer que seja a quantidade',
              ],
              [
                '6º',
                'Atuns',
                'Branca com atum azul (bonito: verde com peixe branco)',
                'Na tradição havaiana, atuns >100 lb podem subir acima de dourado e wahoo, jamais acima de peixe de bico',
              ],
              ['7º (Base)', 'Tubarão', 'Vermelha com tubarão branco', 'Sempre abaixo de todas as demais'],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig06OfficialRelease,
          alt: 'Ilustração em aquarela da soltura oficial IGFA no líder junto à popa e protocolo de bandeiras',
          tag: 'FIGURA 9.2 · OFFICIAL RELEASE E ADRIÇA DE BORESTE',
          caption:
            'Validação de soltura pelo toque no líder ou passagem do wind-on pela ponteira, celebrada com bandeira invertida a boreste.',
        },
      },
      {
        id: 'cap09-sec4',
        heading: 'Manutenção Pós-Mar em Cinco Etapas',
        body: [
          'Basta a maresia secar sobre uma carretilha para que cristais de sal absorvam umidade do ar e corroam rolamentos e engrenagens por dentro. Execute este protocolo no mesmo dia após toda pescaria no mar:',
        ],
        bullets: [
          {
            lead: '1. Feche firmemente o drag antes de molhar',
            text: 'Apertar o freio comprime o conjunto de discos e impede a entrada de água e sal nas arruelas internas.',
          },
          {
            lead: '2. Enxágue com névoa suave — nunca jato forte nem balde',
            text: 'Mangueira sob pressão ou imersão forçam areia e sal para dentro dos retentores e rolamentos; use borrifador ou chuveirinho fraco de água doce girando com o dedo o rolete de linha (line roller) dos molinetes.',
          },
          {
            lead: '3. Seque à sombra com microfibra',
            text: 'Enxugue bem, sacuda o excesso e deixe ventilar em local seco (jamais guarde equipamento úmido em capa fechada, saco plástico ou porta-malas quente, nem use secador quente).',
          },
          {
            lead: '4. Solte totalmente o drag para guardar',
            text: 'Com a máquina seca, alivie completamente a alavanca ou a estrela de freio para não comprimir nem marcar os discos durante o armazenamento.',
          },
          {
            lead: '5. Lubrifique com critério (e proíba WD-40)',
            text: 'Nunca aplique desengripante multiuso/WD-40 dentro da carretilha — ele funciona como solvente e lava a graxa original das engrenagens e o óleo dos rolamentos. Use apenas gota mínima de óleo fino próprio em rolamentos e graxa específica em engrenagens, e jamais aplique óleo em pontos Daiwa MagSealed (selados por óleo magnético — limpe-os só externamente com água doce suave). Com uso intenso no mar (>60–70 h), recomenda-se revisão interna completa duas a três vezes por ano.',
          },
        ],
        inlineFigure: {
          src: PLATES.fig07PostSeaRinse,
          alt: 'Ilustração em aquarela do ritual correto de manutenção pós-mar com névoa suave, pano de microfibra e lata de solvente riscada',
          tag: 'FIGURA 9.3 · PROTOCOLO DOS 5 PASSOS PÓS-MAR',
          caption:
            'Drag fechado na névoa doce suave, secagem ventilada à sombra, proibição total de WD-40 e armazenamento com freio aliviado.',
        },
      },
      {
        id: 'cap09-sec5',
        heading: 'Os 10 Mandamentos de Bordo, Glossário e Seis Perguntas de Respeito no Cais',
        body: [
          'Mais do que qualquer troféu, sua postura determina se você voltará a ser convidado para o barco:',
          'Mais do que recitar teoria, a verdadeira autoridade aparece na pergunta precisa que demonstra domínio técnico e convida comandantes e veteranos a compartilharem experiência: (1) Na chegada de uma saída oceânica: "Vocês acharam a água azul já na isóbata dos 100 metros ou tiveram que rodar além do corte? O peixe subiu mais no dredge e nos teasers ou bateu direto nas artificiais dos tangões?"; (2) Ao observar a preparação das carretilhas: "Estão montando top shot de 50 ou 80 lb para essa etapa, já com wind-on? Calibraram o strike na faixa de um terço?"; (3) Em conversas sobre torneios internacionais: "O que você achou da regra nova do OWC 2026 dando mais pontos para quem libera peixe de bico sem usar sonar omnidirecional? Acha que esse debate chega aos torneios brasileiros?"; (4) Para um pescador de slow pitch saindo aos parcéis: "Com a maré de sizígia ou quadratura de hoje, a correnteza está deixando trabalhar vertical no PE 2 ou vai exigir jig mais pesado?"; (5) Para quem retorna da Amazônia: "Pegaram o Rio Negro em vazante firme ou entrou repiquete nos afluentes? O açu estava explodindo na superfície ou só rebojando?"; e (6) Demonstrando domínio regulatório em 2026: "Lembra que desde o fim de outubro já vigoram plenamente as inclusões da Portaria 1.667/2026 — como peroá e miragaia — e a garoupa-verdadeira está em defeso agora de novembro a fevereiro; se precisar conferir tabela ou emitir licença para algum convidado estrangeiro, pode contar comigo."',
        ],
        bullets: [
          {
            lead: '1. A Lei Suprema da Banana',
            text: 'Nunca leve banana a bordo de uma lancha de pesca sob nenhuma forma — é a superstição mais respeitada no mar e qualquer dia ruim cairá na sua conta.',
          },
          {
            lead: '2. Nunca encomende peixe antes da largada',
            text: 'Pedir uma espécie específica no píer antes de sair é visto pelos marinheiros como sinal certo de azar.',
          },
          {
            lead: '3. Mãos longe da vara alheia',
            text: 'Jamais toque na vara, na carretilha ou no drag de outro pescador em briga — além de grave falta de etiqueta, desclassifica a captura pela IGFA.',
          },
          {
            lead: '4. Gritou "Peixe!" (Fish On!), limpe a água',
            text: 'Quem não está em combate recolhe imediatamente sua linha (no corrico, começando pelo lado para onde o peixe corre).',
          },
          {
            lead: '5. Nunca pouse uma vara no piso do convés',
            text: 'Ponteiras e passadores pisados são a principal causa de quebras evitáveis; mantenha varas sempre nos suportes.',
          },
          {
            lead: '6. Jamais enrole multifilamento na mão nua nem dê trancos no blank',
            text: 'Jamais enrole multifilamento na mão nua para soltar enrosco nem vergue o blank de carbono em trancos secos.',
          },
          {
            lead: '7. Respeite a distância e a popa de outros barcos',
            text: 'Mantenha ao menos 30 metros (idealmente 60 a 90 metros) de barcos pescando e nunca cruze rente à popa de uma lancha corricando (linhas estendem-se de 60 a 75 metros atrás).',
          },
          {
            lead: '8. Não seja "zóio de lula"',
            text: 'Respeite o setor de arremesso de cada colega e olhe para trás antes de lançar.',
          },
          {
            lead: '9. Zero lixo ou linha descartada no mar',
            text: 'Restos de linha matam aves marinhas e tartarugas e destroem retentores de hélices.',
          },
          {
            lead: '10. Valorize o marinheiro',
            text: 'Marinheiros veteranos conhecem cada pedra, corrente e detalhe mecânico do barco — ouvi-los com respeito é o atalho mais rápido para evoluir no clube.',
          },
        ],
        tables: [
          {
            caption: 'Glossário Unificado do Barranco ao Iate Clube',
            headers: ['Termo / Gíria', 'Significado Prático', 'Termo / Gíria', 'Significado Prático'],
            rows: [
              ['Abrir garatéia', 'Peixe forte entortar ou esticar os anzóis da garatéia na briga', 'Estouro', 'Ataque explosivo e barulhento na superfície d\'água'],
              ['Acender (peixe acendeu)', 'Marlin ou sailfish exibindo cores azul/violeta brilhantes atrás do teaser', 'Estrutura / Tranqueira / Muvuco', 'Troncos, galhadas, pedras e vegetação onde o peixe se abriga'],
              ['Apoitado / Poita vs. Rodada', 'Barco ancorado (poitado) vs. barco solto à deriva sobre a estrutura (rodada)', 'Fajutar / Refugar', 'Peixe perseguir a isca artificial mas desistir do ataque no último segundo'],
              ['Balseiro', 'Tronco, boia ou mancha de sargaço flutuando em alto-mar que concentra cardumes', 'Iscólatra / Linguiceiro', 'Viciado em artificiais vs. apelido bem-humorado para quem usa só iscas naturais'],
              ['Bater isca / Malhar', 'Trabalhar ativamente artificiais cobrindo um ponto com muitos arremessos', 'Macaca / Pescador de mamaco', 'Enroscar isca artificial nos galhos de árvores na margem'],
              ['Bitelo / Bruto / Marruco', 'Peixe de grande porte, forte e brigador', 'Mamando a isca', 'Peixe dando apenas beliscões leves sem morder firme'],
              ['Cabeleira (Backlash)', 'Emaranhado de linha formado no carretel da carretilha no arremesso', 'Matadeira / Matar a charada', 'A isca e a combinação exata de cor e cadência que resolvem o dia'],
              ['Calça branca', 'Iniciante, novato sem experiência', 'Mucureiro', 'Termo pejorativo para quem abate e leva tudo sem critério esportivo'],
              ['Cantar frição / Tomar linha', 'Som agudo do drag cedendo linha em alta velocidade na arrancada', 'Panela / Fervura', 'Cardume de predadores atacando peixinhos na superfície sob mergulhos de aves'],
              ['Catimba / Catimbinha', 'Trabalhar a isca bem devagar, quase parada, provocando peixe manhoso', 'Pindocar', 'Trabalhar a isca rente ao fundo com pequenas puxadas verticais seguidas de queda'],
              ['Controle de polegar', 'Frear suavemente o carretel com o polegar antes de a isca tocar a água', 'Rebojo', 'Ondulação ou arrasto visível na superfície quando um peixe manobra ou ataca logo abaixo'],
              ['Embodocar', 'Peixe dobrar fortemente a vara sob tensão', 'Repiquete', 'Subida brusca do nível do rio (Amazônia) durante a seca por chuvas nas cabeceiras'],
              ['Encachorrar', 'Manter um peixe fisgado dentro d\'água para segurar o cardume curioso próximo ao barco', 'Sancocho', 'Tensionar a isca natural cedo demais no ataque do marlin, recolhendo só a cabeça'],
              ['Encharutar', 'Predador abocanhar e acomodar a isca inteira dentro da boca', 'Sapateiro / Argolado / Bater fofo', 'Voltar sem pegar peixe (pegar o 1º chama-se "tirar o dedo")'],
              ['Estofa / Reponto', 'Intervalo breve de água parada na virada entre maré enchente e vazante', 'Tralha / Trick / Zarar / Zóio de lula', 'Equipamento; peixe pequeno; trabalhar em "Z"; colega que arremessa sobre o seu ponto'],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig07DeckEtiquette,
          alt: 'Aquarela editorial dos itens de etiqueta a bordo no convés',
          tag: 'FIGURA 9.4 · CÓDIGO DE CONVÉS E SEGURANÇA',
          caption:
            'Postura silenciosa de convés: varas sempre nos suportes, respeito aos setores de arremesso e zero descarte de linha no mar.',
        },
      },
      {
        id: 'cap09-sec6',
        heading: 'Da Teoria ao Comando das Águas',
        body: [
          'Ao longo destes nove capítulos, você atravessou a escada inteira do conhecimento pesqueiro sem pular um único degrau: aprendeu a enxergar pelos olhos e neuromastos do peixe; leu a termoclina, as valas, o talude e o sonar CHIRP; desmontou mitos de marketing e de barômetro com matemática e hidrostática; uniu carbono, engrenagens, PVDF, escala PE e nós em um único sistema mecânico; dominou do arremesso de frog no brejo ao bait-and-switch além do corte; blindou sua conduta na ciência do pesque-e-solte e na legislação brasileira de 2026; e vestiu a postura impecável de quem honra as regras da IGFA, o protocolo de bandeiras e o respeito silencioso do cais. Você não é mais um "calça branca" repetindo palpites de loja: é um leitor das águas preparado para sustentar qualquer conversa e tomar decisões de comandante — da beira do barranco à popa de um iate clube.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap09-q1',
        chapterId: 'cap-09',
        question:
          'Qual é a ordem hierárquica oficial do TOPO para a BASE ao hastear bandeiras de captura na adriça do tangão de boreste?',
        options: [
          '1º Tubarão → 2º Atum → 3º Dourado → 4º Sailfish → 5º Marlin Azul.',
          '1º Marlin Azul → 2º Marlin Branco/Spearfish → 3º Peixe-Vela (Sailfish) → Flâmula T → 4º/5º Dourado-do-Mar/Wahoo → 6º Atuns → 7º Tubarão (invertidas nas solturas e baixadas até 12h do dia seguinte).',
          'Ordem alfabética no tangão de bombordo.',
          '1º Atum → 2º Dourado → 3º Marlin Azul, mantendo hasteadas por uma semana.',
        ],
        correctIndex: 1,
        explanation:
          'No tangão de boreste os peixes de bico ocupam sempre o topo (Azul, Branco, Vela), seguidos dos pelágicos de carne e do tubarão na base, baixando tudo até o meio-dia seguinte.',
      },
      {
        id: 'cap09-q2',
        chapterId: 'cap-09',
        question:
          'Em uma classe IGFA de água salgada de 50 lb, o pescador montou 4,0 metros de Linha Dupla e 9,0 metros de Líder. Por que a captura foi desclassificada na auditoria?',
        options: [
          'Porque cada trecho individual passou de 10 metros.',
          'Porque acima de 20 lb a soma combinada (Linha Dupla + Líder) tem teto de 12,19 m (40 ft), e 4,0 m + 9,0 m = 13,0 m excedeu em 81 cm o limite.',
          'Porque o backing de multifilamento desclassifica qualquer top shot desde 2017.',
          'Porque na classe 50 lb o teto combinado é de 3,04 m.',
        ],
        correctIndex: 1,
        explanation:
          'Acima de 20 lb no mar, aplica-se a regra de compensação: máx. 9,14 m individual, mas soma máxima combinada de 12,19 m (40 ft).',
      },
      {
        id: 'cap09-q3',
        chapterId: 'cap-09',
        question:
          'Qual é o protocolo correto de cinco etapas na manutenção pós-mar e por que o WD-40 tradicional é proibido?',
        options: [
          'Abrir todo o drag, lavar com mangueira de alta pressão e encher de WD-40.',
          'Fechar o drag antes de molhar, enxaguar com névoa suave, secar à sombra com microfibra, soltar totalmente o drag para guardar e lubrificar com critério; o WD-40 age como solvente lavando a graxa original e o óleo dos rolamentos.',
          'Mergulhar a carretilha em balde quente e aplicar óleo comum em rolamentos MagSealed.',
          'Guardar úmida dentro da capa fechada com o drag no máximo.',
        ],
        correctIndex: 1,
        explanation:
          'Fechar o drag protege os discos na lavagem, soltá-lo preserva as arruelas na guarda e evitar solventes/WD-40 protege a graxa interna.',
      },
      {
        id: 'cap09-q4',
        chapterId: 'cap-09',
        question:
          'Quais são os três Recordes Mundiais All-Tackle da IGFA conquistados em águas brasileiras destacados no capítulo?',
        options: [
          'Atum-Azul de 500 kg, Tarpon de 130 kg e Tucunaré de 20 kg.',
          'Marlin Azul do Atlântico de 636 kg (Paulo Amorim, 1992, Vitória-ES), Marlin Branco de 82,5 kg (Evandro Coser, 1979, Vitória-ES) e Namorado de 20,2 kg (Eduardo Baumeier, 1998, RJ).',
          'Espadarte de 400 kg, Wahoo de 90 kg e Piraíba de 250 kg.',
          'Robalo-Flecha de 30 kg, Garoupa de 60 kg e Dourado de 35 kg.',
        ],
        correctIndex: 1,
        explanation:
          'O Brasil detém três marcos lendários All-Tackle na IGFA: o Marlin Azul de 636 kg (1.402 lb 2 oz), o Marlin Branco de 82,5 kg (181 lb 14 oz) e o Namorado de 20,2 kg (44 lb 8 oz).',
      },
    ],
  },
];
