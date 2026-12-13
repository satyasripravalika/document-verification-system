
const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
      minlength: [2, "Student name must have at least 2 characters"],
      maxlength: [100, "Student name cannot exceed 100 characters"]
    },

    documentName: {
      type: String,
      required: [true, "Document name is required"],
      trim: true,
      minlength: [2, "Document name must have at least 2 characters"],
      maxlength: [100, "Document name cannot exceed 100 characters"]
    },

    documentType: {
      type: String,
      required: [true, "Document type is required"],
      enum: ["Aadhar", "PAN", "Certificate", "Marks Memo", "Other"]
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
      default: ""
    },

    file: {
      filename: {
        type: String,
        default: ""
      },
      originalName: {
        type: String,
        default: ""
      },
      mimetype: {
        type: String,
        default: ""
      },
      size: {
        type: Number,
        default: 0
      }
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

const Document = mongoose.model("Document", documentSchema);

module.exports = Document;
