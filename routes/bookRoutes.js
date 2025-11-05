import express from "express";
import {
  getBooks,
  addBook,
  updateBook,
  deleteBook,
} from "../controllers/bookController.js";
import { protect, admin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.route("/")
  .get(protect, getBooks)
  .post(protect, admin, addBook);

router.route("/:id")
  .put(protect, admin, updateBook)
  .delete(protect, admin, deleteBook);

export default router;
