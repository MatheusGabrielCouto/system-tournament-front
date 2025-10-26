import { api } from "@/api"
import { IDetailsTurnament, ITournament, TournamentStatus } from "@/models/tournaments"
import { AxiosError } from "axios"

interface Response<T = unknown> {
  data: T | null
  error: AxiosError | null
}

export async function createTournament(payload: unknown): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  try {
    const response = await api.post(`/tournaments`, payload)

    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {
    data, error
  }
}

export async function getTournamentById(id: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  try {
    const response = await api.get(`/tournaments/${id}`)

    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {
    data, error
  }
}

export async function getTournamentByIdPublic(id: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  try {
    const response = await api.get(`/tournaments/${id}/public`)

    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {
    data, error
  }
}

export async function getTournaments(): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  try {
    const response = await api.get(`/tournaments/my`)

    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {
    data, error
  }
}

export async function enrollmentUserToTournament(tournamentId: string, tempToken?: string): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  try {
    const headers = tempToken
      ? { Authorization: `Bearer ${tempToken}` }
      : { ...(api.defaults.headers.common as Record<string, string>) }
    const response = await api.post(`/users/enrollment`, {
      tournamentId
    }, {headers})

    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {
    data, error
  }
}

export async function startTournament(tournament: IDetailsTurnament): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null

  console.log(tournament.status)

  if(tournament.status === TournamentStatus.DRAFT) {
    try {
      const response = await api.put(`/tournaments/${tournament.id}`)

      data = response.data
    } catch (err) {
      error = err as AxiosError
    }
  } else {
    try {
      const response = await api.put(`/tournaments/${tournament.id}/start`)

      data = response.data
    } catch (err) {
      error = err as AxiosError
    }
  }

  return {
    data, error
  }
}
