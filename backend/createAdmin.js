const bcrypt = require("bcryptjs");
const pool = require("./db");
require("dotenv").config();

const createAdmin = async () => {
  try {
    const full_name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!full_name || !email || !password) {
      throw new Error("Admin details are missing .env");
    }

    const existingAdmin = await
    pool.query(
      "SELECT * FROM users WHERE email = $1",
      ["admin"]
    );

    if (existingAdmin.rows.length > 0) {
      console.log("Admin account already exists.");
      return;
    }

    const hashedPassword = await
    bcrypt.hash(password, 10);

    await pool.query(
      `INSERT INTO users
      (full_name, email, password_hash, role)
      VALUES ($1, $2, $3, $4)`,
      [full_name, email, hashedPassword, "admin"]
    );

    console.log("Admin account created successfully!");
  } catch (error) {
    console.error("Admin creation failed:", error.message);
  } finally {
    await pool.end();
  }
};

createAdmin();