import { useEffect, useState } from "react"
import Sidebar from "./components/Sidebar"
import Header from "./components/Header"
import DashboardCards from "./components/DashboardCards"
import TaskList from "./components/TaskList"
import NewTaskModal from "./components/NewTaskModal"
import { tasks as initialTasks } from "./data/tasks"
import type { Task } from "./types/task"

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [filter, setFilter] = useState("Todas")
  const [search, setSearch] = useState("")
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [activePage, setActivePage] = useState("Dashboard")

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("flowtask_tasks")
    return saved ? JSON.parse(saved) : initialTasks
  })

  useEffect(() => {
    localStorage.setItem("flowtask_tasks", JSON.stringify(tasks))
  }, [tasks])

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus = filter === "Todas" || task.status === filter
    const searchText = search.toLowerCase().trim()

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      task.description.toLowerCase().includes(searchText)

    return matchesStatus && matchesSearch
  })

  function handleAddTask(newTask: Omit<Task, "id" | "status">) {
    const task: Task = {
      id: Date.now(),
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      status: "Pendente",
    }

    setTasks([task, ...tasks])
    setIsModalOpen(false)
  }

  function handleUpdateTask(updatedTask: Task) {
    setTasks(tasks.map((task) => task.id === updatedTask.id ? updatedTask : task))
    setEditingTask(null)
    setIsModalOpen(false)
  }

  function handleStatusChange(id: number) {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) return task

        if (task.status === "Pendente") return { ...task, status: "Em andamento" }
        if (task.status === "Em andamento") return { ...task, status: "Concluído" }

        return task
      })
    )
  }

  function handleDeleteTask(id: number) {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir esta tarefa?"
    )

    if (!confirmDelete) return

    setTasks(tasks.filter((task) => task.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="flex-1 p-4 sm:p-6 lg:p-10">
        <Header search={search} setSearch={setSearch} />

        {activePage === "Dashboard" && (
          <>
            <div className="w-full sm:w-auto bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700">
              <button
                onClick={() => {
                  setEditingTask(null)
                  setIsModalOpen(true)
                }}
                className="bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
              >
                + Nova tarefa
              </button>
            </div>

            <DashboardCards tasks={tasks} />

            <div className="flex gap-3 mt-8 mb-6">
              {["Todas", "Pendente", "Em andamento", "Concluído"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    filter === status
                      ? "bg-blue-600 text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <TaskList
              tasks={filteredTasks}
              onDeleteTask={handleDeleteTask}
              onStatusChange={handleStatusChange}
              onEditTask={(task) => {
                setEditingTask(task)
                setIsModalOpen(true)
              }}
            />
          </>
        )}

        {activePage === "Minhas tarefas" && (
          <TaskList
            tasks={filteredTasks}
            onDeleteTask={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onEditTask={(task) => {
              setEditingTask(task)
              setIsModalOpen(true)
            }}
          />
        )}

        {activePage === "Calendário" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-900">Calendário</h2>
            <p className="text-slate-500 mt-2">
              Em breve vamos adicionar datas de vencimento aqui.
            </p>
          </div>
        )}

        {activePage === "Configurações" && (
          <div className="bg-white border border-slate-200 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-slate-900">Configurações</h2>
            <p className="text-slate-500 mt-2">
              Em breve vamos adicionar preferências do usuário.
            </p>
          </div>
        )}

        <NewTaskModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false)
            setEditingTask(null)
          }}
          onAddTask={handleAddTask}
          onUpdateTask={handleUpdateTask}
          editingTask={editingTask}
        />
      </main>
    </div>
  )
}