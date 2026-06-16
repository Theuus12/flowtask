import {
  FiBarChart2,
  FiCalendar,
  FiCheckCircle,
  FiSettings,
  FiLayers,
} from "react-icons/fi"

interface SidebarProps {
  activePage: string
  setActivePage: (page: string) => void
}

export default function Sidebar({
  activePage,
  setActivePage,
}: SidebarProps) {
  const menuItems = [
    { label: "Dashboard", icon: FiBarChart2 },
    { label: "Minhas tarefas", icon: FiCheckCircle },
    { label: "Calendário", icon: FiCalendar },
    { label: "Configurações", icon: FiSettings },
  ]

  return (
    <aside className="w-full lg:w-72 lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-slate-200 px-4 sm:px-5 py-4 lg:py-6 flex flex-col">
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
          <FiLayers size={22} />
        </div>

        <div>
          <h1 className="text-xl font-bold text-slate-900">FlowTask</h1>
          <p className="text-xs text-slate-500">Task Management</p>
        </div>
      </div>

      <nav className="mt-5 lg:mt-10 flex lg:block gap-2 overflow-x-auto lg:space-y-1 pb-2 lg:pb-0">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = activePage === item.label

          return (
            <button
              key={item.label}
              onClick={() => setActivePage(item.label)}
              className={`shrink-0 lg:w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="hidden lg:block mt-auto bg-slate-50 rounded-2xl p-4 border border-slate-200">
        <p className="text-sm font-medium text-slate-800">Plano Pessoal</p>
        <p className="text-xs text-slate-500 mt-1">
          Organize suas tarefas com foco e produtividade.
        </p>
      </div>
    </aside>
  )
}