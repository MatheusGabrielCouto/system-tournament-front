import { IMatchToDetailsTournament } from "./matches"
import { IStandingToDetailsTournament } from "./standings"

export interface ITournament {
  id: string
  title: string
  status: TournamentStatus
  description: string
  limit: number
  persons: number
  admin: string
  start: string
  isPublic: boolean
  end: string
}

export interface IDetailsTurnament {
	id: string
	title: string
	description: string
	status: TournamentStatus
	startDate: string
	isEnrollmentOpen: boolean
	endDate: string
	slotsLimit: number
	createdAt: string
	isPublic: boolean
	adminId: string
	matches: IMatchToDetailsTournament[],
	standings: IStandingToDetailsTournament[],
	admin: {
		name: string
	},
	users: {
    name: string
  }[]
}

export enum TournamentStatus {
  DRAFT = "DRAFT",
  OPEN = "OPEN",
  GROUPS = "GROUPS",
  KNOCKOUT = "KNOCKOUT",
  CLOSED = "CLOSED",
  FINISHED = "FINISHED"
}