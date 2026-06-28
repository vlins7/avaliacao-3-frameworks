import { getAuth } from 'firebase-admin/auth'

export async function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization

  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token ausente ou malformado' })
  }

  const token = authHeader.split('Bearer ')[1]

  try {
    const decoded = await getAuth().verifyIdToken(token)
    req.user = decoded
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Token inválido ou expirado' })
  }
}