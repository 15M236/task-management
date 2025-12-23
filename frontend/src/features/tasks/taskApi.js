import { API_BASE_URL } from '../../config/api'

export const fetchTasksAPI = async () => {
  const res = await fetch(`${API_BASE_URL}/api/todos`)
  if (!res.ok) throw new Error('Fetch failed')
  return res.json()
}

export const createTaskAPI = async (task) => {
  const res = await fetch(`${API_BASE_URL}/api/todos/create/task`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task)
  })
  if (!res.ok) throw new Error('Create failed')
  return res.json()
}

export const updateTaskAPI = async (id, updates) => {
  const res = await fetch(`${API_BASE_URL}/api/todos/update/task/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  })
  return res.json()
}

export const deleteTaskAPI = async (id) => {
  await fetch(`${API_BASE_URL}/api/todos/${id}`, {
    method: 'DELETE'
  })
  return id
}
