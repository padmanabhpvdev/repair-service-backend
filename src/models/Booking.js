import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import User from "./User.js";

const Booking = sequelize.define("Booking", {
  serviceType: { type: DataTypes.STRING, allowNull: false },
  problemDescription: DataTypes.TEXT,
  bookingDate: { type: DataTypes.STRING, allowNull: false },
  vehicleType: { type: DataTypes.STRING, allowNull: false },
  vehicleBrand: DataTypes.STRING,
  vehicleModel: DataTypes.STRING,
  timeSlot: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: "pending" }
});

User.hasMany(Booking);
Booking.belongsTo(User, {
  foreignKey: {
    allowNull: false
  },
  onDelete: "CASCADE"
});


export default Booking;
