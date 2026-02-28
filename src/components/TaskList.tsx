import type { Task } from '../types'
import { TaskItem } from './TaskItem'

interface Props {
  tasks: Task[]
  onComplete: (id: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onUpdate: (id: string, patch: { title?: string; description?: string }) => Promise<void>
}

export function TaskList({ tasks, onComplete, onDelete, onUpdate }: Props) {
  if (tasks.length === 0) {
    return <p className="text-sm text-gray-400 text-center py-8">No tasks found.</p>
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onComplete={onComplete}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </ul>
  )
}
