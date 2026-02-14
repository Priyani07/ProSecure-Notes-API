const notes = require("../storage/notes");

exports.createNote = (req, res) => {
  try {
    const { title, content } = req.body;

    const newNote = {
      id: Date.now().toString(),
      title,
      content,
      userId: req.user.id
    };

    notes.push(newNote);

    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getNotes = (req, res) => {
  const userNotes = notes.filter(note => note.userId === req.user.id);
  res.json(userNotes);
};

exports.updateNote = (req, res) => {
  const note = notes.find(
    note => note.id === req.params.id && note.userId === req.user.id
  );

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  note.title = req.body.title;
  note.content = req.body.content;

  res.json(note);
};

exports.deleteNote = (req, res) => {
  const index = notes.findIndex(
    note => note.id === req.params.id && note.userId === req.user.id
  );

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(index, 1);

  res.json({ message: "Note deleted" });
};
