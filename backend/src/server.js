// const express = require("express");
import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(express.json()); // This middleware will parse JSON bodies: req.body
app.use(rateLimiter);

// simple middleware
// app.use((req, res, next) => {
//   console.log(`Method ${req.method} is called at ${req.url} path`);
//   next();
// });

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is running on PORT: ", PORT);
  });
});
