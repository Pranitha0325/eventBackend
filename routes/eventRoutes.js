const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const auth = require("../middleware/authMiddleware");

// Register Event (store static event data)
router.post("/register", auth, async (req, res) => {
  const { eventId, name, location, date, image } = req.body;

  const already = await Registration.findOne({
    userId: req.user.id,
    eventId,
  });

  if (already) return res.status(400).json({ message: "Already registered" });

  await Registration.create({
    userId: req.user.id,
    eventId,
    name,
    location,
    date,
    image,
  });

  res.json({ message: "Registered successfully" });
});

module.exports = router;
