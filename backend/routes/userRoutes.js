import express from 'express';
import {
  getOrCreateUser,
  getUserProfile,
  updateUserProfile,
  getUserCartStats
} from '../controllers/userController.js';

const router = express.Router();

router.post('/session', getOrCreateUser);
router.get('/profile/:id', getUserProfile);
router.put('/profile', updateUserProfile);
router.get('/cart-stats/:sessionId', getUserCartStats);

export default router;

