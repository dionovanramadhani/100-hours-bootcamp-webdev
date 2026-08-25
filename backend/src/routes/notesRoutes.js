import express from "express";
import {
  createNewNotes,
  deleteNote,
  editNote,
  getAllNotes,
} from "../controllers/notesController.js";
const router = express.Router();

router.get("/", getAllNotes);
router.post("/", createNewNotes);
router.put("/:id", editNote);
router.delete("/:id", deleteNote);

export default router;
