const express = require("express");
const Note = require("../models/Note");

const router = express.Router();

// GET /api/notes - get all notes (newest first)
router.get("/", async function (req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/notes - add a new note
router.post("/", async function (req, res) {
  try {
    const title = req.body.title;
    const text = req.body.text;

    if (!title || !text) {
      return res.status(400).json({ message: "Title and note are required" });
    }

    const note = await Note.create({ title: title, text: text });
    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// PUT /api/notes/:id - update a note
router.put("/:id", async function (req, res) {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, text: req.body.text },
      { new: true }
    );

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json(note);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE /api/notes/:id - delete a note
router.delete("/:id", async function (req, res) {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.json({ message: "Note deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
