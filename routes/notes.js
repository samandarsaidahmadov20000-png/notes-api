const express = require("express");
const router = express.Router();
const Note = require("../models/note");

const {
  getNotes,
  createNote,
  deleteNote,
  updateNote,
} = require("../controllers/noteController");
const authenticateToken = require("../middleware/auth");

router.get("/", authenticateToken, getNotes);

router.post("/",authenticateToken, createNote);

router.delete("/:id",authenticateToken, deleteNote);

router.put("/:id",authenticateToken, updateNote);

module.exports = router;
