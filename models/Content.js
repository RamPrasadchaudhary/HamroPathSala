const mongoose = require("mongoose");

const contentSchema = new mongoose.Schema({
  classId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Class",
    required: true,
  },
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
    required: true,
  },
  chapterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Chapter",
    required: true,
  },

  title: {
    type: String,
    required: true,
    trim: true,
  }, // Title of the content
  heading: {
    type: String,
    trim: true,
  }, // Optional section heading

  summary: {
    type: String,
  },
  modelFile: {
    type: String,
  }, // Path to uploaded PDF file
  notesFile: {
    type: String,
  }, // Optional extra notes

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Content", contentSchema);
