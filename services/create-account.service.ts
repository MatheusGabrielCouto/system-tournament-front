import { api } from "@/api"
import { AxiosError } from "axios"

interface Response<T = unknown> {
  data: T | null
  error: AxiosError | null
}

export async function createUserAccount({
  email,
  password,
  name
}: {email: string, password: string, name: string}): Promise<Response> {
  let data: unknown = null
  let error: AxiosError | null = null
  
  try {
    const response = await api.post("/users", {
      email,
      password,
      name
    })
    data = response.data
  } catch (err) {
    error = err as AxiosError
  }

  return {data, error}
}
