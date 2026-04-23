const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {

  console.log("🔥 Middleware running"); // 👈 ADD THIS

  const token = req.header("Authorization");

  if (!token) {
    return res.status(401).json({ message: "Access Denied. No token" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ message: "Invalid Token" });
  }
};