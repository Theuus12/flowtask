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
    <header className="flex items-center justify-between mb-10">
      <div>
        <h2 className="text-4xl font-bold text-slate-900">
          Dashboard
        </h2>

        <p className="text-slate-500 mt-2">
          Organize suas tarefas de forma simples e profissional.
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar tarefas..."
            className="pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl w-72 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button className="bg-white border border-slate-200 p-3 rounded-xl hover:bg-slate-50">
          <FiBell size={20} />
        </button>

        <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
          MP
        </div>
      </div>
    </header>
  )
}