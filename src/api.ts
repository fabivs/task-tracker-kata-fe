import type { Task } from './types'

const BASE = '/tasks'

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(`${res.status}: ${text}`)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export async function getTasks(filters?: {
  user?: string
  isCompleted?: boolean
  creationDate?: string
}): Promise<Task[]> {
  const params = new URLSearchParams()
  if (filters?.user) params.set('user', filters.user)
  if (filters?.isCompleted !== undefined) params.set('isCompleted', String(filters.isCompleted))
  if (filters?.creationDate) params.set('creationDate', filters.creationDate)

  const query = params.toString()
  const res = await fetch(query ? `${BASE}?${query}` : BASE)
  return handleResponse<Task[]>(res)
}

export async function createTask(payload: {
  user: string
  title: string
  description: string
}): Promise<Task> {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return handleResponse<Task>(res)
}

export async function updateTask(
  id: string,
  patch: { title?: string; description?: string }
): Promise<Task> {
  const params = new URLSearchParams()
  if (patch.title !== undefined) params.set('title', patch.title)
  if (patch.description !== undefined) params.set('description', patch.description)

  const res = await fetch(`${BASE}/${id}?${params.toString()}`, { method: 'PATCH' })
  return handleResponse<Task>(res)
}

export async function completeTask(id: string): Promise<Task> {
  const res = await fetch(`${BASE}/${id}/complete`, { method: 'PATCH' })
  return handleResponse<Task>(res)
}

export async function deleteTask(id: string): Promise<void> {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' })
  return handleResponse<void>(res)
}
