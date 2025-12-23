import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createTask } from '../features/tasks/tasksThunks'

export default function TaskForm() {
  const [title, setTitle] = useState('')
  const dispatch = useDispatch()

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    dispatch(createTask({ title, completed: false }))
    setTitle('')
  }

  return (
    <form onSubmit={submit}>
      <input
        placeholder="Add task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Add</button>
    </form>
  )
}
