const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const auth = require("../middleware/authMiddleware");

router.get("/my-events", auth, async (req, res) => {
  const events = await Registration.find({
    userId: req.user.id,
  });

  res.json(events);
});

module.exports = router;
