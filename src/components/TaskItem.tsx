import { useState } from 'react'
import type { Priority, Task } from '../interfaces/Task'
import { PRIORITY_LABELS } from '../interfaces/Task'

interface TaskItemProps {
  task: Task
  onToggle: (id: string) => void
  onUpdate: (id: string, changes: Partial<Task>) => void
  onDelete: (id: string) => void
}

const PRIORITY_STYLES: Record<Priority, string> = {
  dusuk: 'bg-emerald-100 text-emerald-700',
  orta: 'bg-amber-100 text-amber-700',
  yuksek: 'bg-red-100 text-red-700',
}

export default function TaskItem({ task, onToggle, onUpdate, onDelete }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [priority, setPriority] = useState<Priority>(task.priority)

  const startEdit = () => {
    setTitle(task.title)
    setDescription(task.description)
    setPriority(task.priority)
    setIsEditing(true)
  }

  const save = () => {
    if (!title.trim()) return
    onUpdate(task.id, { title: title.trim(), description: description.trim(), priority })
    setIsEditing(false)
  }

  const handleDelete = () => {
    if (confirm(`"${task.title}" görevini silmek istediğine emin misin?`)) {
      onDelete(task.id)
    }
  }

  if (isEditing) {
    return (
      <li className="rounded-xl border-2 border-indigo-300 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && save()}
            autoFocus
            className="rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Açıklama"
            className="resize-none rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-500"
          />
          <div className="flex gap-2">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
              className="rounded-lg border border-slate-300 px-3 py-2"
            >
              {Object.entries(PRIORITY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <button
              onClick={save}
              className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Kaydet
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="rounded-lg bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
            >
              İptal
            </button>
          </div>
        </div>
      </li>
    )
  }

  return (
    <li className="group flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:shadow-md">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="mt-1 h-5 w-5 cursor-pointer accent-indigo-600"
        aria-label="Tamamlandı olarak işaretle"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className={`font-medium break-words ${task.completed ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
            {task.title}
          </h3>
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[task.priority]}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>
        </div>
        {task.description && (
          <p className={`mt-1 text-sm break-words ${task.completed ? 'text-slate-400' : 'text-slate-600'}`}>
            {task.description}
          </p>
        )}
        <p className="mt-1 text-xs text-slate-400">
          {new Date(task.createdAt).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      </div>
      <div className="flex gap-1">
        <button
          onClick={startEdit}
          className="rounded-lg px-2.5 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50"
        >
          Düzenle
        </button>
        <button
          onClick={handleDelete}
          className="rounded-lg px-2.5 py-1.5 text-sm text-red-600 hover:bg-red-50"
        >
          Sil
        </button>
      </div>
    </li>
  )
}
