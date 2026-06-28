import { auth } from '@/services/firebase'

const BASE_URL = 'http://localhost:3000/api'

// Aguarda o Firebase restaurar a sessão antes de pegar o currentUser
function waitForAuth(): Promise<void> {
  return new Promise((resolve) => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      unsubscribe()
      resolve()
    })
  })
}

export async function apiFetch(path: string, options: RequestInit = {}) {
  // Garante que o Firebase já inicializou antes de tentar pegar o token
  await waitForAuth()

  const user = auth.currentUser
  if (!user) throw new Error('Usuário não autenticado')

  const token = await user.getIdToken()

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  })

  if (response.status === 204) return null

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Erro na requisição')
  }

  return data
}