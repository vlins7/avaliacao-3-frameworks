<template>
  <!-- v-theme-provider força o tema escuro apenas nesta página -->
  <v-theme-provider theme="dark" with-background>
    <v-container class="login-container fill-height" fluid>
      <v-card elevation="16" max-width="400" width="100%" rounded="xl" class="pa-4 blur-card">
        <v-card-text class="text-center py-8">
          <!-- Ícone decorativo com cor de destaque -->
          <v-icon icon="mdi-lock-outline" color="secondary" size="64" class="mb-4" />
          
          <h1 class="text-h4 font-weight-bold mb-2 white--text">Bem-vindo</h1>
          <p class="text-body-1 text-medium-emphasis mb-8">
            Acesse sua conta para continuar
          </p>

          <!-- Botão com cor de destaque (secondary ou o seu primary do tema dark) -->
          <v-btn
            block
            color="secondary" 
            size="large"
            variant="elevated"
            prepend-icon="mdi-google"
            :loading="loading"
            :disabled="loading"
            @click="handleLogin"
            class="text-none font-weight-bold"
          >
            Entrar com Google
          </v-btn>

          <!-- Feedback de erro -->
          <v-alert
            v-if="errorMessage"
            type="error"
            variant="tonal"
            density="compact"
            class="mt-6 text-left"
            closable
            @click:close="errorMessage = ''"
          >
            {{ errorMessage }}
          </v-alert>
        </v-card-text>
      </v-card>
    </v-container>
  </v-theme-provider>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  loading.value = true
  errorMessage.value = ''
  
  try {
    await authStore.loginWithGoogle()
    router.push('/')
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Falha ao autenticar. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  width: 100vw;
  
  /* Fundo Escuro Moderno (Deep Dark) */
  background: radial-gradient(circle at center, #1e1e2f 0%, #11111a 100%);
  
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Efeito opcional de desfoque no card (Glassmorphism leve) */
.blur-card {
  background-color: rgba(30, 30, 47, 0.8) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}
</style>