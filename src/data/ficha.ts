import type { Dia, Exercicio, Padrao, TipoDia } from '../types'

/**
 * Constrói um exercício. O termo de busca do YouTube segue o padrão
 * "<nome do exercício> execução correta", gerado automaticamente a partir do nome.
 * `opcoes` cobre os casos fora da régua: cardio contínuo registra nível da
 * máquina em vez de kg e pede um termo de busca próprio.
 */
function ex(
  id: string,
  nome: string,
  padrao: Padrao,
  series: number,
  reps: string,
  descansoSeg: number,
  dica: string,
  opcoes?: { unidadeCarga?: string; busca?: string },
): Exercicio {
  return {
    id,
    nome,
    padrao,
    series,
    reps,
    descansoSeg,
    dica,
    buscaYoutube: opcoes?.busca ?? `${nome} execução correta`,
    ...(opcoes?.unidadeCarga ? { unidadeCarga: opcoes.unidadeCarga } : {}),
  }
}

/**
 * A ficha é fixa e vive no código. Ordem: Segunda → Domingo.
 * O id do exercício é a chave do histórico de cargas: ele não muda quando o
 * exercício troca de dia (por isso `escada-ter` está na quarta), e um exercício
 * com carga não comparável ganha id novo (halteres → máquina no inclinado).
 */
