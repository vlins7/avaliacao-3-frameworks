import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import CadastroJogoView from '@/views/CadastroJogoView.vue'
import HomeView from '@/views/HomeView.vue'
import ListaJogosView from '@/views/ListaJogosView.vue'
import LoginView from '@/views/LoginView.vue'
import SobreView from '@/views/SobreView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { requiresAuth: true },
  },
  {
    path: '/lista',
    name: 'Lista',
    component: ListaJogosView,
    meta: { requiresAuth: true },
  },
  {
    path: '/cadastro',
    name: 'Cadastro',
    component: CadastroJogoView,
    meta: { requiresAuth: true },
  },
  {
    path: '/cadastro/:id',
    name: 'Editar',
    component: CadastroJogoView,
    meta: { requiresAuth: true },
  },
  {
    path: '/sobre',
    name: 'Sobre',
    component: SobreView,
    meta: { requiresAuth: true },
  },
  { path: '/login', name: 'Login', component: LoginView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach(async (to) => {
  const authStore = useAuthStore()
  await authStore.init()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'Login' }
  }

  if (to.name === 'Login' && authStore.isAuthenticated) {
    return { name: 'Home' }
  }
})

export default router
