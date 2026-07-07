import { Router } from 'express'
import { buyProduct, getMyPurchases, getProducts } from '../controllers/productController.js'
import { authMiddleware } from '../middleware/authMiddleware.js'

const router = Router()
router.get('/', getProducts)
router.post('/buy', authMiddleware, buyProduct)
router.get('/purchases/my', authMiddleware, getMyPurchases)
export default router
