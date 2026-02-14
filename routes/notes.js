const express = require("express");
const auth = require("../middleware/auth");
const {
  createNote,
  getNotes,
  updateNote,
  deleteNote
} = require("../controllers/noteController");

const router = express.Router();

router.use(auth);

router.post("/", createNote);
router.get("/", getNotes);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
