import Booking from "../models/Booking.js";



export const createBooking = async (req, res) => {
  const booking = await Booking.create({
    ...req.body,
    UserId: req.user.id
  });
  
  res.status(201).json(booking);
};

export const getAllBookings = async (req, res) => {
  try {
    if (req.user.role === "admin") {
      const bookings = await Booking.findAll();
      return res.json(bookings);
    }

    if (req.user.role === "staff") {
      const bookings = await Booking.findAll();
      return res.json(bookings);
    }

    const bookings = await Booking.findAll({
      where: { UserId: req.user.id }
    });

    res.json(bookings);
  } catch {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
