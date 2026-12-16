import { useEffect, useState, type SubmitEvent } from 'react'
import { createTask, getTasks, type Task } from './api'

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getTasks()
      .then(setTasks)
      .catch((e: Error) => setError(`No se pudieron cargar las tareas: ${e.message}`))
      .finally(() => setLoading(false))
  }, [])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    try {
      const task = await createTask(title)
      setTasks((current) => [...current, task])
      setTitle('')
    } catch (e) {
      setError(`No se pudo crear la tarea: ${(e as Error).message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
      <h1>Task Manager</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Nueva tarea</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="submit" disabled={saving || !title.trim()}>
          Crear
        </button>
      </form>

      {error && <p role="alert">{error}</p>}
      {loading && <p>Cargando tareas…</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.title}</span>
            <small>{task.completed ? 'Completada' : 'Pendiente'}</small>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
