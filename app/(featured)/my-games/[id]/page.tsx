"use client"

import { InputOTPPattern } from "@/components/InputOTP"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import getUser from "@/lib/getUser"
import { IGameMatch } from "@/models/gameMatch"
import { GameStatus, IMatch, MatchStatus } from "@/models/matches"
import { IDetailsTurnament, TournamentStatus } from "@/models/tournaments"
import { acceptGameMacth, confirmGameResult, createMatchGame, getMatch, reportGameMatch } from "@/services/matchs.service"
import { enrollmentUserToTournament, getTournamentById, startTournament } from "@/services/tournament.service"
import { formatGameStatus, formatMatchStage, formatStatusMatch, formatStatusTournament } from "@/utils/formatStatus"
import { IconInfoCircle } from "@tabler/icons-react"
import { AwardIcon } from "lucide-react"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"

export default function MyGame() {
  const user = getUser()
  const {id} = useParams()
  const [match, setMatch] = useState<IMatch>()
  const [currentGame, setCurrentGame] = useState<IGameMatch>()
  const [openModal, setOpenModal] = useState(false)
  const [openModalReport, setOpenModalReport] = useState(false)
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)
  const [winnerId, setWinnerId] = useState('')

  const handleGetMatch = async () => {
    try {
      const { data } = await getMatch(String(id));
      if (!data) return;

      const newData: IMatch = data as IMatch;
      setMatch(newData);

      if (newData.games.length === 0) {
        // Nenhum jogo ainda criado
        setCurrentGame(undefined);
        return;
      }

      // Pega o último jogo que não está confirmado
      const activeGame = [...newData.games]
        .reverse()
        .find((g) => g.status !== GameStatus.CONFIRMED && g.status !== GameStatus.DONE);

      if (activeGame) {
        setCurrentGame(activeGame);
      } else {
        // Todos os jogos confirmados, limpa o estado
        setCurrentGame(undefined);
      }
    } catch (error) {
      console.error("Erro ao buscar partida:", error);
      toast.error("Erro ao carregar partida.");
    }
  };

  const handleStartMatch = async () => {
    if(code.length < 6) {
      return toast.warn("O código tem que ser 6 digitos")
    }

    setLoading(true)

    const {data} = await createMatchGame(match?.id as string, code)

    if(data) {
      toast.success(<div className="flex items-center gap-3">
        <div>
          <p className="font-semibold">Jogo iniciado!</p>
            <p className="text-sm opacity-80">Aguardando o jogador aceitar a partida</p>
          </div>
        </div>,
        {
          autoClose: 3000,
          closeOnClick: true,
          icon: <AwardIcon color="#10bd00" />
        }
      )
      handleGetMatch()
      setOpenModal(false)
    } else {
      toast.error("Erro ao iniciar a partida.")
    }
    setLoading(false)
  }

  const handleAcceptGameMatch = async () => {
    setLoading(true)
    
    if(!currentGame) return
    const {data} = await acceptGameMacth(currentGame?.id)

    if(data) {
      handleGetMatch()
      toast.success("Partida iniciada com sucesso!")
    } else {
      toast.error("Erro ao aceitar a partida.")
    }

    setLoading(false)
  }

  const handleConfirmGameResult = async () => {
    setLoading(true)
    
    if(!currentGame) return
    const {data} = await confirmGameResult(currentGame?.id)

    if(data) {
      handleGetMatch()
      setCurrentGame(undefined)
      toast.success("Partida finalisada com sucesso!")
    } else {
      toast.error("Erro ao finalisar a partida.")
    }

    setLoading(false)
  }

  const handleReportGameMatch = async () => {
    setLoading(true)
    if(!currentGame) return

    const {data} = await reportGameMatch(currentGame.id, winnerId)

    if(data) {
      handleGetMatch()
      setOpenModalReport(false)
      setWinnerId('')
      toast.success("Resultado reportado com sucesso, aguarde o adiversário confirmar")
    } else {
      toast.error("Erro ao reportar o resultado.")
    }
    setLoading(false)
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleGetMatch()
  }, [])

  if(!match) return <></>

  const returnHostButton = () => {
    if (match.status === MatchStatus.FINISHED) return null;

    if (currentGame) return null

    const lastGame = match.games[match.games.length - 1];

    const hasNoGames = match.games.length === 0;
    const lastConfirmed = lastGame?.status === GameStatus.CONFIRMED;
    const hasPendingGame =
      lastGame &&
      [GameStatus.PENDING, GameStatus.IN_PROGRESS, GameStatus.WAITING_CONFIRMATION].includes(lastGame.status);

    if ((hasNoGames || lastConfirmed) && !hasPendingGame) {
      return (
        <Button
          onClick={() => setOpenModal(true)}
          className="cursor-pointer"
          variant="outline"
        >
          Fazer o Host
        </Button>
      );
    }

    return null;
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-5">Detalhes da Partida</h1>

      <div className="flex justify-between items-start">
        <div>
          <p><b>Titulo: </b>{match.tournament.title}</p>
          <p><b>Descrição: </b>{match.tournament.description}</p>
          <p><b>Status: </b>{formatStatusMatch(match.status).title} - {formatStatusMatch(match.status).description}</p>
          <p><b>{formatMatchStage(match.stage).title}</b> - {formatMatchStage(match.stage).description}</p>
          <p><b>Inimigo: </b>{match.playerA.id === user?.id ? match.playerB.name : match.playerA.name}</p>
        </div>
        {
          returnHostButton()
        }
      </div>

      {
        currentGame && (
          <div className="mt-10 bg-accent p-5 rounded-2xl border max-w-[500px]">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-2xl font-bold">Jogo Atual</h1>
              {
                currentGame?.hostUserId !== user?.id && currentGame?.status === GameStatus.PENDING && (
                  <div>
                    <Button loading={loading} onClick={handleAcceptGameMatch}>Entrar na partida</Button>
                  </div>
                )
              }
              {
                currentGame?.hostUserId === user?.id && currentGame?.status === GameStatus.IN_PROGRESS && (
                  <div>
                    <Button loading={loading} onClick={() => setOpenModalReport(true)}>Reportar resultado</Button>
                  </div>
                )
              }
              {
                currentGame?.hostUserId !== user?.id && currentGame?.status === GameStatus.WAITING_CONFIRMATION && (
                  <div>
                    <Button loading={loading} onClick={handleConfirmGameResult}>Aceitar resultado</Button>
                  </div>
                )
              }
            </div>
            <p><b>Nome do Host: </b>{currentGame?.host.name}</p>
            <p><b>Código da partida: </b>{currentGame?.code}</p>
            <p><b>Status: </b>{formatGameStatus(currentGame?.status || GameStatus.DONE).title}</p>
            <p><b>Partida número: </b>{currentGame?.index}</p>
            {
              currentGame?.winnerUser?.name && <p className="text-orange-400"><b>Vencedor da partida: </b>{currentGame.winnerUser.name}</p>
            }
          </div>
        )
      }

      <div className="mt-10">
        <h1 className="text-2xl font-bold mb-4">Histórico de jogos</h1>
        <table className="w-full border-collapse rounded-lg overflow-hidden">
          <thead className="bg-zinc-200 dark:bg-zinc-800">
            <tr>
              <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Jogador 1</th>
              <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Jogador 2</th>
              <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Status</th>
              <th className="text-left py-3 px-4 text-zinc-700 dark:text-zinc-300">Vencedor</th>
            </tr>
          </thead>
          <tbody className="bg-zinc-50 dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-700">
            {
              match.games.map((game, index) => {
                if(game.status !== GameStatus.CONFIRMED) return
                return (
                  <tr key={index} className="hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                    <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{match.playerA.name}</td>
                    <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{match.playerB.name}</td>
                    <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">
                      <Tooltip>
                        <TooltipTrigger>
                          <div className="flex gap-1 items-center">{formatGameStatus(game.status).title} <IconInfoCircle className="size-4" /></div>
                        </TooltipTrigger>
                        <TooltipContent>
                          {formatGameStatus(game.status).description}
                        </TooltipContent>
                      </Tooltip>
                    </td>
                    <td className="py-3 px-4 text-zinc-800 dark:text-zinc-200">{game?.winnerUser?.name}</td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>

      <Dialog open={openModal} onOpenChange={setOpenModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Código da partida</DialogTitle>
            <DialogDescription>Digite o código da partida que está no jogo</DialogDescription>
          </DialogHeader>
          <div className="my-4 flex justify-center">
            <InputOTPPattern value={code} setValue={setCode} />
          </div>
          <DialogFooter>
            <Button loading={loading} onClick={handleStartMatch}>Enviar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={openModalReport} onOpenChange={setOpenModalReport}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reportar resultado</DialogTitle>
            <DialogDescription>Escolha corretamente o vencedor da partida. Enviar um resultado incorreto poderá gerar punição com cartão amarelo e, em casos recorrentes, levar à desclassificação</DialogDescription>
          </DialogHeader>
          <div className="my-4 w-full">
            <Select value={winnerId} onValueChange={(e) => setWinnerId(e)}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Selecione quem ganhou" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={match.playerA.id}>{match.playerA.name}</SelectItem>
                <SelectItem value={match.playerB.id}>{match.playerB.name}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button loading={loading} onClick={handleReportGameMatch}>Enviar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}