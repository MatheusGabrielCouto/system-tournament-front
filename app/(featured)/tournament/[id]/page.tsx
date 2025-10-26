"use client"

import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import getUser from "@/lib/getUser"
import { IMatchToDetailsTournament } from "@/models/matches"
import { IDetailsTurnament, TournamentStatus } from "@/models/tournaments"
import { enrollmentUserToTournament, getTournamentById, startTournament } from "@/services/tournament.service"
import formatDate from "@/utils/formatDate"
import { formatStatusMatch, formatStatusTournament } from "@/utils/formatStatus"
import { IconInfoCircle } from "@tabler/icons-react"
import { AwardIcon, ClipboardIcon } from "lucide-react"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

export default function Tournament() {
  const user = getUser()
  const {id} = useParams()
  const [tournament, setTournament] = useState<IDetailsTurnament>()
  const [selectedMatch, setSelectedMatch] = useState<IMatchToDetailsTournament>()

  const getTournament = async () => {
    const {data} = await getTournamentById(String(id))

    if (data) {
      setTournament(data as IDetailsTurnament)
    }
  }

  const handleSigninToTournament = async () => {
    toast.info("Fazendo sua inscrição...", {
      toastId: "signin"
    })

    if(!tournament) return

    const {data} = await enrollmentUserToTournament(tournament.id)

    if(data) {
      getTournament()
      toast.dismiss("signin")
      toast.success(<div className="flex items-center gap-3">
        <div>
          <p className="font-semibold">Inscrição confirmada!</p>
            <p className="text-sm opacity-80">Boa sorte no torneio 👊</p>
          </div>
        </div>,
        {
          autoClose: 3000,
          closeOnClick: true,
          icon: <AwardIcon color="#10bd00" />
        }
      )
    }


  }

  const handleStartTournament = async () => {
    if(!tournament) return null

    const { data } = await startTournament(tournament as IDetailsTurnament)

    if(data) {
      toast.success(<div className="flex items-center gap-3">
        <div>
          <p className="font-semibold">Torneio iniciado!</p>
            <p className="text-sm opacity-80">Bom torneio a todos 👊</p>
          </div>
        </div>,
        {
          autoClose: 3000,
          closeOnClick: true,
          icon: <AwardIcon color="#10bd00" />
        }
      )
      getTournament()
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getTournament()
  }, [])

  if(!tournament) return <></>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5">Detalhes do Torneio</h1>
      <div className="flex justify-between items-start">
        <div>
          <p><b>Titulo: </b>{tournament.title}</p>
          <p><b>Descrição: </b>{tournament.description}</p>
          <p><b>Status: </b>{formatStatusTournament(tournament.status).title} - {formatStatusTournament(tournament.status).description}</p>
          <p>Participantes: <b>{tournament.users.length}/{tournament.slotsLimit}</b></p>
          <p>Torneio <b>{tournament.isPublic ? 'Público' : 'Privado'}</b></p>
          <p>Data de inicio: <b>{formatDate(tournament.startDate)}</b></p>
          <p>Data final: <b>{formatDate(tournament.endDate)}</b></p>
        </div>
        {
          tournament.isEnrollmentOpen && <Button onClick={handleSigninToTournament} className="cursor-pointer" variant="outline">Inscrever-se</Button>
        }
      </div>

      {
        user?.role === 'ADMIN' && (
          <div className="mt-5 w-full flex items-center justify-end gap-4">
            {
              (tournament.status === TournamentStatus.DRAFT) && tournament.adminId === user.id && (
                <Button onClick={handleStartTournament} className="">Iniciar inscrições</Button>
              )
            }
            {
              (tournament.status === TournamentStatus.OPEN) && tournament.adminId === user.id && tournament.users.length > 1 && (
                <Button onClick={handleStartTournament} className="">Iniciar torneio</Button>
              )
            }
            {
              (tournament.status === TournamentStatus.OPEN) && (
                <Button variant="secondary" onClick={async () => {
                  const tournamentUrl = `${window.location.origin}/shared-tournament/${tournament.id}`
                  await navigator.clipboard.writeText(tournamentUrl)
                  toast.info('Link de convite copiado com sucesso!')
                }} className="">Copiar link do torneio <ClipboardIcon /> </Button>
              )
            }
          </div>
        )
      }
      {
        tournament.status === TournamentStatus.FINISHED && (
          <div className="mt-10">
            <h1 className="text-2xl font-bold mb-5">Lista de classificados</h1>
            <table className="w-full border-collapse rounded-lg overflow-hidden">
              <thead className="bg-zinc-200 dark:bg-zinc-800">
                <tr>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Classificação</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Jogador</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Pontos</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Vitórias</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Derrotas</th>
                </tr>
              </thead>
              <tbody className="bg-zinc-50 dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-700">
                {
                  tournament.standings.map((standing, index) => (
                    <tr key={index} className="hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{standing.position}˚ lugar</td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{standing.name}</td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{standing.points}</td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{standing.wins}</td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{standing.losses}</td>
                      {/* <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="flex gap-1 items-center">{formatStatusMatch(match.status).title} <IconInfoCircle className="size-4" /></div>
                          </TooltipTrigger>
                          <TooltipContent>
                            {formatStatusMatch(match.status).description}
                          </TooltipContent>
                        </Tooltip>
                      </td> */}
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        )
      }
      {
        tournament.matches.length > 0 && (
          <div className="mt-10">
            <h1 className="text-2xl font-bold mb-5">Partidas do torneio</h1>
            <table className="w-full border-collapse rounded-lg overflow-hidden">
              <thead className="bg-zinc-200 dark:bg-zinc-800">
                <tr>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Jogador 1 / Pontuação</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Jogador 2 / Pontuação</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Status</th>
                  <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Vencedor</th>
                </tr>
              </thead>
              <tbody className="bg-zinc-50 dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-700">
                {
                  tournament.matches.map((match, index) => (
                    <tr onClick={() => setSelectedMatch(match)} key={index} className="hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{match.playerA.name} - <b>{match.scoreA || 0}</b></td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{match.playerB.name} - <b>{match.scoreB || 0}</b></td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">
                        <Tooltip>
                          <TooltipTrigger>
                            <div className="flex gap-1 items-center">{formatStatusMatch(match.status).title} <IconInfoCircle className="size-4" /></div>
                          </TooltipTrigger>
                          <TooltipContent>
                            {formatStatusMatch(match.status).description}
                          </TooltipContent>
                        </Tooltip>
                      </td>
                      <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{match.winnerId === match.playerA.id ? match.playerA.name : match.playerB.name}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        )
      }
    </div>
  )
}