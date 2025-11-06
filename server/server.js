require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// ---------------------------------------------
// ✅ 1. Connect to MongoDB
// ---------------------------------------------
connectDB()
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });

// ---------------------------------------------
// ✅ 2. Core Middleware
// ---------------------------------------------
app.use(cors({ origin: "*" })); // You can restrict origins later for security
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// ---------------------------------------------
// ✅ 3. API Routes
// ---------------------------------------------
app.use("/api/auth", require("./routes/auth"));
app.use("/api/profile", require("./routes/profile"));
app.use("/api/resume", require("./routes/resume"));
app.use("/api/interviews", require("./routes/interviewRoutes"));

// ---------------------------------------------
// ✅ 4. Health Check
// ---------------------------------------------
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "✅ Server is running",
    environment: process.env.NODE_ENV || "development",
    mongoURI: process.env.MONGO_URI ? "connected" : "not connected",
    timestamp: new Date().toISOString(),
  });
});

// ---------------------------------------------
// ✅ 5. Root Route (for easy testing)
// ---------------------------------------------
app.get("/", (req, res) => {
  res.send(`
    <h2>🚀 Smart Submissions API</h2>
    <p>Server is running at: <strong>http://localhost:${process.env.PORT || 5000}</strong></p>
  `);
});

// ---------------------------------------------
// ✅ 6. 404 Handler
// ---------------------------------------------
app.use((req, res) => {
  res.status(404).json({ message: "❌ Route not found" });
});

// ---------------------------------------------
// ✅ 7. Global Error Handler
// ---------------------------------------------
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ message: "Internal server error", error: err.message });
});

// ---------------------------------------------
// ✅ 8. Start Server
// ---------------------------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
