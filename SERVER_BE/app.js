const express = require("express");
// Initialize express
const app = express();
const securityMiddleware = require("./middleware/securityMiddleware");
const errorHandler = require("./middleware/errorHandler");
const connectDB = require("./config/db");

// Apply security middleware
securityMiddleware.applySecurity(app);

// Connect Database
connectDB();

// Body Parser
app.use(express.json({ extended: false }));
app.use(express.urlencoded({ extended: true }));

// Define Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/resumes", require("./routes/resumes"));

// Error Handler (should be last middleware)
app.use(errorHandler);

module.exports = app;
