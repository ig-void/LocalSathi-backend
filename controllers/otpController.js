const admin = require("../config/firebase");


const generateCustomToken = async (req, res) => {
  try {
    const { uid } = req.body; 
    if (!uid) {
      return res.status(400).json({ message: "UID is required" });
    }


    const customToken = await admin.auth().createCustomToken(uid);
    res.status(200).json({ customToken });
  } catch (error) {
    res.status(500).json({ message: "OTP Error", error: error.message });
  }
};

// Verify OTP Token
const verifyToken = async (req, res) => {
  try {
    const { idToken } = req.body; // frontend will send Firebase ID token after OTP
    if (!idToken) {
      return res.status(400).json({ message: "ID Token is required" });
    }

    const decodedToken = await admin.auth().verifyIdToken(idToken);
    res.status(200).json({ uid: decodedToken.uid, phone: decodedToken.phone_number });
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token", error: error.message });
  }
};

module.exports = { generateCustomToken, verifyToken };
