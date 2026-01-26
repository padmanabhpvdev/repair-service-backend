import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const StaffAssignment = sequelize.define("StaffAssignment", {
  bookingId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  staffId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default StaffAssignment;
