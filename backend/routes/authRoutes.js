const express = require("express");
const bcrypt = require("bcryptjs");
const pool = require("../db");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware")
const adminMiddleware = require("../middleware/adminMiddleware")

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const result = await pool.query(
  "SELECT * FROM users WHERE email = $1",
  [email]
);

if (result.rows.length === 0) {
  return res.status(401).json({
    message: "Invalid email or password",
  });
}

const isPasswordValid = await
bcrypt.compare(
  password,
  result.rows[0].password_hash
);

if (!isPasswordValid) {
  return res.status(401).json({
    message: "Invalid email or password",
  });
}

const user = result.rows[0];

if (user.role !=="admin") {
  return res.status(403).json({
    message: "Access denied. Admins only",
  });
}

const token = jwt.sign(
  {id: user.id, role: user.role},
  process.env.JWT_SECRET,
  { expiresIn: "1d"}
);

res.status(200).json({
  message: "Login successful", token,
  user: {
    id: user.id,
    full_name: user.full_name,
    email: user.email,
    role: user.role,
  },
});

} catch (error) {
  console.error(error.message);
  res.status(500).json({
    message: "Server error",
  })
}

});

router.get("/profile", 
  authMiddleware, adminMiddleware, (req, res) => {
    res.status(200).json({
      message: "Profile accessed successfully",
      user: req.user,
    });
  });

module.exports = router;