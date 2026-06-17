const Note = require("../models/note");

const getNotes = async (req, res) => {
  try {
    const noteses = await Note.find({ owner: req.user.userId });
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
      owner: req.user.userId,
    });
    res.status(201).json(newsNote);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findOneAndDelete({
      _id: id,
      owner: req.user.userId,
    });

    if (!note) {
      return res.status(404).json({ message: "note not found" });
    }

    res.json({ message: "note deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findByIdAndUpdate(
      { _id: id, owner: req.user.userId },
      req.body,
      { new: true },
    );
    
    if(!note) {
      res.status(404).json({message: "note not found"})
    }

    res.status(200).json(note);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getNotes, createNote, deleteNote, updateNote };
