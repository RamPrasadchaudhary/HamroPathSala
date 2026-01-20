// models/Chapter.js
const mongoose = require("mongoose");

const chapterSchema = new mongoose.Schema({
  title: { type: String, required: true }, // e.g. "Force and Motion"
  subjectId: { type: mongoose.Schema.Types.ObjectId, ref: "Subject", required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  summary: { type: String },
   isActive: {
      type: Boolean,
      default: false,
    }, // true = active, false = inactive
  },
  { timestamps: true }

);

module.exports = mongoose.model("Chapter", chapterSchema);
