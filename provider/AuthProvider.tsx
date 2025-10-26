"use client"
import { ReactNode, useMemo, useCallback } from "react";
import AuthContext from "./AuthContext"
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { loginService } from "@/services/login.service";
import { api, setToken } from "@/api";

type IProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: IProps) => {
  const router = useRouter();

  const getAccount = useCallback((nextRequest?: () => Promise<void>) => {
    api.get('/users/profile', {}).then(async (resp) => {
      sessionStorage.setItem('user', JSON.stringify(resp.data))
      if (nextRequest) {
        try {
          await nextRequest()
          router.push('/dashboard')
        } catch (error) {
          sessionStorage.clear()
          return toast.error("Error")
        }
      } else {
        router.push('/dashboard')
      }
    }).catch(() => {
      toast.error("Erro ao buscar informações do usuário")
    })
  }, [router])

  const handleSignInUser = useCallback(async ({
    email,
    password,
    setLoading,
    nextRequest,
  }: {
    email: string
    password: string
    setLoading: (loading: boolean) => void
    nextRequest?: () => Promise<void>
  }) => {
    const { data, error } = await loginService({ email, password })
    const newData = data as { access_token: string }

    if (!error) {
      sessionStorage.setItem("access_token", newData?.access_token)
      setToken(newData?.access_token)
      getAccount(nextRequest)
    } else {
      toast.error("Erro ao fazer login: " + error.message)
    }
    setLoading(false)
  }, [getAccount])

  const handleSignOut = useCallback(() => {
    sessionStorage.clear()
    router.push('/')
    window.location.reload();
  }, [router])

  const propsProvider = useMemo(() => ({
    handleSignInUser,
    handleSignOut
  }), [handleSignInUser, handleSignOut])

  return (
    <AuthContext.Provider value={propsProvider}>
      {children}
    </AuthContext.Provider>
  )
}