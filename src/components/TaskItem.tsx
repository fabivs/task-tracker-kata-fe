import { useState } from 'react'
import type { Task } from '../types'

interface Props {
  task: Task
  onComplete: (id: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onUpdate: (id: string, patch: { title?: string; description?: string }) => Promise<void>
}

export function TaskItem({ task, onComplete, onDelete, onUpdate }: Props) {
  const [editingField, setEditingField] = useState<'title' | 'description' | null>(null)
  const [editValue, setEditValue] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function startEdit(field: 'title' | 'description') {
    setEditingField(field)
    setEditValue(task[field])
    setError(null)
  }

  async function commitEdit() {
    if (!editingField) return
    const trimmed = editValue.trim()
    if (trimmed === task[editingField]) {
      setEditingField(null)
      return
    }
    setLoading(true)
    setError(null)
    try {
      await onUpdate(task.id, { [editingField]: trimmed })
      setEditingField(null)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Update failed')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') commitEdit()
    if (e.key === 'Escape') setEditingField(null)
  }

  async function handleComplete() {
    setLoading(true)
    setError(null)
    try {
      await onComplete(task.id)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not mark as complete')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    setLoading(true)
    setError(null)
    try {
      await onDelete(task.id)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not delete task')
      setLoading(false)
    }
  }

  const formattedCreation = new Date(task.creationDate).toLocaleString()
  const formattedCompletion = task.completionDate
    ? new Date(task.completionDate).toLocaleString()
    : null

  return (
    <li className={`p-4 rounded border bg-white flex flex-col gap-2 ${task.isCompleted ? 'opacity-60' : ''}`}>
      {/* Header row: title + user */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {editingField === 'title' ? (
            <input
              autoFocus
              className="w-full border rounded px-2 py-1 text-sm font-semibold"
              value={editValue}
              onChange={e => setEditValue(e.target.value)}
              onBlur={commitEdit}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
          ) : (
            <p
              className="font-semibold text-gray-900 cursor-pointer hover:text-blue-600 truncate"
              title="Click to edit title"
              onClick={() => !task.isCompleted && startEdit('title')}
            >
              {task.isCompleted && <span className="line-through">{task.title}</span>}
              {!task.isCompleted && task.title}
            </p>
          )}
        </div>
        <span className="text-xs text-gray-400 whitespace-nowrap">@{task.user}</span>
      </div>

      {/* Description */}
      {editingField === 'description' ? (
        <input
          autoFocus
          className="w-full border rounded px-2 py-1 text-sm text-gray-600"
          value={editValue}
          onChange={e => setEditValue(e.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />
      ) : (
        <p
          className="text-sm text-gray-600 cursor-pointer hover:text-blue-600"
          title="Click to edit description"
          onClick={() => !task.isCompleted && startEdit('description')}
        >
          {task.description || <span className="italic text-gray-400">No description</span>}
        </p>
      )}

      {/* Dates */}
      <div className="text-xs text-gray-400 flex flex-wrap gap-3">
        <span>Created: {formattedCreation}</span>
        {formattedCompletion && <span>Completed: {formattedCompletion}</span>}
      </div>

      {/* Error */}
      {error && <p className="text-xs text-red-500">{error}</p>}

      {/* Actions */}
      <div className="flex gap-2 mt-1">
        {!task.isCompleted && (
          <button
            onClick={handleComplete}
            disabled={loading}
            className="text-xs px-3 py-1 rounded bg-green-100 text-green-700 hover:bg-green-200 disabled:opacity-50"
          >
            Complete
          </button>
        )}
        <button
          onClick={handleDelete}
          disabled={loading}
          className="text-xs px-3 py-1 rounded bg-red-100 text-red-700 hover:bg-red-200 disabled:opacity-50"
        >
          Delete
        </button>
      </div>
    </li>
  )
}
