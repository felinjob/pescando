export type WaterClarity = 'clear' | 'stained' | 'muddy';
export type TempCondition = 'warm-active' | 'cold-front';
export type DepthTarget = 'surface' | 'midwater' | 'bottom';

export interface LureAdvice {
  lureFamily: string;
  colorPalette: string;
  retrieveCadence: string;
  soundProfile: string;
  rationale: string;
}

/**
 * Pure recommendation engine for the "Qual Isca Usar Agora?" field helper.
 * Grounded in underwater optical absorption (O-H red attenuation) and fish metabolism.
 */
export function recommendLureStrategy(
  clarity: WaterClarity,
  temp: TempCondition,
  depth: DepthTarget
): LureAdvice {
  const isCold = temp === 'cold-front';

  if (depth === 'surface') {
    const colorPalette =
      clarity === 'clear'
        ? 'Natural translúcida, dorso oliva/prata ou transparente com reflexo holográfico'
        : clarity === 'stained'
          ? 'Osso, branca cabeça vermelha ou dourada com barriga laranja'
          : 'Preta sólida (silhueta forte contra o céu) ou verde-limão (chartreuse) vibrante';

    return {
      lureFamily: isCold
        ? 'Stick lento ou Zara silenciosa (trabalho cadenciado sem pressa)'
        : clarity === 'muddy'
          ? 'Popper ou Hélice (deslocam muita água para a linha lateral detectar)'
          : 'Zara (Walk-the-Dog) ou Stick de superfície',
      colorPalette,
      retrieveCadence: isCold
        ? 'Toques curtos com pausas de 2 a 4 segundos, dando tempo para o peixe subir.'
        : 'Ritmo contínuo em zigue-zague com 1 pausa curta a cada 5 ou 6 toques.',
      soundProfile:
        clarity === 'clear' && isCold
          ? 'Silenciosa (silent), já que barulho excessivo espanta predador em água cristalina e fria.'
          : clarity === 'muddy'
            ? 'Rattlin grave ou splash forte para o peixe localizar pela vibração.'
            : 'Rattlin médio ou som natural de água cortada.',
      rationale:
        clarity === 'clear'
          ? 'Na flor d’água límpida o peixe enxerga cada detalhe contra a luz: silhueta realista e cores naturais convencem muito mais do que brilho exagerado.'
          : 'Com pouca visibilidade na superfície, o ataque nasce na linha lateral antes dos olhos. Contraste forte (osso ou preto) somado ao deslocamento de água faz a diferença.',
    };
  }

  if (depth === 'midwater') {
    const colorPalette =
      clarity === 'clear'
        ? 'Prata, azul-sardinha, transparente ou fantasma (ghost)'
        : clarity === 'stained'
          ? 'Chartreuse, firetiger, dourado ou branco pérola'
          : 'Amarelo-limão, laranja fluorescente ou preto-com-dourado de alto contraste';

    return {
      lureFamily: isCold
        ? 'Jerkbait Suspending (pára imóvel na coluna d’água sem subir nem afundar)'
        : 'Plug de meia-água (Twitch Bait / Crankbait) ou Shad de silicone no Jighead',
      colorPalette,
      retrieveCadence: isCold
        ? '2 toques secos de ponta de vara + pausa longa de 4 a 8 segundos imóvel.'
        : 'Recolhimento moderado alternando 3 toques de ponta com pausas de 1 a 2 segundos.',
      soundProfile:
        clarity === 'muddy'
          ? 'Chocalho (rattlin) forte para destacar o alvo na água turva.'
          : 'Chocalho discreto ou isca silenciosa com nado errático.',
      rationale: isCold
        ? 'Em frente fria o metabolismo do peixe cai e ele recusa perseguir isca rápida. A pausa longa da isca suspending na altura do nariz provoca o ataque por reflexo.'
        : 'Entre 2 e 10 m o vermelho já começa a apagar pelas moléculas de água: tons prateados, verdes e contrastes naturais mantêm o brilho visível por mais metros.',
    };
  }

  // bottom
  const colorPalette =
    clarity === 'clear'
      ? 'Camarão natural, motor-oil, prata/azul ou rosa-claro (em parcéis fundos, glow/UV)'
      : clarity === 'stained'
        ? 'Chartreuse com glitter, branco leitoso ou laranja-glow'
        : 'Preto/roxo com cauda chartreuse ou glow fosforescente bem carregado';

  return {
    lureFamily: isCold
      ? 'Camarão soft no Jighead leve ou Jig de pena arrastado bem devagar no fundo'
      : 'Metal Jig (Slow Pitch), Shad no Jighead ou Jumping Jig vertical',
    colorPalette,
    retrieveCadence: isCold
      ? 'Pequenos saltos de 20 cm rente ao fundo, deixando a isca descansar 3–5 segundos na areia/pedra.'
      : 'Toques firmes para cima acompanhando a queda com a linha tensa (80% das pancadas ocorrem na descida!).',
    soundProfile:
      clarity === 'muddy'
        ? 'Cauda paddletail de alta vibração ou jighead com chocalho (glass rattle).'
        : 'Vibração sutil de queda em folha (flutter) ou toque seco no fundo.',
    rationale:
      'No fundo, a luz vermelha já desapareceu completamente (>6 m). O que dispara o instinto do predador é a queda natural rente à estrutura, a vibração na linha lateral e o contraste UV/silhueta.',
  };
}
