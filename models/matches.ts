import { IGameMatch } from "./gameMatch"

export interface IMatchToDetailsTournament {
  scoreA: number
  scoreB: number
  status: MatchStatus
  winnerId: string
  playerA: {
    name: string
    id: string
  },
  playerB: {
    name: string
    id: string
  }
}

export interface IMatch {
  id: string
  stage: MatchStage,
  status: MatchStatus
  score: 2,
  bonus: 0,
  enemy: {
    name: string
    id: string
  },
  tournament: {
    title: string
    description: string
  },
  games: IGameMatch[],
  playerA: {
    name: string
    id: string
  },
  playerB: {
    name: string
    id: string
  }
}

export enum MatchStage {
  GROUP = "GROUP",
  KNOCKOUT = "KNOCKOUT",
  QUARTER_FINAL = "QUARTER_FINAL",
  SEMI_FINAL = "SEMI_FINAL",
  FINAL = "FINAL"
}

export enum MatchStatus {
  SCHEDULED = "SCHEDULED",
  REPORTED = "REPORTED",
  CONFIRMED = "CONFIRMED",
  DISPUTED = "DISPUTED",
  FINISHED = "FINISHED",
  VOID = "VOID"
}

export enum GameStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  WAITING_CONFIRMATION = "WAITING_CONFIRMATION",
  CONFIRMED = "CONFIRMED",
  DONE = "DONE",
  CANCELLED = "CANCELLED"
}
