<template>
  <v-container class="py-8" fluid>
    <div class="d-flex align-center justify-space-between mb-6 flex-wrap ga-4">
      <h1 class="text-h3 font-weight-bold text-primary">Lista de Jogos</h1>
      <v-btn color="primary" prepend-icon="mdi-plus" size="large" elevation="4" to="/cadastro">
        Cadastrar Novo
      </v-btn>
    </div>

    <!-- Feedback de erro -->
    <v-alert
      v-if="jogosStore.error"
      type="error"
      variant="tonal"
      class="mb-4"
      closable
      @click:close="jogosStore.error = null"
    >
      {{ jogosStore.error }}
    </v-alert>

    <v-card elevation="10" rounded="xl" class="overflow-hidden">
      <v-data-table
        :items="jogosStore.jogos"
        :headers="headers"
        :loading="jogosStore.loading"
        item-value="id"
        density="comfortable"
        hover
      >
        <template #item.zerado="{ value }">
          <v-chip
            :color="value ? 'success' : 'warning'"
            :prepend-icon="value ? 'mdi-check-circle' : 'mdi-controller'"
            variant="tonal"
            size="small"
            class="font-weight-medium"
          >
            {{ value ? 'Zerado' : 'Ativo' }}
          </v-chip>
        </template>

        <template #item.acoes="{ item }">
          <div class="d-flex ga-2">
            <v-btn
              size="small"
              color="primary"
              variant="tonal"
              icon="mdi-pencil"
              @click="editar(item.id)"
            />
            <v-btn
              size="small"
              color="error"
              variant="tonal"
              icon="mdi-delete"
              :loading="deletingId === item.id"
              @click="remover(item.id)"
            />
          </div>
        </template>

        <template #no-data>
          <div class="py-8 text-center text-medium-emphasis">
            <v-icon icon="mdi-gamepad-variant-outline" size="64" class="mb-4" opacity="0.5" />
            <h3>Nenhum jogo cadastrado.</h3>
            <p>Clique em "Cadastrar Novo" para começar seu backlog.</p>
          </div>
        </template>
      </v-data-table>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useJogosStore } from '@/store/jogos'

const router = useRouter()
const jogosStore = useJogosStore()

// Controla o loading individual do botão de excluir
const deletingId = ref<number | null>(null)

const headers: Array<{
  title: string
  key: string
  align?: 'start' | 'end' | 'center'
  width?: string
  sortable?: boolean
}> = [
  { title: 'ID', key: 'id', align: 'start', width: '80px' },
  { title: 'Título', key: 'titulo' },
  { title: 'Plataforma', key: 'plataforma' },
  { title: 'Gênero', key: 'genero' },
  { title: 'Horas', key: 'horasJogadas', align: 'center' },
  { title: 'Status', key: 'zerado', align: 'center' },
  { title: 'Ações', key: 'acoes', sortable: false, align: 'center' },
]

onMounted(() => {
  jogosStore.fetchJogos()
})

function editar(id: number) {
  router.push(`/cadastro/${id}`)
}

async function remover(id: number) {
  deletingId.value = id
  await jogosStore.excluirJogo(id)
  deletingId.value = null
}
</script>