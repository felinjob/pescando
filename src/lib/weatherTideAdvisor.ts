export type EnvironmentKind = 'praia' | 'estuario' | 'rio';
export type TideMoonKind = 'sizigia-enchente' | 'sizigia-vazante' | 'quadratura' | 'agua-parada';
export type WeatherTrendKind = 'estavel-sol' | 'pre-frente' | 'pos-frente-fria';

export interface WaterReadingAdvice {
  activityLevel: 'Alta' | 'Moderada' | 'Exigente';
  activityScore: number; // 0-100
  headline: string;
  whereToCast: string;
  timingNote: string;
  scienceFact: string;
}

/**
 * Pure deterministic advisor combining environment, tide/moon movement, and
 * weather trend into practical Brazilian field guidance grounded in aquatic science.
 */
export function evaluateWaterConditions(
  env: EnvironmentKind,
  tide: TideMoonKind,
  weather: WeatherTrendKind
): WaterReadingAdvice {
  let score = 62;

  if (tide === 'sizigia-enchente' || tide === 'sizigia-vazante') {
    score += 18;
  } else if (tide === 'quadratura') {
    score += 10;
  } else {
    score -= 18;
  }

  if (weather === 'pre-frente') {
    score += 14;
  } else if (weather === 'estavel-sol') {
    score += 6;
  } else {
    score -= 18;
  }

  const activityScore = Math.max(20, Math.min(96, score));
  const activityLevel: WaterReadingAdvice['activityLevel'] =
    activityScore >= 76 ? 'Alta' : activityScore >= 52 ? 'Moderada' : 'Exigente';

  const whereByEnv: Record<EnvironmentKind, string> = {
    praia:
      tide === 'sizigia-vazante'
        ? 'Mire as saídas de sangradouros (correntes de retorno) e a borda interna das canaletas mais fundas, onde o recuo arrasta tatuíras e corruptos.'
        : 'Concentre os arremessos no primeiro e segundo canal logo atrás da espuma que quebra sobre o banco de areia, evitando jogar em cima do raso seco.',
    estuario:
      tide === 'sizigia-enchente'
        ? 'Pesque nas bocas de gamboas e raízes de mangue recebendo água salgada mais limpa e oxigenada; robalos sobem acompanhando o camarão.'
        : 'Na vazante ou quadratura, trabalhe pontas de pedras, pilares de ponte e bocas de canal secundário onde a isca pequena escoa para o leito principal.',
    rio:
      weather === 'pos-frente-fria'
        ? 'Com água resfriada, procure poções mais fundos, remansos atrás de pedras e margens que recebem o primeiro sol da manhã.'
        : 'Priorize quebras de correnteza: encontros de água turva com água limpa, galhadas submersas e o lado calmo (remanso) logo após pontas de ilha.',
  };

  const headline =
    activityLevel === 'Alta'
      ? 'Janela muito favorável para alimentação ativa'
      : activityLevel === 'Moderada'
        ? 'Boa janela se você acertar estrutura e cadência'
        : 'Peixe mais seletivo: reduza tamanho da isca e velocidade';

  const timingNote =
    tide === 'agua-parada'
      ? 'No reponto (estofa de maré), a corrente para e muitos predadores descansam. Use o intervalo para revisar nós e se reposicionar para os primeiros 60 minutos de virada.'
      : 'Mesmo em dias bons, o amanhecer e o fim de tarde costumam dobrar a frequência de ataques porque a luz baixa reduz a vantagem visual das presas.';

  const scienceFact =
    weather === 'pre-frente'
      ? 'A janela pré-frente rende bem pela soma de nebulosidade crescente (menos luz direta na água) e vento agitando a superfície, não por dor na bexiga natatória: uma queda forte de 0,09 inHg equivale a apenas 3 cm de profundidade.'
      : weather === 'pos-frente-fria'
        ? 'Após uma frente fria, o resfriamento súbito da camada superficial desacelera o metabolismo de peixes tropicais como tucunaré e robalo. Iscas suspending com pausas de 4 a 8 segundos destravam a pescaria.'
        : 'Com tempo estável, a temperatura e o oxigênio dissolvido mantêm os peixes previsíveis. Na praia e no estuário, a movimentação da maré passa a ser o principal relógio de alimentação.';

  return {
    activityLevel,
    activityScore,
    headline,
    whereToCast: whereByEnv[env],
    timingNote,
    scienceFact,
  };
}
