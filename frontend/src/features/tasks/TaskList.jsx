import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchTasks, deleteTask, updateTask } from './tasksThunks'
import { selectTasks, selectLoading } from './tasksSelectors'
import TaskItem from './TaskItem'

export default function TaskList() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectTasks)
  const loading = useSelector(selectLoading)

  useEffect(() => {
    dispatch(fetchTasks())
  }, [dispatch])

  if (loading) return <p>Loading...</p>

  return (
    <ul>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={() =>
            dispatch(updateTask({
              id: task.id,
              updates: { completed: !task.completed }
            }))
          }
          onDelete={() => dispatch(deleteTask(task.id))}
        />
      ))}
    </ul>
  )
}
