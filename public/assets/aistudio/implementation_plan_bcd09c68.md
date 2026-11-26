# Revisão Sistemática e Plano de Direção de Arte: Aprendendo a Pescar

Este documento estabelece a **Constituição Artística** e o **Mapa Completo de Intenção Visual** para retrabalhar integralmente todas as ilustrações do curso, eliminando inconsistências de estilo, composições sem sentido físico (como a mesa com água embaixo no Capítulo 02) e reaproveitamentos artificiais. Mantemos intactos apenas a **Hero da Página Inicial** (padrão sutil inspirado em Escher sobre aguada azul-turquesa) e a **Galeria de 22 Espécies em Aquarela** (que também alimenta os 3 carimbos do Diploma); todo o restante será recriado do zero em diálogo direto com os textos de cada capítulo.

> [!IMPORTANT]
> **Decisões para sua validação antes de gerarmos a primeira arte**
> - **Preservação confirmada**: Mantemos exclusivamente a Hero da página inicial e as 22 ilustrações da Galeria de Espécies (e seus carimbos). Todas as antigas capas, pranchas técnicas e ilustrações de meio de texto serão aposentadas e nunca mais reutilizadas.
> - **Fim da obrigatoriedade de "corte isométrico com água"**: Capas de temas secos (como Engenharia da Tralha ou Vida de Cais) passam a usar composição naturalista coerente com o objeto real, em vez de forçar blocos d'água artificiais. O corte hidrográfico fica reservado exclusivamente a onde há água e relevo de verdade (como Leitura de Água).
> - **Escolha de volume de ilustrações de meio de texto**: Este plano cataloga **26 peças inéditas** (7 capas + 5 pranchas técnicas interativas + 14 ilustrações editoriais no meio dos textos, 2 por capítulo). Se preferir um escopo mais enxuto e rápido de gerar em menos ciclos, podemos reduzir o miolo para **1 ilustração editorial por capítulo (19 peças no total)**. Confirme se prefere o catálogo completo (26) ou enxuto (19), ou ajuste qualquer cena abaixo antes de aprovar.

> [!WARNING]
> **Nota prática sobre geração em lotes**
> Como o gerador de imagens possui limites temporários de cota por janela de tempo, a produção seguirá **3 lotes sequenciais e independentes** (Lote 1: 7 Capas; Lote 2: 5 Pranchas Interativas com recalibração exata de hotspots; Lote 3: Ilustrações Editoriais de Meio de Texto), garantindo que nenhuma imagem quebrada ou antiga permaneça visível durante a transição.

---

## 1. Diagnóstico do Estado Atual e Objetivo da Reforma

### Por que a arte anterior perdeu coerência
1. **Desconexão física com o texto**: A tentativa de forçar "miniaturas isométricas em bloco de água" em todos os capítulos gerou contradições visuais (por exemplo, uma bancada de madeira com um aquário suspenso por baixo no Capítulo 02, quando o texto trata de engenharia seca de blanks de carbono, carretilhas e nós).
2. **Mistura de escolas gráficas**: Conviviam lado a lado dioramas 3D estilizados, diagramas técnicos planos, traços de espessuras distintas e lavagens de cor com temperaturas diferentes.
3. **Reaproveitamento sem aderência textual**: Artes criadas para uma finalidade anterior foram reaproveitadas no meio de parágrafos cujo assunto específico pedia outra cena (por exemplo, a seção de física da bobina vazia ou os três tipos de rios amazônicos não tinham imagem dedicada).

### O que a nova direção entrega
- **Um único "Caderno de Campo & Atlas Editorial"**: Cada página do curso parecerá ilustrada pelo mesmo artista naturalista, com o mesmo pincel, a mesma tinta nanquim e a mesma folha de papel branco puro, exatamente como um grande especial ilustrado de revista científica unido a um livro clássico de campo.
- **Intenção pedagógica antes da decoração**: Nenhuma imagem entra apenas para "enfeitar". Cada arte existe para concretizar visualmente um conceito central do parágrafo vizinho (óptica subaquática, braço de alavanca do carretel, comportamento de aves marinhas, reanimação correta do peixe, etiqueta de convés).

---

## 2. Constituição Artística (Bíblia Técnica Unificada)

Todas as 26 ilustrações inéditas obedecerão rigorosamente às 7 regras abaixo, aplicadas em todos os prompts de geração e revisadas visualmente uma a uma antes da publicação.

