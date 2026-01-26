const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticateToken, adminOnly } = require('../middleware/auth');

// Admin dashboard routes
router.get('/stats', authenticateToken, adminOnly, dashboardController.getDashboardStats);
router.get('/recent-activities', authenticateToken, adminOnly, dashboardController.getRecentActivities);

module.exports = router;