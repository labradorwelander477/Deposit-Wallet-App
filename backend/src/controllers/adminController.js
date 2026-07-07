import { prisma } from '../utils/prisma.js'

export async function getAdminSummary(req, res) {
  const pendingDeposits = await prisma.deposit.count({ where: { status: 'PENDING' } })
  const pendingWithdrawals = await prisma.withdrawal.count({ where: { status: 'PENDING' } })
  const activeProducts = await prisma.product.count({ where: { status: 'ACTIVE' } })
  const users = await prisma.user.count()
  res.json({ pendingDeposits, pendingWithdrawals, activeProducts, users })
}

export async function getDeposits(req, res) {
  const items = await prisma.deposit.findMany({ include: { user: true }, orderBy: { createdAt: 'desc' } })
  res.json(items)
}

export async function approveDeposit(req, res) {
  const id = Number(req.params.id)
  const deposit = await prisma.deposit.findUnique({ where: { id } })
  if (!deposit) return res.status(404).json({ message: 'Deposit not found' })
  if (deposit.status !== 'PENDING') return res.status(400).json({ message: 'Deposit already processed' })

  const updated = await prisma.deposit.update({
    where: { id },
    data: { status: 'APPROVED', approvedAt: new Date() }
  })

  await prisma.user.update({
    where: { id: deposit.userId },
    data: { availableBalance: { increment: deposit.amount } }
  })

  await prisma.transaction.create({
    data: {
      userId: deposit.userId,
      type: 'DEPOSIT_APPROVED',
      amount: deposit.amount,
      status: 'COMPLETED',
      description: 'Deposit approved by admin'
    }
  })

  res.json(updated)
}

export async function rejectDeposit(req, res) {
  const id = Number(req.params.id)
  const deposit = await prisma.deposit.findUnique({ where: { id } })
  if (!deposit) return res.status(404).json({ message: 'Deposit not found' })
  if (deposit.status !== 'PENDING') return res.status(400).json({ message: 'Deposit already processed' })

  const updated = await prisma.deposit.update({
    where: { id },
    data: { status: 'REJECTED', rejectedAt: new Date() }
  })

  await prisma.transaction.create({
    data: {
      userId: deposit.userId,
      type: 'DEPOSIT_REJECTED',
      amount: deposit.amount,
      status: 'INFO',
      description: 'Deposit rejected by admin'
    }
  })

  res.json(updated)
}

export async function getWithdrawals(req, res) {
  const items = await prisma.withdrawal.findMany({ include: { user: true }, orderBy: { createdAt: 'desc' } })
  res.json(items)
}

export async function approveWithdrawal(req, res) {
  const id = Number(req.params.id)
  const withdrawal = await prisma.withdrawal.findUnique({ where: { id } })
  if (!withdrawal) return res.status(404).json({ message: 'Withdrawal not found' })
  if (withdrawal.status !== 'PENDING') return res.status(400).json({ message: 'Withdrawal already processed' })

  const updated = await prisma.withdrawal.update({
    where: { id },
    data: { status: 'APPROVED', approvedAt: new Date() }
  })

  await prisma.transaction.create({
    data: {
      userId: withdrawal.userId,
      type: 'WITHDRAWAL_APPROVED',
      amount: withdrawal.amount,
      status: 'COMPLETED',
      description: 'Withdrawal approved by admin'
    }
  })

  res.json(updated)
}

export async function rejectWithdrawal(req, res) {
  const id = Number(req.params.id)
  const withdrawal = await prisma.withdrawal.findUnique({ where: { id } })
  if (!withdrawal) return res.status(404).json({ message: 'Withdrawal not found' })
  if (withdrawal.status !== 'PENDING') return res.status(400).json({ message: 'Withdrawal already processed' })

  const updated = await prisma.withdrawal.update({
    where: { id },
    data: { status: 'REJECTED', rejectedAt: new Date() }
  })

  await prisma.user.update({
    where: { id: withdrawal.userId },
    data: { availableBalance: { increment: withdrawal.amount } }
  })

  await prisma.transaction.create({
    data: {
      userId: withdrawal.userId,
      type: 'WITHDRAWAL_REJECTED',
      amount: withdrawal.amount,
      status: 'INFO',
      description: 'Withdrawal rejected and balance refunded'
    }
  })

  res.json(updated)
}

export async function getProductsAdmin(req, res) {
  const items = await prisma.product.findMany({ orderBy: { id: 'asc' } })
  res.json(items)
}

export async function createProduct(req, res) {
  const { name, description, duration, price, status = 'ACTIVE' } = req.body
  const item = await prisma.product.create({
    data: { name, description, duration, price: Number(price), status }
  })
  res.status(201).json(item)
}

export async function updateProduct(req, res) {
  const id = Number(req.params.id)
  const { name, description, duration, price, status } = req.body
  const item = await prisma.product.update({
    where: { id },
    data: { name, description, duration, price: Number(price), status }
  })
  res.json(item)
}