### 2.1 Técnica e Mídia
- **Mídia principal**: Aquarela naturalista contemporânea (*wet-on-wet* suave nas aguadas atmosféricas + *wet-on-dry* preciso nos detalhes mecânicos e biológicos) combinada com bico de pena fino em nanquim mineral.
- **Traço de contorno**: Nanquim **Ardósia Profundo (`#243442`)** de espessura fina e orgânica (0,2 mm a 0,4 mm visual), nunca preto puro pesado (`#000000`) e nunca estilo desenho animado ou vetor chapado.
- **Acabamento de borda**: Vinheta aberta sobre **fundo branco puro (`#FFFFFF`)**, com as extremidades da aguada diluindo-se organicamente no papel branco. Proibidas molduras retangulares, cantos quadrados cortados, fundos creme envelhecidos, sombras projetadas artificiais de 3D ou manchas sépia.
- **Zero texto embutido na arte**: Nenhuma ilustração conterá letras, números, setas ou legendas desenhadas pela IA. Toda rotulagem técnica, legenda e numeração de hotspot pertence à camada tipográfica do site, garantindo nitidez, tradução perfeita em português, acessibilidade e modo escuro impecável.

### 2.2 Paleta Mineral Controlada (5 Pigmentos Fixos)
Para que a Galeria de Espécies, as Capas, as Pranchas Interativas, as 7 Insígnias do Passaporte e as Aguadas de fundo falem a mesma língua, toda a paleta deriva dos mesmos 5 pigmentos minerais:

| Pigmento | Código de Referência | Papel na Composição |
| :--- | :--- | :--- |
| **Azul Cobalto Náutico** | `#1A5FA8` | Águas profundas, talude oceânico, elementos metálicos anodizados e detalhes IGFA. |
| **Turquesa Atlântico** | `#1F8A8C` | Águas costeiras, transparência subaquática, espuma de esteira e aguadas atmosféricas. |
| **Verde Mangue & Mata** | `#2D7D54` | Vegetação ribeirinha, ilhas-reserva, conservação e indicadores de soltura segura. |
| **Ocre & Siena Dourado** | `#C88A3B` | Madeira de cais/barcos clássicos, areia de praia, detalhes em latão/cortiça e luz solar. |
| **Nanquim Ardósia & Cinza-Prata** | `#243442` / `#7A8B99` | Desenho estrutural em bico de pena, fibra de carbono, aço inox, alumínio usinado e sombras leves. |

