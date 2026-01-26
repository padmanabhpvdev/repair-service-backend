const db = require('../config/database');

exports.createBooking = async (req, res) => {
  try {
    const {
      serviceType,
      problemDescription,
      bookingDate,
      vehicleType,
      vehicleBrand,
      vehicleModel,
      timeSlot
    } = req.body;

    // Validation
    const errors = [];
    if (!serviceType) errors.push('Service type is required');
    if (!bookingDate) errors.push('Booking date is required');
    if (!vehicleType) errors.push('Vehicle type is required');
    if (!timeSlot) errors.push('Time slot is required');
    
    if (errors.length > 0) {
      return res.status(400).json({ error: errors.join(', ') });
    }

    // Handle optional fields
    const problemDescValue = problemDescription || null;
    const vehicleBrandValue = vehicleBrand || null;
    const vehicleModelValue = vehicleModel || null;

    const [result] = await db.execute(
      `INSERT INTO bookings 
       (serviceType, problemDescription, bookingDate, vehicleType, 
        vehicleBrand, vehicleModel, timeSlot, status, UserId, createdAt, updatedAt) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', ?, NOW(), NOW())`,
      [
        serviceType,
        problemDescValue,
        bookingDate,
        vehicleType,
        vehicleBrandValue,
        vehicleModelValue,
        timeSlot,
        req.user.id
      ]
    );

    res.status(201).json({
      message: 'Booking created successfully',
      bookingId: result.insertId,
      booking: {
        id: result.insertId,
        serviceType,
        problemDescription: problemDescValue,
        bookingDate,
        vehicleType,
        vehicleBrand: vehicleBrandValue,
        vehicleModel: vehicleModelValue,
        timeSlot,
        status: 'pending',
        UserId: req.user.id
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    
    // Check for specific MySQL errors
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    
    res.status(500).json({ error: 'Failed to create booking. Please try again.' });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const [bookings] = await db.execute(
      `SELECT 
        b.id, b.serviceType, b.problemDescription, b.bookingDate, 
        b.vehicleType, b.vehicleBrand, b.vehicleModel, b.timeSlot,
        b.status, b.createdAt, b.updatedAt, b.assignedStaffId,
        u.name as userName, u.email as userEmail, u.phone as userPhone,
        s.name as staffName, s.email as staffEmail
       FROM bookings b
       LEFT JOIN users u ON b.UserId = u.id
       LEFT JOIN users s ON b.assignedStaffId = s.id
       WHERE b.UserId = ?
       ORDER BY b.createdAt DESC`,
      [req.user.id]
    );

    res.json(bookings);
  } catch (error) {
    console.error('Get my bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch your bookings' });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    let query;
    let params = [];
    
    if (req.user.role === 'staff') {
      query = `
        SELECT 
          b.id, b.serviceType, b.problemDescription, b.bookingDate, 
          b.vehicleType, b.vehicleBrand, b.vehicleModel, b.timeSlot,
          b.status, b.createdAt, b.updatedAt, b.assignedStaffId,
          u.name as userName, u.email as userEmail, u.phone as userPhone
        FROM bookings b
        LEFT JOIN users u ON b.UserId = u.id
        WHERE b.assignedStaffId = ? OR b.assignedStaffId IS NULL
        ORDER BY b.createdAt DESC
      `;
      params = [req.user.id];
    } else {
      query = `
        SELECT 
          b.id, b.serviceType, b.problemDescription, b.bookingDate, 
          b.vehicleType, b.vehicleBrand, b.vehicleModel, b.timeSlot,
          b.status, b.createdAt, b.updatedAt, b.assignedStaffId,
          u.name as userName, u.email as userEmail, u.phone as userPhone,
          s.name as staffName, s.email as staffEmail
        FROM bookings b
        LEFT JOIN users u ON b.UserId = u.id
        LEFT JOIN users s ON b.assignedStaffId = s.id
        ORDER BY b.createdAt DESC
      `;
    }

    const [bookings] = await db.execute(query, params);
    res.json(bookings);
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const [bookings] = await db.execute(
      `SELECT 
        b.id, b.serviceType, b.problemDescription, b.bookingDate, 
        b.vehicleType, b.vehicleBrand, b.vehicleModel, b.timeSlot,
        b.status, b.createdAt, b.updatedAt, b.assignedStaffId,
        u.name as userName, u.email as userEmail, u.phone as userPhone,
        s.name as staffName, s.email as staffEmail
       FROM bookings b
       LEFT JOIN users u ON b.UserId = u.id
       LEFT JOIN users s ON b.assignedStaffId = s.id
       WHERE b.id = ?`,
      [id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json(bookings[0]);
  } catch (error) {
    console.error('Get booking by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch booking details' });
  }
};

exports.updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // Validate status
    const validStatuses = ['pending', 'confirmed', 'in-progress', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ 
        error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` 
      });
    }

    const [result] = await db.execute(
      'UPDATE bookings SET status = ?, updatedAt = NOW() WHERE id = ?',
      [status, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ 
      message: 'Booking status updated successfully',
      status: status
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
};

exports.assignStaff = async (req, res) => {
  try {
    const { id } = req.params;
    const { staffId } = req.body;

    if (!staffId) {
      return res.status(400).json({ error: 'Staff ID is required' });
    }

    // Check if staff exists and is actually a staff member
    const [staff] = await db.execute(
      'SELECT id, name FROM users WHERE id = ? AND role = "staff" AND active = 1',
      [staffId]
    );

    if (staff.length === 0) {
      return res.status(404).json({ error: 'Staff member not found or inactive' });
    }

    // Check if booking exists
    const [bookings] = await db.execute(
      'SELECT id FROM bookings WHERE id = ?',
      [id]
    );

    if (bookings.length === 0) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const [result] = await db.execute(
      'UPDATE bookings SET assignedStaffId = ?, updatedAt = NOW() WHERE id = ?',
      [staffId, id]
    );

    res.json({ 
      message: 'Staff assigned successfully',
      staffName: staff[0].name
    });
  } catch (error) {
    console.error('Assign staff error:', error);
    res.status(500).json({ error: 'Failed to assign staff to booking' });
  }
};