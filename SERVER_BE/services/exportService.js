// server/services/exportService.js
const PDFDocument = require("pdfkit");
const { validateId } = require("./validationService");

exports.generatePDF = async (resumeId, user) => {
  // Validate input
  if (!validateId(resumeId)) throw new Error("Invalid resume ID");

  const resume = await Resume.findOne({ _id: resumeId, userId: user.id });
  if (!resume) throw new Error("Resume not found");

  const doc = new PDFDocument();
  // Add security watermark
  doc.fillColor("red").text(`Generated for ${user.email}`, 50, 50);

  // Add resume content
  doc.fontSize(18).text(resume.personalInfo.name, { align: "center" });

  return doc;
};
