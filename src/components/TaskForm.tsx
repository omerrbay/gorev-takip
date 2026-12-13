import { useState, type FormEvent } from 'react'
import type { Priority, TaskInput } from '../interfaces/Task'
import { PRIORITY_LABELS } from '../interfaces/Task'

interface TaskFormProps {
  onAdd: (input: TaskInput) => void
}

export default function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Priority>('orta')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) {
      setError('Görev başlığı boş olamaz.')
      return
    }
    onAdd({ title: title.trim(), description: description.trim(), priority })
    setTitle('')
    setDescription('')
    setPriority('orta')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-3 font-semibold text-slate-900">Yeni Görev</h2>
      <div className="flex flex-col gap-3">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ne yapılacak?"
          className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Açıklama (isteğe bağlı)"
          rows={2}
          className="resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        />
        <div className="flex gap-3">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          >
            {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label} öncelik
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition hover:bg-indigo-700"
          >
            Ekle
          </button>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </div>
    </form>
  )
}
