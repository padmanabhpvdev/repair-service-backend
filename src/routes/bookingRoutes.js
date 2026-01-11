import express from "express";
import {
  createBooking,
  getAllBookings,
  getStaffBookings,
  updateBookingStatus
} from "../controllers/bookingController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, getAllBookings);
router.get("/staff", protect, getStaffBookings);
router.put("/:id", protect, updateBookingStatus);

export default router;
