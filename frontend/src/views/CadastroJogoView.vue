<template>
  <v-container class="py-8" style="max-width: 720px" fluid>
    <v-card elevation="10" rounded="xl" class="pa-6 pa-md-8 blur-card">
      <h1 class="text-h4 font-weight-bold mb-6 text-primary">
        {{ isEdicao ? 'Editar Jogo' : 'Cadastrar Jogo' }}
      </h1>

      <!-- Feedback de erro da API -->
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

      <v-form @submit.prevent="salvar">
        <v-row dense>
          <v-col cols="12">
            <v-text-field
              v-model="form.titulo"
              label="Título"
              variant="outlined"
              color="primary"
              required
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.plataforma"
              label="Plataforma"
              variant="outlined"
              color="primary"
              required
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.genero"
              label="Gênero"
              variant="outlined"
              color="primary"
              required
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.horasJogadas"
              label="Horas jogadas"
              type="number"
              min="0"
              variant="outlined"
              color="primary"
              required
            />
          </v-col>

          <v-col cols="12" md="6" class="d-flex align-center">
            <v-switch
              v-model="form.zerado"
              label="Jogo Zerado?"
              color="success"
              hide-details
              inset
            />
          </v-col>
        </v-row>

        <v-divider class="my-6" />

        <div class="d-flex ga-4 justify-end">
          <v-btn variant="outlined" size="large" @click="voltar">
            Cancelar
          </v-btn>
          <v-btn
            color="primary"
            type="submit"
            size="large"
            elevation="2"
            :loading="jogosStore.loading"
          >
            Salvar Jogo
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { computed, reactive, watchEffect, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useJogosStore } from '@/store/jogos'
import type { Jogo } from '@/store/jogos'

type FormState = Omit<Jogo, 'id'> & { id?: number }

const route = useRoute()
const router = useRouter()
const jogosStore = useJogosStore()

const idParam = computed(() => {
  const paramId = typeof route.params.id === 'string' ? route.params.id : undefined
  const queryId = typeof route.query.id === 'string' ? route.query.id : undefined
  return paramId ?? queryId ?? undefined
})

const isEdicao = computed(
  () => typeof idParam.value === 'string' && idParam.value.length > 0,
)

const form = reactive<FormState>({
  titulo: '',
  plataforma: '',
  genero: '',
  horasJogadas: 0,
  zerado: false,
})

// Garante que os jogos estejam carregados antes de tentar buscar por ID
onMounted(async () => {
  if (jogosStore.jogos.length === 0) {
    await jogosStore.fetchJogos()
  }
})

// Preenche o formulário quando estiver em modo edição
watchEffect(() => {
  if (!isEdicao.value) return

  const encontrado = jogosStore.buscarPorId(idParam.value as string)
  if (!encontrado) return

  form.id = encontrado.id
  form.titulo = encontrado.titulo
  form.plataforma = encontrado.plataforma
  form.genero = encontrado.genero
  form.horasJogadas = encontrado.horasJogadas
  form.zerado = encontrado.zerado
})

async function salvar() {
  try {
    await jogosStore.salvarJogo({
      id: form.id,
      titulo: form.titulo.trim(),
      plataforma: form.plataforma.trim(),
      genero: form.genero.trim(),
      horasJogadas: Number(form.horasJogadas) || 0,
      zerado: Boolean(form.zerado),
    })
    router.push('/lista')
  } catch {
    // Erro já está em jogosStore.error, exibido pelo v-alert acima
  }
}

function voltar() {
  router.push('/lista')
}
</script>