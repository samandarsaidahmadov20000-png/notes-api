const Note = require("../models/note");

const getNotes = async (req, res) => {
  try {
    const noteses = await Note.find();
    res.json(noteses);
  } catch (err) {
    res.status(500).json({ error: "Internal server error" });
  }
};

const createNote = async (req, res) => {
  try {
    const { title, body } = req.body;

    const newsNote = await Note.create({
      title,
      body,
    });
    res.status(201).json(newsNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findByIdAndDelete(id);

    res.json({ message: "note deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findByIdAndUpdate(id, req.body, { new: true });

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getNotes, createNote, deleteNote, updateNote };
