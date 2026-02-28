import { useState, useEffect } from 'react'

interface Filters {
  user: string
  isCompleted: '' | 'true' | 'false'
  creationDate: string
}

interface Props {
  filters: Filters
  onChange: (filters: Filters) => void
}

export function FilterBar({ filters, onChange }: Props) {
  const [userInput, setUserInput] = useState(filters.user)

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange({ ...filters, user: userInput })
    }, 300)
    return () => clearTimeout(timer)
  }, [userInput])

  function update(field: Exclude<keyof Filters, 'user'>, value: string) {
    onChange({ ...filters, user: userInput, [field]: value })
  }

  function reset() {
    setUserInput('')
    onChange({ user: '', isCompleted: '', creationDate: '' })
  }

  const hasFilters = userInput || filters.isCompleted || filters.creationDate

  return (
    <div className="flex flex-wrap gap-3 items-end p-4 bg-gray-50 rounded border">
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">User</label>
        <input
          type="text"
          placeholder="Filter by user..."
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          className="border rounded px-2 py-1 text-sm w-40"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">Status</label>
        <select
          value={filters.isCompleted}
          onChange={e => update('isCompleted', e.target.value)}
          className="border rounded px-2 py-1 text-sm w-36"
        >
          <option value="">All</option>
          <option value="false">Active</option>
          <option value="true">Completed</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-gray-500">Created on</label>
        <input
          type="date"
          value={filters.creationDate}
          onChange={e => update('creationDate', e.target.value)}
          className="border rounded px-2 py-1 text-sm"
        />
      </div>

      {hasFilters && (
        <button
          onClick={reset}
          className="text-xs px-3 py-1 rounded bg-gray-200 text-gray-600 hover:bg-gray-300 self-end"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}

export type { Filters }
