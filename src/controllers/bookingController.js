import Booking from "../models/Booking.js";

// USER
export const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create({
      ...req.body,
      user: req.user.id
    });
    res.status(201).json(booking);
  } catch {
    res.status(500).json({ message: "Booking failed" });
  }
};

// ADMIN
export const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("user", "name email");
    res.json(bookings);
  } catch {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};

// STAFF
export const getStaffBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ status: "assigned" });
    res.json(bookings);
  } catch {
    res.status(500).json({ message: "Failed to fetch staff bookings" });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(booking);
  } catch {
    res.status(500).json({ message: "Update failed" });
  }
};
