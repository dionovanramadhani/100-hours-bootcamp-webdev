import express from "express";
import {
  createNewNotes,
  deleteNote,
  editNote,
  getAllNotes,
  getNoteById,
} from "../controllers/notesController.js";
const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNewNotes);
router.put("/:id", editNote);
router.delete("/:id", deleteNote);

export default router;
