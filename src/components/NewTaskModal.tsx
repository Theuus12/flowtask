import { useEffect, useState } from "react"
import type { Task } from "../types/task"

interface NewTaskModalProps {
  isOpen: boolean
  onClose: () => void
  onAddTask: (task: Omit<Task, "id" | "status">) => void
  onUpdateTask: (task: Task) => void
  editingTask: Task | null
}

export default function NewTaskModal({
  isOpen,
  onClose,
  onAddTask,
  onUpdateTask,
  editingTask,
}: NewTaskModalProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [priority, setPriority] = useState<Task["priority"]>("Média")

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description)
      setPriority(editingTask.priority)
    } else {
      setTitle("")
      setDescription("")
      setPriority("Média")
    }
  }, [editingTask, isOpen])

  if (!isOpen) return null

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    if (!title.trim() || !description.trim()) return

    if (editingTask) {
      onUpdateTask({
        ...editingTask,
        title,
        description,
        priority,
      })
    } else {
      onAddTask({
        title,
        description,
        priority,
      })
    }

    setTitle("")
    setDescription("")
    setPriority("Média")
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900">
            {editingTask ? "Editar tarefa" : "Nova tarefa"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="text-slate-500 hover:text-slate-900"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Título
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite o título..."
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Descrição
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-4 py-3 h-28 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite a descrição..."
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Prioridade
            </label>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task["priority"])}
              className="w-full border border-slate-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option>Alta</option>
              <option>Média</option>
              <option>Baixa</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-slate-300"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
            >
              {editingTask ? "Salvar alterações" : "Salvar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}