export const FICHA: Dia[] = [
  {
    id: 'seg',
    diaSemana: 'Segunda',
    titulo: 'Pernas — Força de Subida',
    subtitulo: 'Perna descansada do fim de semana, carga alta e poucas reps: é força que empurra ladeira acima.',
    tipo: 'treino',
    exercicios: [
      ex('step-up-alto', 'Step-up alto com halteres', 'unilateral', 4, '6–8/perna', 120, 'Banco na altura do joelho ou acima — é o degrau da subida íngreme. Suba empurrando o calcanhar de cima, sem impulso da perna de trás, e desça em 2s. Fechou as 4 séries em 8/perna? Sobe 2 kg em cada halter na semana seguinte.'),
      ex('agachamento', 'Agachamento (barra ou Smith)', 'bilateral', 4, '6–8', 150, 'Carga alta com técnica limpa: coxa paralela, peso no meio do pé. Fechou as 4 séries no topo da faixa? Sobe 2,5–5 kg na semana seguinte.'),
      ex('terra-romeno', 'Levantamento Terra Romeno', 'bilateral', 3, '8–10', 120, 'Quadril pra trás, barra raspando a perna, coluna neutra. Extensão de quadril é o motor da subida com mochila.'),
      ex('leg-press-45', 'Leg Press 45°', 'bilateral', 3, '12', 90, 'Volume depois do pesado. Pés na largura do quadril, meio da plataforma. Não trave o joelho no topo.'),
      ex('panturrilha-sentada', 'Panturrilha sentada', 'bilateral', 4, '15', 45, 'Joelho dobrado ativa o sóleo — o músculo que sustenta a subida íngreme. Pausa 1s embaixo, amplitude total.'),
    ],
  },
  {
    id: 'ter',
    diaSemana: 'Terça',
    titulo: 'Peito + Ombro',
    subtitulo: 'A perna descansa, o tronco trabalha pesado. Ombro forte carrega mochila sem dor.',
    tipo: 'treino',
    exercicios: [
      ex('supino-reto', 'Supino Reto', 'bilateral', 4, '6–8', 120, 'Barra, halteres ou supino na máquina: escolha um e mantenha, pra acompanhar a carga. Carga alta com técnica limpa. Escápula presa no banco. Fechou as 4 séries no topo da faixa? Sobe 2,5 kg na semana seguinte.'),
      ex('supino-inclinado-maquina', 'Supino Inclinado na máquina', 'bilateral', 3, '8–12', 90, 'Regule o assento pros pegadores ficarem na altura da parte alta do peito, ombros baixos e pra trás. Comece leve: a carga não equivale à dos halteres. Máquina ocupada? Smith com o banco a uns 30° ou halteres.'),
      ex('pec-fly', 'Pec Fly (crucifixo na máquina)', 'bilateral', 3, '8–12', 90, 'Isolamento no fim do peito, depois dos supinos. Cotovelo levemente dobrado e fixo, junte até quase encostar e segure 1s.'),
      ex('desenvolvimento', 'Desenvolvimento Militar', 'bilateral', 3, '6–8', 120, 'Halteres ou barra, carga alta. Core firme, sem arquear a lombar pra empurrar. Ombro forte é o que segura a alça da mochila hora após hora. Fechou as 3 séries em 8? Sobe pro próximo par de halteres na semana seguinte.'),
      ex('elevacao-lateral', 'Elevação Lateral', 'bilateral', 3, '20', 45, 'Peso leve, movimento limpo. Pare na linha do ombro. Fecha o dia: rosca e tríceps ficam para quarta.'),
    ],
  },
  {
    id: 'qua',
    diaSemana: 'Quarta',
    titulo: 'Escada + Braço',
    subtitulo: 'Escada é o gesto mais parecido com a subida da trilha. Depois dela, a dose de braço da semana: bíceps, tríceps e antebraço fortes seguram mochila, bastão e as mãos nas pedras.',
    tipo: 'cardio',
    exercicios: [
      ex('escada-ter', 'Escada Ergométrica (ou elíptico)', 'condicionamento', 1, '30 min', 0, 'Ritmo firme e contínuo, do tipo que dá pra sustentar os 30 min inteiros. Tronco ereto e olhar à frente: não pendure o peso nos braços — quem sobe é a perna. Amanhã tem o segundo treino de perna, então puxe o ritmo mas saia da escada com gás sobrando. Anote o nível da máquina pra acompanhar a progressão; elíptico se a escada estiver ocupada.', { unidadeCarga: 'nível', busca: 'escada ergométrica postura e técnica' }),
      ex('rosca-direta', 'Rosca Direta', 'bilateral', 4, '8–10', 75, 'Barra ou halteres, carga de verdade. Cotovelo colado no tronco, sem impulso de quadril, descida em 2s. Fechou as 4 séries em 10? Sobe 1–2 kg na semana seguinte.'),
      ex('triceps-testa', 'Tríceps Testa', 'bilateral', 4, '8–10', 75, 'Barra W ou halteres, deitado no banco. Cotovelos apontados pro teto e parados — só o antebraço desce até perto da testa. Fechou as 4 séries em 10? Sobe a carga na semana seguinte.'),
      ex('rosca-martelo', 'Rosca Martelo', 'bilateral', 3, '10–12', 60, 'Pegada neutra (palmas viradas uma pra outra). Trabalha braquial e antebraço: é a pegada do bastão de caminhada e da alça da mochila.'),
      ex('triceps-corda', 'Tríceps Corda', 'bilateral', 3, '12–15', 60, 'Fecha o tríceps depois do testa. Cotovelo colado no tronco, sem ajuda do ombro. Abra a corda no final do movimento e segure 1s.'),
      ex('face-pull', 'Face Pull', 'core', 3, '20', 45, 'Puxe até a altura do rosto, cotovelo alto. Abre o ombro que a mochila fecha.'),
    ],
  },
  {
    id: 'qui',
    diaSemana: 'Quinta',
    titulo: 'Pernas 2 + Core',
    subtitulo: '72h depois da perna pesada: uma perna por vez, controle da descida e tronco firme. A escada fecha o treino.',
    tipo: 'treino',
    exercicios: [
      ex('agachamento-bulgaro', 'Agachamento Búlgaro', 'unilateral', 3, '8–10/perna', 90, 'Pé de trás apoiado no banco, halteres nas mãos. Desça em 3s com a perna da frente e suba pelo calcanhar: é força e controle da descida. Nas duas primeiras semanas faça só 2 séries.'),
      ex('mesa-flexora', 'Mesa Flexora', 'bilateral', 4, '12', 60, 'Quadril colado no apoio. Isquiotibial forte é o que segura o joelho na descida.'),
      ex('step-down', 'Step-down (descida controlada)', 'unilateral', 3, '8/perna', 60, 'Halter leve (só o peso do corpo se a perna ainda estiver dolorida): desça em 3s até encostar de leve o calcanhar. A escada treinou a subida; este treina a descida — onde a trilha longa cobra o joelho.'),
      ex('aducao-rotary-hip', 'Adução de quadril em pé (Rotary Hip)', 'unilateral', 2, '15/perna', 45, 'Adutores estabilizam a pelve em pedra e raiz, e o resto da ficha não treina. Apoio logo acima do joelho, braço girado pra posição de adução: traga a perna pra frente do corpo, segure 1s e volte devagar. Carga moderada.', { busca: 'rotary hip adução execução correta' }),
      ex('pallof-press', 'Pallof Press', 'core', 3, '12/lado', 45, 'De lado pra polia, mãos no peito. Estenda os braços e segure 1s sem deixar o tronco girar. É o que segura a mochila quando o terreno te joga pro lado.'),
      ex('escada-qui', 'Escada Ergométrica (ou elíptico)', 'condicionamento', 1, '20–30 min', 0, 'Fecha o treino em ritmo leve e constante, que ainda permita conversar. Se a perna estiver pesada, troque pelo elíptico, que cobra menos do joelho. Anote o nível pra comparar com a quarta.', { unidadeCarga: 'nível', busca: 'escada ergométrica postura e técnica' }),
    ],
  },
  {
    id: 'sex',
    diaSemana: 'Sexta',
    titulo: 'Costas + Prevenção',
    subtitulo: 'Puxada e tronco sustentam a postura sob mochila. Fecha com o que a escada não treina: glúteo médio, tornozelo e equilíbrio.',
    tipo: 'treino',
    exercicios: [
      ex('puxada-frontal', 'Puxada Frontal (pulley)', 'bilateral', 4, '6–8', 120, 'Carga alta: puxe com o cotovelo, não com a mão. Peito aberto, sem jogar o tronco pra trás. Fechou as 4 séries em 8? Sobe uma placa na semana seguinte.'),
      ex('remada-baixa', 'Remada Baixa (polia)', 'bilateral', 4, '6–8', 120, 'Carga alta. Junte as escápulas no fim. Tronco firme, sem balançar pra puxar mais peso. Fechou as 4 séries em 8? Sobe uma placa na semana seguinte.'),
      ex('remada-curvada', 'Remada Curvada com barra', 'bilateral', 3, '8–12', 90, 'Tronco a ~45°, coluna neutra. Puxe até o umbigo.'),
      ex('abducao-rotary-hip', 'Abdução de quadril em pé (Rotary Hip)', 'unilateral', 3, '15–20/perna', 45, 'Glúteo médio: é ele que segura o joelho na descida. Apoio logo acima do joelho, braço girado pra posição de abdução, mãos nas alças. Em pé numa perna só, como na trilha: a perna que abre treina o movimento e a que fica no chão treina a estabilidade. Tronco parado, segure 1s fora e volte devagar.', { busca: 'rotary hip abdução execução correta' }),
      ex('panturrilha-uni', 'Panturrilha unilateral no step', 'unilateral', 3, '20/perna', 45, 'Uma perna por vez, amplitude total. Carga leve.'),
      ex('apoio-unipodal', 'Apoio unipodal (equilíbrio)', 'core', 3, '40s/lado', 30, 'Fique numa perna só. Progrida fechando os olhos. Tornozelo de terreno irregular.'),
    ],
  },
  {
    id: 'sab',
    diaSemana: 'Sábado',
    titulo: 'Descanso',
    subtitulo: 'Recuperação total.',
    tipo: 'descanso',
    exercicios: [],
    nota: 'Descanso completo. Hidrate bem e durma cedo.',
  },
  {
    id: 'dom',
    diaSemana: 'Domingo',
    titulo: 'Descanso',
    subtitulo: 'Sem trilha por enquanto: chegue inteiro na perna pesada de segunda.',
    tipo: 'descanso',
    exercicios: [],
    nota: 'Descanso completo. Se a trilha de domingo voltar, a semana precisa mudar de novo: a quinta tem que ficar leve.',
  },
]

