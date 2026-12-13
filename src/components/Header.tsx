interface HeaderProps {
  total: number
  completed: number
}

export default function Header({ total, completed }: HeaderProps) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <header className="mb-6">
      <h1 className="text-3xl font-bold text-slate-900">Görev Takip</h1>
      <p className="mt-1 text-slate-500">Görevlerini ekle, düzenle, tamamla.</p>

      <div className="mt-4 rounded-xl bg-white p-4 shadow-sm">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">
            {completed} / {total} görev tamamlandı
          </span>
          <span className="font-semibold text-indigo-600">%{percent}</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </header>
  )
}
