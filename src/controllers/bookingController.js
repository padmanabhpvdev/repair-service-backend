import db from "../config/db.js";

/* ================= CREATE BOOKING (CUSTOMER) ================= */
export const createBooking = async (req, res) => {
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

    const userId = req.user.id;

    const [result] = await db.execute(
      `INSERT INTO bookings 
      (user_id, serviceType, description, bookingDate, vehicleType, vehicleBrand, vehicleModel, timeSlot, status, createdAt)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', NOW())`,
      [
        userId,
        serviceType,
        problemDescription,
        bookingDate,
        vehicleType,
        vehicleBrand,
        vehicleModel,
        timeSlot
      ]
    );

    res.status(201).json({
      message: "Booking created",
      bookingId: result.insertId
    });
  } catch (error) {
    console.error("CREATE BOOKING ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET ALL BOOKINGS (ADMIN) ================= */
export const getAllBookings = async (req, res) => {
  try {
    const [rows] = await db.execute(`
      SELECT 
        b.*, 
        u.name AS customerName, 
        u.email AS customerEmail
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      ORDER BY b.createdAt DESC
    `);

    res.json(rows);
  } catch (error) {
    console.error("GET ALL BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET MY BOOKINGS (CUSTOMER) ================= */
export const getMyBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await db.execute(
      "SELECT * FROM bookings WHERE user_id = ? ORDER BY createdAt DESC",
      [userId]
    );

    res.json(rows);
  } catch (error) {
    console.error("GET MY BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= GET STAFF BOOKINGS ================= */
export const getStaffBookings = async (req, res) => {
  try {
    const staffId = req.user.id;

    const [rows] = await db.execute(
      `
      SELECT 
        b.*, 
        u.name AS customerName, 
        u.email AS customerEmail
      FROM bookings b
      JOIN users u ON b.user_id = u.id
      WHERE b.staff_id = ?
      ORDER BY b.createdAt DESC
      `,
      [staffId]
    );

    res.json(rows);
  } catch (error) {
    console.error("GET STAFF BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= ASSIGN STAFF (ADMIN) ================= */
export const assignStaff = async (req, res) => {
  try {
    const { bookingId, staffId } = req.body;

    await db.execute(
      "UPDATE bookings SET staff_id = ?, status = 'in-progress' WHERE id = ?",
      [staffId, bookingId]
    );

    res.json({ message: "Staff assigned successfully" });
  } catch (error) {
    console.error("ASSIGN STAFF ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};
