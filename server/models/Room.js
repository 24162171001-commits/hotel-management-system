const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema({
  name: String,
  price: String,
  type: String,
  available: Boolean
});

module.exports = mongoose.model("Room", roomSchema);