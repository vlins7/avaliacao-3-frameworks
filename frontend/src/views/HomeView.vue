<template>
  <v-container class="py-8" fluid>
    <div class="mb-8">
      <h1 class="text-h3 font-weight-bold text-primary mb-2">Backlog de Jogos</h1>
      <p class="text-body-1 text-medium-emphasis">
        Organize seus jogos por plataforma, gênero, horas jogadas e status.
      </p>
    </div>

    <v-row class="mb-8" dense>
      <v-col cols="12" md="4">
        <v-card variant="tonal" color="info" rounded="xl" class="pa-4 text-center">
          <v-card-title class="justify-center">Total de Jogos</v-card-title>
          <v-card-text class="text-h2 font-weight-bold">{{ jogosStore.total }}</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card variant="tonal" color="success" rounded="xl" class="pa-4 text-center">
          <v-card-title class="justify-center">Jogos Zerados</v-card-title>
          <v-card-text class="text-h2 font-weight-bold">{{ jogosStore.totalZerados }}</v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card variant="tonal" color="warning" rounded="xl" class="pa-4 text-center">
          <v-card-title class="justify-center">Jogos Ativos</v-card-title>
          <v-card-text class="text-h2 font-weight-bold">{{ jogosStore.totalAtivos }}</v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-row dense>
      <v-col cols="12" sm="6" md="3">
        <v-btn block color="primary" size="x-large" elevation="4" prepend-icon="mdi-format-list-bulleted" to="/lista">
          Ver Lista Completa
        </v-btn>
      </v-col>
      <v-col cols="12" sm="6" md="3">
        <v-btn block variant="outlined" color="primary" size="x-large" prepend-icon="mdi-plus" to="/cadastro">
          Cadastrar Novo
        </v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useJogosStore } from '@/store/jogos'

const jogosStore = useJogosStore()

// Carrega os jogos ao abrir a Home (caso ainda não estejam carregados)
onMounted(() => {
  if (jogosStore.jogos.length === 0) {
    jogosStore.fetchJogos()
  }
})
</script>