"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { IDetailsTurnament,TournamentStatus } from "@/models/tournaments"
import AuthContext from "@/provider/AuthContext"
import { create_account_schema } from "@/schemas/create-account"
import { createUserAccount } from "@/services/create-account.service"
import { enrollmentUserToTournament, getTournamentByIdPublic } from "@/services/tournament.service"
import { formatStatusTournament } from "@/utils/formatStatus"
import { yupResolver } from "@hookform/resolvers/yup"
import { useParams } from "next/navigation"
import { useContext, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { InferType } from "yup"

export default function Tournament() {
  const {id} = useParams()
  const [tournament, setTournament] = useState<IDetailsTurnament>()
  const [loading, setLoading] = useState(false)
  const [openModal, setOpenModal] = useState(false)
  const {handleSignInUser} = useContext(AuthContext)
  const [createAccount, setCreateAccount] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {
    register,
    formState: {errors},
    handleSubmit,
  } = useForm({
    resolver: yupResolver(create_account_schema)
  })

  const getTournament = async () => {
    const {data} = await getTournamentByIdPublic(String(id))

    if (data) {
      setTournament(data as IDetailsTurnament)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getTournament()
  }, [])

  const onSubmit = async (dataForm: InferType<typeof create_account_schema>) => {
    setLoading(true)
    const { data } = await createUserAccount(dataForm)

    const newData = data as {
      tempToken: string
    }

    if (data) {
      const response = await enrollmentUserToTournament(id as string, newData.tempToken as string)

      if (response.data) {
        toast.success("Inscrição feita com sucesso, vamos fazer seu login na plataforma.")
        handleSignInUser({
          email: dataForm.email,
          password: dataForm.password,
          setLoading: setLoading
        })
      } else {
        toast.warning("O torneio que tentou entrar não está disponivel. Vamos fazer o login na plataforma para achar mais torneios")
        handleSignInUser({
          email: dataForm.email,
          password: dataForm.password,
          setLoading: setLoading
        })
      }
    } else {
      toast.error("Erro ao realizar a inscrição")
    }

    setLoading(false)
  }

  const handleSignin = async () => {
    handleSignInUser({
      email,
      password,
      setLoading,
      nextRequest: async () => {
        setLoading(true)
        toast.info("Fazendo a inscrição")
        const { error } = await enrollmentUserToTournament(id as string)

        if(!error) {
          toast.success("Inscrição realizada com sucesso!")
        } else {
          toast.error("Erro ao realizar a inscrição")
        }
      }
    })
  } 

  if(!tournament) return <></>

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="p-10 bg-accent rounded-2xl border">
        <h1 className="text-2xl font-bold mb-5">Detalhes do Torneio</h1>
        <div className="flex flex-col gap-6 items-center">
          <div>
            <p><b>Titulo: </b>{tournament.title}</p>
            <p><b>Descrição: </b>{tournament.description}</p>
            <p><b>Status: </b>{formatStatusTournament(tournament.status).title} - {formatStatusTournament(tournament.status).description}</p>
          </div>
          
          {
            tournament.status === TournamentStatus.OPEN && <Button onClick={() => setOpenModal(true)} className="cursor-pointer" variant="default">Inscrever-se</Button>
          }
        
        </div>
        <Dialog open={openModal} onOpenChange={setOpenModal}>
          {
            createAccount ? (
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Criar Conta</DialogTitle>
                  <DialogDescription>Para se registrar no torneio tem que ter uma conta.</DialogDescription>
                </DialogHeader>
                <form method='' onSubmit={handleSubmit(onSubmit)} className="mb-4 flex flex-col gap-4">
                  <div>
                    <Label className="pb-1">Nome</Label>
                    <Input {...register('name')} />
                    <p className="text-xs text-red-400">{errors.name?.message}</p>
                  </div>
                  <div>
                    <Label className="pb-1">Email</Label>
                    <Input {...register('email')} />
                    <p className="text-xs text-red-400">{errors.email?.message}</p>
                  </div>
                  <div className="flex w-full gap-4">
                    <div className="flex-1">
                      <Label className="pb-1">Senha</Label>
                      <Input type="password" {...register('password')} />
                      <p className="text-xs text-red-400">{errors.password?.message}</p>
                    </div>
                    <div className="flex-1">
                      <Label className="pb-1">Confirmar Senha</Label>
                      <Input type="password" {...register('confirmPassword')} />
                      <p className="text-xs text-red-400">{errors.confirmPassword?.message}</p>
                    </div>
                  </div>
                  <p>Possue conta? <b className="cursor-pointer" onClick={() => setCreateAccount(false)}>Entrar</b></p>
                  <div className="flex w-full justify-end">
                    <Button className="w-[200px]" loading={loading}>Enviar</Button>
                  </div>
                </form>
              </DialogContent>
            ) : (
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Fazer login</DialogTitle>
                  <DialogDescription>Faça login e se inscreva no torneio.</DialogDescription>
                </DialogHeader>
                <div className="mb-4 flex flex-col gap-4">
                  <div>
                    <Label className="pb-1">Email</Label>
                    <Input type="email" value={email} onChange={({target}) => setEmail(target.value)} />
                    <p className="text-xs text-red-400">{errors.email?.message}</p>
                  </div>
                  <div className="flex-1">
                    <Label className="pb-1">Senha</Label>
                    <Input type="password" value={password} onChange={({target}) => setPassword(target.value)} />
                    <p className="text-xs text-red-400">{errors.password?.message}</p>
                  </div>
                  <p>Não possue conta? <b className="cursor-pointer" onClick={() => setCreateAccount(true)}>Cadastre-se</b></p>

                  <div className="flex w-full justify-end">
                    <Button className="w-[200px]" loading={loading} onClick={handleSignin} >Enviar</Button>
                  </div>
                </div>
              </DialogContent>
            )
          }
          
        </Dialog>
      </div>
    </div>
  )
}