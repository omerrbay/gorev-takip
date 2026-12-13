export type Priority = 'dusuk' | 'orta' | 'yuksek'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  completed: boolean
  createdAt: number
}

export interface TaskInput {
  title: string
  description: string
  priority: Priority
}

export type Filter = 'hepsi' | 'aktif' | 'tamamlanan'

export const PRIORITY_LABELS: Record<Priority, string> = {
  dusuk: 'Düşük',
  orta: 'Orta',
  yuksek: 'Yüksek',
}
