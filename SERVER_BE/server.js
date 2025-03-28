const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const logger = require("./utils/logger");
const PORT = process.env.PORT || 5000;
require("dotenv").config();

// Connect to database
const connectDB = require("./config/db");
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Remove duplicate route registration
// app.use("/api/auth", require("./routes/auth"));  // Remove this duplicate

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/resumes", require("./routes/resumes"));
app.use("/api/analyze", require("./routes/analyze"));

// Error handling middleware (should be last)
app.use(require("./middleware/errorHandler"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
