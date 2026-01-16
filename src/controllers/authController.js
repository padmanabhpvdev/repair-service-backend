import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";



const generateToken = (user) =>
  jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "30d"
  });

export const registerUser = async (req, res) => {
  console.log("REGISTER HIT:", req.body.email);
  const { name, email, password } = req.body;

  const user = await User.create({ name, email, password });
  res.json({ token: generateToken(user) });
};

export const loginUser = async (req, res) => {
  console.log("LOGIN HIT:", req.body.email); 
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    token: generateToken(user),
    role: user.role,
    name: user.name
  });
};
