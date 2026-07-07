import bcrypt from 'bcrypt'
import { prisma } from '../utils/prisma.js'
import { signToken } from '../utils/jwt.js'

function userPayload(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    availableBalance: user.availableBalance,
    walletAddress: user.walletAddress,
    walletType: user.walletType
  }
}

export async function login(req, res) {
  const { email, password } = req.body
  const user = await prisma.user.findUnique({ where: { email } })

  if (!user) return res.status(401).json({ message: 'Invalid credentials' })

  const valid = await bcrypt.compare(password, user.passwordHash)
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' })

  await prisma.securityLog.create({
    data: {
      userId: user.id,
      ipAddress: req.ip || 'unknown',
      deviceInfo: req.headers['user-agent'] || 'unknown'
    }
  })

  const token = signToken({ id: user.id, role: user.role })
  res.json({ token, user: userPayload(user) })
}

export async function me(req, res) {
  const freshUser = await prisma.user.findUnique({ where: { id: req.user.id } })
  res.json(userPayload(freshUser))
}
