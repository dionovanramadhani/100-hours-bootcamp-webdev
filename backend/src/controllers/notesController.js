export const getAllNotes = (req, res) => {
  res.status(200).send("Anda memiliki 67 notes yang belum terbaca");
};

export const createNewNotes = (req, res) => {
  res.status(201).json({ message: "Note created successfully" });
};

export const editNote = (req, res) => {
  res.status(200).json({ message: "Note successfully updated" });
};

export const deleteNote = (req, res) => {
  res.status(200).json({ message: "Note successfully deleted" });
};
