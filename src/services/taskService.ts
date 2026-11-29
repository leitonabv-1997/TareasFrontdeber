import type { Task, TaskPayload } from '@/types/task'

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '')
const TASKS_ENDPOINT = `${API_URL}/tasks`

async function parseError(response: Response): Promise<string> {
  try {
    const data = await response.json()
    return data.message || `Error HTTP ${response.status}`
  } catch {
    return `Error HTTP ${response.status}`
  }
}

export async function getTasks(): Promise<Task[]> {
  const response = await fetch(TASKS_ENDPOINT)
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function createTask(payload: TaskPayload): Promise<Task> {
  const response = await fetch(TASKS_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function updateTask(
  id: number,
  payload: Partial<TaskPayload & { completed: boolean }>,
): Promise<Task> {
  const response = await fetch(`${TASKS_ENDPOINT}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
  return response.json()
}

export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${TASKS_ENDPOINT}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error(await parseError(response))
  }
}
