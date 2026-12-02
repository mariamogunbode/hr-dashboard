const express = require("express");
const bcrypt = require("bcryptjs");
const pool = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { full_name, email, password} = req.body;

    if (!full_name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const  existingUser = await
    pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(409).json({
        meassage: "Email already registered",
      });
    }

    const hashedPassword = await 
    bcrypt.hash(password, 10);

    const newUser = await
    pool.query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, full_name,email,role,created_at", [full_name, email,hashedPassword]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: newUser.rows[0],
    });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({message: "Server error "});
  }
});

module.exports = router;