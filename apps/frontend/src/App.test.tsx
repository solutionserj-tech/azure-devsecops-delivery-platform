import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status })

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('lists the tasks from the configured API URL', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValue(json([{ id: 1, title: 'First', completed: false }]))
  vi.stubGlobal('fetch', fetchMock)
  render(<App />)

  expect(await screen.findByText('First')).toBeTruthy()
  expect(fetchMock).toHaveBeenCalledWith('http://api.test/api/tasks')
})

test('creates a task and adds it to the list', async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(json([]))
    .mockResolvedValueOnce(json({ id: 2, title: 'Second', completed: false }, 201))
  vi.stubGlobal('fetch', fetchMock)
  render(<App />)

  fireEvent.change(screen.getByLabelText('Nueva tarea'), {
    target: { value: 'Second' },
  })
  fireEvent.click(screen.getByRole('button', { name: 'Crear' }))

  expect(await screen.findByText('Second')).toBeTruthy()
  expect(fetchMock.mock.calls[1][1]).toMatchObject({
    method: 'POST',
    body: JSON.stringify({ title: 'Second' }),
  })
})

test('shows an error when the API fails', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(json({}, 500)))
  render(<App />)

  expect((await screen.findByRole('alert')).textContent).toContain('HTTP 500')
})
