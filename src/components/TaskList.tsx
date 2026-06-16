import {
  FiTrash2,
  FiPlay,
  FiEdit2,
  FiCheck,
} from "react-icons/fi"

import type { Task } from "../types/task"

interface TaskListProps {
  tasks: Task[]
  onDeleteTask: (id: number) => void
  onStatusChange: (id: number) => void
  onEditTask: (task: Task) => void
}

export default function TaskList({
  tasks,
  onDeleteTask,
  onStatusChange,
  onEditTask,
}: TaskListProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "bg-red-50 text-red-600 border-red-100"
      case "Média":
        return "bg-amber-50 text-amber-600 border-amber-100"
      case "Baixa":
        return "bg-emerald-50 text-emerald-600 border-emerald-100"
      default:
        return "bg-slate-50 text-slate-600 border-slate-100"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluído":
        return "bg-emerald-50 text-emerald-600 border-emerald-100"
      case "Em andamento":
        return "bg-blue-50 text-blue-600 border-blue-100"
      case "Pendente":
        return "bg-slate-50 text-slate-600 border-slate-100"
      default:
        return "bg-slate-50 text-slate-600 border-slate-100"
    }
  }

  return (
    <section className="mt-8 bg-white rounded-2xl border border-slate-200 overflow-hidden">
      <div className="px-4 sm:px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">
            Minhas tarefas
          </h3>

          <p className="text-sm text-slate-500">
            Acompanhe o progresso das suas atividades
          </p>
        </div>

        <span className="text-sm text-slate-500">
          {tasks.length} tarefas
        </span>
      </div>

      {tasks.length === 0 ? (
        <div className="text-center py-16 px-4">
          <h3 className="text-lg font-semibold text-slate-700">
            Nenhuma tarefa encontrada
          </h3>

          <p className="text-slate-500 mt-2">
            Crie uma tarefa ou altere os filtros.
          </p>
        </div>
      ) : (
        <div>
          <div className="hidden lg:grid grid-cols-[1fr_140px_160px_120px] px-6 py-3 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
            <span>Tarefa</span>
            <span>Prioridade</span>
            <span>Status</span>
            <span className="text-right">Ações</span>
          </div>

          {tasks.map((task) => (
            <div
              key={task.id}
              className="lg:grid lg:grid-cols-[1fr_140px_160px_120px] lg:items-center px-4 sm:px-6 py-5 border-b border-slate-100 hover:bg-slate-50 transition-all"
            >
              <div>
                <h4 className="font-medium text-slate-900">
                  {task.title}
                </h4>

                <p className="text-sm text-slate-500 mt-1">
                  {task.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-4 lg:mt-0 lg:block">
                <span
                  className={`w-fit text-xs px-3 py-1 rounded-full border ${getPriorityColor(
                    task.priority
                  )}`}
                >
                  {task.priority}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 mt-2 lg:mt-0 lg:block">
                <span
                  className={`w-fit text-xs px-3 py-1 rounded-full border ${getStatusColor(
                    task.status
                  )}`}
                >
                  {task.status}
                </span>
              </div>

              <div className="flex justify-start lg:justify-end gap-2 mt-4 lg:mt-0">
                {task.status !== "Concluído" && (
                  <button
                    onClick={() => onStatusChange(task.id)}
                    className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                    title="Alterar status"
                  >
                    {task.status === "Pendente" ? <FiPlay /> : <FiCheck />}
                  </button>
                )}

                <button
                  onClick={() => onEditTask(task)}
                  className="p-2 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                  title="Editar tarefa"
                >
                  <FiEdit2 />
                </button>

                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-2 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50"
                  title="Excluir tarefa"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}