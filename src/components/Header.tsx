import { FiBell, FiSearch } from "react-icons/fi"

interface HeaderProps {
  search: string
  setSearch: (value: string) => void
}

export default function Header({
  search,
  setSearch,
}: HeaderProps) {
  return (
    <header className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8 lg:mb-10">
      <div>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
          Dashboard
        </h2>

        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Organize suas tarefas de forma simples e profissional.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 w-full xl:w-auto">
        <div className="relative w-full sm:w-80">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar tarefas..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 p-3 rounded-xl hover:bg-slate-50">
            <FiBell size={20} />
          </button>

          <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
            MP
          </div>
        </div>
      </div>
    </header>
  )
}