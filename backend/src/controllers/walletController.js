import { prisma } from '../utils/prisma.js'

export async function getWalletSummary(req, res) {
  const userId = req.user.id
  const user = await prisma.user.findUnique({ where: { id: userId } })
  const deposits = await prisma.deposit.findMany({ where: { userId } })
  const purchases = await prisma.purchase.findMany({ where: { userId } })
  const withdrawals = await prisma.withdrawal.findMany({ where: { userId } })

  const totalDeposited = deposits
    .filter((d) => d.status === 'APPROVED')
    .reduce((sum, d) => sum + d.amount, 0)
  const pendingDeposits = deposits
    .filter((d) => d.status === 'PENDING')
    .reduce((sum, d) => sum + d.amount, 0)
  const totalSpent = purchases.reduce((sum, p) => sum + p.amountPaid, 0)
  const pendingWithdrawals = withdrawals
    .filter((w) => w.status === 'PENDING')
    .reduce((sum, w) => sum + w.amount, 0)

  res.json({
    availableBalance: user.availableBalance,
    totalDeposited,
    pendingDeposits,
    totalSpent,
    totalPurchases: purchases.length,
    pendingWithdrawals
  })
}

export async function getTransactions(req, res) {
  const items = await prisma.transaction.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' }
  })
  res.json(items)
}

export async function getSecurityLogs(req, res) {
  const logs = await prisma.securityLog.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' }
  })
  res.json(logs)
}

export async function createDeposit(req, res) {
  const { amount, method = 'MANUAL', token = 'USDT', txHash = '', proofUrl = '', note = '' } = req.body
  const parsedAmount = Number(amount)
  if (!parsedAmount || parsedAmount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than zero' })
  }

  const deposit = await prisma.deposit.create({
    data: {
      userId: req.user.id,
      amount: parsedAmount,
      method,
      token,
      txHash,
      proofUrl,
      note
    }
  })

  await prisma.transaction.create({
    data: {
      userId: req.user.id,
      type: 'DEPOSIT_REQUEST',
      amount: parsedAmount,
      status: 'PENDING',
      description: 'Deposit request submitted'
    }
  })

  res.status(201).json(deposit)
}

export async function getMyDeposits(req, res) {
  const items = await prisma.deposit.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' }
  })
  res.json(items)
}

export async function createWithdrawal(req, res) {
  const { amount, method = 'MANUAL', destination = '', walletAddress = '', bankAccountName = '', bankAccountNo = '', bankName = '', note = '' } = req.body
  const parsedAmount = Number(amount)
  if (!parsedAmount || parsedAmount <= 0) {
    return res.status(400).json({ message: 'Amount must be greater than zero' })
  }

  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  if (user.availableBalance < parsedAmount) {
    return res.status(400).json({ message: 'Insufficient balance' })
  }

  await prisma.user.update({
    where: { id: req.user.id },
    data: { availableBalance: { decrement: parsedAmount } }
  })

  const withdrawal = await prisma.withdrawal.create({
    data: {
      userId: req.user.id,
      amount: parsedAmount,
      method,
      destination,
      walletAddress,
      bankAccountName,
      bankAccountNo,
      bankName,
      note
    }
  })

  await prisma.transaction.create({
    data: {
      userId: req.user.id,
      type: 'WITHDRAWAL_REQUEST',
      amount: parsedAmount,
      status: 'PENDING',
      description: 'Withdrawal request submitted'
    }
  })

  res.status(201).json(withdrawal)
}

export async function getMyWithdrawals(req, res) {
  const items = await prisma.withdrawal.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' }
  })
  res.json(items)
}

export async function connectWallet(req, res) {
  const { walletAddress, walletType = 'METAMASK' } = req.body
  if (!walletAddress) return res.status(400).json({ message: 'Wallet address is required' })

  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: { walletAddress, walletType }
  })

  res.json({ walletAddress: user.walletAddress, walletType: user.walletType })
}

export async function disconnectWallet(req, res) {
  const user = await prisma.user.update({
    where: { id: req.user.id },
    data: { walletAddress: null, walletType: null }
  })
  res.json({ walletAddress: user.walletAddress, walletType: user.walletType })
}
