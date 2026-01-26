import express from "express";
import {
  createBooking,
  getAllBookings,
  getMyBookings,
  getStaffBookings,
  assignStaff
} from "../controllers/bookingController.js";

import protect from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/isAdmin.js";

const router = express.Router();

router.post("/", protect, createBooking);
router.get("/", protect, isAdmin, getAllBookings);
router.get("/my", protect, getMyBookings);
router.get("/staff", protect, getStaffBookings);
router.put("/assign", protect, isAdmin, assignStaff);

export default router;
