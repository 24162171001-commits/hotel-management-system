const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/hotelDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// IMPORT ROUTES
const roomRoutes = require("./routes/roomRoutes");
const bookingRoutes = require("./routes/bookingRoutes"); // ✅ ADD THIS

// USE ROUTES
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes); // ✅ ADD THIS

// Test route
app.get("/", (req, res) => {
  res.send("Hotel Management Backend Running");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});