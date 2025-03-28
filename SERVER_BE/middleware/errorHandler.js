// server/middleware/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error(err.stack);

  // Handle specific error types
  if (err.name === "ValidationError") {
    return res.status(400).json({
      error: Object.values(err.errors).map((val) => val.message),
    });
  }

  // Handle duplicate key errors
  if (err.code === 11000) {
    return res.status(400).json({
      error: "Duplicate field value entered",
    });
  }

  // Default error handling
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Server error" : err.message,
  });
};
