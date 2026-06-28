import { defineStore } from 'pinia'
import { apiFetch } from '@/services/api'

export interface Jogo {
  id: number
  titulo: string
  plataforma: string
  genero: string
  horasJogadas: number
  zerado: boolean
}

export type JogoPayload = Omit<Jogo, 'id'>

export const useJogosStore = defineStore('jogos', {
  state: () => ({
    jogos: [] as Jogo[],
    loading: false,
    error: null as string | null,
  }),

  getters: {
    total: (state) => state.jogos.length,
    totalZerados: (state) => state.jogos.filter((j) => j.zerado).length,
    totalAtivos: (state) => state.jogos.filter((j) => !j.zerado).length,
  },

  actions: {
    // Carrega todos os jogos do backend
    async fetchJogos() {
      this.loading = true
      this.error = null
      try {
        this.jogos = await apiFetch('/jogos')
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },

    // Busca um jogo pelo ID (direto do array local para evitar requisição extra)
    buscarPorId(id: number | string): Jogo | null {
      return this.jogos.find((j) => j.id === Number(id)) ?? null
    },

    // Cria ou atualiza um jogo
    async salvarJogo(payload: Partial<Jogo> & JogoPayload) {
      this.loading = true
      this.error = null
      try {
        if (payload.id) {
          // Edição: PUT /api/jogos/:id
          const atualizado: Jogo = await apiFetch(`/jogos/${payload.id}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
          })
          const idx = this.jogos.findIndex((j) => j.id === atualizado.id)
          if (idx !== -1) this.jogos[idx] = atualizado
        } else {
          // Criação: POST /api/jogos
          const criado: Jogo = await apiFetch('/jogos', {
            method: 'POST',
            body: JSON.stringify(payload),
          })
          this.jogos.push(criado)
        }
      } catch (err: any) {
        this.error = err.message
        throw err // deixa a view tratar também se quiser
      } finally {
        this.loading = false
      }
    },

    // Exclui um jogo
    async excluirJogo(id: number | string) {
      this.loading = true
      this.error = null
      try {
        await apiFetch(`/jogos/${Number(id)}`, { method: 'DELETE' })
        this.jogos = this.jogos.filter((j) => j.id !== Number(id))
      } catch (err: any) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
  },
})