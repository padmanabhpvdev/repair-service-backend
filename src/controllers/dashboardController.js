const db = require('../config/database');

exports.getDashboardStats = async (req, res) => {
  try {
    const stats = {};

    // Total customers
    const [customerResult] = await db.execute(
      'SELECT COUNT(*) as total FROM users WHERE role = "customer" AND active = 1'
    );
    stats.totalCustomers = customerResult[0].total;

    // Total staff
    const [staffResult] = await db.execute(
      'SELECT COUNT(*) as total FROM users WHERE role = "staff" AND active = 1'
    );
    stats.totalStaff = staffResult[0].total;

    // Total bookings
    const [bookingResult] = await db.execute(
      'SELECT COUNT(*) as total FROM bookings'
    );
    stats.totalBookings = bookingResult[0].total;

    // Bookings by status
    const [statusResult] = await db.execute(
      'SELECT status, COUNT(*) as count FROM bookings GROUP BY status'
    );
    stats.bookingsByStatus = statusResult;

    // Today's bookings
    const [todayResult] = await db.execute(
      `SELECT COUNT(*) as count FROM bookings 
       WHERE DATE(bookingDate) = CURDATE()`
    );
    stats.todaysBookings = todayResult[0].count;

    res.json(stats);
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard statistics' });
  }
};

exports.getRecentActivities = async (req, res) => {
  try {
    // Get recent bookings
    const [recentBookings] = await db.execute(
      `SELECT b.*, u.name as customerName 
       FROM bookings b
       LEFT JOIN users u ON b.UserId = u.id
       ORDER BY b.createdAt DESC LIMIT 10`
    );

    // Get recent users
    const [recentUsers] = await db.execute(
      `SELECT name, email, role, createdAt 
       FROM users 
       ORDER BY createdAt DESC LIMIT 10`
    );

    res.json({
      recentBookings,
      recentUsers
    });
  } catch (error) {
    console.error('Get recent activities error:', error);
    res.status(500).json({ error: 'Failed to fetch recent activities' });
  }
};