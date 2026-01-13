import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    serviceType: {
      type: String,
      required: true
    },
    problemDescription: {
      type: String
    },
    bookingDate: {
      type: String,
      required: true
    },
    vehicleType: {
      type: String,
      required: true
    },
    vehicleBrand: {
      type: String
    },
    vehicleModel: {
      type: String
    },
    timeSlot: {
      type: String
    },
    status: {
      type: String,
      default: "pending"
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
