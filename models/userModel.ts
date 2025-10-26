import { ITournament } from "./tournaments"

export interface IUser {
  id: string
  name: string
  role: UserRole
  email: string
  tournaments: ITournament[]
}

export type UserRole = 'ADMIN' | 'PLAYER'