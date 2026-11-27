const mongoose = require("mongoose");

// Structure of a note document in MongoDB
const noteSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    text: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Note", noteSchema);
