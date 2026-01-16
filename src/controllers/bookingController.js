import Booking from "../models/Booking.js";



export const createBooking = async (req, res) => {
  console.log("BOOKING HIT by user:", req.user?.name);
  const booking = await Booking.create({
    ...req.body,
    UserId: req.user.id
  });

  res.status(201).json(booking);
};
s