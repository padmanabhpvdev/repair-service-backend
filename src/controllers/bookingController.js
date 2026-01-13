import Booking from "../models/Booking.js";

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


    if (!serviceType || !bookingDate || !vehicleType) {
      return res.status(400).json({
        message: "Required fields missing"
      });
    }

    const booking = new Booking({
      user: req.user.id, 
      serviceType,
      problemDescription,
      bookingDate,
      vehicleType,
      vehicleBrand,
      vehicleModel,
      timeSlot
    });

    await booking.save();

    res.status(201).json({
      message: "Booking created successfully",
      booking
    });

  } catch (error) {
    console.error("Booking creation failed:", error.message);
    res.status(500).json({
      message: "Server error while creating booking"
    });
  }
};
