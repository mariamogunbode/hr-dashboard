const express = require("express");
const dotenv = require("dotenv");
const pool = require("./db");
const authRoutes = require("./routes/authRoutes");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
  origin: ["http://localhost:5173",
  "https://technify-hr-dashboard.vercel.app" ]
}));
app.use("/api/auth", authRoutes);


//Test route
app.get("/", (req, res) => {
  res.send("HR Dashboard Backend is running!");
});

//Test database connection
app.get("/db-test", async (req, res) => {
  try {
    const result = await
    pool.query("SELECT NOW()");
    res.json({
      message: "Database connected sucessfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error("Database test failed:", error.message);
    res.status(500).json({message: "Database connection failed"});
  }
});

//Start server 
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});