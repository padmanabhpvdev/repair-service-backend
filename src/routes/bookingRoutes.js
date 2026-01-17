import express from "express";
import { createBooking, getAllBookings } from "../controllers/bookingController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, getAllBookings);

export default router;
