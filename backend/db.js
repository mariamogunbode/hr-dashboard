const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString:
  process.env.DATABASE_URL,
  ssl: {
    rejectUnathorized: false
  }
});

pool.on("connect", () => {
  console.log("connected to PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

module.exports = pool;