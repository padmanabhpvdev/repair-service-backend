import sequelize from "./src/config/db.js";
import User from "./src/models/User.js";
import Booking from "./src/models/Booking.js";
import dotenv from "dotenv";

dotenv.config();

const seedUsers = async () => {
  try {
    await sequelize.sync();


    await User.create({
      name: "Admin User",
      email: "admin@kkauto.com",
      password: "admin123",
      role: "admin"
    });

    await User.create({
      name: "Staff Member",
      email: "staff@kkauto.com",
      password: "staff123",
      role: "staff"
    });

    await User.create({
      name: "Customer",
      email: "customer@example.com",
      password: "customer123",
      role: "customer"
    });

    console.log("Users seeded successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedUsers();
