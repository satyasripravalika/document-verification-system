
const express = require("express");
const Document = require("../models/Document");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const path = require("path");
const fs = require("fs");

const router = express.Router();
router.use(authMiddleware);

// Get all documents
router.get("/", async (req, res) => {
  try {
    const documents = await Document.find().sort({ createdAt: -1 });
    res.status(200).json(documents);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch documents" });
  }
});
// View uploaded document
router.get("/file/:id", async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document || !document.file?.filename) {
      return res.status(404).json({
        message: "Uploaded file not found"
      });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "application/pdf"
    ];

    if (!allowedTypes.includes(document.file.mimetype)) {
      return res.status(400).json({
        message: "Preview is not available for this file type"
      });
    }

    const filename = path.basename(document.file.filename);
    const filePath = path.join(__dirname, "../uploads", filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: "File does not exist on the server"
      });
    }

    res.sendFile(filePath, {
      headers: {
        "Content-Type": document.file.mimetype,
        "Content-Disposition": "inline"
      }
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to view document"
    });
  }
});

// Add document
router.post("/", async (req, res) => {
  try {
    console.log("Document data received:", req.body);

    const document = await Document.create(req.body);
    res.status(201).json(document);
  } catch (error) {
    console.log("Document error:", error.message);
    res.status(400).json({ message: error.message });
  }
});


// Upload document with file
router.post("/upload", upload.single("documentFile"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please select a file"
      });
    }

    const { studentName, documentName, documentType, description } = req.body;

    const document = await Document.create({
      studentName,
      documentName,
      documentType,
      description,
      file: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size
      }
    });

    res.status(201).json({
      message: "Document uploaded successfully",
      document
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});



// Update document status
router.patch("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["Pending", "Approved", "Rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid document status"
      });
    }

    const document = await Document.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    res.status(200).json(document);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// Delete document
router.delete("/:id", async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);

    if (!document) {
      return res.status(404).json({ message: "Document not found" });
    }

    res.json({ message: "Document deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
// Download uploaded document
router.get("/download/:id", async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document || !document.file?.filename) {
      return res.status(404).json({
        message: "File not found"
      });
    }

    const filename = path.basename(document.file.filename);
    const filePath = path.join(__dirname, "../uploads", filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        message: "File does not exist"
      });
    }

    const originalName = path.basename(document.file.originalName || filename);

    res.download(filePath, originalName);
  } catch (error) {
    res.status(500).json({
      message: "Download failed"
    });
  }
});

 // Delete Document and Uploaded File
router.delete("/:id", async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    // Delete uploaded file from uploads folder
    if (document.file?.filename) {
      const filename = path.basename(document.file.filename);
      const filePath = path.join(__dirname, "../uploads", filename);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete document from MongoDB
    await Document.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Document and uploaded file deleted successfully"
    });
  } catch (error) {
    console.error("Delete error:", error);

    res.status(500).json({
      message: "Failed to delete document"
    });
  }
});


module.exports = router;
