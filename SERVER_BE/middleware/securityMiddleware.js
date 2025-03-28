// server/middleware/securityMiddleware.js
const helmet = require("helmet");
const xss = require("xss-clean");
const hpp = require("hpp");

exports.applySecurity = (app) => {
  app.use(helmet());
  app.use(xss());
  app.use(hpp());

  // CORS configuration
  app.use(
    cors({
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST", "PUT", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );
};
