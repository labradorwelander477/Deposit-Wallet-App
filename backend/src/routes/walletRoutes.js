import { Router } from 'express'
import {
  connectWallet,
  createDeposit,
  createWithdrawal,
  disconnectWallet,
  getMyDeposits,
  getMyWithdrawals,
  getSecurityLogs,
  getTransactions,
  getWalletSummary
} from '../controllers/walletController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()
router.use(authMiddleware)
router.get('/summary', getWalletSummary)
router.get('/transactions', getTransactions)
router.get('/security-logs', getSecurityLogs)
router.post('/deposits', createDeposit)
router.get('/deposits', getMyDeposits)
router.post('/withdrawals', createWithdrawal)
router.get('/withdrawals', getMyWithdrawals)
router.post('/connect', connectWallet)
router.delete('/connect', disconnectWallet)
export default router
