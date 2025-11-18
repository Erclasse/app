export interface Etapa {
  id: number;
  titulo: string;
  descricao: string;
  imagem?: any; 
  instrucoes?: string[];
}

export interface Treinamento {
  id: number;
  titulo: string;
  tipo: "dia" | "escola";
  etapas: Etapa[];
}

export const treinamentosData: Treinamento[] = [
  {
    id: 1,
    titulo: "Ambiente de Trabalho",
    tipo: "dia",
    etapas: [
      {
        id: 1,
        titulo: "Postura Ideal ao Sentar",
        descricao: "Regule a cadeira para que seus pés fiquem apoiados no chão e os joelhos formem um ângulo de 90°.",
        instrucoes: [
          "Mantenha as costas retas, respeitando as curvaturas naturais da coluna",
          "Pés totalmente apoiados no chão ou em suporte",
          "Joelhos formando ângulos de 90°",
          "Distribua o peso corporal uniformemente"
        ]
      },
      {
        id: 2,
        titulo: "Ajuste da Cadeira",
        descricao: "Configure sua cadeira corretamente para manter a ergonomia.",
        instrucoes: [
          "Altura adequada: Pés apoiados no chão",
          "Apoio lombar: Use almofada ou suporte",
          "Apoio para braços: Cotovelos próximos ao corpo formando 90°"
        ]
      },
      {
        id: 3,
        titulo: "Posição do Monitor",
        descricao: "Ajuste a tela do computador para que o topo esteja na linha dos olhos.",
        instrucoes: [
          "Monitor na altura dos olhos",
          "Evite inclinar a cabeça para frente",
          "Mantenha distância de 50-70cm da tela",
          "Regule o brilho para conforto visual"
        ]
      },
      {
        id: 4,
        titulo: "Organização da Mesa",
        descricao: "Configure seu espaço de trabalho de forma ergonômica.",
        instrucoes: [
          "Altura da mesa: Antebraços paralelos ao chão",
          "Teclado e mouse próximos e na mesma altura",
          "Boa iluminação para evitar esforço visual",
          "Itens de uso frequente ao alcance"
        ]
      },
      {
        id: 5,
        titulo: "Alongamento Matinal - Pescoço",
        descricao: "Exercício para despertar e ativar a circulação.",
        instrucoes: [
          "Incline a cabeça para a direita",
          "Aproxime a orelha do ombro",
          "Use a mão para aplicar leve pressão",
          "Mantenha por 15 segundos cada lado"
        ]
      },
      {
        id: 6,
        titulo: "Alongamento Matinal - Ombros",
        descricao: "Prepare os músculos dos ombros para o dia.",
        instrucoes: [
          "Estique o braço direito na frente do corpo",
          "Com a mão esquerda, puxe o braço em direção ao peito",
          "Mantenha por 15 segundos",
          "Troque de lado e repita"
        ]
      },
      {
        id: 7,
        titulo: "Postura do Gafanhoto",
        descricao: "Fortaleça as costas e melhore a postura.",
        instrucoes: [
          "Deite de barriga para baixo",
          "Braços ao longo do corpo",
          "Eleve braços e cabeça do chão",
          "Contraia as costas por 5 segundos",
          "Repita 5 vezes"
        ]
      },
      {
        id: 8,
        titulo: "Alongamento do Tronco - Meio do Dia",
        descricao: "Reduza a rigidez muscular durante o trabalho.",
        instrucoes: [
          "Sente-se com pernas cruzadas ou em cadeira",
          "Levante os braços acima da cabeça",
          "Incline o corpo para a direita",
          "Mantenha 15 segundos cada lado"
        ]
      },
      {
        id: 9,
        titulo: "Alongamento dos Flexores do Quadril",
        descricao: "Melhore a flexibilidade do quadril.",
        instrucoes: [
          "Fique em pé e dê um passo à frente",
          "Dobre o joelho da frente",
          "Mantenha a perna de trás esticada",
          "Segure por 15 segundos cada lado"
        ]
      },
      {
        id: 10,
        titulo: "Alongamento dos Pulsos - Tarde",
        descricao: "Alivie a tensão dos pulsos após digitação.",
        instrucoes: [
          "Estenda um braço à frente, palma para cima",
          "Com a outra mão, puxe dedos para baixo",
          "Mantenha por 15 segundos",
          "Troque de lado"
        ]
      },
      {
        id: 11,
        titulo: "Alongamento da Coluna Torácica",
        descricao: "Relaxe a região das costas superiores.",
        instrucoes: [
          "Sente-se em uma cadeira",
          "Coloque as mãos atrás da cabeça",
          "Gire a parte superior do corpo para a direita",
          "Olhe para trás e mantenha por 15 segundos",
          "Repita do outro lado"
        ]
      },
      {
        id: 12,
        titulo: "Hábitos Saudáveis",
        descricao: "Mantenha esses hábitos ao longo do dia.",
        instrucoes: [
          "Pausas regulares: levante a cada 30-60 minutos",
          "Beba água regularmente",
          "Esteja atento à sua postura",
          "Organize seu espaço de trabalho"
        ]
      }
    ]
  },
  {
    id: 2,
    titulo: "Ambiente Escolar",
    tipo: "escola",
    etapas: [
      {
        id: 1,
        titulo: "Por que a Postura Importa?",
        descricao: "Entenda a importância da postura correta no ambiente escolar.",
        instrucoes: [
          "Reduz risco de dores nas costas",
          "Previne fadiga muscular",
          "Evita lesões por esforço repetitivo",
          "Favorece respiração, digestão e concentração"
        ]
      },
      {
        id: 2,
        titulo: "Postura ao Sentar na Carteira",
        descricao: "Como sentar corretamente durante as aulas.",
        instrucoes: [
          "Coluna ereta respeitando curvaturas naturais",
          "Pés apoiados no chão",
          "Quadris e ombros alinhados",
          "Evite cruzar as pernas"
        ]
      },
      {
        id: 3,
        titulo: "Ajuste da Cadeira Escolar",
        descricao: "Configure sua posição na carteira.",
        instrucoes: [
          "Altura adequada: pés no chão, joelhos em 90°",
          "Costas encostadas no apoio",
          "Distribua o peso uniformemente",
          "Não incline para frente ou para os lados"
        ]
      },
      {
        id: 4,
        titulo: "Posição ao Estudar",
        descricao: "Mantenha boa postura ao ler e escrever.",
        instrucoes: [
          "Material de estudo na altura dos olhos",
          "Evite inclinar muito a cabeça",
          "Antebraços apoiados na mesa",
          "Iluminação adequada"
        ]
      },
      {
        id: 5,
        titulo: "Alongamento do Pescoço",
        descricao: "Relaxe a tensão do pescoço entre as aulas.",
        instrucoes: [
          "Incline a cabeça para cada lado",
          "Mantenha por 15 segundos",
          "Faça movimentos suaves",
          "Repita 3 vezes cada lado"
        ]
      },
      {
        id: 6,
        titulo: "Exercício para Ombros",
        descricao: "Alivie a tensão dos ombros.",
        instrucoes: [
          "Eleve os ombros em direção às orelhas",
          "Mantenha por 5 segundos",
          "Relaxe completamente",
          "Repita 5 vezes"
        ]
      },
      {
        id: 7,
        titulo: "Rotação de Punhos",
        descricao: "Previna dores por escrita prolongada.",
        instrucoes: [
          "Gire os punhos em círculos",
          "10 vezes para cada lado",
          "Movimentos lentos e controlados",
          "Faça entre as matérias"
        ]
      },
      {
        id: 8,
        titulo: "Torção da Coluna",
        descricao: "Mantenha a flexibilidade da coluna.",
        instrucoes: [
          "Sentado, gire o tronco para cada lado",
          "Mantenha por 15 segundos",
          "Mantenha quadris fixos",
          "Respire normalmente"
        ]
      },
      {
        id: 9,
        titulo: "Alongamento de Pernas",
        descricao: "Melhore a circulação das pernas.",
        instrucoes: [
          "Estique uma perna de cada vez",
          "Mantenha por 15 segundos",
          "Puxe a ponta do pé em sua direção",
          "Alterne entre as pernas"
        ]
      },
      {
        id: 10,
        titulo: "Pausas Durante os Estudos",
        descricao: "Importância das pausas regulares.",
        instrucoes: [
          "Levante a cada 45-60 minutos",
          "Caminhe um pouco",
          "Faça alongamentos leves",
          "Descanse os olhos olhando para longe"
        ]
      }
    ]
  },
  {
    id: 3,
    titulo: "Ambiente de Trabalho Seguro",
    tipo: "dia",
    etapas: [
      {
        id: 1,
        titulo: "Fundamentos da Ergonomia",
        descricao: "Entenda os princípios básicos da ergonomia no trabalho.",
        instrucoes: [
          "Adapte o ambiente ao trabalhador",
          "Previna lesões e desconfortos",
          "Aumente produtividade e bem-estar",
          "Mantenha consciência postural"
        ]
      },
      {
        id: 2,
        titulo: "Prancha para Fortalecimento",
        descricao: "Fortaleça o core e melhore a postura.",
        instrucoes: [
          "Deite de bruços",
          "Apoie antebraços e pés no chão",
          "Mantenha o corpo reto por 30 segundos",
          "Não deixe o quadril cair",
          "Repita 3 vezes"
        ]
      },
      {
        id: 3,
        titulo: "Ponte para Lombar",
        descricao: "Fortaleça a região lombar e glúteos.",
        instrucoes: [
          "Deite de costas",
          "Flexione os joelhos",
          "Eleve o quadril formando linha reta",
          "Mantenha por 15 segundos",
          "Repita 10 vezes"
        ]
      },
      {
        id: 4,
        titulo: "Gato e Camelo",
        descricao: "Melhore a flexibilidade da coluna.",
        instrucoes: [
          "Posição de quatro apoios",
          "Arqueie a coluna para cima (gato)",
          "Curve a coluna para baixo (camelo)",
          "Alterne lentamente 10 vezes"
        ]
      },
      {
        id: 5,
        titulo: "Alongamento dos Isquiotibiais",
        descricao: "Relaxe a parte posterior das coxas.",
        instrucoes: [
          "Sente na borda da cadeira",
          "Estenda uma perna para frente",
          "Incline-se para frente, costas retas",
          "Mantenha 15 segundos cada perna"
        ]
      },
      {
        id: 6,
        titulo: "Parte Inferior das Costas",
        descricao: "Alivie tensão lombar.",
        instrucoes: [
          "Fique em pé e cruze os braços",
          "Incline-se lentamente para frente",
          "Deixe cabeça e braços pendurarem",
          "Mantenha por 15 segundos",
          "Respire profundamente"
        ]
      },
      {
        id: 7,
        titulo: "Hidratação Adequada",
        descricao: "Mantenha-se hidratado durante o trabalho.",
        instrucoes: [
          "Beba água regularmente",
          "Mínimo de 2 litros por dia",
          "Mantenha garrafa na mesa",
          "Músculos hidratados = menos tensão"
        ]
      },
      {
        id: 8,
        titulo: "Organização do Ambiente",
        descricao: "Crie um espaço de trabalho eficiente.",
        instrucoes: [
          "Mantenha itens frequentes próximos",
          "Evite torções excessivas",
          "Boa iluminação natural e artificial",
          "Ambiente limpo e organizado"
        ]
      }
    ]
  }
];

export const getTreinamentoById = (id: number): Treinamento | undefined => {
  return treinamentosData.find(t => t.id === id);
};