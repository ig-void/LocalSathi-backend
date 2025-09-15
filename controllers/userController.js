const User = require("../models/userModel.js");
const admin = require("../config/firebase.js");

const registerUser = async (req, res) => {
  try {
    const { role, phone, name, location, skills, idToken } = req.body;

    if (!role || !phone || !name || !location || !idToken) {
      return res
        .status(400)
        .json({ message: "All fields including idToken are required" });
    }

    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(idToken);
    } catch (err) {
      return res
        .status(401)
        .json({ message: "Invalid or expired token", error: err.message });
    }

    const verifiedPhone = decodedToken.phone_number;
    if (verifiedPhone !== phone) {
      return res.status(401).json({ message: "Phone number mismatch" });
    }

    const userExists = await User.findOne({ phone });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Save location as location object
    const user = await User.create({
      role,
      phone,
      name,
      location: {
        lat: location.lat,
        lng: location.lng,
        address: location.address,
      },
      skills,
    });

    res.status(201).json({
      message: "User registered successfully ✅",
      user,
    });
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { phone, idToken } = req.body;

    if (!phone || !idToken) {
      return res.status(400).json({ message: "Phone and idToken required" });
    }

    const decodedToken = await admin.auth().verifyIdToken(idToken);
    if (decodedToken.phone_number !== phone) {
      return res.status(401).json({ message: "Phone number mismatch" });
    }

    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "Login successful", user });
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message });
  }
};

const checkUser = async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) {
      return res.status(400).json({ message: "Phone number is required" });
    }
    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not registered" });
    }
    res.status(200).json({ user });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server Error", error: error.message });
  }
};

module.exports = { registerUser, loginUser, checkUser };
