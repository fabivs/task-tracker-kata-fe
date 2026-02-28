import { useEffect, useState, useCallback } from 'react'
import { getTasks, completeTask, deleteTask, updateTask } from './api'
import type { Task } from './types'
import { FilterBar } from './components/FilterBar'
import type { Filters } from './components/FilterBar'
import { CreateTaskForm } from './components/CreateTaskForm'
import { TaskList } from './components/TaskList'

const DEFAULT_FILTERS: Filters = {
  user: '',
  isCompleted: '',
  creationDate: '',
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await getTasks({
        user: filters.user || undefined,
        isCompleted: filters.isCompleted !== '' ? filters.isCompleted === 'true' : undefined,
        creationDate: filters.creationDate || undefined,
      })
      setTasks(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  async function handleComplete(id: string) {
    await completeTask(id)
    await fetchTasks()
  }

  async function handleDelete(id: string) {
    await deleteTask(id)
    await fetchTasks()
  }

  async function handleUpdate(id: string, patch: { title?: string; description?: string }) {
    await updateTask(id, patch)
    await fetchTasks()
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto py-10 px-4 flex flex-col gap-6">
        <h1 className="text-2xl font-bold text-gray-800">Task Tracker</h1>

        <CreateTaskForm onCreated={fetchTasks} />

        <FilterBar filters={filters} onChange={setFilters} />

        {error && (
          <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded px-3 py-2">
            {error}
          </p>
        )}

        {loading ? (
          <p className="text-sm text-gray-400 text-center py-8">Loading...</p>
        ) : (
          <TaskList
            tasks={tasks}
            onComplete={handleComplete}
            onDelete={handleDelete}
            onUpdate={handleUpdate}
          />
        )}
      </div>
    </div>
  )
}

export default App
