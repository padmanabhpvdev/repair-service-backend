const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authenticateToken, adminOnly } = require('../middleware/auth');

// Protected routes
router.get('/profile', authenticateToken, userController.getProfile);
router.put('/profile', authenticateToken, userController.updateProfile);

// Admin only routes
router.get('/', authenticateToken, adminOnly, userController.getAllUsers);
router.get('/:id', authenticateToken, adminOnly, userController.getUserById);
router.put('/:id/status', authenticateToken, adminOnly, userController.updateUserStatus);
router.put('/:id/role', authenticateToken, adminOnly, userController.updateUserRole);

module.exports = router;