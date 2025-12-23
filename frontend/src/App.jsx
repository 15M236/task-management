import PageHeader from './components/PageHeader'
import TaskForm from './components/TaskForm'
import TaskList from './features/tasks/TaskList'
import './App.css'


export default function App() {
  return (
    <div className="container">
      <PageHeader />
      <TaskForm />
      <TaskList />
    </div>
  )
}
