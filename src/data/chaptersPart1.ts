import type { CourseChapter } from './courseTypes';
import { PLATES } from './coursePlates';

export const CHAPTERS_PART_1: CourseChapter[] = [
  {
    id: 'cap-01',
    number: '01',
    shortTitle: 'A Máquina Biológica do Peixe',
    title: 'A Máquina Biológica do Peixe — Sentidos, Metabolismo e Estratégias de Caça',
    subtitle: 'Trilha 1 · Fundamentos Universais · Visão O–H, linha lateral, quimiorrecepção, fator térmico Q₁₀ e biologia reprodutiva',
    summary:
      'Antes de comprar sua primeira vara ou aprender o primeiro nó, você precisa entrar na cabeça — e no corpo — do seu adversário. Quem não conhece a fisiologia sensorial e metabólica do peixe pesca no escuro, guiado por slogans de embalagem.',
    readingMinutes: 18,
    plateImage: PLATES.fig03LightDepth,
    plateCaption:
      'Prancha 01 · Filtragem espectral pelas ligações O–H da molécula de água e especialização sensorial subaquática.',
    interactiveToolsLabel: 'Simulador de Visão Subaquática, Linha Lateral e Metabolismo Q₁₀',
    learningObjectives: [
      'Compreender a absorção seletiva das ligações O–H da água (mínimo próximo a 420 nm) e o apagamento cromático por profundidade.',
      'Diferenciar neuromastos superficiais de neuromastos de canal, otólitos, Aparelho de Weber e roseta olfatória (10⁻⁷ a 10⁻⁸ M).',
      'Relacionar ectotermia (Q₁₀ de 1,8 a 2,4), musculatura branca (S-start/C-start) vs. vermelha e endotermia regional/craniana.',
      'Compreender o hermafroditismo protândrico (robalos) e protogínico (garoupa-verdadeira) e o cuidado parental biparental.',
    ],
    studyKeyPoints: [
      'Ligações O–H da água convertem vermelho em calor ~100× mais intensamente que azul: vermelho apaga entre 4,5 e 6 m.',
      'Neuromastos de canal filtram a correnteza constante em rios e costões; Aparelho de Weber estende a audição acima de 2.000 Hz.',
      'Roseta olfatória e botões gustativos extraorais detectam L-aminoácidos (L-alanina, L-arginina, L-serina) entre 10⁻⁷ e 10⁻⁸ M.',
      'Robalos são protândricos (maiores são fêmeas matrizes); garoupa-verdadeira é protogínica (maiores são machos dominantes).',
    ],
    curiosities: [
      {
        title: 'Endotermia Craniana no Espadarte e nos Marlins',
        text: 'Marlins, peixes-vela, agulhões e espadartes evoluíram um tecido termogênico derivado do músculo reto superior do olho que aquece cérebro e retina: telemetria acústica de Carey (1981) registrou espadartes atravessando variações de até 19 °C em duas horas sem perder resolução temporal visual.',
      },
      {
        title: 'Fecundidade Exponencial das Matrizes',
        text: 'Em estudo com 636 robalos-peva (C. parallelus) no Paraná, confirmou-se que os maiores exemplares eram fêmeas cuja fecundidade saltava exponencialmente de cerca de 9,7 mil para 1,14 milhão de ovócitos.',
      },
    ],
    chapterSummary: [
      'O peixe é uma máquina biológica precisa, governada por óptica molecular, hidrodinâmica sensorial, química de aminoácidos e termodinâmica metabólica.',
      'Quedas térmicas derrubam a taxa metabólica ectotérmica (Q₁₀), exigindo iscas de meia-água com pausas longas e baixo gasto calórico.',
      'Retirar exemplares gigantes de espécies hermafroditas sequenciais ou remover casais guardiões do ninho compromete populações inteiras.',
    ],
    activeRecall: [
      {
        question:
          'Por que a explicação popular de que "o vermelho some primeiro na água porque tem fótons menos energéticos" está fisicamente incorreta, e qual é o verdadeiro mecanismo envolvido?',
        hint: 'Embora fótons azuis carreguem mais energia por fóton do que os vermelhos, o desaparecimento do vermelho não ocorre por "fraqueza energética": as vibrações das ligações O–H da molécula de água absorvem diretamente comprimentos de onda longos (vermelho e infravermelho próximo), convertendo-os em calor cerca de cem vezes mais intensamente do que absorvem o azul (~420 nm).',
      },
      {
        question:
          'Se você enfrenta um peixe de fundo em água barrenta (como um pintado) versus um predador pelágico em água azul (como um marlin-azul), quais órgãos sensoriais predominam em cada caso e como isso altera sua estratégia?',
        hint: 'No pintado (ostariofísio em água turva), predominam a quimiorrecepção (roseta olfatória + botões gustativos nos barbilhões para L-alanina/L-arginina), linha lateral e Aparelho de Weber para sons graves — exigindo iscas naturais frescas/sanguíneas na rodada ou espera. No marlin-azul em água limpa, predomina a visão de alta resolução temporal (aquecida por endotermia craniana) aliada ao ouvido/linha lateral — exigindo corrico rápido (6–9+ nós) e estímulo visual na esteira.',
      },
      {
        question:
          'Por que abater um robalo-flecha gigante e uma garoupa-verdadeira gigante causa impactos opostos no sexo da população, mas igualmente severos para a reprodução de cada espécie?',
        hint: 'Os robalos (Centropomus) apresentam hermafroditismo protândrico (nascem machos e os maiores exemplares tornam-se fêmeas altamente fecundas), enquanto a garoupa-verdadeira (Epinephelus marginatus) é hermafrodita protogínica (matura como fêmea e só vira macho dominante em grande porte). Abater gigantes elimina exatamente a fração reprodutiva mais rara de cada estoque.',
      },
    ],
    sections: [
      {
        id: 'cap01-sec1',
        heading: 'O Homem das Quarenta Iscas Vermelhas',
        body: [
          'Em uma laje costeira a dezoito metros de profundidade no litoral fluminense, um iniciante bem equipado abre duas caixas de metal jigs que custaram o preço de um motor elétrico e passa duas horas alternando entre tons de vermelho-sangue, laranja-fogo e rosa-choque. A cada descida sem toque, culpa o azar ou a maré. Enquanto isso, a três metros de distância no mesmo convés, um marinheiro experiente amarra um jig azul-prateado com barriga fosforescente e engata três olhetes seguidos. O novato olhou a cor da isca sob a luz branca do sol no convés e presumiu que o peixe a enxergava da mesma maneira lá embaixo. E pior: quando ouviu na loja que "o vermelho some primeiro porque tem menos energia", decorou uma explicação fisicamente invertida. Antes de comprar sua primeira vara ou aprender o primeiro nó, você precisa entrar na cabeça — e no corpo — do seu adversário. Quem não conhece a fisiologia sensorial e metabólica do peixe pesca no escuro, guiado por slogans de embalagem.',
        ],
      },
      {
        id: 'cap01-sec2',
        heading: 'Como o Peixe Enxerga, Sente, Cheira e Queima Energia',
        body: [
          'A vida sob a superfície obedece às leis de um meio muito mais denso que o ar. Sem a interface ar-córnea que ajuda mamíferos terrestres a focalizar imagens, o olho do peixe possui acuidade visual reduzida em cerca de 80% em comparação aos animais terrestres, mas compensa essa limitação com bastonetes muito sensíveis para baixa luminosidade e células cone adaptadas ao seu ambiente — incluindo, em diversas espécies, sensibilidade direta à radiação ultravioleta (UV). Quando a luz solar penetra a água, ela não perde cores por "fraqueza energética" dos fótons vermelhos; na verdade, fótons azuis carregam mais energia por fóton do que os vermelhos. O verdadeiro mecanismo é molecular: as vibrações das ligações O–H da molécula de água absorvem diretamente os comprimentos de onda longos (vermelho e infravermelho próximo), convertendo-os em calor cerca de cem vezes mais intensamente do que absorvem o azul, cujo mínimo de absorção situa-se próximo a 420 nm. Em águas limpas, essa filtragem dita uma lei óptica invariável: o vermelho apaga-se primeiro entre 4,5 e 6 m (15 a 20 pés), assumindo tom cinza-escuro ou preto; laranja e amarelo desaparecem entre 9 e 14 m (30 a 45 pés); o verde resiste até 20 a 24 m (65 a 80 pés); e somente o azul e o violeta penetram além dos 30 m (100+ pés). Em represas barrentas ou rios carregados de sedimentos, partículas em suspensão dispersam a luz e comprimem todo esse filtro para poucos palmos.',
          'Quando a visibilidade encurta, entra em ação o sistema octavolateral, uma obra-prima de engenharia biológica composta pela linha lateral e pelo ouvido interno. A linha lateral funciona como um "tato à distância": é uma rede de mecanorreceptores chamados neuromastos, cujos cílios projetam-se para dentro de uma cúpula gelatinosa capaz de traduzir microdeslocamentos de partículas de água em impulsos elétricos. Há aqui uma especialização ecológica decisiva para quem escolhe iscas: neuromastos superficiais (expostos na pele) predominam em peixes de água parada e registram a velocidade de fluxos suaves, mas perdem capacidade de discriminação sob fluxo unidirecional contínuo; já os neuromastos de canal (alojados em túneis subdérmicos cheios de muco) filtram a correnteza constante, permitindo que predadores de rio e costão detectem o pulso abrupto de uma presa mesmo no meio da espuma. Para sons propagados à distância, o peixe utiliza o ouvido interno (otólitos), que privilegia frequências baixas — de dezenas de hertz até cerca de 500 a 1.500 Hz nos peixes generalistas (muitos sem especialização não ouvem bem acima de 800 Hz) — porque ondas graves sofrem mínima atenuação na água. Contudo, os peixes ostariofísios (grupo que abrange bagres e caraciformes de água doce, como os nossos grandes bagres de couro, pacus, tambaquis e dourados) evoluíram o Aparelho de Weber, uma cadeia de ossículos ligando a bexiga natatória ao ouvido interno que traduz pressão sonora em deslocamento e estende a audição para acima de 2.000 Hz.',
          'Completando a tríade sensorial está a quimiorrecepção, operada inteiramente em meio aquoso por substâncias solúveis em água (não voláteis como no ar). Na cavidade nasal, o epitélio dobra-se em lamelas formando a roseta olfatória, cujos receptores respondem com extrema agudeza a aminoácidos simples dissolvidos de presas feridas — em particular isômeros-L como L-alanina, L-arginina e L-serina — com limiares eletrofisiológicos estimados entre 10⁻⁷ e 10⁻⁸ M em estudos com bagres e espáridos (pargos/sargos). Nos bagres, os barbilhões e até as nadadeiras são revestidos por botões gustativos extraorais, transformando o peixe inteiro em um sensor químico capaz de rastrear rastros dissolvidos no breu de poços profundos.',
          'Para além dos sentidos, a fisiologia muscular e térmica explica como cada peixe ataca e por que alguns morrem após brigas mal conduzidas. Quase todos os peixes são ectotérmicos: sua taxa metabólica de repouso sobe exponencialmente com a temperatura da água (regida pelo fator térmico Q₁₀, que frequentemente oscila perto de 1,8 a 2,4 em faixas moderadas de aquecimento, fazendo um peixe tropical típico a 30 °C consumir aproximadamente seis vezes mais oxigênio em repouso do que um peixe polar a 0 °C). Quando a água esfria abruptamente, a atividade enzimática e a demanda energética caem; quando esquenta além do ótimo térmico, a demanda por oxigênio dispara exatamente enquanto a solubilidade do gás diminui, empurrando o peixe para o limite aeróbico e para o metabolismo anaeróbico.',
          'Na arquitetura locomotora, dois tipos de fibra dividem o combate: a musculatura branca anaeróbica, que gera explosões violentas de curta duração — como os botes de emboscada em S-start ou respostas rápidas de fuga em C-start, capazes de alcançar acelerações de até 120 m/s² em escapes de predadores alongados como o lúcio (Harper & Blake, 1991) — à custa de rápido acúmulo de lactato sanguíneo e acidose muscular; e a musculatura vermelha aeróbica, rica em oxigênio, responsável pela natação contínua de cruzeiro. No topo da evolução oceânica, atuns e tubarões lamnídeos desenvolveram endotermia regional, deslocando o músculo vermelho para o núcleo interno do corpo e retendo calor metabólico por meio de trocadores vasculares contracorrente (retia mirabilia). Já marlins, peixes-vela, agulhões e espadartes evoluíram a endotermia craniana: um tecido termogênico derivado do músculo reto superior do olho, denso em mitocôndrias, aquece exclusivamente o cérebro e a retina (protegendo o sistema nervoso central de resfriamentos súbitos — telemetria acústica de Carey, 1981, registrou espadartes atravessando variações de até 19 °C em duas horas), elevando a frequência de fusão da retina (resolução temporal) para rastrear presas velocíssimas na escuridão fria. Suas próprias "espadas" (rostros) refletem biomecânicas distintas: ensaios de carregamento estrutural mostram que o rostro achatado do espadarte sofre menor estresse e arrasto em golpes laterais cortantes, ao passo que o rostro denso e mineralizado do marlin-azul suporta cargas muito maiores em múltiplas direções para atordoar presas.',
          'Por fim, nenhuma formação moderna dispensa a biologia reprodutiva, pois ela revela por que abater grandes troféus destrói populações inteiras. No litoral brasileiro, os robalos (Centropomus) caracterizam-se classicamente no gênero (com documentação consolidada no robalo-flecha, C. undecimalis) pelo hermafroditismo protândrico: iniciam a vida como machos e invertem o sexo para fêmeas ao atingirem grande porte — embora um estudo com 636 robalos-peva (C. parallelus) no Paraná não tenha registrado gônadas transicionais diretas na amostra, confirmou que os maiores exemplares eram fêmeas cuja fecundidade saltava exponencialmente de cerca de 9,7 mil para 1,14 milhão de ovócitos. A garoupa-verdadeira (Epinephelus marginatus) opera no espelho exato: é hermafrodita protogínica, maturando primeiro como fêmea e transformando-se em macho dominante somente em grande tamanho. Retirar exemplares gigantes de qualquer um desses dois grupos elimina justamente a fração mais rara e reprodutivamente indispensável do estoque. Em água doce, o dourado (Salminus brasiliensis) depende de longas migrações reprodutivas em correntezas desimpedidas na piracema, enquanto casais de tucunaré guardam ovos e alevinos por semanas — pesquisas sobre pesque-e-solte de guardiões de ninho (documentadas classicamente em black bass por Philipp et al., 1997, e Cooke et al., 2000, além de estudos sobre cuidado parental em Cichla) mostram que remover os pais expõe a ninhada à predação imediata e pode provocar o abandono definitivo do ninho.',
        ],
        chartId: 'cap01-spectral-sensory',
        tables: [
          {
            caption: 'Arquétipos Biológicos, Motores Sensoriais e Consequência Direta na Água',
            headers: [
              'Arquétipo Biológico',
              'Exemplos Brasileiros',
              'Motor Sensorial Dominante',
              'Estratégia de Ataque e Fisiologia',
              'Consequência Direta Para o Pescador',
            ],
            rows: [
              [
                'Emboscador de Cobertura',
                'Traíra, Garoupa, Badejo',
                'Visão curta + linha lateral (neuromastos superficiais/canal)',
                'Explosão anaeróbica curta (S-start) a partir de toca ou mato; fadiga rápida fora da toca',
                'Trabalhos pausados rente à estrutura; pressão máxima imediata na garoupa para impedir entocar',
              ],
              [
                'Perseguidor Territorial',
                'Tucunaré (Cichla spp.)',
                'Visão aguda diurna + vibração de superfície',
                'Defesa feroz de território e cuidado parental biparental; ataca invasores sem fome',
                'Iscas barulhentas de superfície (hélice, popper) geram reação; nunca remover ambos os pais do ninho',
              ],
              [
                'Velocista Pelágico',
                'Marlin, Wahoo, Anchova, Olho-de-Boi, Atum',
                'Visão de alta resolução temporal (olho aquecido em bicos/atuns) + ouvido',
                'Natação aeróbica contínua (ventilação ram-jet em marlins), endotermia regional/craniana',
                'Corrico rápido (6–16 nós) ou recolhimento veloz; reanimação obrigatória sempre avançando o barco',
              ],
              [
                'Rastreador de Fundo / Químico',
                'Pintado, Pirarara, Piraíba, Corvina',
                'Olfato (roseta olfatória) + botões gustativos nos barbilhões + Aparelho de Weber',
                'Caça noturna ou em águas turvas guiada por aminoácidos (L-alanina/L-arginina) e sons graves',
                'Iscas naturais frescas/sanguíneas na rodada ou espera; alta demanda de O₂ exige soltura na água (piraíba)',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig03LightDepth,
          alt: 'Prancha em aquarela da absorção das cores pela profundidade na água',
          tag: 'FIGURA 1.1 · ÓPTICA SUBAQUÁTICA',
          caption:
            'Filtragem espectral em águas limpas: o vermelho apaga-se entre 4,5 e 6 m, laranja e amarelo entre 9 e 14 m, o verde resiste até 20–24 m e apenas azul e violeta penetram além dos 30 m.',
        },
      },
      {
        id: 'cap01-sec3',
        heading: 'Traduzindo Fisiologia em Decisão na Água',
        body: [
          'Imagine chegar a uma represa em uma manhã clara após uma frente fria. A água baixou de 26 °C para 19 °C. Um pescador guiado por hábito arremessa uma isca de hélice em velocidade máxima, imitando o verão. Nada acontece. Você, agora equipado com a fisiologia do Capítulo 1, faz a leitura causal em segundos: o tucunaré é ectotérmico; a queda térmica derrubou sua taxa metabólica e seu apetite por perseguições dispendiosas. Além disso, a água está limpa e o peixe provavelmente desceu para uma camada mais estável. Em vez de insistir em estouros na película, você troca para uma isca de meia-água que paire imóvel diante do campo visual dele com pausas longas, apelando ao instinto de oportunidade de baixo gasto calórico. O mesmo raciocínio governa a escolha entre água clara e turva: no estuário limpo, onde os cones visuais do robalo examinam cada detalhe, naturalidade e discrição mandam; na água barrenta pós-chuva, onde a luz se apaga em poucos palmos, você transfere a comunicação para a linha lateral e para o olfato, apostando em silhueta de alto contraste, chocalhos internos e isca natural fresca.',
        ],
      },
      {
        id: 'cap01-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O primeiro erro clássico é julgar a cor da isca fora d\'água sem descontar a profundidade e a turbidez, acumulando dezenas de variações de vermelho para pescar em lajes de vinte metros onde todas parecerão igualmente cinzentas. O segundo erro, grave tanto biológica quanto eticamente, é insistir em pescar sobre o ninho ("boiada") de tucunarés capturando o casal inteiro em sequência: mesmo que ambos sejam soltos depois de fotos demoradas, a ninhada desprotegida fica vulnerável à predação imediata. O terceiro deslize é subestimar o acúmulo de lactato em águas quentes: prolongar artificialmente a briga de um grande peixe com equipamento frágil demais em temperaturas elevadas (quando a solubilidade do oxigênio cai para cerca de 7,3 mg/L a 32 °C) leva à exaustão anaeróbica severa e aumenta o risco de mortalidade tardia mesmo quando o animal parece nadar embora com vigor.',
        ],
        inlineFigure: {
          src: PLATES.fig05ReviveForward,
          alt: 'Ilustração em aquarela de apoio horizontal com mãos molhadas e oxigenação frontal',
          tag: 'FIGURA 1.2 · FISIOLOGIA E OXIGENAÇÃO',
          caption:
            'Combates curtos em águas quentes e reanimação sempre a favor do fluxo branquial reduzem a acidose láctica pós-captura.',
        },
      },
      {
        id: 'cap01-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Você acaba de desmontar a ilusão de que o peixe é um alvo misterioso movido por sorte. Ele é uma máquina biológica precisa, governada por óptica molecular, hidrodinâmica sensorial, química de aminoácidos e termodinâmica metabólica. Agora que você sabe como o peixe funciona por dentro, a pergunta seguinte impõe-se com naturalidade: onde exatamente, em um rio imenso, em uma represa profunda ou no oceano aberto, essas exigências fisiológicas o obrigam a morar hoje? É o que vamos decifrar no Capítulo 2.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap01-q1',
        chapterId: 'cap-01',
        question:
          'Em água azul limpa a 20 metros de profundidade, como uma isca artificial pintada de vermelho-sangue é percebida visualmente pelo predador e por quê?',
        options: [
          'Brilha em vermelho intenso porque o sal marinho amplifica ondas longas.',
          'Aparece como silhueta cinza-escura/preta, pois as ligações O–H da água absorvem o vermelho já nos primeiros 4,5 a 6 metros.',
          'Fica totalmente transparente, igualando o índice de refração da água.',
          'Muda para amarelo fluorescente pela refração da termoclina.',
        ],
        correctIndex: 1,
        explanation:
          'As vibrações das ligações O–H da molécula de água convertem comprimentos longos em calor cerca de 100 vezes mais intensamente que o azul: abaixo de 6 metros o vermelho assume tom cinza-escuro ou preto.',
      },
      {
        id: 'cap01-q2',
        chapterId: 'cap-01',
        question:
          'Uma frente fria derruba a temperatura de uma represa de 26 °C para 19 °C. Pela fisiologia ectotérmica (Q₁₀), qual o ajuste técnico correto?',
        options: [
          'Aumentar ao máximo a velocidade das iscas de hélice na superfície imitando o verão.',
          'Usar apenas iscas vermelhas sem pausa ao meio-dia.',
          'Trocar para isca de meia-água que paire imóvel no campo visual do peixe com pausas longas, apelando ao baixo gasto calórico.',
          'Desistir, pois ectotérmicos param de respirar abaixo de 20 °C.',
        ],
        correctIndex: 2,
        explanation:
          'A queda térmica derruba a taxa metabólica ectotérmica e o apetite por perseguições dispendiosas, pedindo apresentações lentas e pausadas.',
      },
      {
        id: 'cap01-q3',
        chapterId: 'cap-01',
        question:
          'Por que abater o maior robalo-flecha e a maior garoupa-verdadeira do dia causa estrago desproporcional à reprodução de ambas as espécies?',
        options: [
          'Porque ambos são estéreis quando pequenos e só desovam uma vez aos 20 anos.',
          'Porque o robalo é protândrico (gigantes são as fêmeas matrizes) e a garoupa-verdadeira é protogínica (gigantes são os machos dominantes).',
          'Porque ambos são fisóstomos incapazes de viver em cardume.',
          'Porque somente indivíduos acima de 75 cm possuem linha lateral ativa.',
        ],
        correctIndex: 1,
        explanation:
          'No hermafroditismo sequencial, retirar os gigantes elimina justamente a fração sexual terminal mais rara e reprodutivamente indispensável do estoque.',
      },
      {
        id: 'cap01-q4',
        chapterId: 'cap-01',
        question:
          'Em rio barrento pós-chuva onde a luz se apaga em poucos palmos, quais canais sensoriais assumem o comando na captura de bagres e caraciformes?',
        options: [
          'Pintura realista translúcida (ghost) sem vibração nem odor.',
          'Linha lateral (neuromastos), Aparelho de Weber (sons graves/chocalhos) e quimiorrecepção de aminoácidos por iscas naturais frescas.',
          'Líder de fluorocarbono fino para invisibilidade óptica a 30 metros.',
          'Recolhimento ultrarrápido na flor d’água sob sol a pino.',
        ],
        correctIndex: 1,
        explanation:
          'Sem visibilidade óptica, a comunicação transfere-se para a linha lateral, o Aparelho de Weber e a roseta olfatória / botões gustativos.',
      },
    ],
  },
  {
    id: 'cap-02',
    number: '02',
    shortTitle: 'A Leitura das Águas',
    title: 'A Leitura das Águas — Limnologia, Oceanografia, Mitos e Eletrônica de Caça',
    subtitle: 'Trilha 1 · Fundamentos Universais · Termoclina, rios amazônicos, praias, marés, ressurgência, CHIRP/Omni e VHF',
    summary:
      'Água aberta e sem estrutura raramente produz — os peixes concentram-se nos corredores precisos onde abrigo, conforto térmico, oxigênio dissolvido e trânsito de presas se cruzam.',
    readingMinutes: 20,
    plateImage: PLATES.coverCap03,
    plateCaption:
      'Prancha 02 · Estratificação térmica, topografia costeira, sinais de aves marinhas e eletrônica de convés.',
    interactiveToolsLabel: 'Simulador de Coluna d’Água, Termoclina, Aves e Eletrônica Embarcada',
    learningObjectives: [
      'Diagnosticar epilímnio, termoclina, hipolímnio anóxico e inversão térmica (turnover) em represas.',
      'Ler bordas de correnteza em rios, águas pretas/brancas/claras, repiquete amazônico, bancos, valas e sangradouros de praia.',
      'Refutar com hidrostática e estatística os mitos da pressão barométrica na bexiga natatória, da tabela solunar isolada e da voz humana.',
      'Integrar leitura de aves (trinta-réis, atobás, fragatas), balseiros, Chartplotter, CHIRP, Sonar Omni, Radar Bird Mode e VHF.',
    ],
    studyKeyPoints: [
      'A saturação de O₂ cai de ~8,8 mg/L (20 °C) para ~7,3 mg/L (32 °C); no verão os predadores estacionam logo acima da termoclina.',
      'Hidrostática: 1 m de água = 0,1 atm em segundos; 0,09 inHg no barômetro equivale a meros 3 cm de coluna d’água.',
      'Aves oceânicas: trinta-réis mergulha raso (~1 m), atobá despenca até 20 m e fragata acompanha peixes-voadores sobre dourados/marlins.',
      'VHF no Brasil: licença MMSI Anatel (DSC Canal 70), Canal 16 socorro/chamada, Canais 68/69 clubes, Canal 72 pesca, modo U.',
    ],
    curiosities: [
      {
        title: 'A Ressurgência Gelada de Cabo Frio',
        text: 'Entre a primavera e o verão, os ventos de Nordeste empurram a água quente superficial para mar aberto e fazem aflorar águas profundas geladas (chegando a 14 °C) ricas em nutrientes, sustentando cardumes desde namorados e anchovas perto da costa até marlins no talude.',
      },
      {
        title: 'Horário do Dia vs. Tabela Solunar',
        text: 'Em levantamento citado pela revista In-Fisherman com black bass, a captura média de 0,85 peixe/hora subiu para 1,14/hora ao amanhecer e quase dobrou para 1,62/hora ao entardecer — superando com folga os efeitos modestos (5% a 10%) das tabelas solunares.',
      },
    ],
    chapterSummary: [
      'No verão, predadores evitam o hipolímnio sem oxigênio e posicionam-se na borda da termoclina; em rios, economizam energia na costura entre rápido e remanso.',
      'O peixe marinho come com água em movimento (duas horas antes e depois das viradas), caindo ao mínimo na estofa/reponto.',
      'O sonar CHIRP convencional mostra o histórico do que já passou sob a popa, enquanto o Sonar Omnidirecional varre 360° ao redor do casco.',
    ],
    activeRecall: [
      {
        question:
          'Por que uma variação de 1 metro de profundidade na água desacredita o mito de que quedas barométricas "incham a bexiga natatória" do peixe, e o que realmente explica a mudança de comportamento em frentes frias?',
        hint: 'Basta o peixe subir ou descer 1 metro para experimentar 0,1 atm de variação em segundos — mais do que qualquer tempestade meteorológica comum (0,09 inHg equivale a meros 3 cm de coluna d’água), e a bexiga regula gás lentamente via rete mirabile. A pesca muda nas frentes frias pelo pacote ambiental acoplado: queda de luminosidade, vento oxigenando a água, chuva e variação térmica metabólica.',
      },
      {
        question:
          'Você vai fazer slow pitch jigging em um parcel a 70 m de profundidade no litoral. Prefere uma maré de sizígia ou de quadratura? Por quê?',
        hint: 'Maré de quadratura (quartos Crescente e Minguante), pois apresenta menor amplitude e correntes mais mansas, facilitando manter a linha fina vertical sobre o parcel profundo (embora "maré morta" não garanta ausência de ondas).',
      },
      {
        question:
          'Ao avistar atobás mergulhando em queda livre versus fragatas planando baixo sobre o mar azul, que diferença prática de cenário submarino cada ave denuncia?',
        hint: 'Atobás (Sula spp.) mergulham de grande altura atingindo até 20 metros, denunciando grande volume de presas na coluna d’água; já as fragatas (Fregata magnificens) não mergulham, acompanhando em voo rasante peixes-voadores em fuga — sinal clássico de dourados-do-mar ou peixes de bico logo abaixo.',
      },
    ],
    sections: [
      {
        id: 'cap02-sec1',
        heading: 'O Deserto de Água Aberta e o Mito da Bexiga Inchada',
        body: [
          'Em qualquer cais ou pousada de pesca, basta o vento virar para o quadrante sul e o céu encobrir para alguém sentenciar com ar professoral: "Pode guardar a tralha, a pressão barométrica caiu e inchou a bexiga natatória dos peixes; hoje ninguém pega nada." No barco ao lado, outro novato passa seis horas arremessando no meio de um lago aberto e uniforme, distante de qualquer galhada ou desnível, convencido de que peixe "fica nadando em todo lugar". Ambos cometem a mesma falha de base: substituem a leitura física do ambiente por folclore. A regra número um dos grandes guias e comandantes é impiedosa: água aberta e sem estrutura raramente produz — os peixes concentram-se nos corredores precisos onde abrigo, conforto térmico, oxigênio dissolvido e trânsito de presas se cruzam.',
        ],
      },
      {
        id: 'cap02-sec2',
        heading: 'Limnologia, Relevo Costeiro, Oceanografia e o Tribunal dos Mitos',
        body: [
          'Em lagos e represas profundas durante os meses quentes, a física da densidade da água desenha uma fronteira invisível chamada estratificação térmica. Como a água aquecida pelo sol é menos densa, a coluna separa-se em três estratos sobrepostos: o epilímnio (camada superficial quente, misturada pelo vento e bem oxigenada), a termoclina ou metalímnio (faixa delgada onde a temperatura despenca abruptamente) e o hipolímnio (camada profunda, fria, densa e isolada da luz e do ar, na qual a decomposição de matéria orgânica no lodo esgota o oxigênio dissolvido). A física dos gases agrava o aperto no verão: enquanto a água saturada comporta no máximo cerca de 8,8 mg/L de oxigênio dissolvido (O₂) a 20 °C, esse teto cai para cerca de 7,3 mg/L a 32 °C — exatamente quando o metabolismo ectotérmico do peixe exige mais oxigênio. Abaixo de 4 mg/L (espécies de água quente) a 5 mg/L (água fria), o peixe entra em risco respiratório, com o nível mínimo ocorrendo pouco antes do amanhecer porque plantas e algas respiram O₂ durante a noite. Resultado prático: no verão, os predadores evitam o fundo anóxico do hipolímnio e estacionam na zona de conforto térmico e respiratório logo acima ou na borda da termoclina. Quando uma tempestade forte ou frente fria súbita resfria a superfície, a água superior fica densa, afunda e provoca a inversão térmica (turnover), misturando água profunda pobre em oxigênio e matéria em decomposição por toda a coluna e derrubando drasticamente a atividade dos peixes.',
          'Nos rios de água corrente, o mapa obedece à economia de energia. Ao contrário do equívoco clássico de iniciantes, dourados, cachorras e matrinxãs não desperdiçam calorias lutando o dia inteiro no centro da corredeira mais forte: eles posicionam-se na borda da correnteza — atrás de grandes pedras (remansos), no limite entre água rápida e remanso, em saídas de poços e em bocas de afluentes — economizando energia enquanto emboscam peixes menores que perdem o controle na turbulência. Na bacia amazônica, a leitura inclui os três grandes tipos de rio: águas pretas (como o Rio Negro, quentes, ácidas, cor de chá, com baixa incidência de mosquitos e casa do tucunaré-açu), águas brancas/barrentas (como o Solimões, mais frias, densas e carregadas de sedimentos minerais, ricas em tambaquis e pirararas) e águas claras (como o Tapajós e o Xingu, cristalinas para pesca visual). Dois fenômenos sazonais ditam o ritmo amazônico: o repiquete, quando chuvas nas cabeceiras durante a estação seca elevam repentinamente o rio e alagam novamente a floresta (igapó), dispersando os cardumes para dentro da mata onde o barco não entra e fazendo os tucunarés apenas acompanharem ou rebojarem sem fechar o ataque; e as friagens, ondas súbitas de frio que travam temporariamente o apetite dos predadores.',
          'Na costa, dois relógios físicos governam o mar: a topografia costeira combinada às marés e a grande dinâmica do oceano aberto. Nas praias arenosas, a leitura começa na maré baixa, quando o relevo fica exposto: você localiza os bancos de areia (faixas rasas onde as ondas quebram em espuma branca), as valas ou canaletas (depressões mais fundas e escuras paralelas à costa que servem de corredores de alimentação) e os sangradouros (canais transversais de corrente de retorno que atravessam o banco concentrando tatuíras e corruptos nas bordas). Sobre esse relevo pulsa o ciclo lunar: nas luas Nova e Cheia, o alinhamento de Sol, Terra e Lua cria as Marés de Sizígia (marés vivas), com máxima amplitude entre preamar e baixamar e correntes vigorosas que ligam canais, mangues e parcéis onde predadores como robalo e olhete dependem de água correndo — embora dificultem manter linhas verticais em grandes fundos. Nos quartos Crescente e Minguante, o ângulo reto entre Sol e Lua produz Marés de Quadratura (marés mortas), de menor amplitude e água mais mansa, excelentes para a pesca de fundo e o slow pitch jigging profundo — lembrando sempre que "maré morta" não garante ausência de ondas. A regra de ouro litorânea é direta: o peixe come com a água em movimento, sobretudo nas duas horas anteriores e posteriores às viradas; na estofa (ou reponto, o intervalo breve em que a maré para entre enchente e vazante), a atividade costuma cair ao mínimo.',
          'Ao cruzar a plataforma em direção ao alto-mar no Sudeste do Brasil, entram dois motores oceanográficos de escala continental. O primeiro é o Talude Continental ("O Corte") e a Corrente do Brasil: ao largo do Rio de Janeiro e de Cabo Frio, a plataforma estende-se por cerca de 80 km (aproximadamente 43 milhas náuticas no RJ e 55 milhas ao norte de Cabo Frio) antes de despencar abruptamente das isóbatas de 100–200 m para além de 1.000 m de profundidade. Ao longo dessa borda desliza a Corrente do Brasil, quente e azul-profunda; onde ela encontra águas costeiras mais frias e esverdeadas formam-se fronteiras nítidas de cor e temperatura (color breaks) que concentram peixes forrageiros e grandes pelágicos. O segundo motor é a Ressurgência de Cabo Frio: entre a primavera e o verão, a combinação entre a plataforma íngreme, a orientação da costa e os ventos predominantes de Nordeste (NE) empurra a água superficial quente para mar aberto, fazendo aflorar águas profundas geladas (chegando a 14 °C) ricas em nutrientes. Essa fertilização dispara a proliferação de fitoplâncton e zooplâncton, sustentando cardumes abundantes que alimentam desde namorados e anchovas perto da costa até marlins no alto-mar.',
          'Aqui, o Mestre Híbrido convoca o Tribunal da Ciência contra três mitos sagrados de cais:',
        ],
        chartId: 'cap02-thermocline-beach',
        bullets: [
          {
            lead: '1. O Mito da Pressão Barométrica e da Bexiga Natatória',
            text: 'A crença de que a queda do barômetro "incha a bexiga do peixe" e liga ou desliga magicamente a alimentação não se sustenta diante da hidrostática elementar. Ao nível do mar, a pressão normal gira em torno de 1 atm (~29,5–30 inHg), e mesmo uma tempestade rápida derruba o barômetro em apenas 0,05 a 0,06 inHg por hora (cerca de 0,59 inHg ao longo de um dia inteiro em uma baixa profunda). Debaixo d\'água, porém, basta o peixe subir ou descer 1 metro (3,28 pés) para sofrer uma variação de 0,1 atm em segundos — superando qualquer frente meteorológica comum. Uma oscilação barométrica de 0,09 inHg equivale a meros 3 centímetros (1,2 polegada) de coluna d\'água; no mar, pequenas ondas de 60 cm oscilam 0,06 atm a cada 4 a 6 segundos, e uma maré de cerca de 90 cm (3 pés) varia 0,18 atm em seis horas — o dobro da queda de um furacão. Além disso, a bexiga natatória regula gás lentamente (em minutos ou horas, via rete mirabile e glândula de gás) para manter flutuabilidade neutra, não como barômetro meteorológico. Em 12 testes controlados com percas, não houve efeito estatisticamente significativo da pressão sobre o consumo de alimento (R² = 0,38; p = 0,55), e um estudo no qual um degrau brusco de 1.333 Pa alterou temporariamente a atividade avaliou movimento — não alimentação — em cabozes (gobies), espécie que sequer possui bexiga natatória. A nuance correta é outra: a pesca realmente muda antes e depois de frentes frias por causa do pacote ambiental acoplado — queda de luminosidade por nuvens, vento agitando e oxigenando a água, chuva e, sobretudo, variações de temperatura que alteram diretamente o metabolismo do peixe.',
          },
          {
            lead: '2. O Mito Superestimado da Tabela Solunar',
            text: 'Proposta em 1926 por John Alden Knight (com tabelas publicadas a partir de 1936), a teoria prevê dois Períodos Maiores (~2 h, Lua no zênite ou nadir) e dois Períodos Menores (~1 h, nascer e pôr da Lua). As evidências científicas, porém, são modestas e mistas: um estudo de 2023 no North American Journal of Fisheries Management concluiu que tabelas solunares populares falharam em prever o sucesso de pesca em trutas de água doce na América do Norte. Bases de dados amplas detectaram sinais lunares reais, mas pequenos — aumento máximo de cerca de 5% nas taxas de captura de muskellunge próximo às luas nova e cheia (Vinson & Angradi, 2014), efeitos de 5% a 10% na maioria dos modelos da NOAA para garoupa-vermelha e peixe-batata no Golfo do México (sem efeito detectável em pargo-vermelho ou cioba-vermelha), e influência pequena e variável na Baía de Todos os Santos (Reis-Filho et al., 2011) e em torneios oceânicos australianos (Lowry et al., 2007). Para dimensionar escalas, o simples horário do dia pesa muito mais: em levantamento citado pela revista In-Fisherman com black bass, a captura média de 0,85 peixe/hora subiu para 1,14/hora ao amanhecer e quase dobrou para 1,62/hora ao entardecer. Use aplicativos solunares como referência complementar, nunca como desculpa para cancelar uma saída — no mar, o impacto prático da Lua passa principalmente pelas marés de sizígia e pela luminosidade noturna.',
          },
          {
            lead: '3. O Mito do Silêncio Absoluto de Voz vs. Vibração no Casco',
            text: 'Acusticamente, a superfície entre ar e água comporta-se muito próxima de uma fronteira de alívio de pressão, dificultando a transmissão de sons aéreos leves para dentro da água. Embora a literatura analisada não traga um ensaio controlado isolando voz humana em casco metálico, a evidência acústica e de campo aponta que falar em tom normal raramente estraga uma pescaria; o que efetivamente incomoda e espanta peixes entocados são vibrações mecânicas acopladas diretamente ao casco e à água — bater caixas de tralha, arrastar âncora, golpear a vara na água ou acelerar motor a combustão em cima do ponto, razão pela qual motores elétricos silenciosos dominam a aproximação.',
          },
        ],
      },
      {
        id: 'cap02-sec3',
        heading: 'Aves Marinhas, Balseiros e a Eletrônica de Caça',
        body: [
          'Quando o mar parece infinito e uniforme, dois conjuntos de olhos guiam o comandante: a natureza acima da superfície e a eletrônica no console. Acima d\'água, observar qual ave está trabalhando revela o que acontece lá embaixo. Trinta-réis (Sterna / Thalasseus) pairam e executam mergulhos rasos (~1 m) em bandos concentrados sobre cardumes de pequenos peixes encurralados na película ("panela" ou fervura). Atobás (Sula spp.) mergulham em queda livre de grande altura atingindo até 20 metros de profundidade, denunciando grande volume de presas na coluna d\'água. Já as fragatas (Fregata magnificens, asas acima de 2 m e cauda em tesoura) não mergulham, mas acompanham em voo rasante peixes-voadores em fuga e roubam presas de outras aves — sinal clássico de dourados-do-mar ou peixes de bico logo abaixo. Da mesma forma, qualquer tronco, boia ou mancha de sargaço flutuando em mar aberto — o balseiro — abriga peixinhos e quase sempre concentra dourados-do-mar e bijupirás.',
          'No painel da embarcação, quatro instrumentos complementares transformam água opaca em mapa tático:',
          'Fechando o painel está o Rádio VHF Marítimo, espinha dorsal da segurança e dos torneios. Todo aparelho a bordo exige licença de estação móvel da Anatel, que emite o prefixo e o código MMSI de nove dígitos (usado para chamadas digitais seletivas DSC no Canal 70). Rádios fixos transmitem com 25 W (alcance de até ~40 milhas sem obstáculos), enquanto portáteis (HT) operam a 5 W (~12 milhas). Memorize o mapa de canais no Brasil: o Canal 16 (156,8 MHz) destina-se exclusivamente a socorro (Mayday), urgência (Pan-Pan), segurança (Sécurité) e chamada inicial, mantendo-se em escuta permanente e migrando logo após o contato para um canal de trabalho; os Canais 68 e 69 são tradicionalmente usados para lazer e iate clubes; o Canal 72 atende à comunicação barco-a-barco de pesca; e cada torneio designa um canal próprio de Rádio-Controle. Nas conversas entre barcos de lazer no Brasil, selecione o modo americano (U) (reservando o modo Internacional às estações costeiras da Embratel/Renec) e eleve o controle SQL (squelch) apenas até cessar o chiado de fundo — aumentá-lo em excesso corta transmissões fracas de embarcações distantes.',
        ],
        tables: [
          {
            caption: 'Instrumentos Eletrônicos de Navegação e Localização Pesqueira',
            headers: [
              'Instrumento Eletrônico',
              'Princípio de Operação e Bandas',
              'Alcance / Capacidade Técnica',
              'Uso Tático Real no Convés',
            ],
            rows: [
              [
                'Chartplotter / GPS Batimétrico',
                'Cartas náuticas digitais com curvas de profundidade (isóbatas)',
                'Isóbatas de 50 m, 100 m, 200 m e 1.000 m',
                'Posicionar o barco exatamente sobre o "corte" do talude, parcéis, lajes e naufrágios',
              ],
              [
                'Sonar CHIRP',
                'Varredura contínua em banda de frequências (substitui frequência única)',
                'High (~130–250 kHz), Medium (~80–160 kHz), Low (~28–75 kHz; Airmar B175L de 40–60 kHz até ~760 m / 2.500 pés)',
                'Separar alvos colados ao fundo, identificar termoclina, arcos de predadores e cardumes de isca',
              ],
              [
                'Sonar Omnidirecional ("Omni")',
                'Transdutor retrátil que varre 360° sob o casco em tempo real (ex.: Furuno CSH8L/CSH10, 85 kHz)',
                'Centenas de metros ao redor do casco (barcos >40 pés; barcos menores recorrem a multifeixe como DFF3D)',
                'Localizar marlins e atuns antes do contato visual e manobrar para interceptá-los (pontuação diferenciada no OWC 2026)',
              ],
              [
                'Radar com Bird Mode',
                'Ajuste automático de ganho e supressão de ondas (sea clutter) para pequenos ecos agrupados (Furuno, Simrad, Raymarine)',
                'Antena aberta (open array 4–6 pés, 4–12 kW): 4–8 MN em banda X; até 16–20 MN em alta potência/banda S',
                'Rastrear bandos e trilhas de aves marinhas caçando sobre cardumes além do alcance visual',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig03BirdsBalseiro,
          alt: 'Aquarela técnica mostrando Trinta-réis, Atobás, Fragatas e predadores sob balseiro oceânico',
          tag: 'FIGURA 2.1 · SINAIS DO OCEANO',
          caption:
            'Balseiros flutuantes e os três andares de aves marinhas: Trinta-réis (~1 m), Atobás em queda livre (até 20 m) e Fragatas em voo rasante.',
        },
      },
      {
        id: 'cap02-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro mais frequente no barco equipado com eletrônica é ler a tela do sonar como fotografia do que está à frente do casco, esquecendo que o CHIRP convencional exibe o histórico do que acabou de passar sob o transdutor na popa — quando a pedra boa aparece na tela, o barco já passou por cima dela. O segundo erro é atravessar com o motor a combustão ligado sobre uma "panela" de aves ou rente a um balseiro, afundando o cardume em segundos em vez de contornar pela borda e lançar de fora para dentro. O terceiro pecado, intolerável em qualquer clube náutico, é ocupar o Canal 16 do VHF com bate-papo prolongado ou deixar o squelch no máximo sem ouvir chamadas de segurança e de Rádio-Controle.',
        ],
      },
      {
        id: 'cap02-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Agora você enxerga o invisível: sabe por que o peixe abandona o fundo sem oxigênio de uma represa no verão, onde ele economiza energia na borda da corredeira, como as marés de sizígia e a ressurgência de Cabo Frio acendem a cadeia alimentar e como ler aves, CHIRP e VHF sem cair em superstições de barômetro. Com o peixe decifrado (Cap. 1) e localizado no mapa (Cap. 2), chegou a hora de construir a máquina mecânica que vai unir suas mãos a ele: varas, molinetes e carretilhas, no Capítulo 3.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap02-q1',
        chapterId: 'cap-02',
        question:
          'No Tribunal da Ciência, a quanto equivale em coluna d’água uma oscilação barométrica de 0,09 inHg e o que realmente explica a mudança na pesca em frentes frias?',
        options: [
          'Equivale a 15 metros de água, inchando instantaneamente a bexiga natatória.',
          'Equivale a meros 3 centímetros de coluna d’água; o comportamento muda pelo pacote ambiental acoplado (luminosidade, vento oxigenando a água, chuva e temperatura).',
          'Equivale a 2 atmosferas completas.',
          'Bloqueia totalmente o funcionamento da linha lateral.',
        ],
        correctIndex: 1,
        explanation:
          '0,09 inHg correspondem a apenas 3 cm de coluna d’água, enquanto subir ou descer 1 m varia 0,1 atm em segundos; luz, vento e temperatura comandam o metabolismo.',
      },
      {
        id: 'cap02-q2',
        chapterId: 'cap-02',
        question:
          'Ao avistar Atobás mergulhando em queda livre e Fragatas em voo rasante acompanhando peixes-voadores, qual a leitura correta?',
        options: [
          'Água rasa estagnada sem predadores.',
          'Atobás denunciam grande volume de presas até 20 m na coluna d’água, e Fragatas sinalizam dourados-do-mar ou peixes de bico logo abaixo.',
          'Cardume exclusivo de tainhas comendo limo no fundo.',
          'Sinal de inversão térmica (turnover) marinha.',
        ],
        correctIndex: 1,
        explanation:
          'Atobás mergulham até 20 m sobre cardumes densos e Fragatas (que não mergulham) sombram predadores pelágicos que expulsam presas para fora d’água.',
      },
      {
        id: 'cap02-q3',
        chapterId: 'cap-02',
        question:
          'Qual a configuração e disciplina correta do rádio VHF marítimo em embarcações de lazer e pesca no Brasil?',
        options: [
          'Modo Internacional (I), conversando livremente no Canal 16 durante toda a pescaria.',
          'Modo americano (U), Canal 16 exclusivo para socorro/chamada inicial, Canal 70 para DSC digital (MMSI), Canais 68/69 para clubes e Canal 72 barco-a-barco, com squelch no limiar.',
          'Modo Europeu com Squelch no máximo para bloquear todos os sinais.',
          'Canal 70 para bate-papo de clube e Canal 16 desligado.',
        ],
        correctIndex: 1,
        explanation:
          'No Brasil seleciona-se o modo americano (U) entre barcos de lazer, mantendo escuta limpa no 16 e squelch apenas até cessar o chiado de fundo.',
      },
      {
        id: 'cap02-q4',
        chapterId: 'cap-02',
        question:
          'O que ocorre durante o "repiquete" na bacia amazônica?',
        options: [
          'O rio seca de repente, concentrando todos os peixes no canal raso.',
          'Chuvas nas cabeceiras durante a estação seca elevam repentinamente o rio e alagam novamente a floresta (igapó), dispersando os cardumes para dentro da mata.',
          'A água congela abaixo de 10 °C.',
          'A maré lunar inverte o curso do Rio Negro duas vezes por dia em Barcelos.',
        ],
        correctIndex: 1,
        explanation:
          'No repiquete, a subida repentina alaga o igapó e dispersa as presas onde o barco não entra, fazendo os tucunarés apenas acompanharem ou rebojarem.',
      },
    ],
  },
  {
    id: 'cap-03',
    number: '03',
    shortTitle: 'Engenharia da Tralha',
    title: 'Engenharia da Tralha — Varas, Molinetes e Carretilhas Como Sistema Mecânico',
    subtitle: 'Trilha 2 · A Engenharia do Equipamento · Blanks 24T/30T, cerâmicas Fuji, IPT/CPT e o torque constante τ = F · r no carretel',
    summary:
      'Na água, nenhum equipamento trabalha isolado: vara, carretilha, linha e nó formam um único sistema integrado de alavancas, amortecedores e freios. Quem domina a pesca para de ler etiquetas promocionais e passa a ler mecânica pura.',
    readingMinutes: 21,
    plateImage: PLATES.coverCap01,
    plateCaption:
      'Prancha 03 · Zonas de flexão do blank, dissipação térmica em passadores cerâmicos e física do carretel esvaziando.',
    interactiveToolsLabel: 'Laboratório de Curvatura de Varas + Simulador de Torque e Carretel 50W',
    learningObjectives: [
      'Distinguir Potência (libragem da linha recomendada) de Ação (zona de flexão) e avaliar carbono 24T/30T vs. fibra de vidro.',
      'Comparar os quatro anéis cerâmicos Fuji (Fazlite, Alconite, SiC e Torzite), armações de titânio, roller guides e spiral wrap.',
      'Selecionar corretamente tamanhos de molinete (500 a 20000+, siglas PG/HG/XG) e as quatro arquiteturas de carretilha.',
      'Calcular recolhimento real (CPT = π × D × R) e compensar a disparada do drag efetivo (F = τ / r) quando a bobina esvazia.',
    ],
    studyKeyPoints: [
      'A sigla "IM" perdeu padronização (a fibra Hexcel IM7 original tem módulo inferior à IM6); prefira a escala em toneladas (24T, 30T).',
      'Passadores Fuji: SiC lidera em condutividade térmica (~60 W/m·K) e Torzite reduz peso em ~40% e atrito a ~1/5 do SiC.',
      'CPT = π × D × R: na relação 8.4:1, um carretel de 32 mm recolhe 84,4 cm/volta contra 73,9 cm/volta em um de 28 mm.',
      'Drag no carretel 50W (15 lb / 30% cheio): quando o raio cai para 45% (~10,3% de volume restante), o drag salta para 33,3 lb (66,7%)!',
    ],
    curiosities: [
      {
        title: 'Por Que o Multifilamento Não "Serra" Cerâmica Sozinho',
        text: 'A crença sobreviveu dos anos 1980, quando passadores usavam aço doce ou cromo. Segundo dados da Fuji e da Rodhouse, o agente abrasivo real são cristais de sal e areia de sílica (1.000–1.100 HV) incrustados em linhas não lavadas — todas as cerâmicas Fuji modernas superam a dureza da sílica.',
      },
      {
        title: 'Shimano Tiagra vs. Concorrentes nas Frotas Oceânicas',
        text: 'Mesmo pesando 2,44 kg na classe 50W (contra 1,90 kg da Penn International e 1,84 kg da Okuma Makaira), a Tiagra segue preferida nas frotas pelos cliques sonoros precisos no ajuste de preset e pelo sistema Hydrothermal que autolubrifica o freio sob calor.',
      },
    ],
    chapterSummary: [
      'Potência e ação são independentes; erguer a vara na vertical junto ao barco (high-sticking) concentra o esforço na ponta fina e fratura o carbono.',
      'Molinetes dominam iscas muito leves, vento frontal, surfcasting e popping/speed jigging; carretilhas reinam na precisão repetitiva, SPJ e corrico pesado.',
      'Calibre o Strike Drag com balança de mola através dos passadores (25%–33%) e alivie a alavanca quando o peixe esvaziar grande parte da bobina.',
    ],
    activeRecall: [
      {
        question:
          'Por que duas carretilhas com a mesma relação 8.4:1 podem apresentar mais de 10 cm de diferença na quantidade de linha recolhida por manivelada?',
        hint: 'Porque a relação 8.4:1 informa apenas quantas voltas o carretel gira por volta da manivela; o recolhimento linear real (CPT = π × D × R) depende diretamente do diâmetro do carretel cheio (D): a 8.4:1, 32 mm recolhe 84,4 cm/volta, enquanto 28 mm recolhe apenas 73,9 cm/volta.',
      },
      {
        question:
          'Por que uma vara de carbono de altíssimo módulo nem sempre é melhor que uma 24T ou de fibra de vidro para peixes de couro ou corrico pesado?',
        hint: 'Módulos mais altos permitem hastes mais rígidas, finas e sensíveis com menos material, porém tornam o blank menos tolerante a impactos, pancadas acidentais e esmagamento superficial; em pesca pesada sujeita a abuso físico (50–130 lb, pirararas, dourados), carbono 24T/IM6, compósitos ou fibra de vidro são mais duráveis e racionais.',
      },
      {
        question:
          'Durante a arrancada de um grande peixe que esvaziou mais de 80% do volume de linha do carretel, por que apertar o drag em desespero quase garante a ruptura da linha?',
        hint: 'Os discos de freio aplicam torque constante (τ = F · r) no eixo: conforme o raio útil r da bobina encolhe, o braço de alavanca diminui e a força real F = τ / r exigida para puxar linha já dispara sozinha (ex.: de 15 lb / 30% para 33,3 lb / 66,7% aos 45% do raio). Apertar ainda mais ultrapassa a resistência da linha ou do nó.',
      },
    ],
    sections: [
      {
        id: 'cap03-sec1',
        heading: 'A Ilusão das "15 Bolinhas" e do "Carbono IM12"',
        body: [
          'Entre em uma loja de pesca e observe o iniciante diante da prateleira. Ele gira um molinete barato de plástico e sorri ao ler na caixa: "18 rolamentos! Drag de 25 kg!". Ao lado, pega uma vara estampada com "Carbono IM12" e pergunta ao vendedor se ela "aguenta um tambacu de 20 quilos". Sem perceber, acaba de cair nas três armadilhas de marketing mais rentáveis da indústria. Na água, nenhum equipamento trabalha isolado: vara, carretilha, linha e nó formam um único sistema integrado de alavancas, amortecedores e freios. Uma tralha superdimensionada encurta o arremesso, destrói o nado da isca, cansa o pulso, pode rasgar a boca do peixe por falta de amortecimento estrutural e ainda assim rompe no elo mais fraco. Quem domina a pesca para de ler etiquetas promocionais e passa a ler mecânica pura.',
        ],
      },
      {
        id: 'cap03-sec2',
        heading: 'Blanks, Cerâmicas, IPT/CPT e o Torque no Carretel',
        body: [
          'O coração de toda vara é o blank — a haste tubular ou maciça que define sensibilidade, velocidade de recuperação e capacidade de cansar o peixe. A primeira distinção técnica obrigatória é jamais confundir Potência (Power) com Ação (Action ou Taper), propriedades completamente independentes. Potência mede quanta força é necessária para curvar o blank, classificada de Ultraleve (UL) a Extrapesada (XH) e expressa em libras de linha recomendada (por exemplo, 10–20 lb). Atenção ao equívoco clássico: uma vara de 17 lb não foi construída para içar no ar um peixe de 7,7 kg (considerando 1 lb = 453,59 g); a libragem especifica a faixa de resistência da linha com a qual o blank trabalha com segurança. Já a Ação descreve onde o blank flexiona sob carga e a rapidez com que retorna à posição reta. Uma vara leve de robalo pode perfeitamente ter ação extra-rápida, enquanto uma vara oceânica extrapesada de corrico frequentemente combina potência extra-pesada com ação moderada ou lenta. Note que não existe padronização industrial universal entre marcas — uma "Medium-Fast" de um fabricante pode comportar-se de forma bem diferente em outro, motivo pelo qual pescadores experientes sempre avaliam a vara na mão.',
          'Essa geometria de flexão explica o acidente mais caro e frequente do cais: o high-sticking. Quando o peixe se aproxima do barco ou do barranco e o pescador ergue a vara exageradamente na vertical tentando "trazer" o animal, a alavanca deixa de distribuir-se pelo corpo estrutural do blank e concentra todo o esforço na ponta mais fina, provocando fratura imediata do carbono. Além disso, varas de molinete (spinning) e de carretilha (casting) não são intercambiáveis: como a linha sai do carretel fixo do molinete em espirais largas, exige passadores decrescentes que partem de um anel grande e afastado para afunilar o cone; já a carretilha monta sobre a vara e libera a linha em trajetória reta, exigindo passadores menores e mais parelhos. Para conferir o equilíbrio na loja, segure o conjunto montado na empunhadura: o ponto de balanço deve situar-se próximo ao porta-carretel (reel seat).',
          'No debate dos materiais, vale demolir o mito das siglas IM6 a IM12. "IM" vem de Intermediate Modulus (módulo de elasticidade da fibra de carbono): módulos mais altos permitem hastes mais rígidas, finas, leves e sensíveis com menos material, porém tornam o blank menos tolerante a impactos, pancadas acidentais e esmagamento superficial. Pior: a sigla "IM" perdeu padronização no varejo — discussões técnicas baseadas nas fichas industriais da fabricante Hexcel lembram inclusive que a fibra IM7 original possui módulo inferior ao da IM6. A escala em toneladas (em que um blank 24T equivale aproximadamente ao clássico IM6, e o 30T equipa ótimas varas intermediárias e premium) manteve maior consistência. Na prática, para pesca pesada de dourados, pirararas, peixes de couro ou corrico oceânico de 50 a 130 lb sujeito a abuso físico, blanks de carbono intermediário (IM6/24T), compósitos ou fibra de vidro (fiberglass) são escolhas mais racionais e duráveis. Nas varas oceânicas pesadas, completam a arquitetura os cabos metálicos retos (straight butt) ou curvos (bent butt, consagrados por marcas como AFTCO e o articulado Winthrop Terminator Adjusta-Butt, padronizados nos tamanhos #1 e #2 para 30–50/80 lb, #4 para 80–100/130 lb e #6 para 130 lb/unlimited) e o gimbal em cruz na base para travar no pino do cinto ou da cadeira de briga.',
          'Nos passadores, a japonesa Fuji estabelece a referência mundial, e a engenharia de materiais derruba outro mito persistente de cais: linhas multifilamento modernas não "serram" cerâmicas sozinhas. Essa crença sobreviveu dos anos 1980, quando passadores usavam aço doce ou cromo. Conforme dados técnicos da fabricante Fuji e ensaios divulgados por especialistas em montagem de varas (como a Rodhouse), o verdadeiro agente abrasivo em pescarias reais são partículas externas incrustadas em linhas não lavadas — principalmente areia de sílica (dureza de 1.000 a 1.100 HV) e cristais de sal. Como todas as cerâmicas Fuji modernas superam a dureza da sílica, o salto de desempenho entre elas está na dissipação térmica (evitar superaquecimento da linha sob drag apertado em corridas longas), na redução de massa na ponta (cada grama extra desacelera a ação da vara) e no baixo atrito.',
          'Nas armações (frames), segundo dados da fabricante difundidos entre montadores, ligas de titânio são imunes à corrosão marinha, 45% a 65% mais leves e três vezes mais resistentes que o aço inox — desconfie, porém, de varas comerciais anunciadas com "anéis internos de titânio" coloridos, pois participantes experientes de montagem lembram que a Fuji não produz anel sólido de titânio e modelos genéricos desse tipo tendem a soltar a argola. Nas varas oceânicas pesadas de 50 a 130 lb entram os passadores de roldana (roller guides) (como AFTCO Big Foot ou Winthrop) para reduzir drasticamente o atrito sob carga extrema e acomodar wind-on leaders grossos; já no slow pitch jigging, a montagem em espiral (spiral wrap ou acid wrap) gira gradualmente os passadores da face superior para a inferior do blank para neutralizar o torque lateral na mão durante brigas verticais.',
          'Passando aos motores de tração, a escolha entre molinete (spinning) e carretilha (casting) responde à física do arremesso e à modalidade, não a hierarquia de status. O molinete mantém carretel fixo e paralelo à vara: arremessa iscas muito leves (1 a 7 g) com facilidade, tolera melhor vento frontal sem formar cabeleiras e domina o surfcasting, o popping e o speed jigging pesado — em contrapartida, impõe torção gradual à linha ao enrolá-la em espiral (especialmente problemático com fluorocarbono grosso acima de 12 lb ou quando um peixe pesado arranca centenas de metros no freio). Nos molinetes, as numerações (500 a 20000) não seguem padronização universal entre marcas — um tamanho 2500 da Shimano e um LT 2500 da Daiwa podem divergir em peso, corpo e capacidade — obrigando a checar a ficha técnica real. Memorize as siglas finais japonesas de engrenagem presentes em ícones marinhos como Shimano Stella SW (14000XG recolhe 134 cm/volta pesando 675 g; 30000 entrega 44 lb de freio e comporta 700 jardas de multi 80 lb), Saragosa SW (vedação IPX8 X-Shield/X-Protect, freio de 15 a 22 kg nos modelos 8000 a 25000) e Daiwa Saltiga: PG (Power Gear, ~4.8:1–5.1:1) prioriza torque; HG (High Gear, ~5.6:1–6.4:1) entrega versatilidade; e XG (Extra High Gear, ~6.2:1–7.3:1) maximiza a metragem recolhida por volta.',
          'A carretilha posiciona o carretel perpendicular à vara, não torce a linha e reina na pesca ativa por permitir centenas de arremessos diários com uma mão e precisão controlada pelo polegar. Ela se ramifica em quatro arquiteturas essenciais: perfil baixo (corpo compacto com guia-fio para precisão, como Shimano Curado, Daiwa Tatula e a reforçada Shimano Tranx de água salgada); perfil alto / convencional Star Drag (estrela junto à manivela, freespool excelente, sem duas velocidades, padrão em peixes de couro e no slow pitch jigging — destacando o duelo entre a clássica Shimano Ocea Jigger 1500 de 405–410 g, sem guia-fio, freio de 6–7,5 kg e até 112 cm/volta, e a Daiwa 25 Saltiga 300 de 420 g, 10 kg de freio e guia-fio sincronizado, além da irmã Saltiga IC com contador digital); convencional Lever Drag de 2 velocidades (alavanca pré-calibrada em Free, Strike e Full somada ao botão que alterna marcha alta para tirar folga e marcha baixa para torque — padrão da pesca oceânica pesada); e carretilhas elétricas (Shimano BeastMaster MD 12000 com motor Giga-Max, 43 kg de freio e 1.200 m de PE 8, Daiwa Tanacom, Lindgren-Pitman), que são estritamente proibidas pela IGFA para captura esportiva em torneios e recordes, servindo legitimamente para recolher dredges/teasers pesados e para pesca recreativa de fundo profundo (deep drop a 200–600 m).',
          'Na carretilha de arremesso, domine os dois sistemas distintos de frenagem. O freio de arremesso (casting brake) atua durante o voo da isca impedindo que o carretel gire mais rápido que a linha formando cabeleiras (backlash): o centrífugo usa pinos mecânicos (como Shimano SVS/SVS Infinity, excelente em iscas leves e arremessos soltos); o magnético usa ímãs com regulagem externa prática (evoluído em sistemas indutivos como Daiwa Magforce V/Z, mais previsível contra vento frontal); e o digital (DC) emprega um microprocessador alimentado pela própria rotação do carretel, sem pilhas, modulando a frenagem eletronicamente.',
          'Por fim, três relações físicas separam o engenheiro de convés do leitor superficial de caixas:',
        ],
        formula: {
          latexText: 'CPT (cm/volta) = π × D (cm) × R   ·   IPT (pol/volta) = CPT / 2,54   ·   F = τ / r  (onde τ = F₀ · r₀ é constante)',
          caption: 'Equações de recolhimento linear real (CPT/IPT) pelo diâmetro útil D e amplificação da força de drag F quando o raio r do carretel diminui.',
        },
        bullets: [
          {
            lead: '1. Relação de Recolhimento vs. IPT / CPT',
            text: 'Informar apenas que uma carretilha é "8.4:1" diz quantas voltas o carretel gira por volta da manivela (acima de 7:1 é considerada rápida em carretilhas; acima de 5:1 em molinetes; relações menores entregam mais torque). A velocidade real com que a isca atravessa a água depende do diâmetro do carretel cheio (D), expressa em centímetros ou polegadas por volta (CPT/IPT): CPT = π × D × R. Assim, uma carretilha com carretel de 32 mm e relação 8.4:1 recolhe 84,4 cm/volta (33,2 pol/volta); um carretel compacto de 28 mm na mesma relação 8.4:1 recolhe apenas 73,9 cm/volta (29,1 pol/volta) — mais de 10 cm a menos a cada giro; já um carretel de 34 mm a 8.5:1 alcança 90,8 cm/volta (35,7 pol/volta).',
          },
          {
            lead: '2. A Física do Drag Quando o Carretel Esvazia',
            text: 'Regula-se inicialmente o Strike Drag entre 25% e 33% (usualmente 25–30% na partida) da resistência nominal da linha — sempre limitada pelo elo mais fraco do conjunto (vara, líder ou nó). Porém, os discos de freio aplicam torque constante (τ = F · r) no eixo do carretel. Conforme um grande peixe arranca dezenas ou centenas de metros e o raio útil da bobina (r) encolhe, o braço de alavanca diminui e a força real (F = τ / r) exigida para puxar linha dispara dramaticamente. Em uma modelagem de 50W com linha de 50 lb calibrada a 15 lb (30%) no carretel cheio (raio 45 mm), quando o raio útil cai para 45% (cerca de 10,3% do volume restante), o drag efetivo já saltou para 33,3 lb (66,7% da linha) — sem ninguém ter tocado na alavanca.',
          },
          {
            lead: '3. O Mito dos Rolamentos',
            text: 'Anunciar equipamentos de entrada com "12, 15 ou 18 rolamentos" é uma das jogadas comerciais mais batidas do setor. Na mecânica real, um equipamento bem usinado com 5 a 7 rolamentos de boa qualidade, somados ao rolamento de roletes de anti-reverso instantâneo, supera com folga modelos baratos abarrotados de rolamentos ruins em pontos irrelevantes.',
          },
        ],
        chartId: 'cap03-spool-50w',
        tables: [
          {
            caption: 'Geometria de Ação dos Blanks e Aplicações Mecânicas',
            headers: ['Tipo de Ação', 'Zona de Flexão do Blank', 'Comportamento Mecânico', 'Aplicações Ideais e Limitações'],
            rows: [
              [
                'Extra-Rápida e Rápida',
                'Quarto superior / terço da ponta',
                'Máxima sensibilidade, precisão em obstáculos e ferragem seca instantânea em boca óssea',
                'Superfície, softs, jigs, tucunaré, traíra, robalo; arremessa pior pesos muito leves e pode rasgar bocas em garatéias pequenas',
              ],
              [
                'Média (Moderada)',
                'Avança até a metade superior da haste',
                'Equilíbrio entre distância, ferragem e absorção de choque no combate',
                'Coringa de pesqueiro, barranco, jerkbaits/crankbaits com garatéias e corrico oceânico',
              ],
              [
                'Média-Lenta e Lenta (Parabólica)',
                'Distribui-se do meio até próximo ao cabo',
                'Amortecimento contínuo extremo; protege líderes finos, anzóis pequenos e bocas frágeis',
                'Curimbatá, piau, iscas naturais pesadas e Slow Pitch Jigging (impulsão elástica do jig)',
              ],
            ],
          },
          {
            caption: 'Comparativo Técnico de Cerâmicas Fuji (Dados Técnicos Fuji / Rodhouse)',
            headers: ['Anel Cerâmico Fuji', 'Dureza Vickers (HV)', 'Condutividade Térmica', 'Peso, Perfil e Atrito', 'Aplicação Ideal'],
            rows: [
              [
                'Fazlite',
                'Superior ao óxido de alumínio comum',
                'Adequada',
                'Perfil espesso; boa resistência a pancadas; acabamento anticorrosão',
                'Varas de entrada e uso bruto em água salgada com multifilamento',
              ],
              [
                'Alconite',
                '1.300–1.500 HV (~80% mais compressão que Al₂O₃)',
                '~11 W/m·K (mais baixa do quarteto)',
                'Mais pesado dos quatro; polimento a diamante',
                'Excelente custo-benefício versátil em água doce e costeira leve',
              ],
              [
                'SiC (Carbeto de Silício)',
                '2.200–2.500 HV',
                '~60 W/m·K (líder absoluto)',
                'Peso intermediário; perfil fino (~33% mais leve que aço inox)',
                'Corridas longas, arremessos pesados, jigging e peixes rápidos sob alta carga',
              ],
              [
                'Torzite',
                '> 2.200 HV',
                '~27 W/m·K (compensada pela geometria arredondada)',
                '~40% mais leve e +15% diâmetro interno que SiC; atrito ~1/5 do SiC (>3.100 vs. 764 passes)',
                'Topo de linha em varas técnicas leves, passagem limpa de nós de líder e máxima sensibilidade',
              ],
            ],
          },
          {
            caption: 'Escalonamento Prático de Tamanhos de Molinete',
            headers: ['Faixa do Molinete', 'Aplicação Principal', 'Bitola Típica de Linha', 'Faixa de Drag de Referência'],
            rows: [
              [
                '500 a 2000',
                'Ultralight: lambari, tilápia pequena, saicanga, truta e micro-iscas',
                '0,14–0,25 mm / PE 0.4–0.8',
                'Limitada/leve (adequada a linhas finas)',
              ],
              [
                '2500 a 3000',
                'Coringa da água doce e estuário: tucunaré médio, traíra, robalo, black bass, pesqueiro leve',
                '0,20–0,35 mm / PE 1.0–2.0',
                '3 a 5 kg',
              ],
              [
                '4000 a 5000',
                'Peixes fortes e costão leve: tucunaré grande, dourado médio/leve, pintado, robalão, tambacu, praia leve',
                '0,30–0,40 mm / PE 2.0–3.0',
                '6 a 10 kg',
              ],
              [
                '6000 a 8000',
                'Pesca pesada: surfcasting, costão pesado, speed jigging médio, grandes bagres e mar costeiro',
                '0,40+ mm / PE 3.0–5.0',
                'Acima de 10 kg',
              ],
              [
                '10000 a 20000+',
                'Pesca oceânica pesada: olho-de-boi, grandes garoupas, atuns, jigging profundo e piraíba',
                'PE 6.0–10.0 / 0,45+ mm',
                'Alto (modelos pesados chegam a 25 kg; Stella 30000: 44 lb / ~20 kg)',
              ],
            ],
          },
        ],
        inlineFigure: {
          src: PLATES.fig02EmptySpool,
          alt: 'Ilustração comparativa em aquarela de dois carretéis inteiros de frente: bobina cheia com braço de alavanca longo versus bobina esvaziada com rolo menor concêntrico duplicando a tensão',
          tag: 'FIGURA 3.1 · MECÂNICA DO DRAG NO CARRETEL (F = τ / r)',
          caption:
            'Comparativo frontal de dois carretéis inteiros sob o mesmo torque nos discos de carbono: à esquerda, carretel cheio (raio r = R, drag nominal de 15 lb); à direita, rolo de linha reduzido à metade do raio (r = 0,5R), dobrando a tensão na linha para 30 lb.',
        },
      },
      {
        id: 'cap03-sec3',
        heading: 'Calibrando o Sistema em Equilíbrio',
        body: [
          'Antes de pisar no barco ou no barranco, o ajuste do conjunto segue uma disciplina clara. Primeiro, verifique o casamento de peso e potência: uma vara de ação rápida de 14–17 lb (carbono 24T/30T, passadores Fuji Alconite ou SiC) emparelhada a uma carretilha perfil baixo rápida (7.2:1 a 8.1:1) cria uma extensão cirúrgica para tucunarés e robalos. Em um torneio oceânico na classe 50 lb, uma vara de fibra de vidro/compósito com roller guides e cabo curvo #2 casa com uma 50W de 2 velocidades — e o comparativo de fábrica consolidado por varejistas especializados (como a Chaos Fishing) revela por que a Shimano Tiagra segue amplamente preferida nas frotas apesar de pesar mais de meio quilo acima das concorrentes (2,44 kg contra 1,90 kg da Penn International e 1,84 kg da Okuma Makaira): seus cliques sonoros precisos no ajuste de preset permitem equalizar meio ou um quilo de freio de forma idêntica em todo o jogo de varas do barco, e o sistema Hydrothermal autolubrifica o freio sob calor. Para adeptos do stand-up com multifilamento, modelos mais leves como a Penn VISX (que sobe para 60 lb de freio máximo na 50VISX com manutenção interna mais simples), Shimano Talica ou Accurate (placas de freio dos dois lados do carretel, porém mais exigente em revisões periódicas) ocupam o protagonismo.',
          'Sempre meça o drag inicial com uma balança de mola puxando a linha através dos passadores da vara em ângulo real de combate (entre 25% e 33% da resistência da linha) — nunca "no tato" puxando com a mão na saída da carretilha. E quando um peixe pesado esvaziar boa parte da bobina, faça o oposto do instinto de pânico: alivie levemente a alavanca ou a estrela para compensar o encolhimento do raio útil.',
        ],
        inlineFigure: {
          src: PLATES.fig01ReelsCompare,
          alt: 'Comparativo ilustrado em aquarela entre molinete, carretilha perfil baixo e carretilha oceânica lever drag',
          tag: 'FIGURA 3.2 · AS ARQUITETURAS DE TRAÇÃO',
          caption:
            'Molinete fixo (iscas leves, vento frontal, popping e surfcasting), Carretilha Perfil Baixo (arremesso de precisão) e Lever Drag de 2 velocidades (torque calibrado no oceano).',
        },
      },
      {
        id: 'cap03-sec4',
        heading: 'Fugindo do "Calça Branca"',
        body: [
          'O erro número um em carretilhas e molinetes carregados com trançada é enrolar multifilamento direto no carretel liso sem uma cama de monofilamento (backing): como a linha trançada é extremamente lisa, o bloco inteiro pode girar em falso ao redor do eixo sob tração (arbor slip), fazendo o novato achar que o drag quebrou. O segundo erro fatal é encher demais o carretel além da borda (gerando cabeleiras e laçadas) ou deixá-lo meio vazio (encurtando o arremesso e reduzindo o recolhimento real). O terceiro pecado é vergar a vara em trancos para soltar enrosco — gesto garantido para fraturar a ponta de carbono.',
        ],
      },
      {
        id: 'cap03-sec5',
        heading: 'Síntese de Retenção',
        body: [
          'Você agora olha para uma vara e uma carretilha como um engenheiro mecânico: separa potência de ação, conhece a física térmica e abrasiva dos passadores Fuji, calcula a velocidade real pelo IPT/CPT e compreende o aumento do drag quando o carretel esvazia. Mas existe um fio de frações de milímetro que conecta essa máquina ao peixe — e que, sozinho, responde pela maioria das perdas de troféus: linhas, líderes, nós, crimpagem e anzóis. Vamos destrinchá-lo no Capítulo 4.',
        ],
      },
    ],
    quiz: [
      {
        id: 'cap03-q1',
        chapterId: 'cap-03',
        question:
          'Em uma carretilha 50W com linha de 50 lb calibrada a 15 lb (30%) no carretel cheio (raio 45 mm), o que acontece com o drag efetivo quando o raio útil cai para 45% (~10,3% de volume restante) sem ninguém tocar na alavanca?',
        options: [
          'Cai para 7,5 lb porque sobrou menos peso de linha.',
          'Permanece cravado em 15 lb porque o lever drag compensa sozinho.',
          'Salta para 33,3 lb (66,7% da linha) pela relação F = τ / r, exigindo aliviar levemente a alavanca.',
          'Zera completamente entrando em freespool.',
        ],
        correctIndex: 2,
        explanation:
          'Com torque constante τ = F · r nos discos de freio, quando o raio útil r cai a 45% do inicial, a força real F divide por 0,45 e sobe de 15 lb para 33,3 lb.',
      },
      {
        id: 'cap03-q2',
        chapterId: 'cap-03',
        question:
          'Por que erguer exageradamente a vara na vertical (high-sticking) quando o peixe se aproxima do barco ou barranco provoca fratura imediata?',
        options: [
          'Porque a água salgada resfria a resina epóxi.',
          'Porque a alavanca deixa de distribuir-se pelo corpo estrutural do blank e concentra todo o esforço na ponta mais fina.',
          'Porque os passadores Fuji travam a linha acima de 60°.',
          'Porque só varas IM12 suportam ângulos verticais.',
        ],
        correctIndex: 1,
        explanation:
          'No high-sticking, desativa-se a reserva estrutural inferior do blank e sobrecarrega-se exclusivamente a ponta delgada de carbono.',
      },
      {
        id: 'cap03-q3',
        chapterId: 'cap-03',
        question:
          'Entre os quatro anéis cerâmicos da Fuji (Fazlite, Alconite, SiC e Torzite), qual lidera em condutividade térmica (~60 W/m·K) e qual entrega menor peso (~40% mais leve) e menor atrito?',
        options: [
          'Fazlite em condutividade térmica e Alconite em leveza.',
          'SiC lidera em condutividade térmica (~60 W/m·K) e Torzite lidera em leveza (~40% mais leve que SiC) e baixíssimo atrito (~1/5 do SiC).',
          'Anéis sólidos de titânio colorido produzidos pela Fuji.',
          'Alconite lidera em ambos os quesitos.',
        ],
        correctIndex: 1,
        explanation:
          'Segundo os dados técnicos Fuji/Rodhouse, o Carbeto de Silício (SiC) dissipa calor a ~60 W/m·K, enquanto o Torzite reduz massa na ponta e atrito ao mínimo.',
      },
      {
        id: 'cap03-q4',
        chapterId: 'cap-03',
        question:
          'O que é o fenômeno de "arbor slip" ao abastecer multifilamento e como preveni-lo?',
        options: [
          'Torção causada por recolher isca de hélice.',
          'O bloco inteiro de multifilamento liso gira em falso ao redor do eixo metálico sob tração, prevenido aplicando uma cama inicial (backing) de monofilamento.',
          'Desgaste do rolete de linha por falta de WD-40.',
          'Aumento do IPT quando o carretel esvazia.',
        ],
        correctIndex: 1,
        explanation:
          'Sem uma base de monofilamento (backing) ou fita apropriada, a linha trançada lisa patina em bloco sobre o tambor liso do carretel.',
      },
    ],
  },
];
