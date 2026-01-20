// models/Subject.js
const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "Science", "Math"
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class", required: true },
  description: { type: String },
    isActive: {
      type: Boolean,
      default: true,
    }, // true = active, false = inactive
  },
  { timestamps: true }
);


module.exports = mongoose.model("Subject", subjectSchema);
