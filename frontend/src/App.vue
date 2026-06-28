<template>
  <v-app>
    <v-app-bar>
      <template v-if="authStore.isAuthenticated">
        <v-btn to="/">Home</v-btn>
        <v-btn to="/lista">Lista</v-btn>
        <v-btn to="/cadastro">Cadastrar</v-btn>
        <v-btn to="/sobre">Sobre</v-btn>

        <v-spacer />

        <v-tooltip>
          <template #activator="{ props }">
            <v-avatar v-bind="props" size="36" class="me-3">
              <v-img :src="authStore.userPhoto" alt="Foto do usuário" />
            </v-avatar>
          </template>
          <span>{{ authStore.userName || 'Usuário' }}</span>
        </v-tooltip>

        <v-btn variant="text" @click="logout">Sair</v-btn>
      </template>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

authStore.init()

async function logout() {
  await authStore.logout()
  router.push({ name: 'Login' })
}
</script>
