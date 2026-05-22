const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const attachmentUpload = require("../middleware/attachmentUploadMiddleware");
const { uploadAttachment } = require("../controllers/uploadController");

const router = express.Router();

router.post("/attachments", authMiddleware, attachmentUpload.single("file"), uploadAttachment);

module.exports = router;
