declare module '@/services/firebase' {
  import { Auth, User } from 'firebase/auth'

  export const auth: Auth

  export const signInWithGoogle: () => Promise<User>
  export const signOutGoogle: () => Promise<void>
}
