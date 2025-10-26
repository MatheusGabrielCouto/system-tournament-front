"use client"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { IMatch } from "@/models/matches"
import { ITournament } from "@/models/tournaments"
import { getAllMatchs } from "@/services/matchs.service"
import { formatMatchStage, formatStatusMatch } from "@/utils/formatStatus"
import { IconTrophy } from "@tabler/icons-react"
import moment from "moment"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function Page() {
  const { push } = useRouter()
  const [matchs, setMatchs] = useState<IMatch[]>()

  const getMatchs = async () => {
    const {data} = await getAllMatchs()

    if(data) {
      setMatchs(data as IMatch[])
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getMatchs()
  }, [])

  const CardComponent = ({match}: {match: IMatch}) => {
    return <Card key={match.id} className="@container/card cursor-pointer" onClick={() => push(`/my-games/${match.id}`)}>
      <CardHeader>
        <CardDescription className="">Inimigo: <b>{match?.enemy.name}</b></CardDescription>
        <CardTitle className="text-2xl flex items-center gap-2 font-semibold tabular-nums @[250px]/card:text-3xl">
          <div>
           <IconTrophy width={20} height={20} />
          </div>
          <p className="text-2xl">{match.tournament.title}</p>
        </CardTitle>
      </CardHeader>
      <CardFooter className="flex-col items-start gap-1.5 text-sm">
        <div className="line-clamp-1 flex gap-2 font-medium">
          {match.tournament.description}
        </div>
        <div className="text-muted-foreground flex items-start justify-between w-full">
          <div>
            <p className="text-xs">Status: {formatStatusMatch(match.status).title}</p>
            <p className="text-xs">{formatMatchStage(match.stage).title}</p>
          </div>
          <div>
            <p className="text-xs">Score: {match.score}</p>
            <p className="text-xs">Quantidade de jogos: {match.games.length}</p>
            {/* {
              tournament.end && <p className="text-xs">Fim: {moment(tournament.end).format("DD/MM/YYYY")}</p>
            } */}
          </div>
        </div>
      </CardFooter>
    </Card>
  }

  return (
    <div>
      <h1 className="text-2xl mb-5 font-bold border-b-2 pb-2">Meus jogos:</h1>

      <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
        {
          matchs?.map(match => {
            return (
              <CardComponent key={match.id} match={match} />
            )
          })
        }
      </div>
    </div>
  )
}
