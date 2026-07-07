import { prisma } from '../utils/prisma.js'

export async function getProducts(req, res) {
  const products = await prisma.product.findMany({
    where: { status: 'ACTIVE' },
    orderBy: { id: 'asc' }
  })
  res.json(products)
}

function applyDuration(duration) {
  const endDate = new Date()
  if (duration === '1 MONTH') endDate.setMonth(endDate.getMonth() + 1)
  else if (duration === '3 MONTHS') endDate.setMonth(endDate.getMonth() + 3)
  else if (duration === '6 MONTHS') endDate.setMonth(endDate.getMonth() + 6)
  else if (duration === '1 YEAR') endDate.setFullYear(endDate.getFullYear() + 1)
  return endDate
}

export async function buyProduct(req, res) {
  const user = await prisma.user.findUnique({ where: { id: req.user.id } })
  const productId = Number(req.body.productId)
  const product = await prisma.product.findUnique({ where: { id: productId } })

  if (!product || product.status !== 'ACTIVE') {
    return res.status(404).json({ message: 'Product not found' })
  }

  if (user.availableBalance < product.price) {
    return res.status(400).json({ message: 'Insufficient balance' })
  }

  await prisma.user.update({
    where: { id: req.user.id },
    data: { availableBalance: { decrement: product.price } }
  })

  const purchase = await prisma.purchase.create({
    data: {
      userId: req.user.id,
      productId: product.id,
      amountPaid: product.price,
      productNameSnapshot: product.name,
      durationSnapshot: product.duration,
      startDate: new Date(),
      endDate: applyDuration(product.duration)
    },
    include: { product: true }
  })

  await prisma.transaction.create({
    data: {
      userId: req.user.id,
      type: 'PURCHASE',
      amount: product.price,
      status: 'COMPLETED',
      description: `Purchased ${product.name}`
    }
  })

  res.status(201).json(purchase)
}

export async function getMyPurchases(req, res) {
  const purchases = await prisma.purchase.findMany({
    where: { userId: req.user.id },
    include: { product: true },
    orderBy: { createdAt: 'desc' }
  })
  res.json(purchases)
}
