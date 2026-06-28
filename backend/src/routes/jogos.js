import { Router } from 'express'
import { verifyToken } from '../middleware/auth.js'

const router = Router()

let jogos = [
  { id: 1, titulo: 'Hollow Knight', plataforma: 'PC', genero: 'Metroidvania', horasJogadas: 42, zerado: true },
  { id: 2, titulo: 'Elden Ring', plataforma: 'PS5', genero: 'RPG de Ação', horasJogadas: 80, zerado: false },
  { id: 3, titulo: 'Celeste', plataforma: 'Switch', genero: 'Plataforma', horasJogadas: 20, zerado: true },
  { id: 4, titulo: 'Cyberpunk 2077', plataforma: 'PC', genero: 'RPG de Ação', horasJogadas: 35, zerado: false },
]

router.use(verifyToken)

// GET /api/jogos — listar todos
router.get('/', (req, res) => {
  res.json(jogos)
})

// GET /api/jogos/:id — buscar por ID
router.get('/:id', (req, res) => {
  const jogo = jogos.find((j) => j.id === Number(req.params.id))
  if (!jogo) return res.status(404).json({ error: 'Jogo não encontrado' })
  res.json(jogo)
})

// POST /api/jogos — criar novo
router.post('/', (req, res) => {
  const { titulo, plataforma, genero, horasJogadas, zerado } = req.body

  if (!titulo || !plataforma || !genero) {
    return res.status(400).json({ error: 'Campos obrigatórios: titulo, plataforma, genero' })
  }

  const novoJogo = {
    id: Date.now(),
    titulo: titulo.trim(),
    plataforma: plataforma.trim(),
    genero: genero.trim(),
    horasJogadas: Number(horasJogadas) || 0,
    zerado: Boolean(zerado),
  }

  jogos.push(novoJogo)
  res.status(201).json(novoJogo)
})

// PUT /api/jogos/:id — editar existente
router.put('/:id', (req, res) => {
  const id = Number(req.params.id)
  const idx = jogos.findIndex((j) => j.id === id)

  if (idx === -1) return res.status(404).json({ error: 'Jogo não encontrado' })

  const { titulo, plataforma, genero, horasJogadas, zerado } = req.body

  jogos[idx] = {
    ...jogos[idx],
    titulo: titulo?.trim() ?? jogos[idx].titulo,
    plataforma: plataforma?.trim() ?? jogos[idx].plataforma,
    genero: genero?.trim() ?? jogos[idx].genero,
    horasJogadas: horasJogadas !== undefined ? Number(horasJogadas) : jogos[idx].horasJogadas,
    zerado: zerado !== undefined ? Boolean(zerado) : jogos[idx].zerado,
  }

  res.json(jogos[idx])
})

// DELETE /api/jogos/:id — excluir
router.delete('/:id', (req, res) => {
  const id = Number(req.params.id)
  const existe = jogos.some((j) => j.id === id)

  if (!existe) return res.status(404).json({ error: 'Jogo não encontrado' })

  jogos = jogos.filter((j) => j.id !== id)
  res.status(204).send()
})

export default router