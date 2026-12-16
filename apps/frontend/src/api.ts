export interface Task {
  id: number
  title: string
  completed: boolean
}

// Vite sustituye este valor al compilar: en Azure se inyecta durante el build.
const tasksUrl = `${import.meta.env.VITE_API_URL}/api/tasks`

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`La API respondió HTTP ${response.status}`)
  }
  const body = await response.json()
  // La API informa de un título vacío con { error } en el cuerpo.
  if (body.error) {
    throw new Error(body.error)
  }
  return body
}

export async function getTasks(): Promise<Task[]> {
  return readJson(await fetch(tasksUrl))
}

export async function createTask(title: string): Promise<Task> {
  return readJson(
    await fetch(tasksUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    }),
  )
}
