import mongoose from "mongoose";

// -- Steps
// 1. Create schema
// 2. Create models based on that schema

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }, // automatically add createdAt and updatedAt field
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
