import express from "express";
import authRoutes from "./routes/auth.js";
import bookingRoutes from "./routes/bookings.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/bookings", bookingRoutes);

export default app;
