import { api } from "@/api"
import { MatchStatus } from "@/models/matches"
import { AxiosError } from "axios"

interface Response<T = unknown> {
  data: T | null
  error: AxiosError | null
}

export async function getAllMatchs(filter?: MatchStatus): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.get("/matchs", {
      params: {
        filter
      }
    })
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}

export async function getMatch(matchId: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.get(`/matchs/${matchId}`)
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}

export async function createMatchGame(matchId: string, code: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.post(`/match-game`, {
      matchId,
      code
    })
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}

export async function acceptGameMacth(matchId: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.patch(`/match-game/${matchId}/accept`)
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}

export async function confirmGameResult(matchId: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.patch(`/match-game/${matchId}/confirm`)
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}

export async function reportGameMatch(matchId: string, winnerUserId: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.patch(`/match-game/${matchId}/report`, {
      winnerUserId
    })
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}
