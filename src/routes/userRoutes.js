import express from "express";
import {
  getAllStaff,
  createStaff,
  updateStaffStatus
} from "../controllers/userController.js";

import protect from "../middleware/authMiddleware.js";
import isAdmin from "../middleware/isAdmin.js";

const router = express.Router();

router.get("/staff", protect, isAdmin, getAllStaff);
router.post("/staff", protect, isAdmin, createStaff);
router.patch("/:id/status", protect, isAdmin, updateStaffStatus);

export default router;
