import bcrypt from 'bcrypt'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.securityLog.deleteMany()
  await prisma.transaction.deleteMany()
  await prisma.purchase.deleteMany()
  await prisma.deposit.deleteMany()
  await prisma.withdrawal.deleteMany()
  await prisma.product.deleteMany()
  await prisma.user.deleteMany()

  const passwordHash = await bcrypt.hash('password123', 10)

  await prisma.user.createMany({
    data: [
      {
        name: 'Admin',
        email: 'admin@example.com',
        passwordHash,
        role: 'ADMIN',
        availableBalance: 0
      },
      {
        name: 'Demo User',
        email: 'demo@example.com',
        passwordHash,
        role: 'USER',
        availableBalance: 200
      }
    ]
  })

  await prisma.product.createMany({
    data: [
      {
        name: 'Basic Plan',
        description: 'Starter access package for new customers.',
        duration: '1 MONTH',
        price: 100,
        status: 'ACTIVE'
      },
      {
        name: 'Standard Plan',
        description: 'Balanced package for steady usage.',
        duration: '3 MONTHS',
        price: 270,
        status: 'ACTIVE'
      },
      {
        name: 'Premium Plan',
        description: 'Longer access with better value.',
        duration: '6 MONTHS',
        price: 500,
        status: 'ACTIVE'
      },
      {
        name: 'VIP Plan',
        description: 'Full-year package for committed users.',
        duration: '1 YEAR',
        price: 900,
        status: 'ACTIVE'
      }
    ]
  })

  await prisma.securityLog.createMany({
    data: [
      {
        userId: 2,
        ipAddress: '127.0.0.1',
        deviceInfo: 'Chrome on Windows 10'
      },
      {
        userId: 1,
        ipAddress: '127.0.0.1',
        deviceInfo: 'Chrome on Windows 10'
      }
    ]
  })

  await prisma.transaction.createMany({
    data: [
      {
        userId: 2,
        type: 'SYSTEM_CREDIT',
        amount: 200,
        status: 'COMPLETED',
        description: 'Demo balance for starter account'
      }
    ]
  })

  console.log('Seed completed')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
}).finally(async () => {
  await prisma.$disconnect()
})
