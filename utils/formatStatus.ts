import { GameStatus, MatchStage, MatchStatus } from "@/models/matches";
import { TournamentStatus } from "@/models/tournaments";

type ContractStatusFormatted = {
  title: string;
  description: string;
};

export const formatStatusTournament = (status: TournamentStatus) => {
  const statusMap: Record<TournamentStatus, ContractStatusFormatted>  = {
    [TournamentStatus.DRAFT]: {
      title: "Iniciando",
      description: "Torneio criado, aguardando inicio."
    },
    [TournamentStatus.GROUPS]: {
      title: "Fase de Grupos",
      description: "Jogos em andamento entre os grupos para definir os classificados."
    },
    [TournamentStatus.KNOCKOUT]: {
      title: "Eliminatórias",
      description: "Rodadas de mata-mata em andamento."
    },
    [TournamentStatus.OPEN]: {
      title: "Inscrições Abertas",
      description: "Participantes podem se inscrever no torneio."
    },
    [TournamentStatus.CLOSED]: {
      title: "Encerrado",
      description: "Torneio interrompido."
    },
    [TournamentStatus.FINISHED]: {
      title: "Finalizado",
      description: "Torneio finalizado, resultados definidos e campeões consagrados."
    },
  }
  return statusMap[status]
}

export const formatStatusMatch = (status: MatchStatus) => {
  const statusMap: Record<MatchStatus, ContractStatusFormatted>  = {
    [MatchStatus.SCHEDULED]: {
      title: "Aberto",
      description: "Partida marcada e aguardando início."
    },
    [MatchStatus.CONFIRMED]: {
      title: "Confirmada",
      description: "Ambos os jogadores confirmaram presença para o duelo."
    },
    [MatchStatus.DISPUTED]: {
      title: "Em andamento",
      description: "O confronto está sendo disputado entre os jogadores."
    },
    [MatchStatus.REPORTED]: {
      title: "Resultado reportado",
      description: "Um dos jogadores enviou o resultado da partida para validação."
    },
    [MatchStatus.VOID]: {
      title: "Anulada",
      description: "A partida foi cancelada ou considerada inválida."
    },
    [MatchStatus.FINISHED]: {
      title: "Finalizada",
      description: "O confronto foi concluído e o resultado foi confirmado."
    },
  }
  return statusMap[status]
}

export const formatGameStatus = (status: GameStatus) => {
  const statusMap: Record<GameStatus, ContractStatusFormatted>  = {
    [GameStatus.PENDING]: {
      title: "Aguardando Início",
      description: "A partida ainda não começou e está aguardando os jogadores iniciarem o jogo."
    },
    [GameStatus.CANCELLED]: {
      title: "Cancelado",
      description: "A partida foi cancelada por um dos jogadores ou pelo administrador."
    },
    [GameStatus.CONFIRMED]: {
      title: "Confirmado",
      description: "Ambos os jogadores confirmaram o resultado da partida."
    },
    [GameStatus.DONE]: {
      title: "Concluído",
      description: "O jogo foi finalizado e o resultado está registrado."
    },
    [GameStatus.IN_PROGRESS]: {
      title: "Em andamento",
      description: "A partida está sendo disputada neste momento."
    },
    [GameStatus.WAITING_CONFIRMATION]: {
      title: "Aguardando Confirmação",
      description: "O resultado foi enviado e aguarda a confirmação do adversário."
    },
  }
  return statusMap[status]
}

export const formatMatchStage = (stage: MatchStage) => {
  const stageMap: Record<MatchStage, ContractStatusFormatted> = {
    [MatchStage.GROUP]: {
      title: "Fase de Grupos",
      description: "Jogadores competem em partidas classificatórias para acumular pontos e determinar quem avança para o mata-mata."
    },
    [MatchStage.KNOCKOUT]: {
      title: "Mata-Mata",
      description: "Fase eliminatória em que os jogadores se enfrentam diretamente; quem perde é eliminado."
    },
    [MatchStage.QUARTER_FINAL]: {
      title: "Quartas de Final",
      description: "Os oito melhores jogadores disputam para garantir uma vaga nas semifinais."
    },
    [MatchStage.SEMI_FINAL]: {
      title: "Semifinal",
      description: "Quatro jogadores restantes competem para alcançar a grande final do torneio."
    },
    [MatchStage.FINAL]: {
      title: "Final",
      description: "A última batalha do torneio que define o campeão definitivo da competição."
    },
  };
  return stageMap[stage];
}