import type { Task } from '../interfaces/Task'
import TaskItem from './TaskItem'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string) => void
  onUpdate: (id: string, changes: Partial<Task>) => void
  onDelete: (id: string) => void
}

export default function TaskList({ tasks, onToggle, onUpdate, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border-2 border-dashed border-slate-300 p-8 text-center text-slate-500">
        Burada görev yok. Yukarıdan yeni bir görev ekleyebilirsin.
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  )
}
