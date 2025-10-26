"use client"

import { IconCirclePlus, IconInfoCircle, type Icon } from "@tabler/icons-react"
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"

import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { usePathname, useRouter } from "next/navigation"
import getUser from "@/lib/getUser"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog"
import { create_tournament_schema } from "@/schemas/create-tournament"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Switch } from "./ui/switch"
import { InferType } from "yup"
import { useState } from "react"
import { createTournament } from "@/services/tournament.service"
import { toast } from "react-toastify"
import TolltipComponent from "./Tolltip"
import { Tooltip, TooltipContent, TooltipTrigger } from "./ui/tooltip"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: Icon
    show: boolean
  }[]
}) {
  const router = useRouter()
  const pathname = usePathname();
  const user = getUser()
  const [openModal, setOpenModal] = useState(false)
  const [loading, setLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    control,
    formState: {errors},
    reset
  } = useForm({
    resolver: yupResolver(create_tournament_schema),
    defaultValues: {
      isPublic: false
    }
  })

  const onSubmit = async (dataForm: InferType<typeof create_tournament_schema>) => {
    setLoading(true)
    const newDate = {
      ...dataForm,
      endDate: dataForm.endDate === "" ? undefined : dataForm.endDate,
      slotsLimit: Number(dataForm.slotsLimit),
      totalRounds: Number(dataForm.totalRounds)
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error }: { data: any; error: any } = await createTournament(newDate)

    if (data && typeof data === "object" && "id" in data) {
      const tournamentId = (data as { id: string }).id
      const tournamentUrl = `${window.location.origin}/tournament/${tournamentId}`
      await navigator.clipboard.writeText(tournamentUrl)
      reset()
      setOpenModal(false)
      toast.success("Torneio cadastrado com sucesso! O link de convite foi copiado para sua área de transferência.")
      window.location.reload()
    } else if (error) {
      toast.error("Erro ao criar torneio. Tente novamente.")
    }

    setLoading(false)
  }

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        {
          user?.role === 'ADMIN' && (
            <SidebarMenu>
              <SidebarMenuItem className="flex items-center gap-2">
                <SidebarMenuButton
                  onClick={() => setOpenModal(true)}
                  tooltip="Quick Create"
                  className="cursor-pointer bg-accent-foreground/90 text-primary-foreground hover:bg-primary/80 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 duration-200 ease-linear"
                >
                  <IconCirclePlus />
                  <span>Criar Torneio</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )
        }
        <SidebarMenu>
          {items.map((item) => {
            if(item.show) {
              return (
                <SidebarMenuItem className={pathname === item.url ? 'bg-sidebar-ring rounded-md text-white' : ''} key={item.title}>
                  <SidebarMenuButton onClick={() => router.push(item.url)} tooltip={item.title}>
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )
            }
          })}
        </SidebarMenu>
      </SidebarGroupContent>

      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Criar um torneio</DialogTitle>
            <DialogDescription>Vamos criar um torneio</DialogDescription>
          </DialogHeader>
          <form method='' onSubmit={handleSubmit(onSubmit)} className="mb-4 flex flex-col gap-4">
            <div>
              <Label className="pb-1">Titulo*</Label>
              <Input {...register('title')} />
              <p className="text-xs text-red-400">{errors.title?.message}</p>
            </div>
            <div>
              <Label className="pb-1">Descrição/Regras</Label>
              <Input {...register('description')} />
              <p className="text-xs text-red-400">{errors.description?.message}</p>
            </div>
            <div className="flex w-full gap-4">
              <div>
                <Label className="pb-1">Inicio*</Label>
                <Input type="date" {...register('startDate')} />
                <p className="text-xs text-red-400">{errors.startDate?.message}</p>
              </div>
              <div>
                <Label className="pb-1">Final</Label>
                <Input type="date" {...register('endDate')} />
                <p className="text-xs text-red-400">{errors.endDate?.message}</p>
              </div>
            </div>
            <div className="flex w-full gap-4 items-end">
              <div>
                <Label className="pb-1">Participantes*</Label>
                <Input type="number" {...register('slotsLimit')} />
                <p className="text-xs text-red-400">{errors.slotsLimit?.message}</p>
              </div>
              <div>
                <TolltipComponent description="Define a quantidade de rodadas que a fase de grupo vai ter por jogador">
                  <Label className="pb-1">Total de Partidas  <IconInfoCircle className="size-4" /></Label>
                </TolltipComponent>
                <Input type="number" {...register('totalRounds')} />
                <p className="text-xs text-red-400">{errors.totalRounds?.message}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Controller
                name="isPublic"
                control={control}
                render={({ field }) => (
                  <Switch
                    id="isPublic"
                    checked={field.value}
                    onCheckedChange={(checked) => field.onChange(checked)}
                  />
                )}
              />
              <Label htmlFor="isPublic">Torneio publico?</Label>
            </div>

            <div className="flex w-full justify-end">
              <Button className="w-[200px]" loading={loading}>Enviar</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </SidebarGroup>
  )
}
