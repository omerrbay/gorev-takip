import type { Filter } from '../interfaces/Task'

interface FilterBarProps {
  filter: Filter
  search: string
  onFilterChange: (filter: Filter) => void
  onSearchChange: (search: string) => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'hepsi', label: 'Hepsi' },
  { value: 'aktif', label: 'Aktif' },
  { value: 'tamamlanan', label: 'Tamamlanan' },
]

export default function FilterBar({ filter, search, onFilterChange, onSearchChange }: FilterBarProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex gap-1 rounded-lg bg-white p-1 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              filter === f.value ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      <input
        type="search"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Görev ara..."
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
      />
    </div>
  )
}
