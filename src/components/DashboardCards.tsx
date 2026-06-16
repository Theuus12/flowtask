import {
  FiCheckCircle,
  FiClock,
  FiTarget,
  FiTrendingUp,
  FiActivity,
} from "react-icons/fi"
import type { Task } from "../types/task"

interface DashboardCardsProps {
  tasks: Task[]
}

export default function DashboardCards({ tasks }: DashboardCardsProps) {
  const total = tasks.length
  const pendentes = tasks.filter((task) => task.status === "Pendente").length
  const emProgresso = tasks.filter((task) => task.status === "Em andamento").length
  const concluidas = tasks.filter((task) => task.status === "Concluído").length

  const produtividade =
    total > 0 ? Math.round((concluidas / total) * 100) : 0

  const cards = [
    {
      title: "Total",
      value: total,
      info: "Todas as tarefas",
      icon: FiTarget,
      color: "text-blue-600",
    },
    {
      title: "Pendentes",
      value: pendentes,
      info: "Aguardando início",
      icon: FiClock,
      color: "text-amber-600",
    },
    {
      title: "Em progresso",
      value: emProgresso,
      info: "Atividades em andamento",
      icon: FiTrendingUp,
      color: "text-violet-600",
    },
    {
      title: "Concluídas",
      value: concluidas,
      info: "Finalizadas com sucesso",
      icon: FiCheckCircle,
      color: "text-emerald-600",
    },
  ]

  return (
    <div className="grid grid-cols-1 2xl:grid-cols-[1fr_320px] gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 transition-all"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center ${card.color}`}
                >
                  <Icon size={20} />
                </div>

                <span className="text-xs text-slate-400">
                  Hoje
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold mt-5 text-slate-900">
                {card.value}
              </h3>

              <p className="text-sm font-medium text-slate-700 mt-1">
                {card.title}
              </p>

              <p className="text-xs text-slate-400 mt-1">
                {card.info}
              </p>
            </div>
          )
        })}
      </div>

      <div className="bg-slate-900 rounded-2xl p-5 text-white">
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
            <FiActivity size={20} />
          </div>

          <span className="text-xs text-slate-300">
            Performance
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold mt-5">
          {produtividade}%
        </h3>

        <p className="text-sm text-slate-300 mt-1">
          Produtividade geral
        </p>

        <div className="w-full h-2 bg-white/10 rounded-full mt-5 overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all"
            style={{ width: `${produtividade}%` }}
          />
        </div>

        <p className="text-xs text-slate-400 mt-3">
          Baseado nas tarefas concluídas.
        </p>
      </div>
    </div>
  )
}