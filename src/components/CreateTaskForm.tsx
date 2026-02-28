import { useState } from 'react'
import { createTask } from '../api'

interface Props {
  onCreated: () => Promise<void>
}

export function CreateTaskForm({ onCreated }: Props) {
  const [user, setUser] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await createTask({ user: user.trim(), title: title.trim(), description: description.trim() })
      setUser('')
      setTitle('')
      setDescription('')
      await onCreated()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to create task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 p-4 bg-white rounded border">
      <h2 className="text-sm font-semibold text-gray-700">New Task</h2>

      <div className="flex flex-wrap gap-3">
        <input
          type="text"
          placeholder="User *"
          value={user}
          onChange={e => setUser(e.target.value)}
          required
          className="border rounded px-2 py-1 text-sm flex-1 min-w-32"
        />
        <input
          type="text"
          placeholder="Title *"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className="border rounded px-2 py-1 text-sm flex-1 min-w-48"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border rounded px-2 py-1 text-sm flex-1 min-w-48"
        />
      </div>

      {error && <p className="text-xs text-red-500">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="self-start text-sm px-4 py-1.5 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Creating...' : 'Create task'}
      </button>
    </form>
  )
}
