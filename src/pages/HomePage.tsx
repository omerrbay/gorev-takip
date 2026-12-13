import { useMemo, useState } from 'react'
import FilterBar from '../components/FilterBar'
import Header from '../components/Header'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { useTasks } from '../hooks/useTasks'
import type { Filter } from '../interfaces/Task'

export default function HomePage() {
  const { tasks, addTask, updateTask, toggleTask, deleteTask, clearCompleted } = useTasks()
  const [filter, setFilter] = useState<Filter>('hepsi')
  const [search, setSearch] = useState('')

  // LİSTELE (filtre + arama)
  const visibleTasks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr-TR')
    return tasks.filter((t) => {
      if (filter === 'aktif' && t.completed) return false
      if (filter === 'tamamlanan' && !t.completed) return false
      if (!q) return true
      return (
        t.title.toLocaleLowerCase('tr-TR').includes(q) ||
        t.description.toLocaleLowerCase('tr-TR').includes(q)
      )
    })
  }, [tasks, filter, search])

  const completedCount = tasks.filter((t) => t.completed).length

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <Header total={tasks.length} completed={completedCount} />
      <TaskForm onAdd={addTask} />
      <FilterBar filter={filter} search={search} onFilterChange={setFilter} onSearchChange={setSearch} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onUpdate={updateTask} onDelete={deleteTask} />

      {completedCount > 0 && (
        <div className="mt-4 text-right">
          <button onClick={clearCompleted} className="text-sm text-slate-500 hover:text-red-600">
            Tamamlananları temizle ({completedCount})
          </button>
        </div>
      )}

      <footer className="mt-10 text-center text-xs text-slate-400">
        React + TypeScript + Tailwind CSS · Veriler tarayıcıda (LocalStorage) saklanır
      </footer>
    </main>
  )
}
