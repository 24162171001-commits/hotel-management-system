const express = require("express");
const router = express.Router();
const Room = require("../models/Room");

// GET all rooms
router.get("/", async (req, res) => {
  const rooms = await Room.find();
  res.send(rooms);
});

// ADD room
router.post("/", async (req, res) => {
  const room = new Room(req.body);
  await room.save();
  res.send(room);
});

// DELETE room
router.delete("/:id", async (req, res) => {
  await Room.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

module.exports = router;