import bcrypt from "bcryptjs";
import User from "../models/User.js";

// GET all active staff
export const getAllStaff = async (req, res) => {
  try {
    const staff = await User.findAll({
      where: { role: "staff", active: 1 },
      attributes: { exclude: ["password"] }
    });
    res.json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE new staff
export const createStaff = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(400).json({ message: "Staff already exists" });
    }

    const hashedPassword = await bcrypt.hash(password || "default123", 10);

    const staff = await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: "staff",
      active: 1
    });

    res.status(201).json(staff);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ACTIVATE / DEACTIVATE staff
export const updateStaffStatus = async (req, res) => {
  try {
    const { active } = req.body;

    await User.update(
      { active },
      { where: { id: req.params.id } }
    );

    res.json({ message: "Staff status updated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
