const multer = require("multer");
const path = require("path");

// Configure storage
const storage = multer.memoryStorage(); // Store files in memory as buffers

// File filter configuration
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

  const allowedExtensions = /\.(pdf|doc|docx)$/i;

  // Check both mimetype and extension
  if (
    allowedMimeTypes.includes(file.mimetype) &&
    allowedExtensions.test(path.extname(file.originalname))
  ) {
    return cb(null, true);
  }
  cb(new Error("Only PDF, DOC, and DOCX files are allowed!"), false);
};

// Configure multer
const upload = multer({
  storage: storage, // Use the storage we defined
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
  fileFilter: fileFilter, // Use the fileFilter we defined
});

module.exports = upload;
