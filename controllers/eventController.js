const Event = require("../models/Event");
const User = require("../models/User");

exports.getEvents = async (req, res) => {
  const { search, location, category } = req.query;

  let filter = {};
  if (search) filter.name = { $regex: search, $options: "i" };
  if (location) filter.location = location;
  if (category) filter.category = category;

  const events = await Event.find(filter);
  res.json(events);
};

exports.registerEvent = async (req, res) => {
  console.log(req.params, "user request");
  const event = await Event.findById(req.params.id);
  const user = await User.findById(req.user.id);

  if (event.registeredUsers.length >= event.capacity)
    return res.status(400).json({ message: "Event full" });

  event.registeredUsers.push(user._id);
  user.registeredEvents.push(event._id);

  await event.save();
  await user.save();

  res.json({ message: "Registered successfully" });
};

exports.cancelEvent = async (req, res) => {
  await Event.findByIdAndUpdate(req.params.id, {
    $pull: { registeredUsers: req.user.id },
  });

  await User.findByIdAndUpdate(req.user.id, {
    $pull: { registeredEvents: req.params.id },
  });

  res.json({ message: "Registration cancelled" });
};
