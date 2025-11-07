import express from 'express';
import { 
  getProducts, 
  getProductById, 
  syncProductsFromFakeStore,
  clearAllProducts 
} from '../controllers/productController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/sync', syncProductsFromFakeStore);
router.delete('/clear', clearAllProducts); // Use with caution

export default router;