/** Índice rápido diaId → Dia. */
export const DIAS_POR_ID: Record<string, Dia> = Object.fromEntries(
  FICHA.map((d) => [d.id, d]),
)

/** Índice rápido exercicioId → { exercicio, dia }. */
export const EXERCICIO_POR_ID: Record<string, { exercicio: Exercicio; dia: Dia }> =
  Object.fromEntries(
    FICHA.flatMap((dia) =>
      dia.exercicios.map((exercicio) => [exercicio.id, { exercicio, dia }]),
    ),
  )

/**
 * Quantos exercícios do dia estão marcados como feitos. Ignora ids que já não
 * existem na ficha: quando um exercício sai do plano no meio da semana, o
 * registro daquela semana ainda carrega o id antigo e a contagem passaria do
 * total (barra acima de 100%).
 */
export function contarConcluidos(dia: Dia, concluidos: string[] | undefined): number {
  if (!concluidos || concluidos.length === 0) return 0
  const ids = new Set(dia.exercicios.map((e) => e.id))
  return concluidos.reduce((n, id) => (ids.has(id) ? n + 1 : n), 0)
}

export const ROTULO_PADRAO: Record<Padrao, string> = {
  bilateral: 'Bilateral',
  unilateral: 'Unilateral',
  core: 'Core',
  condicionamento: 'Condicionamento',
}

/** Emoji do cabeçalho/card por tipo de dia. Dia de treino não usa emoji. */
export const EMOJI_TIPO: Record<TipoDia, string> = {
  treino: '',
  descanso: '🌙',
  trilha: '🥾',
  cardio: '🧗',
}

export const ROTULO_TIPO: Record<TipoDia, string> = {
  treino: 'Treino',
  descanso: 'Descanso',
  trilha: 'Trilha',
  cardio: 'Cardio',
}

/** URL de busca no YouTube para um termo pronto. */
export function urlYoutube(termo: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(termo)}`
}
