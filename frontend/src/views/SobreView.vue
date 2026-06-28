<template>
  <v-container class="py-8 d-flex justify-center" fluid>
    <v-card elevation="10" rounded="xl" max-width="720" width="100%" class="pa-6 pa-md-8">
      <div class="text-center mb-8">
        <v-avatar color="primary" size="80" class="mb-4 elevation-4">
          <v-icon icon="mdi-code-tags" size="40" color="white"></v-icon>
        </v-avatar>
        <h1 class="text-h3 font-weight-bold text-primary mb-2">Sobre o Projeto</h1>
        <p class="text-body-1 text-medium-emphasis">Trabalho acadêmico de frameworks modernos para desenvolvimento de sistemas</p>
      </div>

      <v-divider class="mb-6"></v-divider>

      <v-row>
        <v-col cols="12" md="6">
          <v-card variant="tonal" rounded="lg" class="pa-4 h-100">
            <div class="d-flex align-center mb-2">
              <v-icon icon="mdi-account-circle" color="primary" class="mr-2"></v-icon>
              <div class="text-subtitle-1 font-weight-bold text-primary">Desenvolvedor</div>
            </div>
            <div class="text-h6 font-weight-medium">Vitor Linsbinski de Oliveira</div>
            <div class="text-body-2 text-medium-emphasis">Matrícula: 20240077349</div>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-card variant="tonal" rounded="lg" class="pa-4 h-100">
            <div class="d-flex align-center mb-2">
              <v-icon icon="mdi-gamepad-variant" color="primary" class="mr-2"></v-icon>
              <div class="text-subtitle-1 font-weight-bold text-primary">Tema</div>
            </div>
            <div class="text-h6 font-weight-medium">Backlog de Jogos</div>
          </v-card>
        </v-col>
      </v-row>

      <div class="mt-8">
        <h2 class="text-h5 font-weight-bold text-primary mb-4 d-flex align-center">
          <v-icon icon="mdi-information" class="mr-2"></v-icon>
          Descrição
        </h2>
        
        <v-card variant="outlined" rounded="lg" class="pa-4 border-opacity-25">
          <p class="text-body-1 mb-3">
            Esta aplicação permite cadastrar e acompanhar um backlog de jogos.
          </p>
          <p class="text-body-1 mb-3">
            Você pode visualizar a lista, editar itens existentes e excluir registros. O status de cada jogo ajuda a saber o que já foi finalizado.
          </p>
          <p class="text-body-1 mb-0 font-weight-medium text-secondary">
            O objetivo é praticar rotas, gerenciamento de estado (Pinia) e CRUD básico com Vue 3 + Vuetify
          </p>
        </v-card>
      </div>
    </v-card>
  </v-container>
</template>

<script setup lang="ts"></script>