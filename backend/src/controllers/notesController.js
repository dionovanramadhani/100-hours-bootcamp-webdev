import Note from "../models/Notes.js";
import Notes from "../models/Notes.js";

export const getAllNotes = async (_, res) => {
  try {
    const notes = await Notes.find().sort({
      createdAt: -1, // -1 artinya mengurutkan berdasarkan newaest data dari createdAt
    });
    return res.status(200).json(notes);
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error on getAllNotes controller",
      stack: error.toString(),
    });
  }
};

export const getNoteById = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({
        status: 404,
        message: "Note is not found",
      });
    }

    return res.status(200).json(note);
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error on getNoteById controller",
      stack: error.toString(),
    });
  }
};

export const createNewNotes = async (req, res) => {
  try {
    const { title, content } = req.body;
    const newNote = new Notes({
      title,
      content,
    });

    const savedNote = await newNote.save();
    return res.status(201).json({
      status: 200,
      message: "Note created successfully",
      data: savedNote,
    });
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error on createNewNotes controller",
      stack: error.toString(),
    });
  }
};

export const editNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;

    const updateNote = await Notes.findByIdAndUpdate(
      id,
      { title, content },
      { new: true },
    );

    if (!updateNote) {
      return res.status(404).json({
        status: 404,
        message: "Note not found",
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Successfully updated note",
      data: updateNote,
    });
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error on editNote controller",
      stack: error.toString(),
    });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const deleteNote = await Notes.findByIdAndDelete(id);

    if (!deleteNote) {
      return res.status(404).json({
        status: 404,
        message: "Note is not found",
      });
    }

    return res.status(200).json({
      status: 200,
      message: "Note is successfully deleted",
    });
  } catch (error) {
    console.error("Error: ", error);
    return res.status(500).json({
      status: 500,
      message: "Internal server error on deleteNote",
      stack: error.toString(),
    });
  }
};
