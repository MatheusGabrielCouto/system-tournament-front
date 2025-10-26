import { IconTrendingDown, IconTrendingUp, IconTrophy } from "@tabler/icons-react"

import { Badge } from "@/components/ui/badge"
import moment from "moment"
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import getUser from "@/lib/getUser"
import { useRouter } from "next/navigation"

export function SectionCards() {
  const user = getUser()
  const {push} = useRouter()

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {
        user?.tournaments.map(tournament => (
          <Card key={tournament.id} className="@container/card cursor-pointer" onClick={() => push(`/tournament/${tournament.id}`)}>
            <CardHeader>
              <CardDescription className="">Criador: <b>{tournament.admin}</b></CardDescription>
              <CardTitle className="text-2xl flex items-center gap-2 font-semibold tabular-nums @[250px]/card:text-3xl">
                <IconTrophy /> {tournament.title}
              </CardTitle>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              <div className="line-clamp-1 flex gap-2 font-medium">
                {tournament.description}
              </div>
              <div className="text-muted-foreground flex items-start justify-between w-full">
                <p className="text-xs">Inscritos: {tournament.persons}/{tournament.limit}</p>
                <div>
                  <p className="text-xs">Inicio: {moment(tournament.start).format("DD/MM/YYYY")}</p>
                  {
                    tournament.end && <p className="text-xs">Fim: {moment(tournament.end).format("DD/MM/YYYY")}</p>
                  }
                </div>
              </div>
            </CardFooter>
          </Card>
        ))
      }
    </div>
  )
}
