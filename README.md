# Deposit Wallet App

Full-stack starter based on the latest requirements:
- Vue 3 + Tailwind CSS frontend
- Node.js + Express backend
- Prisma + SQLite for local development
- Manual admin approval for deposits and withdrawals
- Wallet balance purchase flow
- MetaMask wallet connect
- Company-introduction home page

## Demo accounts
- admin@example.com / password123
- demo@example.com / password123

## Run backend
```bash
cd backend
npm install
copy .env.example .env
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

## Run frontend
```bash
cd frontend
npm install
npm run dev
```
