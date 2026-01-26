const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staffController');
const { authenticateToken, adminOnly } = require('../middleware/auth');

// Admin only routes
router.get('/', authenticateToken, adminOnly, staffController.getAllStaff);
router.post('/', authenticateToken, adminOnly, staffController.createStaff);
router.get('/:id', authenticateToken, adminOnly, staffController.getStaffById);
router.put('/:id', authenticateToken, adminOnly, staffController.updateStaff);

module.exports = router;