import { Router } from 'express'
import {
  approveDeposit,
  approveWithdrawal,
  createProduct,
  getAdminSummary,
  getDeposits,
  getProductsAdmin,
  getWithdrawals,
  rejectDeposit,
  rejectWithdrawal,
  updateProduct
} from '../controllers/adminController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'
import { adminMiddleware } from '../middleware/adminMiddleware.js'

const router = Router()
router.use(authMiddleware, adminMiddleware)
router.get('/summary', getAdminSummary)
router.get('/deposits', getDeposits)
router.patch('/deposits/:id/approve', approveDeposit)
router.patch('/deposits/:id/reject', rejectDeposit)
router.get('/withdrawals', getWithdrawals)
router.patch('/withdrawals/:id/approve', approveWithdrawal)
router.patch('/withdrawals/:id/reject', rejectWithdrawal)
router.get('/products', getProductsAdmin)
router.post('/products', createProduct)
router.put('/products/:id', updateProduct)
export default router
