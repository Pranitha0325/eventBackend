const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  eventId: String,
  name: String,
  location: String,
  date: Date,
  image: String,
});

module.exports = mongoose.model("Registration", registrationSchema);
