const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  username: String,
  roomId: String,
  date: String
});

module.exports = mongoose.model("Booking", bookingSchema);