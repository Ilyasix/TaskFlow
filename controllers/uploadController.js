const path = require("path");

async function uploadAttachment(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: "file is required" });
  }

  return res.status(201).json({
    message: "Attachment uploaded successfully",
    file: {
      originalName: req.file.originalname,
      fileName: req.file.filename,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: `/uploads/attachments/${path.basename(req.file.filename)}`
    }
  });
}

module.exports = {
  uploadAttachment
};
