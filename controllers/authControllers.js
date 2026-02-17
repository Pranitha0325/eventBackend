const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.loginOrRegister = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await User.findOne({ mobile });
    console.log(existingUser, "existing user");
    // If user exists → check password
    if (existingUser) {
      const isMatch = await bcrypt.compare(password, existingUser.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
      }

      const token = jwt.sign({ id: existingUser._id }, process.env.JWT_SECRET, {
        expiresIn: "1d",
      });

      return res.json({
        message: "Login successful",
        token,
        user: existingUser,
      });
    }

    // If user does NOT exist → create new
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      mobile,
      password: hashedPassword,
    });
    console.log(newUser, "new user");
    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.json({
      message: "User created & logged in",
      token,
      user: newUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
