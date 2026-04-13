import express from "express";
import Book from "../models/Book.js";
import auth from "../middleware/auth.js";
import admin from "../middleware/admin.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    console.log("QUERY:", req.query)
    console.log("KEYWORD:", req.query.keyword)

    const keyword = req.query.keyword

    let query = {}

    if (keyword) {
      const keywords = req.query.keyword

      query.title = {
        $regex: keywords,
        $options: "i"
      }
    }

    const books = await Book.find(query).populate("category");
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
  
    const book = await Book.findById(req.params.id).populate("category");

    if (!book) {
      return res.status(404).json({ message: "Không tìm thấy sách" });
    }

    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", auth, admin, async (req, res) => {
  try {
    const book = new Book(req.body);
    const savedBook = await book.save();
    res.json(savedBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id", auth, admin, async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("category"); // ⭐ thêm

    res.json(updatedBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete("/:id", auth, admin, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: "Đã xoá sách" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;