*(Toques pontuais de Coral Terroso `#C84B31` são permitidos apenas quando o objeto real exige, como uma isca artificial chamativa, uma bandeira específica de torneio ou a faixa de absorção vermelha na coluna d'água).*

### 2.3 Iluminação, Câmera e Três Famílias Composicionais
- **Luz fixa universal**: Luz natural difusa de manhã clara vinda do canto superior esquerdo (posição 10h), criando realces brilhantes discretos em superfícies molhadas e metais, sem sombras duras nem iluminação dramática noturna.
- **Proibição de clichês**: Zero brilho neon, zero estética 3D plástica, zero "aquário flutuante" em temas que não envolvem água, zero papel amarelado antigo.

```
┌─────────────────────────────────────────────────────────────────────────┐
│                   SISTEMA DE COERÊNCIA ARTÍSTICA                        │
│       (Mesmo pincel · Mesmo nanquim #243442 · Mesmo papel #FFFFFF)      │
└───────────────────┬─────────────────────┬───────────────────────────────┘
                    │                     │
      ┌─────────────▼─────────────┐ ┌─────▼───────────────────────┐
      │  FAMÍLIA A · CAPAS (7)    │ │ FAMÍLIA B · MIOLO (14)      │
      │  Proporção 4:3            │ │ Proporção 16:9 ou 4:3       │
      │  Vinheta editorial aberta │ │ Cena narrativa de um trecho │
      │  Ângulo natural ao tema   │ │ específico do capítulo      │
      │  (seco ou aquático real)  │ │ Zero texto na arte          │
      └─────────────┬─────────────┘ └─────┬───────────────────────┘
                    │                     │
      ┌─────────────▼─────────────────────▼───────────────────────┐
      │  FAMÍLIA C · PRANCHAS INTERATIVAS DE LABORATÓRIO (5)      │
      │  Proporção 16:9 / 4:3 · Enquadramento ortográfico/oblíquo │
      │  Calibradas para receber Hotspots/SVGs sem sobreposição   │
      └───────────────────────────────────────────────────────────┘
```

---

## 3. Mapa Sistemático de Intenção Visual (Peça por Peça)

Abaixo está o estudo completo de cada arte ao longo do site, dividido por área, indicando exatamente **o trecho do texto que a fundamenta**, **o enquadramento/composição** e **a intenção visual e pedagógica**.

### 3.1 Preservações (Não Alterar)
| Local no Site | Status | Justificativa |
| :--- | :--- | :--- |
| **Hero da Página Inicial** | **MANTER** | Padrão sutil de peixes entrelaçados inspirado em Escher sobre aguada azul-turquesa já validado. |
| **Galeria de Espécies (22 peixes)** | **MANTER** | Pranchas naturalistas já harmonizadas em fundo branco puro `#FFFFFF`, integradas aos carimbos do Diploma. |

---

### 3.2 Família A: As 7 Capas de Capítulos (`4:3`, Vinheta Editorial em Aquarela)

| Cap. | Título & Tema Central | Composição & Câmera (Coerente com o Tema) | Intenção Visual & Vínculo com o Texto |
| :--- | :--- | :--- | :--- |
| **Cap. 01** | **Primeiros Passos, Tradição dos Iate Clubes e Recordes** | **Cena marítima editorial em perspectiva natural (3/4)**: ao fundo suave, o perfil da costa do Sudeste brasileiro com uma lancha esportiva clássica navegando para o mar azul; em primeiro plano limpo, um conjunto equilibrado (molinete clássico + vara leve apoiados sobre cabo náutico enrolado). | Unir de imediato os dois pilares do texto: quase um século de tradição náutica brasileira (ICRJ 1934, recordes mundiais) e a porta de entrada acolhedora do primeiro kit equilibrado. |
| **Cap. 02** | **Engenharia da Tralha: Varas, Carretilhas, Linhas e Nós** | **Natureza-morta técnica em vista 3/4 de topo sobre papel branco (100% SECA, sem água embaixo)**: segmento de vara de carbono com passador cerâmico Fuji, carretilha metálica precisa, dois carretéis (multifilamento trançado e fluorocarbono translúcido) e um nó FG limpo em destaque ao lado. | Corrigir completamente a incoerência anterior ("mesa com água"). Transmitir precisão de oficina náutica e engenharia de materiais antes mesmo da primeira linha de texto. |
| **Cap. 03** | **Clima, Marés, Oceanografia e Leitura de Água** | **Corte hidrográfico naturalista em perspectiva aérea oblíqua**: único capítulo em que o recorte de água e relevo nasce organicamente do assunto, ligando uma curva de rio com remanso e galhada submersa a uma praia com banco de areia, canaleta escura e sangradouro, sob nuvens leves de pré-frente e uma lua discreta. | Mostrar em um único olhar que a água tem "relevo e estradas invisíveis" (a regra dos 90% dos peixes em 10% da água), convidando o leitor a aprender a ler rios e praias. |
| **Cap. 04** | **Iscas Artificiais, Técnicas Brasileiras, Corrico e Eletrônica** | **Composição subaquática e de superfície em corte fluido (sem caixa rígida)**: na linha d'água ondulada, uma isca Zara deixando rastro de espuma enquanto abaixo deslizam um Jerkbait de meia-água, um Camarão Soft e um Metal Jig prateado em queda diagonal; ao longe na superfície, pequena silhueta de lancha em corrico. | Traduzir a abertura do capítulo ("três andares da água: superfície, meia-água e fundo") somada à riqueza das técnicas brasileiras do mangue ao alto-mar. |
| **Cap. 05** | **Anzóis, Barotrauma, Biologia e Pesque-e-Solte Científico** | **Cena de campo luminosa à flor d'água**: mãos humanas limpas parcialmente submersas sustentando na horizontal um grande peixe brasileiro (robalo ou dourado) em água cristalina turquesa, com anéis suaves de água se abrindo e o detalhe sutil de um anzol circular sem farpa apoiado fora da boca. | Substituir o aspecto clínico/frio de uma cabeça isolada por uma capa empática, científica e viva que celebra o manejo horizontal e a devolução saudável. |
| **Cap. 06** | **Regras IGFA, Bastidores de Torneios, Bandeiras e Lei 2026** | **Cena náutica de iate clube em perspectiva natural**: tangão de boreste diagonal contra céu claro hasteando a adriça de bandeiras coloridas de soltura (invertidas ao vento), acompanhado em primeiro plano discreto por uma bússola marítima de latão, trena de medição e ilha costeira preservada ao fundo. | Condensar ética competitiva (IGFA e hierarquia de bandeiras de soltura) e respeito às áreas protegidas brasileiras em uma imagem elegante e institucional. |
| **Cap. 07** | **Vida de Cais, Manutenção, Etiqueta e Deck de Revisão** | **Cena de fim de tarde sobre deck de madeira de píer (acima da água, sem corte de aquário)**: suporte de varas enxaguadas com névoa fina de água doce, pano de microfibra dobrado, tênis náutico de sola clara, óculos polarizados e saco estanque, com a água calma da marina refletindo o pôr do sol ao fundo. | Representar literalmente o "ritual de 5 minutos no cais" e a etiqueta de bordo, encerrando a jornada com clima acolhedor de fim de pescaria. |

---

### 3.3 Família C: As 5 Pranchas Técnicas Interativas (Substituição Total + Recalibração)

Estas 5 artes são o palco dos laboratórios clicáveis do curso. Todas serão recriadas do zero com a mesma técnica de aquarela + nanquim ardósia sobre branco puro `#FFFFFF`, desenhadas com zonas visuais bem separadas para que nenhum marcador interativo encoste em outro ou saia do quadro.

| Prancha Lab | Capítulo & Laboratório | Estrutura Visual Projetada | Alinhamento com os Hotspots / Camadas |
| :--- | :--- | :--- | :--- |
| **Lab 2.1** | Cap. 02 · Prancha de Varas (`RodAnatomyLab`) | **Composição científica em duas metades limpas (`16:9`)**: à esquerda, 4 arcos graduais de flexão de vara saindo do mesmo eixo (Extra-Rápida no topo até Parabólica embaixo); à direita, 3 estudos ampliados empilhados verticalmente (corte da trama de carbono, passador Fuji K-Frame cerâmico e reel seat/cabo). | Os 5 pontos clicáveis (`01` a `05`) encaixam em áreas claras e bem espaçadas, preservando a leitura completa da peça ao clicar e no zoom localizado. |
| **Lab 2.2** | Cap. 02 · Corte da Carretilha (`ReelCutawayLab`) | **Vista lateral em corte técnico transparente (`16:9`)**: carretilha oceânica Lever Drag 2-Speed desenhada com rigor mecânico em aquarela prateada e azul-cobalto, revelando claramente a alavanca superior de freio, engrenagens à esquerda, carretel central com camadas de linha e discos de carbono à direita. | Os 4 pontos (`Alavanca`, `Engrenagens 2-Speed`, `Carretel/Camadas` e `Discos de Carbono`) ficam distribuídos nos quatro quadrantes sem aglomeração. |
| **Lab 3.1** | Cap. 03 · Prancha de Leitura de Água (`WeatherAndWaterLab`) | **Mapa hidrográfico panorâmico em vista aérea oblíqua (`16:9`)**: lado esquerdo mostra curva de rio com remanso calmo e tronco submerso; lado direito abre-se para a praia com canaleta escura paralela à areia, banco raso espumado e sangradouro entre bancos. | Enquadramento mais aberto que a capa, calibrado para os 5 hotspots (`Remanso`, `Galhada`, `Canaleta`, `Banco de Areia`, `Sangradouro`) sem qualquer sobreposição. |
| **Lab 4.1** | Cap. 04 · Prancha do Spread Oceânico (`OceanTacticsLab`) | **Vista superior limpa (top-down editorial, `16:9`)**: lancha Sportfisher centralizada no terço superior com tangões (outriggers) abertos simetricamente e esteira em V de espuma branca e água azul-cobalto mostrando claramente da 1ª à 7ª onda. | Desenhada sob medida para as 6 posições (`Teasers`, `Short Corner`, `Long Corner`, `Short Rigger`, `Long Rigger`, `Shotgun`) caírem exatamente sobre as ondas corretas. |
| **Lab 5.1** | Cap. 05 · Anatomia de Anzóis (`HookAnatomyDiagram`) | **Estudo anatômico lateral limpo da cabeça de um Robalo (`4:3`)**: perfil de boca entreaberta mostrando com precisão a comissura labial (canto da boca) e a cavidade interna/arcos branquiais, **sem nenhum anzol desenhado na imagem**, sobre branco puro `#FFFFFF`. | Permite que o overlay vetorial preciso do Circle Hook Inline (0°), Offset (15°) e Anzol J se encaixe milimetricamente no canto da boca ou na garganta sem desalinhamentos. |

---

### 3.4 Família B: As 14 Ilustrações Editoriais de Meio de Texto (Ancoradas nos Trechos)

Cada imagem abaixo ilustra um trecho específico que hoje é apenas texto denso, criando ritmo visual de revista científica (*Superinteressante*) ao longo da leitura. *(As marcadas com ★ compõem a opção enxuta de 1 por capítulo caso você prefira 19 peças ao todo).*

| Cap. | Seção do Texto Ancorada | Código | Cena & Intenção Visual (Aquarela + Nanquim sobre `#FFFFFF`) |
| :--- | :--- | :--- | :--- |
| **Cap. 01** | *De 1934 ao topo do mundo* (Lancha *Sayonara* 1961 / 1º Torneio 1963) | **Fig. 1.1 ★** | Lancha clássica esportiva dos anos 1960 em casco claro e madeira ocre cortando as águas azuis com bandeirola náutica, celebrando o nascimento da pesca oceânica no eixo Rio–Vitória–Ilhabela. |
| **Cap. 01** | *Seu primeiro kit: Molinete vs. Carretilha* | **Fig. 1.2** | Estudo comparativo lado a lado (sem texto) de um molinete 2500 sob a vara versus uma carretilha perfil baixo sobre a vara, tornando intuitiva a diferença mecânica antes da compra do primeiro kit. |
| **Cap. 02** | *A física traiçoeira da bobina vazia* | **Fig. 2.1 ★** | Comparação visual limpa de dois carretéis em corte: à esquerda, carretel cheio (raio grande, alavanca longa); à direita, carretel pela metade (raio reduzido, linha tensa entrando na água), visualizando por que a tensão dobra em corridas longas. |
| **Cap. 02** | *Óptica do fluorocarbono vs. nylon* | **Fig. 2.2** | Corte subaquático transparente em água cristalina com raios solares oblíquos atingindo dois fios paralelos: um de nylon refletindo brilho prateado perceptível e outro de fluorocarbono quase dissolvido na água diante de um robalo curioso. |
| **Cap. 03** | *O mundo visto pelos olhos do peixe (absorção de cores)* | **Fig. 3.1 ★** | Coluna d'água vertical em aguada gradiente (da superfície iluminada ao azul profundo) onde pequenas iscas idênticas mudam progressivamente de vermelho vivo no topo para cinza/silhueta azulada no fundo, explicando a absorção óptica sem uma única palavra desenhada. |
| **Cap. 03** | *Os 3 mundos da Amazônia (águas pretas, brancas e claras) & Radar das aves* | **Fig. 3.2** | Cena oceânica do "radar natural": balseiro flutuante com algas fazendo sombra para dourados-do-mar, enquanto trinta-réis beliscam a flor d'água, atobás mergulham em flecha e uma fragata plana no topo do céu. |
| **Cap. 04** | *Iscas artificiais nos três andares + rigs soft* | **Fig. 4.1 ★** | Vinheta subaquática em três planos naturais: Popper/Zara riscando a película superior, Jerkbait parado na meia-água e Camarão Soft em montagem anti-enrosco deslizando entre raízes de mangue. |
| **Cap. 04** | *Slow Pitch Jigging no parcel* | **Fig. 4.2** | Metal jig facetado com *assist hooks* planando na diagonal (movimento de folha caindo) sobre uma laje rochosa azulada enquanto um olho-de-boi se aproxima em curva. |
| **Cap. 05** | *Reanimação no costado da lancha (sempre para a frente)* | **Fig. 5.1 ★** | Vista de cima/lateral próxima à borda da lancha em movimento suave para a frente: mãos com luvas seguram firmemente o bico de um sailfish com a vela azulada à flor d'água enquanto filetes suaves de água oxigenada atravessam suas guelras. |
| **Cap. 05** | *Barotrauma e descompressor (Lei de Boyle)* | **Fig. 5.2** | Corte vertical de água azul mostrando um descompressor descendo preso a peso levando uma garoupa de volta à laje funda, com bolhas de ar visivelmente maiores perto do topo e bem comprimidas junto ao fundo. |
| **Cap. 06** | *Bastidores de um torneio e Official Release* | **Fig. 6.1 ★** | Momento exato do *Official Release* em campeonato: marinheiro tocando o líder ao lado do casco branco com o peixe de bico visível na espuma enquanto outro tripulante registra a soltura viva na câmera, sem gaff nem abate. |
| **Cap. 06** | *5 Unidades de Conservação e santuários costeiros* | **Fig. 6.2** | Paisagem serena de ilhas costeiras brasileiras rochosas (inspiração Cagarras/Alcatrazes) com vegetação verde-mangue, aves sobrevoando e cardumes livres nadando sobre o recife preservado abaixo da superfície. |
| **Cap. 07** | *Cinco minutos no cais: o ritual pós-mar* | **Fig. 7.1 ★** | Estudo limpo de bancada sombreada: borrifador soltando névoa delicada de água doce sobre uma carretilha com drag fechado e passadores apoiados sobre toalha de microfibra seca, traduzindo o cuidado suave sem jato forte. |
| **Cap. 07** | *Etiqueta de convés e a Lei Suprema da Banana* | **Fig. 7.2** | Vinheta leve e bem-humorada de caderno de campo reunindo os itens amigos do convés (calçado náutico branco, tubo de protetor em creme, óculos polarizados, maçã e uvas) contrastados com uma pequena banana em destaque discreto num cantinho marcado com um "X" leve em aquarela coral. |

---

### 3.5 Elementos Vetoriais & Carimbos (Harmonização Final de Paleta)
- **7 Insígnias do Passaporte**: Manter o formato de medalhão em aquarela, ajustando os hexadecimais das aguadas para bater 100% com os 5 pigmentos minerais da Seção 2.2.
- **3 Carimbos de Peixes Nobres (`Marlin-Azul`, `Dourado`, `Robalo-Flecha`)**: Manter intactas as artes da Galeria de Espécies, ajustando a tinta dos anéis de carimbo para o Azul Cobalto `#1A5FA8`, Ocre Dourado `#B37424` e Verde Mangue `#2D7D54`.
- **Gotas e Manchas de Aquarela de Fundo**: Alinhar suas tonalidades suaves (8%–12% de opacidade) exatamente aos mesmos pigmentos minerais.

---

## 4. Plano de Execução, Controle de Qualidade e Integração

### 4.1 Fluxo de Produção em 3 Lotes Controlados
```
  [Aprovação deste Plano]
             │
             ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ LOTE 1 · AS 7 CAPAS DE CAPÍTULOS (Família A)                        │
  │ Geração sob a Constituição Artística → Inspeção visual uma a uma →  │
  │ Normalização de fundo #FFFFFF puro → Substituição imediata no curso │
  └──────────────────────────────────┬──────────────────────────────────┘
                                     ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ LOTE 2 · AS 5 PRANCHAS INTERATIVAS DE LABORATÓRIO (Família C)       │
  │ Geração calibrada para overlays → Inspeção visual → Recalibração    │
  │ exata das coordenadas xPct/yPct dos hotspots e do SVG de anzóis     │
  └──────────────────────────────────┬──────────────────────────────────┘
                                     ▼
  ┌─────────────────────────────────────────────────────────────────────┐
  │ LOTE 3 · ILUSTRAÇÕES EDITORIAIS DE MEIO DE TEXTO (Família B)        │
  │ Geração das cenas ancoradas nos trechos → Inserção nos capítulos →  │
  │ Remoção física das artes aposentadas → Auditoria final no navegador │
  └─────────────────────────────────────────────────────────────────────┘
```

### 4.2 Checklist Obrigatório de Aprovação por Imagem (Gate de Qualidade)
Antes de integrar qualquer nova ilustração ao site, ela será inspecionada visualmente contra 6 critérios eliminatórios:
1. **Fundo branco puro (`#FFFFFF`)**: Cantos e bordas sem retângulos visíveis, sem fundo creme/bege e sem bordas cortadas bruscamente.
2. **Zero texto ou símbolos estranhos**: Nenhuma palavra, número ou letra inventada dentro da pintura.
3. **Coerência física com o texto**: O objeto ou cena faz sentido real (equipamento seco em superfície neutra; água apenas onde o assunto envolve ambiente aquático).
4. **Unidade de traço e pigmento**: Mesma linha fina em nanquim ardósia e os 5 pigmentos minerais, combinando organicamente com a Galeria de Espécies e a Hero.
5. **Compatibilidade com Modo Claro e Modo Escuro**: Integração harmoniosa nos estágios claros de prancha sem halos ou perda de contraste nas legendas.
6. **Alinhamento de Hotspots (para a Família C)**: Verificação real no navegador (desktop 1440px e mobile 390px) garantindo que cada marcador aponte exatamente para a peça descrita sem encobrir detalhes críticos.

### 4.3 Limpeza de Ativos Aposentados
Ao final dos lotes, todas as imagens antigas substituídas serão removidas do diretório de imagens e desconectadas do registro de pranchas, garantindo que **nenhuma arte antiga permaneça em uso ou aumente o peso do aplicativo**.
