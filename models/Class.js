// models/Class.js
// const mongoose = require("mongoose");

// const classSchema = new mongoose.Schema({
//   name: { type: String, required: true, unique: true },
//   description: { type: String },
// });

// module.exports = mongoose.model("Class", classSchema);

// models/Class.js
const mongoose = require("mongoose");

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    }, // e.g. "Class 8"
    description: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    }, // true = active, false = inactive
  },
  { timestamps: true }
);

module.exports = mongoose.model("Class", classSchema);
