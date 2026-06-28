import { defineStore } from 'pinia'
import { onAuthStateChanged } from 'firebase/auth'
import { auth, signInWithGoogle, signOutGoogle } from '@/services/firebase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as any,
    initialized: false,
    readyPromise: null as Promise<void> | null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.user,
    userPhoto: (state) => state.user?.photoURL ?? '',
    userName: (state) => state.user?.displayName ?? '',
  },
  actions: {
    init() {
      if (this.initialized) {
        return this.readyPromise
      }

      this.initialized = true
      this.readyPromise = new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
          this.user = user
          resolve()
        })
      })

      return this.readyPromise
    },
    async loginWithGoogle() {
      const user = await signInWithGoogle()
      this.user = user
      return user
    },
    async logout() {
      await signOutGoogle()
      this.user = null
    },
  },
})
