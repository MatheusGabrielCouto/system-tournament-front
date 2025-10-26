import { GameStatus } from "./matches"

export interface IGameMatch {
  id: string
  matchId: string
  index: number
  hostUserId: string
  code: string
  winnerUserId: string
  status: GameStatus
  sentAt: string
  joinedAt: string
  createdAt: string
  reportedAt: string
  confirmedAt: string
  host: {
      name: string
  },
  winnerUser: {
    name: string
  }
}