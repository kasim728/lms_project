const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ✅ ADD THIS LINE (Auth Routes)
app.use("/api/auth", require("./routes/auth"));
app.use("/api/courses", require("./routes/courses"));
// Test route
app.get("/", (req, res) => {
  res.send("LMS API Running 🚀");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Error:", err.message));

// Start server
app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});