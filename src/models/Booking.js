import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Booking = sequelize.define("Booking", {
  serviceType: DataTypes.STRING,
  problemDescription: DataTypes.TEXT,
  bookingDate: DataTypes.STRING,
  vehicleType: DataTypes.STRING,
  vehicleBrand: DataTypes.STRING,
  vehicleModel: DataTypes.STRING,
  timeSlot: DataTypes.STRING,
  status: {
    type: DataTypes.STRING,
    defaultValue: "pending"
  }
});

Booking.belongsTo(User);
User.hasMany(Booking);

export default Booking;
