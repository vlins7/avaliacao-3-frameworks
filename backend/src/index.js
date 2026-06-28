import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createRequire } from 'module'
import { initializeApp, cert } from 'firebase-admin/app'
import jogosRouter from './routes/jogos.js'

dotenv.config()

const require = createRequire(import.meta.url)
const serviceAccount = require('../serviceAccountKey.json')

initializeApp({
  credential: cert(serviceAccount),
})

const app = express()

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3001', 'http://localhost:5174'],
}))
app.use(express.json())

app.use('/api/jogos', jogosRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))