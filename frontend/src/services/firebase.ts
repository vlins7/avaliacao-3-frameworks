import { initializeApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
} from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyCCngx-EPo5R78i6Tinq6zbP6Mk0bRXRpU',
  authDomain: 'fmds-2906b.firebaseapp.com',
  projectId: 'fmds-2906b',
  storageBucket: 'fmds-2906b.firebasestorage.app',
  messagingSenderId: '1085088834379',
  appId: '1:1085088834379:web:3967a1db9f614f7e257ece',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const provider = new GoogleAuthProvider()

export async function signInWithGoogle() {
  const result = await signInWithPopup(auth, provider)
  return result.user
}

export async function signOutGoogle() {
  await signOut(auth)
}
