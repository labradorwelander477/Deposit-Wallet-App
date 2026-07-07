import { verifyToken } from '../utils/jwt.js'
import { prisma } from '../utils/prisma.js'

export async function authMiddleware(req, res, next) {
  try {
    const header = req.headers.authorization
    if (!header || !header.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const token = header.split(' ')[1]
    const decoded = verifyToken(token)
    const user = await prisma.user.findUnique({ where: { id: decoded.id } })

    if (!user) return res.status(401).json({ message: 'Unauthorized' })
    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}
