const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const { authenticateToken, adminOnly, staffOnly } = require('../middleware/auth');

// Customer routes
router.post('/', authenticateToken, bookingController.createBooking);
router.get('/my-bookings', authenticateToken, bookingController.getMyBookings);

// Admin/Staff routes
router.get('/', authenticateToken, staffOnly, bookingController.getAllBookings);
router.get('/:id', authenticateToken, staffOnly, bookingController.getBookingById);
router.put('/:id/status', authenticateToken, staffOnly, bookingController.updateBookingStatus);

// Admin only routes
router.put('/:id/assign', authenticateToken, adminOnly, bookingController.assignStaff);

module.exports = router;