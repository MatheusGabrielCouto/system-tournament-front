"use client";

import { IconTrophy } from "@tabler/icons-react"

import moment from "moment"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import getUser from "@/lib/getUser"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react";
import { ITournament, TournamentStatus } from "@/models/tournaments";
import { getTournaments } from "@/services/tournament.service";
import { IMatch, MatchStatus } from "@/models/matches";
import { getAllMatchs } from "@/services/matchs.service";
import { formatMatchStage, formatStatusMatch, formatStatusTournament } from "@/utils/formatStatus";
import formatDate from "@/utils/formatDate";

interface MyTournaments {
  enrolledTournaments: ITournament[],
  notEnrolledTournaments: ITournament[],
}

export default function Dashboard() {
  const user = getUser()
  const {push} = useRouter()

  const [tornaments, setTournaments] = useState<MyTournaments>()
  const [tornamentsFinished, setTournamentsFinished] = useState<ITournament[]>()
  const [matchs, setMatchs] = useState<IMatch[]>()

  const fetchTournaments = async () => {
    const { data } = await getTournaments()

    if(data) {
      const newData = data as MyTournaments
      const filteredTournaments = newData?.enrolledTournaments &&  newData?.enrolledTournaments.filter(tournament => tournament.status !== TournamentStatus.FINISHED)
      const filterTournamentsFinished = newData?.enrolledTournaments && newData?.enrolledTournaments.filter(tournament => tournament.status === TournamentStatus.FINISHED)
      const filterNotEnrolledTournaments = newData?.notEnrolledTournaments && newData?.notEnrolledTournaments.filter(tournament => tournament.status !== TournamentStatus.FINISHED)
      setTournaments({
        enrolledTournaments: filteredTournaments,
        notEnrolledTournaments: filterNotEnrolledTournaments
      } as MyTournaments)
      setTournamentsFinished(filterTournamentsFinished)
    }
  }

  const fetchMatchs = async () => {
    const { data } = await getAllMatchs()
    const newData = data as IMatch[]
    const filteredData = newData.filter(match => match.status !== MatchStatus.FINISHED)
    if(data) {
      setMatchs(filteredData)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTournaments()
    fetchMatchs()
  }, [])

  const CardComponent = ({tournament}: {tournament: ITournament}) => {
    return <Card key={tournament.id} className="@container/card cursor-pointer" onClick={() => push(`/tournament/${tournament.id}`)}>
      <CardHeader>
        <CardDescription className="">Criador: <b>{tournament.admin}</b></CardDescription>
        <CardTitle className="text-2xl flex items-center gap-2 font-semibold tabular-nums @[250px]/card:text-3xl">
          <div>
           <IconTrophy width={20} height={20} />
          </div>
          <p className="text-2xl">{tournament.title}</p>
        </CardTitle>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          {tournament.description}
        </div>
        <div className="text-muted-foreground flex items-start justify-between w-full">
          <div>
            <p className="text-xs">Inscritos: {tournament.persons}/{tournament.limit}</p>
            <p className="text-xs">Status: {formatStatusTournament(tournament.status).title}</p>
            <p className="text-xs">Inscrições: {tournament.persons}</p>
          </div>
          <div>
            <p className="text-xs">Data de inicio: {formatDate(tournament.start)}</p>
            {
              tournament.end ? <p className="text-xs">Data final: {formatDate(tournament.end)}</p> : <p className="text-xs">Sem limite de tempo</p>
            }
            <p className="text-xs">Torneio {tournament?.isPublic ? 'Público' : 'Privado'}</p>

          </div>
        </div>
      </CardFooter>
    </Card>
  }

  const CardMatch = ({match}: {match: IMatch}) => {
    return (
      <Card key={match.id} className="@container/card cursor-pointer max-w-[500px]" onClick={() => push(`/my-games/${match.id}`)}>
        <CardHeader>
          <CardTitle>Torneio: <b>{match.tournament.title}</b></CardTitle>
          <CardDescription>{match.tournament.description}</CardDescription>
          <div className="flex justify-between">
            <CardDescription>inimigo: {match.enemy.name}</CardDescription>
            <div>
              <CardDescription>Status: {formatStatusMatch(match.status).title}</CardDescription>
              <CardDescription>{formatMatchStage(match.stage).title}</CardDescription>
            </div>
          </div>
          
        </CardHeader>
      </Card>
    )
  }

  return (
    <div>
      {
        (matchs && matchs?.length > 0 )&& (
          <div className="mb-10">
            <h1 className="text-2xl mb-5 font-bold border-b-2 pb-2">Jogos que estão em aberto:</h1>
            <div className="flex flex-col gap-8">
              {
                matchs.map((match) => {
                  if(match.status !== MatchStatus.SCHEDULED && match.status !== MatchStatus.DISPUTED) return null
                  return (
                    <CardMatch match={match} key={match.id} />
                  )
                })
              }
            </div>
          </div>
        )
      }
      {
        user?.role === 'PLAYER' && <div>
          <h1 className="text-2xl mb-5 font-bold border-b-2 pb-2">Torneios que estou participando:</h1>
          <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
            {
              (tornaments?.enrolledTournaments && tornaments?.enrolledTournaments.length > 0) ? tornaments?.enrolledTournaments.map(tournament => {
                return (
                  <CardComponent tournament={tournament} key={tournament.id} />
                )
              }) : (
                <div>
                  <p>Você não está inscrito em nenhum torneio.</p>
                </div>
              )
            }
          </div>
        </div>
      }

      <div>
        <h1 className={`text-2xl mb-5 font-bold ${user?.role === 'PLAYER' && 'mt-10'} border-b-2 pb-2`}>Torneios que estão abertos</h1>
        <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
          {
            tornaments?.notEnrolledTournaments && tornaments?.notEnrolledTournaments?.length > 0 ? tornaments?.notEnrolledTournaments?.map(tournament => (
                <CardComponent tournament={tournament} key={tournament.id} />
              )) : (
              <div>
                <p>Não existe nenhum torneio aberto.</p>
              </div>
            )
          }
        </div>
      </div>

      {
        user?.role === 'PLAYER' && (
          <div>
            <h1 className={`text-2xl mb-5 font-bold ${user?.role === 'PLAYER' && 'mt-10'} border-b-2 pb-2`}>Torneios que participei</h1>
            <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
              {
                tornamentsFinished && tornamentsFinished?.length > 0 ? tornamentsFinished?.map(tournament => (
                    <CardComponent tournament={tournament} key={tournament.id} />
                  )) : (
                  <div>
                    <p>Não existe nenhum torneio aberto para inscrições.</p>
                  </div>
                )
              }
            </div>
          </div>
        )
      }
    </div>
  )
}
